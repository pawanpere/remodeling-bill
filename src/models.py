"""Pydantic v2 data models shared across parser, ledger map, XML builder, and recon."""

from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal
from enum import StrEnum
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, field_validator

from .utils import financial_year, is_valid_gstin, normalize_date

# ----- Enums --------------------------------------------------------------

class InvoiceType(StrEnum):
    """Subset of GSTR-2B invoice categories. v1 only ingests B2B regular."""

    REGULAR = "Regular"
    SEZ_WP = "SEZ supplies with payment"
    SEZ_WOP = "SEZ supplies without payment"
    DEEMED_EXPORT = "Deemed exports"


class PushStatus(StrEnum):
    PENDING = "pending"
    PUSHED = "pushed"
    FAILED = "failed"
    DUPLICATE = "duplicate"
    SKIPPED_UNMAPPED = "skipped_unmapped"
    SKIPPED_POLICY = "skipped_policy"


# ----- Helpers ------------------------------------------------------------

Money = Annotated[Decimal, Field(ge=Decimal("-99999999.99"), le=Decimal("99999999.99"))]


def _coerce_money(value: object) -> Decimal:
    """Coerce numeric / blank cells to Decimal, defaulting blanks to 0."""
    if value is None or value == "":
        return Decimal("0")
    if isinstance(value, Decimal):
        return value
    if isinstance(value, (int, float)):
        return Decimal(str(value))
    if isinstance(value, str):
        cleaned = value.replace(",", "").strip()
        if not cleaned:
            return Decimal("0")
        return Decimal(cleaned)
    raise ValueError(f"Cannot coerce {value!r} to Decimal")


# ----- Core models --------------------------------------------------------

class Invoice(BaseModel):
    """One B2B purchase invoice as parsed from GSTR-2B."""

    model_config = ConfigDict(str_strip_whitespace=True, frozen=False)

    gstin_supplier: str
    supplier_legal_name: str | None = None
    supplier_trade_name: str | None = None
    invoice_no: str
    invoice_date: date
    invoice_value: Money = Decimal("0")
    taxable_value: Money = Decimal("0")
    igst: Money = Decimal("0")
    cgst: Money = Decimal("0")
    sgst: Money = Decimal("0")
    cess: Money = Decimal("0")
    place_of_supply_code: str | None = None
    reverse_charge: bool = False
    itc_eligible: bool = True
    invoice_type: InvoiceType = InvoiceType.REGULAR
    source_sheet: str = "B2B"

    @field_validator("gstin_supplier", mode="before")
    @classmethod
    def _validate_gstin(cls, v: object) -> str:
        if not isinstance(v, str):
            raise ValueError(f"GSTIN must be a string, got {type(v).__name__}")
        upper = v.strip().upper()
        if not is_valid_gstin(upper):
            raise ValueError(f"Invalid GSTIN: {v!r}")
        return upper

    @field_validator("invoice_no", mode="before")
    @classmethod
    def _validate_invoice_no(cls, v: object) -> str:
        if v is None:
            raise ValueError("invoice_no is required")
        text = str(v).strip()
        if not text:
            raise ValueError("invoice_no cannot be blank")
        return text

    @field_validator("invoice_date", mode="before")
    @classmethod
    def _validate_invoice_date(cls, v: object) -> date:
        if isinstance(v, (date, datetime)):
            return normalize_date(v)
        if isinstance(v, str):
            return normalize_date(v)
        raise ValueError(f"Unsupported invoice_date value: {v!r}")

    @field_validator(
        "invoice_value",
        "taxable_value",
        "igst",
        "cgst",
        "sgst",
        "cess",
        mode="before",
    )
    @classmethod
    def _coerce_money(cls, v: object) -> Decimal:
        return _coerce_money(v)

    @field_validator("reverse_charge", "itc_eligible", mode="before")
    @classmethod
    def _coerce_yes_no(cls, v: object) -> bool:
        if isinstance(v, bool):
            return v
        if v is None:
            return False
        text = str(v).strip().lower()
        return text in {"y", "yes", "true", "1"}

    # Convenience computed properties — not stored, just helpers.
    @property
    def total_tax(self) -> Decimal:
        return self.igst + self.cgst + self.sgst + self.cess

    @property
    def supplier_state_code(self) -> str:
        return self.gstin_supplier[:2]

    @property
    def financial_year(self) -> str:
        return financial_year(self.invoice_date)

    @property
    def effective_gst_rate_pct(self) -> Decimal:
        """Single derived GST rate (%), used to pick a rate-specific purchase ledger.

        Computed as (igst OR (cgst + sgst)) / taxable_value * 100, rounded to
        the nearest integer. Returns 0 if taxable_value is 0.
        """
        if self.taxable_value == 0:
            return Decimal("0")
        tax_basis = self.igst if self.igst > 0 else (self.cgst + self.sgst)
        rate = (tax_basis / self.taxable_value) * Decimal("100")
        return rate.quantize(Decimal("1"))


class LedgerEntry(BaseModel):
    """A row in the GSTIN → Tally ledger map."""

    model_config = ConfigDict(str_strip_whitespace=True)

    gstin: str
    tally_ledger_name: str
    supplier_legal_name: str | None = None
    default_purchase_ledger: str | None = None
    default_gst_rate: Decimal | None = None
    notes: str | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None

    @field_validator("gstin", mode="before")
    @classmethod
    def _validate_gstin(cls, v: object) -> str:
        if not isinstance(v, str):
            raise ValueError("gstin must be a string")
        upper = v.strip().upper()
        if not is_valid_gstin(upper):
            raise ValueError(f"Invalid GSTIN: {v!r}")
        return upper


class PushResult(BaseModel):
    """Outcome of attempting to push a single invoice into Tally."""

    gstin: str
    invoice_no: str
    invoice_date: date
    financial_year: str
    status: PushStatus
    tally_voucher_id: str | None = None
    error_message: str | None = None
    xml_payload: str | None = None
    pushed_at: datetime | None = None


class RunSummary(BaseModel):
    """Aggregated counts for a single `tally-push run` invocation."""

    run_id: str
    started_at: datetime
    finished_at: datetime | None = None
    total_invoices: int = 0
    pushed: int = 0
    failed: int = 0
    duplicate: int = 0
    skipped_unmapped: int = 0
    skipped_policy: int = 0
    dry_run: bool = False
