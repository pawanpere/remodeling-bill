"""Tests for src.utils."""

from datetime import date

import pytest

from src.utils import (
    escape_xml,
    financial_year,
    is_valid_gstin,
    normalize_date,
    state_code_from_gstin,
    to_tally_date,
)


class TestGstin:
    def test_valid(self) -> None:
        assert is_valid_gstin("27ABCDE1234F1Z5")
        assert is_valid_gstin("29AAACQ1234M1Z3")

    def test_invalid(self) -> None:
        assert not is_valid_gstin("INVALID")
        assert not is_valid_gstin("27ABCDE1234F1Z")  # too short
        assert not is_valid_gstin("")

    def test_state_code(self) -> None:
        assert state_code_from_gstin("27ABCDE1234F1Z5") == "27"

    def test_state_code_rejects_garbage(self) -> None:
        with pytest.raises(ValueError):
            state_code_from_gstin("BADGSTIN")


class TestNormalizeDate:
    def test_dd_mm_yyyy(self) -> None:
        assert normalize_date("01-04-2024") == date(2024, 4, 1)

    def test_dd_slash_mm_slash_yyyy(self) -> None:
        assert normalize_date("01/04/2024") == date(2024, 4, 1)

    def test_iso(self) -> None:
        assert normalize_date("2024-04-01") == date(2024, 4, 1)

    def test_passthrough_date(self) -> None:
        d = date(2024, 4, 1)
        assert normalize_date(d) == d

    def test_rejects_garbage(self) -> None:
        with pytest.raises(ValueError):
            normalize_date("not-a-date")

    def test_to_tally_date(self) -> None:
        assert to_tally_date(date(2024, 4, 1)) == "20240401"


class TestFinancialYear:
    def test_post_april(self) -> None:
        assert financial_year(date(2024, 4, 1)) == "2024-25"
        assert financial_year(date(2024, 12, 31)) == "2024-25"

    def test_pre_april(self) -> None:
        assert financial_year(date(2025, 1, 15)) == "2024-25"
        assert financial_year(date(2025, 3, 31)) == "2024-25"

    def test_april_first_boundary(self) -> None:
        assert financial_year(date(2025, 4, 1)) == "2025-26"


class TestEscapeXml:
    def test_basic(self) -> None:
        assert escape_xml("A & B") == "A &amp; B"
        assert escape_xml("<tag>") == "&lt;tag&gt;"
        assert escape_xml('say "hi"') == "say &quot;hi&quot;"
        assert escape_xml("it's") == "it&apos;s"

    def test_no_change(self) -> None:
        assert escape_xml("plain text") == "plain text"
