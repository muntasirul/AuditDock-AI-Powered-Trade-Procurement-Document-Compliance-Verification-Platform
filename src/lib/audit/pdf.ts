import { jsPDF as PdfDocument } from "jspdf";
import { autoTable } from "jspdf-autotable";

import { formatAmountAtRisk, sortBySeverity, summarizeFindings, VERDICT_LABEL } from "./summary";
import type { FindingSide, TradeBundle } from "./types";

const MARGIN = 14;
const INK: [number, number, number] = [27, 36, 64];

function sideText(side: FindingSide): string {
  return `${side.label}: ${side.latinValue ?? side.value}`;
}

// Builds the audit report as a PDF in the browser.
//
// The report is English only: the built-in PDF font has no Bangla glyphs.
export function buildAuditReportPdf(bundle: TradeBundle): Blob {
  const summary = summarizeFindings(bundle.findings);
  const pdf = new PdfDocument({ unit: "mm", format: "a4" });

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(...INK);
  pdf.text("AuditDock - Audit Compliance Report", MARGIN, 18);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  const lines = [
    `Bundle: ${bundle.name} (${bundle.reference})`,
    `Buyer: ${bundle.buyer}`,
    `Seller: ${bundle.seller}`,
    `Audited on: ${bundle.auditedOn}`,
    `Verdict: ${VERDICT_LABEL[summary.verdict]}`,
    `Findings: ${summary.critical} critical, ${summary.warning} warning, ${summary.pass} pass`,
    `${bundle.riskLabel}: ${formatAmountAtRisk(bundle, summary.amountAtRisk)}`,
  ];
  pdf.text(lines, MARGIN, 26);

  autoTable(pdf, {
    startY: 64,
    margin: { left: MARGIN, right: MARGIN },
    head: [["Severity", "Check", "Rule", "Values compared", "Fix steps"]],
    body: sortBySeverity(bundle.findings).map((finding) => [
      finding.severity.toUpperCase(),
      finding.title,
      finding.rule,
      `${sideText(finding.left)}\n${sideText(finding.right)}`,
      finding.fix.en.map((step, index) => `${index + 1}. ${step}`).join("\n"),
    ]),
    styles: { fontSize: 7.5, cellPadding: 1.8, valign: "top", overflow: "linebreak" },
    headStyles: { fillColor: INK, textColor: 255 },
    columnStyles: {
      0: { cellWidth: 18, fontStyle: "bold" },
      1: { cellWidth: 30 },
      2: { cellWidth: 30 },
      3: { cellWidth: 48 },
    },
  });

  pdf.setFontSize(8);
  pdf.setTextColor(110);
  pdf.text(
    "Sample data for demonstration. Verdicts come from the deterministic rule engine, not from an AI model.",
    MARGIN,
    pdf.internal.pageSize.getHeight() - 8,
  );

  return pdf.output("blob");
}
