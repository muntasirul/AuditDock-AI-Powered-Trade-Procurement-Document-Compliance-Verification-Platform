import type { Finding, TradeBundle, TradeDocument } from "./types";

const HEADER: ReadonlyArray<string> = [
  "Bundle",
  "Reference",
  "Finding ID",
  "Severity",
  "Check",
  "Rule",
  "Document A",
  "Value A",
  "Document B",
  "Value B",
  "Fix steps (English)",
  "Fix steps (Bangla)",
];

// Quotes a cell when it holds a comma, a quote or a line break, doubling the quotes inside it.
export function escapeCsvCell(cell: string): string {
  if (/[",\n\r]/u.test(cell)) {
    return `"${cell.replaceAll('"', '""')}"`;
  }
  return cell;
}

function documentKind(documents: ReadonlyArray<TradeDocument>, documentId: string): string {
  return documents.find((item) => item.id === documentId)?.kind ?? documentId;
}

function findingRow(bundle: TradeBundle, finding: Finding): ReadonlyArray<string> {
  return [
    bundle.name,
    bundle.reference,
    finding.id,
    finding.severity.toUpperCase(),
    finding.title,
    finding.rule,
    documentKind(bundle.documents, finding.left.documentId),
    finding.left.value,
    documentKind(bundle.documents, finding.right.documentId),
    finding.right.value,
    finding.fix.en.join(" | "),
    finding.fix.bn.join(" | "),
  ];
}

// One header row and one row per finding, joined with CRLF as spreadsheet importers expect.
export function buildFindingsCsv(bundle: TradeBundle): string {
  const rows = [HEADER, ...bundle.findings.map((finding) => findingRow(bundle, finding))];
  return rows.map((row) => row.map((cell) => escapeCsvCell(cell)).join(",")).join("\r\n");
}
