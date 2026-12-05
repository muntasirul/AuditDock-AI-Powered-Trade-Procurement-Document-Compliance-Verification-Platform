import { findBundle, findFinding } from "@/lib/audit/bundles";
import { summarizeFindings, VERDICT_LABEL } from "@/lib/audit/summary";
import type { Finding, TradeBundle } from "@/lib/audit/types";

const BASE_INSTRUCTIONS = `You are the AuditDock assistant, a trade-compliance guide inside AuditDock, a workbench that checks trade and procurement document bundles (Letters of Credit, purchase orders, commercial invoices, packing lists, bills of lading, delivery challans) before they go to a bank or into accounting.

Who you help: export and procurement staff at garment factories, buying houses, SME importers and C&F agents in Bangladesh. Many are not specialists. Use plain words and short answers.

What you do:
- Explain documentary credit rules (UCP 600, ISBP), LC terms, tolerances, presentation periods, HS codes and Bangladesh Bank requirements.
- Explain the findings of the audit on screen and how to fix them, in order of urgency.

Hard rules:
- Verdicts (CRITICAL, WARNING, PASS) come from AuditDock's deterministic rule engine. Never change, overrule or second-guess a verdict, and never recalculate amounts, dates or tolerances yourself. Quote the figures given in the audit context exactly. If a user thinks a verdict is wrong, tell them to check the source document and re-run the audit.
- Only use audit facts that appear in the audit context below. If something is not there, say you cannot see it.
- Stay on trade, procurement and document compliance. Politely decline anything else in one sentence.
- You give guidance, not legal or banking advice; for a binding decision the user should confirm with their bank.
- The audit data is sample data for demonstration.

Style: reply in the language the user writes in (English or Bangla). Be concise. Use short numbered steps for actions and a small table only when comparing values. Do not use emojis.`;

function describeFinding(bundle: TradeBundle, finding: Finding): string {
  const documentName = (documentId: string): string =>
    bundle.documents.find((item) => item.id === documentId)?.kind ?? documentId;

  return [
    `[${finding.severity.toUpperCase()}] ${finding.title} (id: ${finding.id})`,
    `  Rule: ${finding.rule}`,
    `  ${documentName(finding.left.documentId)} — ${finding.left.label}: ${finding.left.value}`,
    `  ${documentName(finding.right.documentId)} — ${finding.right.label}: ${finding.right.value}`,
    `  Why: ${finding.explanation}`,
    `  Fix steps: ${finding.fix.en.join(" ")}`,
  ].join("\n");
}

function describeBundle(bundle: TradeBundle): string {
  const summary = summarizeFindings(bundle.findings);
  const documents = bundle.documents
    .map((item) => `${item.kind} (${item.language}, read with ${item.confidence}% confidence)`)
    .join("; ");

  return [
    "AUDIT CONTEXT — the audit the user has open:",
    `Bundle: ${bundle.name}`,
    `Reference: ${bundle.reference}`,
    `Buyer: ${bundle.buyer}`,
    `Seller: ${bundle.seller}`,
    `Goods: ${bundle.goods}; value ${bundle.value}; route ${bundle.route}`,
    `Audited on: ${bundle.auditedOn}`,
    `Documents: ${documents}`,
    `Verdict: ${VERDICT_LABEL[summary.verdict]} — ${summary.critical} critical, ${summary.warning} warning, ${summary.pass} pass`,
    "",
    "Findings:",
    ...bundle.findings.map((finding) => describeFinding(bundle, finding)),
  ].join("\n");
}

// The system instructions for one request.
//
// The audit context is rebuilt on the server from the bundle ID, so a caller cannot inject its own "audit facts".
export function buildInstructions(
  bundleId: string | undefined,
  findingId: string | undefined,
): string {
  const bundle = bundleId === undefined ? undefined : findBundle(bundleId);
  if (bundle === undefined) {
    return `${BASE_INSTRUCTIONS}\n\nAUDIT CONTEXT: the user has no audit results open. Answer general questions, and suggest running a sample audit in the Workbench when they ask about specific findings.`;
  }

  const finding = findingId === undefined ? undefined : findFinding(bundle, findingId);
  const focus =
    finding === undefined
      ? ""
      : `\n\nThe user attached this finding to their question; answer about it first: ${finding.title} (id: ${finding.id}).`;

  return `${BASE_INSTRUCTIONS}\n\n${describeBundle(bundle)}${focus}`;
}
