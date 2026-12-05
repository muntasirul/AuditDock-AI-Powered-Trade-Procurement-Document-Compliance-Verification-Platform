import type { Finding, Severity, TradeBundle } from "./types";

export interface AuditSummary {
  readonly critical: number;
  readonly warning: number;
  readonly pass: number;
  readonly total: number;
  readonly amountAtRisk: number;
  readonly verdict: Verdict;
}

export type Verdict = "blocked" | "review" | "ready";

export const VERDICT_LABEL: Readonly<Record<Verdict, string>> = {
  blocked: "Not ready for submission",
  review: "Review before submission",
  ready: "Ready for submission",
};

function countBySeverity(findings: ReadonlyArray<Finding>, severity: Severity): number {
  return findings.filter((finding) => finding.severity === severity).length;
}

// One critical finding blocks the bundle; warnings alone ask for a review.
function verdictFor(critical: number, warning: number): Verdict {
  if (critical > 0) {
    return "blocked";
  }
  if (warning > 0) {
    return "review";
  }
  return "ready";
}

export function summarizeFindings(findings: ReadonlyArray<Finding>): AuditSummary {
  const critical = countBySeverity(findings, "critical");
  const warning = countBySeverity(findings, "warning");
  const pass = countBySeverity(findings, "pass");
  const amountAtRisk = findings
    .filter((finding) => finding.severity !== "pass")
    .reduce((sum, finding) => sum + finding.amountAtRisk, 0);

  return {
    critical,
    warning,
    pass,
    total: findings.length,
    amountAtRisk,
    verdict: verdictFor(critical, warning),
  };
}

export function formatAmountAtRisk(bundle: TradeBundle, amount: number): string {
  const formatted = new Intl.NumberFormat("en-US").format(amount);
  return bundle.riskCurrency === "USD" ? `$${formatted}` : `BDT ${formatted}`;
}

const SEVERITY_ORDER: Readonly<Record<Severity, number>> = { critical: 0, warning: 1, pass: 2 };

export function sortBySeverity(findings: ReadonlyArray<Finding>): ReadonlyArray<Finding> {
  return findings.toSorted(
    (first, second) => SEVERITY_ORDER[first.severity] - SEVERITY_ORDER[second.severity],
  );
}
