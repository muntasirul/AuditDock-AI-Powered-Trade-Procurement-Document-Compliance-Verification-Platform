import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { SeverityBadge } from "@/components/severity-badge";
import { PAST_AUDITS } from "@/lib/audit/history";
import { VERDICT_LABEL } from "@/lib/audit/summary";
import type { Verdict } from "@/lib/audit/summary";
import type { Severity } from "@/lib/audit/types";

const DESCRIPTION =
  "A log of past trade document audits with their verdicts and discrepancy counts.";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Audit history — AuditDock" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Audit history — AuditDock" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

const VERDICT_SEVERITY: Readonly<Record<Verdict, Severity>> = {
  blocked: "critical",
  review: "warning",
  ready: "pass",
};

function HistoryPage(): ReactElement {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Audit history</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Sample log of past audits. The two sample bundles can be opened in full; older rows keep
        their summary only.
      </p>
      <div className="mt-8 overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="border-b border-border bg-muted text-xs tracking-wider text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Date
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Bundle
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Docs
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Verdict
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Critical
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Warning
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                <span className="sr-only">Open</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {PAST_AUDITS.map((audit) => (
              <tr key={audit.id}>
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">{audit.date}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{audit.bundleName}</p>
                  <p className="text-xs text-muted-foreground">
                    {audit.counterparty} · {audit.id}
                  </p>
                </td>
                <td className="px-4 py-3 font-mono">{audit.documents}</td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <SeverityBadge severity={VERDICT_SEVERITY[audit.verdict]} />
                    {VERDICT_LABEL[audit.verdict]}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono">{audit.critical}</td>
                <td className="px-4 py-3 font-mono">{audit.warning}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  {audit.bundleId === undefined ? (
                    <span className="text-xs text-muted-foreground">Summary only</span>
                  ) : (
                    <Link
                      to="/workbench"
                      search={{ bundle: audit.bundleId, view: "results" }}
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      View results
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
