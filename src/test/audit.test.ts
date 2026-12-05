import { describe, expect, it } from "vitest";

import { findBundle, SAMPLE_BUNDLES } from "@/lib/audit/bundles";
import { buildFindingsCsv, escapeCsvCell } from "@/lib/audit/csv";
import { PAST_AUDITS } from "@/lib/audit/history";
import { summarizeFindings } from "@/lib/audit/summary";
import type { Finding, Severity } from "@/lib/audit/types";

function finding(severity: Severity, amountAtRisk: number): Finding {
  const side = { documentId: "doc", label: "Field", value: "1", snippet: "1" };
  return {
    id: `${severity}-${amountAtRisk}`,
    severity,
    title: "Check",
    rule: "Rule",
    explanation: "Why",
    left: side,
    right: side,
    fix: { en: ["Fix"], bn: ["ঠিক করুন"] },
    amountAtRisk,
  };
}

describe("audit verdict", () => {
  it("blocks submission when any finding is critical", () => {
    const summary = summarizeFindings([finding("critical", 150), finding("pass", 0)]);

    expect(summary.verdict).toBe("blocked");
  });

  it("asks for a review when there are warnings but nothing critical", () => {
    const summary = summarizeFindings([finding("warning", 60), finding("pass", 0)]);

    expect(summary.verdict).toBe("review");
  });

  it("is ready when every check passes", () => {
    const summary = summarizeFindings([finding("pass", 0), finding("pass", 0)]);

    expect(summary.verdict).toBe("ready");
  });
});

describe("audit summary", () => {
  it("counts findings per severity and adds up the money at risk", () => {
    const summary = summarizeFindings([
      finding("critical", 150),
      finding("critical", 120),
      finding("warning", 60),
      finding("pass", 0),
    ]);

    expect(summary).toMatchObject({
      critical: 2,
      warning: 1,
      pass: 1,
      total: 4,
      amountAtRisk: 330,
    });
  });

  it("keeps the history rows in step with the sample bundles they open", () => {
    for (const audit of PAST_AUDITS) {
      const bundle = audit.bundleId === undefined ? undefined : findBundle(audit.bundleId);
      if (bundle !== undefined) {
        const summary = summarizeFindings(bundle.findings);
        expect(audit).toMatchObject({
          critical: summary.critical,
          warning: summary.warning,
          verdict: summary.verdict,
          documents: bundle.documents.length,
        });
      }
    }
  });
});

describe("findings CSV", () => {
  it("quotes cells that hold commas, quotes or line breaks", () => {
    expect(escapeCsvCell("25,680 PCS")).toBe('"25,680 PCS"');
    expect(escapeCsvCell('the "about" clause')).toBe('"the ""about"" clause"');
    expect(escapeCsvCell("USD 4.25")).toBe("USD 4.25");
  });

  it("writes one header row and one row per finding", () => {
    for (const bundle of SAMPLE_BUNDLES) {
      const rows = buildFindingsCsv(bundle).split("\r\n");

      expect(rows).toHaveLength(bundle.findings.length + 1);
      expect(rows[0]).toContain("Severity");
    }
  });
});
