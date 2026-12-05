import { MessageCircleQuestion } from "lucide-react";
import type { ReactElement } from "react";

import { useChat } from "@/components/chat/chat-context";
import { SEVERITY_SOFT_CLASS, SeverityBadge } from "@/components/severity-badge";
import { Button } from "@/components/ui/button";
import type { Finding, FindingSide, FixLanguage, Severity, TradeBundle } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

const LANGUAGES: ReadonlyArray<{ readonly id: FixLanguage; readonly label: string }> = [
  { id: "en", label: "English" },
  { id: "bn", label: "বাংলা" },
];

function HighlightedValue({
  side,
  severity,
}: {
  readonly side: FindingSide;
  readonly severity: Severity;
}): ReactElement {
  const start = side.highlight === undefined ? -1 : side.value.indexOf(side.highlight);
  if (side.highlight === undefined || start === -1) {
    return <>{side.value}</>;
  }
  const end = start + side.highlight.length;
  return (
    <>
      {side.value.slice(0, start)}
      <mark className={cn("rounded-xs px-0.5 text-foreground", SEVERITY_SOFT_CLASS[severity])}>
        {side.highlight}
      </mark>
      {side.value.slice(end)}
    </>
  );
}

function SideCard({
  bundle,
  side,
  severity,
}: {
  readonly bundle: TradeBundle;
  readonly side: FindingSide;
  readonly severity: Severity;
}): ReactElement {
  const source = bundle.documents.find((item) => item.id === side.documentId);
  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-md border border-border bg-card p-3">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {source?.kind ?? side.documentId}
      </p>
      <div>
        <p className="text-xs text-muted-foreground">{side.label}</p>
        <p className="font-mono text-base font-semibold break-words">
          <HighlightedValue side={side} severity={severity} />
        </p>
      </div>
      <p className="rounded-sm bg-muted px-2 py-1.5 font-mono text-[0.7rem] leading-relaxed break-words text-muted-foreground">
        {side.snippet}
      </p>
    </div>
  );
}

interface FindingDetailProps {
  readonly bundle: TradeBundle;
  readonly finding: Finding;
  readonly language: FixLanguage;
  readonly onLanguageChange: (language: FixLanguage) => void;
}

export function FindingDetail({
  bundle,
  finding,
  language,
  onLanguageChange,
}: FindingDetailProps): ReactElement {
  const chat = useChat();

  return (
    <article className="flex flex-col gap-5">
      <header className="flex flex-col gap-2">
        <SeverityBadge severity={finding.severity} />
        <h3 className="text-xl font-semibold">{finding.title}</h3>
        <p className="font-mono text-xs text-muted-foreground">Rule: {finding.rule}</p>
        <p className="text-sm leading-relaxed">{finding.explanation}</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <SideCard bundle={bundle} side={finding.left} severity={finding.severity} />
        <SideCard bundle={bundle} side={finding.right} severity={finding.severity} />
      </div>

      <section aria-labelledby="fix-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h4 id="fix-heading" className="text-sm font-semibold">
            Fix steps
          </h4>
          <div
            role="group"
            aria-label="Fix step language"
            className="flex rounded-md border border-input p-0.5"
          >
            {LANGUAGES.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={language === option.id}
                className={cn(
                  "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                  language === option.id
                    ? "bg-ink text-ink-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                onClick={() => {
                  onLanguageChange(option.id);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <ol
          lang={language}
          className={cn(
            "flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-relaxed marker:font-mono marker:text-muted-foreground",
            language === "bn" ? "font-bangla" : "",
          )}
        >
          {finding.fix[language].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            chat.askAboutFinding(finding.id);
          }}
        >
          <MessageCircleQuestion className="size-4" aria-hidden="true" />
          Ask AI about this finding
        </Button>
      </div>
    </article>
  );
}
