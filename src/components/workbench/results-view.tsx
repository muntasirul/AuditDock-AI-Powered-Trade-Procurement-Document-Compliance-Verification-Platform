import { Download, FileSpreadsheet, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import { useChat } from "@/components/chat/chat-context";
import { SeverityBadge, SeverityIcon } from "@/components/severity-badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { buildFindingsCsv } from "@/lib/audit/csv";
import { downloadBlob } from "@/lib/audit/download";
import {
  formatAmountAtRisk,
  sortBySeverity,
  summarizeFindings,
  VERDICT_LABEL,
} from "@/lib/audit/summary";
import type { Verdict } from "@/lib/audit/summary";
import type { FixLanguage, Severity, TradeBundle } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

import { FindingDetail } from "./finding-detail";

export type SeverityFilter = "all" | Severity;

const FILTERS: ReadonlyArray<{ readonly id: SeverityFilter; readonly label: string }> = [
  { id: "all", label: "All" },
  { id: "critical", label: "Critical" },
  { id: "warning", label: "Warning" },
  { id: "pass", label: "Pass" },
];

const VERDICT_SEVERITY: Readonly<Record<Verdict, Severity>> = {
  blocked: "critical",
  review: "warning",
  ready: "pass",
};

type PdfBuilder = (bundle: TradeBundle) => Blob;

// Loads the PDF builder ahead of the click, so the download starts while the click still counts as a user action.
function usePdfBuilder(): PdfBuilder | undefined {
  const [builder, setBuilder] = useState<PdfBuilder | undefined>();

  useEffect(() => {
    let isCurrent = true;
    const load = async (): Promise<void> => {
      const pdfModule = await import("@/lib/audit/pdf");
      if (isCurrent) {
        setBuilder(() => pdfModule.buildAuditReportPdf);
      }
    };
    void load();
    return (): void => {
      isCurrent = false;
    };
  }, []);

  return builder;
}

interface ResultsViewProps {
  readonly bundle: TradeBundle;
  readonly findingId: string;
  readonly filter: SeverityFilter;
  readonly onSelectFinding: (findingId: string) => void;
  readonly onFilter: (filter: SeverityFilter) => void;
  readonly onRestart: () => void;
}

export function ResultsView({
  bundle,
  findingId,
  filter,
  onSelectFinding,
  onFilter,
  onRestart,
}: ResultsViewProps): ReactElement {
  const isMobile = useIsMobile();
  const chat = useChat();
  const pdfBuilder = usePdfBuilder();
  const [language, setLanguage] = useState<FixLanguage>("en");

  const summary = summarizeFindings(bundle.findings);
  const counts: Readonly<Record<SeverityFilter, number>> = {
    all: summary.total,
    critical: summary.critical,
    warning: summary.warning,
    pass: summary.pass,
  };
  const ordered = sortBySeverity(bundle.findings);
  const visible = filter === "all" ? ordered : ordered.filter((item) => item.severity === filter);
  const chosen = visible.find((item) => item.id === findingId);
  const selected = chosen ?? visible[0];
  const fileStem = `auditdock-${bundle.id}`;

  return (
    <div className="flex flex-col gap-6">
      <section
        aria-label="Audit summary"
        className="flex flex-col gap-5 rounded-md bg-ink p-5 text-ink-foreground"
      >
        <div className="min-w-0">
          <p className="text-xs tracking-wider text-ink-muted uppercase">{bundle.reference}</p>
          <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold">
            <span
              className={cn(
                "size-2.5 shrink-0 rounded-full",
                { critical: "bg-critical", warning: "bg-warning", pass: "bg-pass" }[
                  VERDICT_SEVERITY[summary.verdict]
                ],
              )}
              aria-hidden="true"
            />
            {VERDICT_LABEL[summary.verdict]}
          </h2>
          <p className="mt-1 truncate text-sm text-ink-muted">{bundle.name}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 border-t border-ink-muted/30 pt-4 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,2fr)_minmax(0,1fr)]">
          {[
            { label: "Critical", value: String(summary.critical) },
            { label: "Warning", value: String(summary.warning) },
            { label: "Pass", value: String(summary.pass) },
            { label: bundle.riskLabel, value: formatAmountAtRisk(bundle, summary.amountAtRisk) },
            { label: "Time taken", value: `${bundle.secondsTaken.toFixed(1)} s` },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-ink-muted">{item.label}</dt>
              <dd className="font-mono text-xl font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter findings" className="flex flex-wrap gap-1">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              className={cn(
                "rounded-md border px-3 py-1.5 text-sm transition-colors",
                filter === option.id
                  ? "border-ink bg-ink text-ink-foreground"
                  : "border-input text-muted-foreground hover:text-foreground",
              )}
              onClick={() => {
                onFilter(option.id);
              }}
            >
              {option.label} <span className="font-mono text-xs">{counts[option.id]}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              const csv = new Blob(["\uFEFF", buildFindingsCsv(bundle)], {
                type: "text/csv;charset=utf-8",
              });
              downloadBlob(csv, `${fileStem}-findings.csv`);
            }}
          >
            <FileSpreadsheet className="size-4" aria-hidden="true" />
            Export Tally/ERP CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={pdfBuilder === undefined}
            onClick={() => {
              if (pdfBuilder !== undefined) {
                downloadBlob(pdfBuilder(bundle), `${fileStem}-audit-report.pdf`);
              }
            }}
          >
            <Download className="size-4" aria-hidden="true" />
            Download Audit Report PDF
          </Button>
          <Button type="button" size="sm" onClick={onRestart}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Start new audit
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ul
          aria-label="Findings"
          className="divide-y divide-border self-start border-y border-border"
        >
          {visible.map((item) => {
            const isSelected = isMobile ? item.id === chosen?.id : item.id === selected?.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  className={cn(
                    "grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-3 border-l-2 border-transparent px-3 py-3 text-left transition-colors hover:bg-muted",
                    isSelected ? "border-primary bg-accent hover:bg-accent" : "",
                  )}
                  onClick={() => {
                    onSelectFinding(item.id);
                  }}
                >
                  <SeverityIcon severity={item.severity} className="mt-0.5" />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{item.title}</span>
                    <span className="mt-0.5 block truncate font-mono text-xs text-muted-foreground">
                      {item.rule}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          {selected === undefined ? (
            <p className="text-sm text-muted-foreground">No findings in this group.</p>
          ) : (
            <FindingDetail
              bundle={bundle}
              finding={selected}
              language={language}
              onLanguageChange={setLanguage}
            />
          )}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-muted-foreground md:hidden">No findings in this group.</p>
      ) : null}

      <Sheet
        open={isMobile && chosen !== undefined && !chat.isOpen}
        onOpenChange={(open) => {
          if (!open) {
            onSelectFinding("");
          }
        }}
      >
        <SheetContent side="bottom" className="max-h-[85dvh] overflow-y-auto">
          <SheetTitle className="sr-only">Finding details</SheetTitle>
          <SheetDescription className="sr-only">
            The values compared and the steps to fix this finding.
          </SheetDescription>
          {chosen === undefined ? null : (
            <FindingDetail
              bundle={bundle}
              finding={chosen}
              language={language}
              onLanguageChange={setLanguage}
            />
          )}
        </SheetContent>
      </Sheet>

      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <SeverityBadge severity="pass" />
        Sample data for demonstration. Every verdict is produced by fixed rules, not by an AI model.
      </p>
    </div>
  );
}
