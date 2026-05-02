"""GSTR-2B Excel parser.

The GST portal's GSTR-2B export is an Excel workbook with one sheet per
invoice category (B2B, B2BA, CDNR, CDNRA, ISD, IMPG, IMPGSEZ). v1 reads only
the **B2B** sheet; counts for the other sheets are reported but their rows are
skipped.

Header detection is deliberately tolerant: GSTR-2B headers occasionally shift
position between portal versions, so we search the first ~25 rows of the
sheet for a row that contains both a "GSTIN" and an "Invoice" column.
"""

from __future__ import annotations

import logging
from collections import defaultdict
from dataclasses import dataclass
from decimal import Decimal
from pathlib import Path
from typing import Any

import pandas as pd
from pydantic import ValidationError

from .models import Invoice, InvoiceType
from .utils import is_valid_gstin

logger = logging.getLogger(__name__)

# Map normalized header tokens -> canonical Invoice field name.
# Each value is the destination key used internally before passing to Invoice.
HEADER_ALIASES: dict[str, str] = {
    # Supplier
    "gstin of supplier": "gstin_supplier",
    "gstin/uin of supplier": "gstin_supplier",
    "supplier gstin": "gstin_supplier",
    "trade/legal name": "supplier_trade_name",
    "trade name": "supplier_trade_name",
    "legal name": "supplier_legal_name",
    # Invoice identity
    "invoice number": "invoice_no",
    "invoice no": "invoice_no",
    "invoice no.": "invoice_no",
    "invoice date": "invoice_date",
    "invoice type": "invoice_type",
    # Amounts
    "invoice value(rs)": "invoice_value",
    "invoice value (rs)": "invoice_value",
    "invoice value": "invoice_value",
    "invoice value (₹)": "invoice_value",
    "taxable value(rs)": "taxable_value",
    "taxable value (rs)": "taxable_value",
    "taxable value": "taxable_value",
    "taxable value (₹)": "taxable_value",
    "integrated tax(rs)": "igst",
    "integrated tax (rs)": "igst",
    "integrated tax": "igst",
    "integrated tax (₹)": "igst",
    "central tax(rs)": "cgst",
    "central tax (rs)": "cgst",
    "central tax": "cgst",
    "central tax (₹)": "cgst",
    "state/ut tax(rs)": "sgst",
    "state/ut tax (rs)": "sgst",
    "state/ut tax": "sgst",
    "state/ut tax (₹)": "sgst",
    "state tax": "sgst",
    "cess(rs)": "cess",
    "cess (rs)": "cess",
    "cess": "cess",
    "cess (₹)": "cess",
    # Flags / classification
    "place of supply": "place_of_supply_code",
    "supply attract reverse charge": "reverse_charge",
    "reverse charge": "reverse_charge",
    "itc availability": "itc_eligible",
}

# Sheet-name patterns we recognize. Matching is case-insensitive, with
# whitespace and dashes stripped before comparison.
B2B_SHEET_NAMES = {"b2b", "b2binvoices"}
OTHER_SHEET_NAMES = {
    "b2ba": "B2BA",
    "cdnr": "CDNR",
    "cdnra": "CDNRA",
    "isd": "ISD",
    "isda": "ISDA",
    "impg": "IMPG",
    "impgsez": "IMPGSEZ",
}


@dataclass
class ParseReport:
    """Diagnostics returned alongside the parsed invoice list."""

    invoices: list[Invoice]
    sheet_counts: dict[str, int]            # raw row counts per recognised sheet
    skipped_sheets: dict[str, int]          # non-B2B sheets and their row counts
    invalid_rows: list[tuple[int, str]]     # (row_index, reason) for rows we dropped
    aggregated_rows: int                    # how many rows collapsed into multi-rate invoices
    source_path: Path

    def total_invoice_value(self) -> Decimal:
        return sum((inv.invoice_value for inv in self.invoices), start=Decimal("0"))

    def total_taxable_value(self) -> Decimal:
        return sum((inv.taxable_value for inv in self.invoices), start=Decimal("0"))

    def total_tax(self) -> Decimal:
        return sum((inv.total_tax for inv in self.invoices), start=Decimal("0"))


# ----- Public entrypoint --------------------------------------------------

