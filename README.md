# Tally Automation

A Python CLI that reads GSTR-2B Excel exports from the GST portal and pushes
purchase vouchers into **Tally Prime** via XML-over-HTTP, with reconciliation
logging, idempotent re-runs, and a GSTIN → Tally ledger mapping.

> Status: Day 1 of build (foundation + GSTR-2B parser).

## Quick start

```bash
python -m venv .venv
source .venv/bin/activate           # Windows: .venv\Scripts\activate
pip install -e ".[dev]"

# Day 1 commands available so far:
tally-push parse ./data/samples/gstr2b_sample.xlsx
```

## Project layout

```
.
├── pyproject.toml
├── config.yaml
├── data/
│   ├── samples/        # drop GSTR-2B exports here
│   ├── exports/        # unmapped-GSTIN CSVs, dry-run XML payloads
│   └── logs/
├── src/
│   ├── main.py         # Typer CLI entrypoint (`tally-push`)
│   ├── parser.py       # GSTR-2B Excel  →  list[Invoice]
│   ├── models.py       # Pydantic v2 data models
│   └── utils.py        # GSTIN / date / XML helpers
└── tests/
```

## Roadmap

- **Day 1 (this commit):** project skeleton, models, parser, `tally-push parse`.
- Day 2: Tally HTTP client + voucher XML builder + `test-connection`.
- Day 3: GSTIN ↔ ledger map (SQLite) + import/export.
- Day 4: orchestrator (`tally-push run`), reconciliation log, idempotency.
- Day 5: hardening, retry, structured logs, README ops guide, real-month run.
