"""Shared pytest fixtures.

Generates a synthetic GSTR-2B workbook on disk so the parser tests don't
depend on a real (private) export. The structure mimics the actual portal
output: a few preamble rows, a header row, then data rows. We add a B2BA
sheet with rows so we can assert that non-B2B sheets are counted but
skipped.
"""

from __future__ import annotations

import sys
from pathlib import Path

import pytest
from openpyxl import Workbook

# Make `src` importable as a top-level package when running pytest from repo root.
ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


B2B_HEADERS = [
    "GSTIN of supplier",
    "Trade/Legal name",
    "Invoice number",
    "Invoice type",
    "Invoice Date",
    "Invoice Value(Rs)",
    "Place of supply",
    "Supply Attract Reverse Charge",
    "Rate(%)",
    "Taxable Value(Rs)",
    "Integrated Tax(Rs)",
    "Central Tax(Rs)",
    "State/UT Tax(Rs)",
    "Cess(Rs)",
    "ITC Availability",
]

# Simulated invoices: mix of intra-state (CGST+SGST), inter-state (IGST),
# multi-rate invoice (two rows for the same invoice number), and one row
# with an invalid GSTIN that the parser must drop.
B2B_ROWS = [
    # Intra-state, 18%
    ["27ABCDE1234F1Z5", "Alpha Traders", "INV/001", "Regular", "01-04-2024",
     11800, "27-Maharashtra", "N", 18, 10000, 0, 900, 900, 0, "Yes"],
    # Inter-state, 12%
    ["29AAACQ1234M1Z3", "Beta Industries", "INV/002", "Regular", "05-04-2024",
     5600, "27-Maharashtra", "N", 12, 5000, 600, 0, 0, 0, "Yes"],
    # Multi-rate: same invoice number split across two rate slabs.
    ["27ABCDE1234F1Z5", "Alpha Traders", "INV/003", "Regular", "10-04-2024",
     2360, "27-Maharashtra", "N", 5, 1000, 0, 25, 25, 0, "Yes"],
    ["27ABCDE1234F1Z5", "Alpha Traders", "INV/003", "Regular", "10-04-2024",
     2360, "27-Maharashtra", "N", 18, 1100, 0, 99, 99, 0, "Yes"],
    # Reverse charge invoice (parser keeps it; policy filter handles it later)
    ["29AAACQ1234M1Z3", "Beta Industries", "INV/004", "Regular", "12-04-2024",
     1180, "27-Maharashtra", "Y", 18, 1000, 180, 0, 0, 0, "Yes"],
    # ITC ineligible
    ["27ABCDE1234F1Z5", "Alpha Traders", "INV/005", "Regular", "15-04-2024",
     1180, "27-Maharashtra", "N", 18, 1000, 0, 90, 90, 0, "No"],
    # Invalid GSTIN -> must be dropped
    ["INVALIDGSTIN123", "Bad Supplier", "INV/006", "Regular", "16-04-2024",
     100, "27-Maharashtra", "N", 0, 100, 0, 0, 0, 0, "Yes"],
    # Blank row (must be skipped)
    [None, None, None, None, None, None, None, None, None, None, None, None, None, None, None],
]

B2BA_HEADERS = list(B2B_HEADERS)
B2BA_ROWS = [
    ["27ABCDE1234F1Z5", "Alpha Traders", "INV/001A", "Regular", "20-04-2024",
     11800, "27-Maharashtra", "N", 18, 10000, 0, 900, 900, 0, "Yes"],
]


def _build_workbook(path: Path) -> None:
    wb = Workbook()
    # B2B sheet
    ws = wb.active
    assert ws is not None
    ws.title = "B2B"
    # Two filler rows to mimic the portal's preamble (title / period info).
    ws.append(["GSTR-2B", "Period: April 2024"])
    ws.append([])
    ws.append(B2B_HEADERS)
    for row in B2B_ROWS:
        ws.append(row)
    # Trailing total row that the parser must ignore.
    ws.append(["Total", "", "", "", "", 23300, "", "", "", 18200, 780, 1114, 1114, 0, ""])

    # B2BA sheet (counted, but rows skipped in v1)
    ws2 = wb.create_sheet("B2BA")
    ws2.append(["GSTR-2B B2BA"])
    ws2.append([])
    ws2.append(B2BA_HEADERS)
    for row in B2BA_ROWS:
        ws2.append(row)

    # Extra empty sheet that should not break anything.
    wb.create_sheet("CDNR")

    wb.save(path)


@pytest.fixture(scope="session")
def synthetic_gstr2b(tmp_path_factory: pytest.TempPathFactory) -> Path:
    """A pytest-managed synthetic GSTR-2B workbook covering common scenarios."""
    path = tmp_path_factory.mktemp("gstr2b") / "synthetic_gstr2b.xlsx"
    _build_workbook(path)
    return path