def parse_gstr2b(path: str | Path) -> ParseReport:
    """Parse a GSTR-2B Excel workbook and return a ParseReport.

    Only the B2B sheet contributes invoices in v1; other sheets are counted
    and reported but their rows are skipped.
    """
    file_path = Path(path)
    if not file_path.exists():
        raise FileNotFoundError(f"GSTR-2B file not found: {file_path}")

    workbook = pd.ExcelFile(file_path, engine="openpyxl")
    sheet_counts: dict[str, int] = {}
    skipped_sheets: dict[str, int] = {}

    b2b_sheet_name: str | None = None
    for name in workbook.sheet_names:
        norm = _normalize_sheet_name(name)
        if norm in B2B_SHEET_NAMES:
            b2b_sheet_name = name
        elif norm in OTHER_SHEET_NAMES:
            try:
                df = workbook.parse(name, header=None)
                skipped_sheets[OTHER_SHEET_NAMES[norm]] = _count_data_rows(df)
            except Exception as exc:  # pragma: no cover - defensive
                logger.warning("Failed to read sheet %s: %s", name, exc)

    invoices: list[Invoice] = []
    invalid_rows: list[tuple[int, str]] = []
    aggregated_rows = 0

    if b2b_sheet_name is None:
        logger.warning("No B2B sheet found in %s; sheets present: %s",
                       file_path, workbook.sheet_names)
    else:
        invoices, invalid_rows, aggregated_rows = _parse_b2b_sheet(
            workbook, b2b_sheet_name
        )
        sheet_counts["B2B"] = len(invoices) + aggregated_rows + len(invalid_rows)

    return ParseReport(
        invoices=invoices,
        sheet_counts=sheet_counts,
        skipped_sheets=skipped_sheets,
        invalid_rows=invalid_rows,
        aggregated_rows=aggregated_rows,
        source_path=file_path,
    )


# ----- Internals ----------------------------------------------------------

def _normalize_sheet_name(name: str) -> str:
    return name.strip().lower().replace(" ", "").replace("-", "").replace("_", "")


def _normalize_header(header: object) -> str:
    if header is None:
        return ""
    text = str(header).strip().lower()
    # collapse internal whitespace
    return " ".join(text.split())


def _count_data_rows(df: pd.DataFrame) -> int:
    """Approximate row count for a non-B2B sheet, ignoring blank rows."""
    if df.empty:
        return 0
    non_blank = df.dropna(how="all")
    # Subtract a small number for header rows. This is approximate by design:
    # the goal is to surface "this sheet had data we ignored".
    return max(len(non_blank) - 1, 0)


def _find_header_row(df: pd.DataFrame, max_scan: int = 25) -> int:
    """Locate the row index that contains the column header row.

    We accept the first row in which we can map at least *both* a GSTIN
    column and an invoice number column.
    """
    scan = min(max_scan, len(df))
    for i in range(scan):
        cells = [_normalize_header(c) for c in df.iloc[i].tolist()]
        mapped = [HEADER_ALIASES.get(c) for c in cells if c]
        if "gstin_supplier" in mapped and "invoice_no" in mapped:
            return i
    raise ValueError(
        f"Could not locate header row in B2B sheet (no row had both 'GSTIN of supplier' "
        f"and 'Invoice number' columns within the first {scan} rows)"
    )


def _build_column_map(header_cells: list[str]) -> dict[int, str]:
    """Map column index → canonical Invoice field name, dropping unknowns."""
    col_map: dict[int, str] = {}
    for idx, cell in enumerate(header_cells):
        norm = _normalize_header(cell)
        if not norm:
            continue
        field = HEADER_ALIASES.get(norm)
        if field:
            col_map[idx] = field
    return col_map


def _row_is_blank(row: pd.Series) -> bool:
    return all(pd.isna(v) or (isinstance(v, str) and not v.strip()) for v in row.tolist())


def _looks_like_total_row(row: pd.Series, gstin_col: int) -> bool:
    """Detect summary/total rows that some exporters tack on at the bottom."""
    cell = row.iloc[gstin_col] if gstin_col < len(row) else None
    if cell is None or (isinstance(cell, float) and pd.isna(cell)):
        return True
    text = str(cell).strip().lower()
    return text.startswith("total") or text.startswith("grand total")


def _row_to_invoice_dict(row: pd.Series, col_map: dict[int, str]) -> dict[str, Any]:
    """Project a raw row into an Invoice-shaped dict using col_map."""
    out: dict[str, Any] = {}
    for idx, field in col_map.items():
        if idx >= len(row):
            continue
        value = row.iloc[idx]
        if isinstance(value, float) and pd.isna(value):
            continue
        out[field] = value
    return out


