import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import type { ReactElement } from "react";
import { z } from "zod";

import { AuditProgress } from "@/components/workbench/audit-progress";
import { ResultsView } from "@/components/workbench/results-view";
import type { SeverityFilter } from "@/components/workbench/results-view";
import { UploadPanel } from "@/components/workbench/upload-panel";
import { findBundle } from "@/lib/audit/bundles";

// A search value that is not text (a number, a list) counts as not set instead of failing the page.
const searchText = z
  .string()
  .or(z.json().transform(() => ""))
  .optional();

const searchSchema = z.object({
  bundle: searchText,
  view: searchText,
  finding: searchText,
  severity: searchText,
});

export const Route = createFileRoute("/workbench")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Workbench — AuditDock" },
      {
        name: "description",
        content:
          "Load a trade document bundle, run a compliance audit and review every discrepancy side by side with fix steps in English and Bangla.",
      },
      { property: "og:title", content: "Workbench — AuditDock" },
      {
        property: "og:description",
        content:
          "Run a trade document compliance audit and review discrepancies side by side with fix steps.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkbenchPage,
});

function toFilter(severity: string | undefined): SeverityFilter {
  if (severity === "critical" || severity === "warning" || severity === "pass") {
    return severity;
  }
  return "all";
}

function WorkbenchPage(): ReactElement {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [isRunning, setRunning] = useState(false);
  const [ownFiles, setOwnFiles] = useState<ReadonlyArray<string>>([]);
  const bundle = findBundle(search.bundle ?? "");
  const bundleId = bundle?.id ?? "";

  const showResults = useCallback((): void => {
    setRunning(false);
    void navigate({ search: { bundle: bundleId, view: "results" } });
  }, [bundleId, navigate]);

  if (bundle !== undefined && isRunning) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <AuditProgress bundle={bundle} onDone={showResults} />
      </main>
    );
  }

  if (bundle !== undefined && search.view === "results") {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="sr-only">Audit results</h1>
        <ResultsView
          bundle={bundle}
          findingId={search.finding ?? ""}
          filter={toFilter(search.severity)}
          onSelectFinding={(finding) => {
            void navigate({ search: (prev) => ({ ...prev, finding }), replace: true });
          }}
          onFilter={(severity) => {
            void navigate({
              search: (prev) => ({ ...prev, severity, finding: "" }),
              replace: true,
            });
          }}
          onRestart={() => {
            setOwnFiles([]);
            void navigate({ search: {} });
          }}
        />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Workbench</h1>
      <p className="mt-2 mb-8 max-w-2xl text-muted-foreground">
        Add a bundle of related trade documents and run the audit. Every value is cross-checked
        between documents before anything goes to the bank.
      </p>
      <UploadPanel
        bundle={bundle}
        ownFiles={ownFiles}
        onPickSample={(sampleId) => {
          setOwnFiles([]);
          void navigate({ search: { bundle: sampleId } });
        }}
        onAddFiles={(names) => {
          setOwnFiles(names);
          void navigate({ search: {} });
        }}
        onClear={() => {
          setOwnFiles([]);
          void navigate({ search: {} });
        }}
        onRun={() => {
          setRunning(true);
        }}
      />
    </main>
  );
}
