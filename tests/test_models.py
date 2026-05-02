"""Tests for src.models."""

from datetime import date
from decimal import Decimal

import pytest
from pydantic import ValidationError

from src.models import Invoice, InvoiceType, LedgerEntry


def _base_invoice(**overrides: object) -> Invoice:
    payload: dict[str, object] = {
        "gstin_supplier": "27ABCDE1234F1Z5",
        "supplier_legal_name": "Alpha Traders",
        "invoice_no": "INV/001",
        "invoice_date": "01-04-2024",
        "invoice_value": "11800",
        "taxable_value": "10000",
        "igst": "0",
        "cgst": "900",
        "sgst": "900",
        "cess": "0",
    }
    payload.update(overrides)
    return Invoice(**payload)


class TestInvoice:
    def test_minimal_intra_state(self) -> None:
        inv = _base_invoice()
        assert inv.gstin_supplier == "27ABCDE1234F1Z5"
        assert inv.invoice_date == date(2024, 4, 1)
        assert inv.taxable_value == Decimal("10000")
        assert inv.total_tax == Decimal("1800")
        assert inv.supplier_state_code == "27"
        assert inv.financial_year == "2024-25"

    def test_inter_state_igst(self) -> None:
        inv = _base_invoice(
            gstin_supplier="29AAACQ1234M1Z3",
            igst="1200",
            cgst="0",
            sgst="0",
            taxable_value="10000",
            invoice_value="11200",
        )
        assert inv.supplier_state_code == "29"
        assert inv.effective_gst_rate_pct == Decimal("12")

    def test_invalid_gstin_rejected(self) -> None:
        with pytest.raises(ValidationError):
            _base_invoice(gstin_supplier="BAD")

    def test_blank_invoice_no_rejected(self) -> None:
        with pytest.raises(ValidationError):
            _base_invoice(invoice_no="   ")

    def test_yes_no_coercion(self) -> None:
        inv = _base_invoice(reverse_charge="Y", itc_eligible="No")
        assert inv.reverse_charge is True
        assert inv.itc_eligible is False

    def test_money_coercion_handles_commas(self) -> None:
        inv = _base_invoice(invoice_value="1,18,000.00", taxable_value="1,00,000.00")
        assert inv.invoice_value == Decimal("118000.00")
        assert inv.taxable_value == Decimal("100000.00")

    def test_default_invoice_type_is_regular(self) -> None:
        inv = _base_invoice()
        assert inv.invoice_type == InvoiceType.REGULAR

    def test_effective_rate_zero_when_no_taxable(self) -> None:
        inv = _base_invoice(taxable_value="0", igst="0", cgst="0", sgst="0", invoice_value="0")
        assert inv.effective_gst_rate_pct == Decimal("0")


class TestLedgerEntry:
    def test_basic(self) -> None:
        entry = LedgerEntry(
            gstin="27ABCDE1234F1Z5",
            tally_ledger_name="Alpha Traders",
        )
        assert entry.gstin == "27ABCDE1234F1Z5"

    def test_invalid_gstin(self) -> None:
        with pytest.raises(ValidationError):
            LedgerEntry(gstin="NOPE", tally_ledger_name="x")