def _parse_invoice_type(raw: Any) -> InvoiceType:
    if raw is None:
        return InvoiceType.REGULAR
    text = str(raw).strip().lower()
    if not text:
        return InvoiceType.REGULAR
    if "regular" in text:
        return InvoiceType.REGULAR
    if "sez" in text and "without" in text:
        return InvoiceType.SEZ_WOP
    if "sez" in text:
        return InvoiceType.SEZ_WP
    if "deemed" in text:
        return InvoiceType.DEEMED_EXPORT
    return InvoiceType.REGULAR


def _aggregate_multi_rate(rows: list[dict[str, Any]]) -> tuple[dict[str, Any], int]:
    """Collapse multiple rate-slab rows for the same invoice into one record.

    The first row supplies non-numeric fields; numeric fields are summed.
    Returns the aggregated dict plus the number of "extra" rows folded in
    (i.e. len(rows) - 1) so the caller can report aggregation diagnostics.
    """
    base = dict(rows[0])
    if len(rows) == 1:
        return base, 0

    numeric_fields = ("invoice_value", "taxable_value", "igst", "cgst", "sgst", "cess")
    sums: dict[str, Decimal] = {f: Decimal("0") for f in numeric_fields}
    for r in rows:
        for f in numeric_fields:
            v = r.get(f)
            if v is None:
                continue
            if isinstance(v, Decimal):
                sums[f] += v
            elif isinstance(v, (int, float)):
                sums[f] += Decimal(str(v))
            elif isinstance(v, str):
                cleaned = v.replace(",", "").strip()
                if cleaned:
                    sums[f] += Decimal(cleaned)

    # Invoice value is per-invoice (not per-rate). If all rows agree, prefer
    # that single value; otherwise fall back to the summed taxable+tax.
    invoice_values = {r.get("invoice_value") for r in rows if r.get("invoice_value") not in (None, "")}
    if len(invoice_values) == 1:
        base["invoice_value"] = next(iter(invoice_values))
    else:
        base["invoice_value"] = sums["invoice_value"]
    for f in ("taxable_value", "igst", "cgst", "sgst", "cess"):
        base[f] = sums[f]
    return base, len(rows) - 1


def _parse_b2b_sheet(
    workbook: pd.ExcelFile, sheet_name: str
) -> tuple[list[Invoice], list[tuple[int, str]], int]:
    raw = workbook.parse(sheet_name, header=None)
    if raw.empty:
        return [], [], 0

    header_idx = _find_header_row(raw)
    header_cells = [str(c) if c is not None else "" for c in raw.iloc[header_idx].tolist()]
    col_map = _build_column_map(header_cells)

    if "gstin_supplier" not in col_map.values() or "invoice_no" not in col_map.values():
        raise ValueError(
            f"B2B sheet header at row {header_idx} is missing GSTIN or Invoice number column"
        )

    gstin_col = next(i for i, f in col_map.items() if f == "gstin_supplier")

    body = raw.iloc[header_idx + 1 :].reset_index(drop=True)

    # First pass: collect raw row-dicts grouped by (gstin, invoice_no) to
    # support multi-rate invoices.
    grouped: dict[tuple[str, str], list[dict[str, Any]]] = defaultdict(list)
    invalid_rows: list[tuple[int, str]] = []

    for offset, row in body.iterrows():
        absolute_row = header_idx + 1 + int(offset) + 1  # 1-based for human messages
        if _row_is_blank(row):
            continue
        if _looks_like_total_row(row, gstin_col):
            continue

        rec = _row_to_invoice_dict(row, col_map)

        gstin = rec.get("gstin_supplier")
        if not isinstance(gstin, str) or not is_valid_gstin(gstin.strip().upper()):
            invalid_rows.append((absolute_row, f"invalid GSTIN: {gstin!r}"))
            continue

        if "invoice_type" in rec:
            rec["invoice_type"] = _parse_invoice_type(rec["invoice_type"])

        inv_no = rec.get("invoice_no")
        if inv_no is None or str(inv_no).strip() == "":
            invalid_rows.append((absolute_row, "missing invoice number"))
            continue

        key = (gstin.strip().upper(), str(inv_no).strip())
        grouped[key].append(rec)

    invoices: list[Invoice] = []
    aggregated_rows = 0

    for (gstin, inv_no), rows in grouped.items():
        merged, folded = _aggregate_multi_rate(rows)
        aggregated_rows += folded
        try:
            invoices.append(Invoice(**merged, source_sheet="B2B"))
        except ValidationError as exc:
            invalid_rows.append(
                (-1, f"validation failed for {gstin}/{inv_no}: {exc.errors()[:2]}")
            )

    invoices.sort(key=lambda i: (i.invoice_date, i.gstin_supplier, i.invoice_no))
    return invoices, invalid_rows, aggregated_rows
