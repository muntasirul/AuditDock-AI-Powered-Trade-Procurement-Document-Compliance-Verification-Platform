import { Check, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactElement } from "react";

import { summarizeFindings } from "@/lib/audit/summary";
import type { TradeBundle, TradeDocument } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

const LINE_INTERVAL_MS = 380;
const CONFIDENCE_FLOOR = 85;
const RULES_SHOWN = 5;

interface Stage {
  readonly title: string;
  readonly lines: ReadonlyArray<string>;
}

function extractionLine(item: TradeDocument): string {
  if (item.extraction === "native") {
    return `${item.kind}: clean digital PDF — native text fast-path, ${item.confidence}%`;
  }
  if (item.confidence < CONFIDENCE_FLOOR) {
    return `${item.kind}: self-hosted model, ${item.confidence}% — below ${CONFIDENCE_FLOOR}%, flagged for a manual check (cloud fallback is opt-in and was not used)`;
  }
  return `${item.kind}: scanned — self-hosted model, ${item.confidence}% confidence`;
}

function buildStages(bundle: TradeBundle): ReadonlyArray<Stage> {
  const summary = summarizeFindings(bundle.findings);
  return [
    {
      title: "Document intake and type detection",
      lines: bundle.documents.map((item) => `${item.fileName} → ${item.kind} (${item.language})`),
    },
    {
      title: "Private extraction",
      lines: bundle.documents.map((item) => extractionLine(item)),
    },
    {
      title: "Deterministic rule engine",
      lines: bundle.findings.slice(0, RULES_SHOWN).map((finding) => `Checked: ${finding.rule}`),
    },
    {
      title: "Verdict and report",
      lines: [
        `${summary.total} checks run: ${summary.critical} critical, ${summary.warning} warning, ${summary.pass} pass`,
        "Report ready",
      ],
    },
  ];
}

interface AuditProgressProps {
  readonly bundle: TradeBundle;
  readonly onDone: () => void;
}

// Plays the four audit stages for a sample bundle, then calls `onDone`.
export function AuditProgress({ bundle, onDone }: AuditProgressProps): ReactElement {
  const stages = useMemo(() => buildStages(bundle), [bundle]);
  const totalLines = stages.reduce((sum, stage) => sum + stage.lines.length, 0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setShown((count) => count + 1);
    }, LINE_INTERVAL_MS);
    return (): void => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (shown > totalLines) {
      onDone();
    }
  }, [onDone, shown, totalLines]);

  let offset = 0;
  const rows = stages.map((stage) => {
    const visible = Math.max(0, Math.min(stage.lines.length, shown - offset));
    offset += stage.lines.length;
    return { stage, visible };
  });

  return (
    <section aria-labelledby="progress-heading" className="mx-auto max-w-3xl">
      <h2 id="progress-heading" className="text-lg font-semibold">
        Auditing {bundle.name}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground" role="status">
        {Math.min(shown, totalLines)} of {totalLines} steps complete
      </p>
      <ol className="mt-6 flex flex-col gap-5">
        {rows.map(({ stage, visible }, index) => {
          const isDone = visible === stage.lines.length;
          const isActive = visible > 0 && !isDone;
          return (
            <li key={stage.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border font-mono text-xs",
                  isDone ? "border-pass bg-pass text-status-foreground" : "border-input",
                  isActive ? "border-primary text-primary" : "",
                )}
              >
                {isDone ? <Check className="size-4" aria-hidden="true" /> : null}
                {isActive ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
                {isDone || isActive ? null : index + 1}
              </span>
              <div className="min-w-0">
                <p
                  className={cn("pt-0.5 font-medium", visible === 0 ? "text-muted-foreground" : "")}
                >
                  {stage.title}
                </p>
                <ul className="mt-1 flex flex-col gap-0.5">
                  {stage.lines.slice(0, visible).map((line) => (
                    <li
                      key={line}
                      className="animate-log-line font-mono text-xs break-words text-muted-foreground"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
