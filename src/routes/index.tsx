import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator, FileUp, Languages, Lock, PlugZap, ScanText, ShieldCheck } from "lucide-react";
import type { ReactElement } from "react";

import { SeverityBadge } from "@/components/severity-badge";
import { Button } from "@/components/ui/button";
import { RMG_EXPORT_BUNDLE } from "@/lib/audit/fixtures/rmg-export";

const DESCRIPTION =
  "AuditDock cross-checks Letters of Credit, invoices, packing lists and bills of lading in English and Bangla, and flags every discrepancy before the bank does.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AuditDock — Catch LC discrepancies before your bank does" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "AuditDock — Catch LC discrepancies before your bank does" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const PREVIEW_IDS: ReadonlySet<string> = new Set([
  "rmg-hs-code",
  "rmg-late-shipment",
  "rmg-quantity-tolerance",
  "rmg-beneficiary",
  "rmg-amount",
]);

const FIGURES = [
  {
    value: "65–80%",
    label: "of documentary credit presentations are refused on first submission under UCP 600.",
  },
  {
    value: "$60–$150+",
    label: "in bank fees for a single discrepancy, plus payment delays and port demurrage.",
  },
  {
    value: "< 15 s",
    label: "to a verified result with AuditDock, before anything reaches the bank.",
  },
];

const STEPS = [
  {
    icon: FileUp,
    title: "Upload",
    text: "Drop 2–4 related trade PDFs or scans, in English or Bangla.",
  },
  {
    icon: ScanText,
    title: "Private extraction",
    text: "Clean PDFs are read directly. Scans are read by our own model inside our own servers.",
  },
  {
    icon: Calculator,
    title: "Deterministic rule engine",
    text: "Fixed rules check amounts, dates, tolerances and HS codes. No AI does the arithmetic.",
  },
  {
    icon: ShieldCheck,
    title: "Audit and export",
    text: "See each discrepancy side by side with fix steps, then export a CSV or PDF report.",
  },
];

const REASONS = [
  {
    icon: Lock,
    title: "Privacy-first",
    text: "Your prices stay off public AI tools. Documents are deleted automatically after one hour.",
  },
  {
    icon: Calculator,
    title: "Zero AI arithmetic",
    text: "Every verdict comes from compiled rules for UCP 600 and Bangladesh Bank requirements.",
  },
  {
    icon: Languages,
    title: "Bangla and English",
    text: "Reads bilingual challans and invoices, and explains each fix in both languages.",
  },
  {
    icon: PlugZap,
    title: "No ERP lock-in",
    text: "Sits in front of your bank submission or Tally, QuickBooks and Xero. Nothing to install.",
  },
];

const AUDIENCES = [
  { title: "RMG exporters", text: "Check every LC bundle before it goes to the negotiating bank." },
  { title: "Buying houses", text: "Screen supplier documents for many factories in one place." },
  { title: "SME importers", text: "Match supplier invoices against POs and delivery challans." },
  { title: "C&F agents", text: "Confirm HS codes and quantities before customs filing." },
];

function ResultsPreview(): ReactElement {
  const rows = RMG_EXPORT_BUNDLE.findings.filter((finding) => PREVIEW_IDS.has(finding.id));
  return (
    <div className="rounded-md border border-border bg-card shadow-[0_24px_48px_-28px_var(--ink)]">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <p className="truncate font-mono text-xs text-muted-foreground">
          {RMG_EXPORT_BUNDLE.reference}
        </p>
        <p className="shrink-0 text-xs font-medium text-critical">Not ready for submission</p>
      </div>
      <ul className="divide-y divide-border">
        {rows.map((finding) => (
          <li
            key={finding.id}
            className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 px-4 py-2.5"
          >
            <SeverityBadge severity={finding.severity} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{finding.title}</p>
              <p className="truncate font-mono text-xs text-muted-foreground">
                {finding.left.value} · {finding.right.value}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LandingPage(): ReactElement {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-24">
        <div>
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            Trade document exception workbench
          </p>
          <h1 className="mt-4 text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl">
            Catch the discrepancy before your bank does.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            AuditDock cross-checks your LC, invoice, packing list and bill of lading — in English
            and বাংলা — and tells you exactly what to fix before you present.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/workbench" search={{ bundle: "rmg" }}>
                Try a sample audit
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>
        </div>
        <ResultsPreview />
      </section>

      <section aria-label="The problem in numbers" className="border-y border-border bg-ink">
        <dl className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
          {FIGURES.map((figure) => (
            <div key={figure.value}>
              <dd className="font-mono text-4xl font-semibold text-ink-foreground">
                {figure.value}
              </dd>
              <dt className="mt-2 text-sm text-ink-muted">{figure.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="text-3xl font-semibold">How it works</h2>
        <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-4">
              <p className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                Step {index + 1}
                <step.icon className="size-4 text-primary" aria-hidden="true" />
              </p>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="text-3xl font-semibold text-balance">
            Built for trade teams that cannot afford a mistake
          </h2>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <li key={reason.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <reason.icon className="mt-1 size-5 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">{reason.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-semibold">Who it is for</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((audience) => (
              <li key={audience.title} className="bg-card p-5">
                <h3 className="font-semibold">{audience.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{audience.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-accent">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="font-mono text-xs tracking-widest text-accent-foreground uppercase">
              UN SDG Target 8.2
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-balance">
              Higher productivity for a labour-intensive export sector
            </h2>
          </div>
          <ul className="grid gap-6 text-sm sm:grid-cols-3">
            <li>
              <p className="font-mono text-2xl font-semibold">&gt; 85%</p>
              <p className="mt-1 text-accent-foreground">less manual audit time per shipment</p>
            </li>
            <li>
              <p className="font-mono text-2xl font-semibold">$60–$150+</p>
              <p className="mt-1 text-accent-foreground">
                in discrepancy fees prevented per shipment
              </p>
            </li>
            <li>
              <p className="font-mono text-2xl font-semibold">Faster</p>
              <p className="mt-1 text-accent-foreground">export cash flow for SMEs</p>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
