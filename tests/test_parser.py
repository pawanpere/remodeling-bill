"""Tests for src.parser using the synthetic GSTR-2B fixture in conftest."""

from decimal import Decimal
from pathlib import Path

import pytest

from src.parser import parse_gstr2b


def test_parse_returns_expected_invoice_count(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    # 6 valid logical invoices: INV/001, INV/002, INV/003 (multi-rate folded),
    # INV/004 (reverse charge — kept; policy filter is downstream), INV/005.
    # INV/006 has bad GSTIN -> dropped.
    assert len(report.invoices) == 5


def test_invalid_rows_are_reported(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    assert len(report.invalid_rows) == 1
    _row_no, reason = report.invalid_rows[0]
    assert "GSTIN" in reason


def test_multi_rate_invoice_is_aggregated(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    multi = next(i for i in report.invoices if i.invoice_no == "INV/003")
    # Two rate slabs: taxable 1000 + 1100 = 2100, CGST 25+99 = 124, SGST 25+99 = 124
    assert multi.taxable_value == Decimal("2100")
    assert multi.cgst == Decimal("124")
    assert multi.sgst == Decimal("124")
    # invoice_value was identical on both rows -> stays as-is, not summed.
    assert multi.invoice_value == Decimal("2360")
    assert report.aggregated_rows == 1


def test_skipped_sheets_counted(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    assert "B2BA" in report.skipped_sheets
    assert report.skipped_sheets["B2BA"] >= 1


def test_totals_match_sum(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    # Verify the per-invoice math is consistent with the report aggregates.
    expected_taxable = sum((i.taxable_value for i in report.invoices), Decimal("0"))
    assert report.total_taxable_value() == expected_taxable
    expected_tax = sum((i.total_tax for i in report.invoices), Decimal("0"))
    assert report.total_tax() == expected_tax


def test_reverse_charge_flag_parsed(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    rcm = next(i for i in report.invoices if i.invoice_no == "INV/004")
    assert rcm.reverse_charge is True


def test_itc_eligible_flag_parsed(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    ineligible = next(i for i in report.invoices if i.invoice_no == "INV/005")
    assert ineligible.itc_eligible is False


def test_missing_file_raises(tmp_path: Path) -> None:
    with pytest.raises(FileNotFoundError):
        parse_gstr2b(tmp_path / "nope.xlsx")


def test_invoice_sort_order(synthetic_gstr2b: Path) -> None:
    report = parse_gstr2b(synthetic_gstr2b)
    dates = [i.invoice_date for i in report.invoices]
    assert dates == sorted(dates)
