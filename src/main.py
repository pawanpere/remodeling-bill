"""Tally Automation CLI entrypoint (`tally-push`).

Day 1 implements only the `parse` command. Day 2+ will add `test-connection`,
`push-one`, `generate-xml`, `run`, ledger management, and reconciliation
commands.
"""

from __future__ import annotations

import logging
from pathlib import Path

import typer
from rich.console import Console
from rich.table import Table

from .parser import ParseReport, parse_gstr2b

app = typer.Typer(
    name="tally-push",
    help="Push GSTR-2B purchase invoices into Tally Prime via XML-over-HTTP.",
    no_args_is_help=True,
    add_completion=False,
)

console = Console()


def _configure_logging(verbose: bool) -> None:
    level = logging.DEBUG if verbose else logging.INFO
    logging.basicConfig(
        level=level,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )


def _render_summary(report: ParseReport, *, max_rows: int) -> None:
    """Render a Rich summary of the parse outcome."""
    summary = Table(title=f"GSTR-2B parse summary — {report.source_path.name}")
    summary.add_column("Metric", style="bold")
    summary.add_column("Value", justify="right")
    summary.add_row("B2B invoices parsed", str(len(report.invoices)))
    summary.add_row("Multi-rate rows folded", str(report.aggregated_rows))
    summary.add_row("Invalid / dropped rows", str(len(report.invalid_rows)))
    summary.add_row("Total invoice value", f"{report.total_invoice_value():,.2f}")
    summary.add_row("Total taxable value", f"{report.total_taxable_value():,.2f}")
    summary.add_row("Total tax (IGST+CGST+SGST+Cess)", f"{report.total_tax():,.2f}")
    console.print(summary)

    if report.skipped_sheets:
        skipped = Table(title="Sheets skipped in v1 (counts approximate)")
        skipped.add_column("Sheet")
        skipped.add_column("Rows", justify="right")
        for name, count in sorted(report.skipped_sheets.items()):
            skipped.add_row(name, str(count))
        console.print(skipped)

    if report.invalid_rows:
        bad = Table(title="Invalid rows", show_header=True)
        bad.add_column("Row", justify="right")
        bad.add_column("Reason")
        for row_no, reason in report.invalid_rows[:20]:
            bad.add_row(str(row_no), reason)
        if len(report.invalid_rows) > 20:
            bad.caption = f"(showing first 20 of {len(report.invalid_rows)})"
        console.print(bad)

    if report.invoices:
        sample = Table(title=f"Invoices (showing {min(max_rows, len(report.invoices))} of {len(report.invoices)})")
        for col in ("Date", "GSTIN", "Invoice No", "Supplier",
                    "Taxable", "IGST", "CGST", "SGST", "Total"):
            sample.add_column(col, overflow="fold")
        for inv in report.invoices[:max_rows]:
            supplier = inv.supplier_trade_name or inv.supplier_legal_name or ""
            sample.add_row(
                inv.invoice_date.isoformat(),
                inv.gstin_supplier,
                inv.invoice_no,
                supplier[:30],
                f"{inv.taxable_value:,.2f}",
                f"{inv.igst:,.2f}",
                f"{inv.cgst:,.2f}",
                f"{inv.sgst:,.2f}",
                f"{inv.invoice_value:,.2f}",
            )
        console.print(sample)


@app.command("parse")
def parse_cmd(
    xlsx: Path = typer.Argument(
        ...,
        exists=True,
        file_okay=True,
        dir_okay=False,
        readable=True,
        help="Path to a GSTR-2B Excel export.",
    ),
    json_out: bool = typer.Option(
        False, "--json", help="Emit the full invoice list as JSON to stdout."
    ),
    max_rows: int = typer.Option(
        20, "--max-rows", min=1, help="Number of invoice rows to display in the table view."
    ),
    verbose: bool = typer.Option(False, "--verbose", "-v", help="Verbose logging."),
) -> None:
    """Parse a GSTR-2B Excel file and print invoices + a summary count by sheet."""
    _configure_logging(verbose)

    try:
        report = parse_gstr2b(xlsx)
    except FileNotFoundError as exc:
        console.print(f"[red]File not found:[/red] {exc}")
        raise typer.Exit(code=2) from exc
    except ValueError as exc:
        console.print(f"[red]Parse error:[/red] {exc}")
        raise typer.Exit(code=1) from exc

    if json_out:
        import json
        payload = [inv.model_dump(mode="json") for inv in report.invoices]
        console.print_json(json.dumps(payload))
        return

    _render_summary(report, max_rows=max_rows)


if __name__ == "__main__":
    app()
