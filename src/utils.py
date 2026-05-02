"""Shared helpers: GSTIN parsing, date normalization, XML escaping, FY derivation."""

from __future__ import annotations

import re
from datetime import date, datetime

GSTIN_REGEX = re.compile(r"^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z][Z][0-9A-Z]$")


def is_valid_gstin(value: str) -> bool:
    """Return True if value matches the standard 15-character GSTIN pattern."""
    if not isinstance(value, str):
        return False
    return bool(GSTIN_REGEX.match(value.strip().upper()))


def state_code_from_gstin(gstin: str) -> str:
    """Return the 2-digit state code prefix of a GSTIN.

    Raises ValueError if the GSTIN is malformed.
    """
    if not is_valid_gstin(gstin):
        raise ValueError(f"Invalid GSTIN: {gstin!r}")
    return gstin.strip().upper()[:2]


_DATE_FORMATS = (
    "%d-%m-%Y",
    "%d/%m/%Y",
    "%Y-%m-%d",
    "%d-%b-%Y",
    "%d-%B-%Y",
)


def normalize_date(value: str | date | datetime) -> date:
    """Coerce a GSTR-2B date cell (string or datetime-like) to a `date`.

    GSTR-2B exports usually use DD-MM-YYYY but Excel sometimes serializes the
    cell as a real datetime, so we accept both.
    """
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if not isinstance(value, str):
        raise ValueError(f"Cannot parse date from {value!r} (type={type(value).__name__})")

    text = value.strip()
    if not text:
        raise ValueError("Empty date string")

    for fmt in _DATE_FORMATS:
        try:
            return datetime.strptime(text, fmt).date()
        except ValueError:
            continue
    raise ValueError(f"Unrecognized date format: {value!r}")


def to_tally_date(d: date) -> str:
    """Format a `date` as Tally's expected YYYYMMDD string."""
    return d.strftime("%Y%m%d")


def financial_year(d: date) -> str:
    """Return the Indian financial year for a date as e.g. '2024-25'.

    FY runs April 1 to March 31. A date in Jan-Mar belongs to the FY that
    started the previous April.
    """
    start = d.year if d.month >= 4 else d.year - 1
    end_short = (start + 1) % 100
    return f"{start}-{end_short:02d}"


_XML_ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
}


def escape_xml(value: str) -> str:
    """XML-escape ampersand, angle brackets, and quotes for inline text content."""
    out = []
    for ch in value:
        out.append(_XML_ESCAPES.get(ch, ch))
    return "".join(out)
