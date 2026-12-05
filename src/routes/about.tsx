import { createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

const DESCRIPTION =
  "Meet team NSU_TriAudit and see the technology, AI models and open-source libraries behind AuditDock.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AuditDock" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "About — AuditDock" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const TEAM = [
  {
    name: "N. M. Muntasirul Haque",
    tag: "Team Leader",
    role: "Model fine-tuning (PaddleOCR-VL-1.6), inference service and fallback router",
  },
  {
    name: "Md. Minhajul Islam",
    tag: "CSE, NSU",
    role: "Core API, compiled UCP 600 rule engine, database and document storage",
  },
  {
    name: "Azmain Iqtidar Arnob",
    tag: "CSE, NSU",
    role: "Interface design, Dhaka trade discovery, business model and SDG 8.2 metrics",
  },
];

const STACK = [
  {
    layer: "Web app",
    technology: "React 19, TypeScript, Tailwind CSS v4, shadcn/ui",
    purpose: "Workbench, live audit progress, side-by-side discrepancy review",
  },
  {
    layer: "Core API and rule engine",
    technology: "Go (Echo/Fiber + shopspring/decimal) or Rust (Axum + rust_decimal)",
    purpose: "Compiled UCP 600 and Bangladesh Bank 2026 rules with fixed-point arithmetic",
  },
  {
    layer: "Self-hosted AI worker",
    technology: "Fine-tuned PaddleOCR-VL-1.6 (0.9B) via FastAPI + vLLM/ONNX",
    purpose: "Bilingual document extraction inside our own servers",
  },
  {
    layer: "Optional fallback router",
    technology: "Opt-in cloud models for scans read below 85% confidence",
    purpose: "Escalation for illegible scans and non-standard clauses only",
  },
  {
    layer: "Database, queue and storage",
    technology: "PostgreSQL 17, Valkey, Cloudflare R2 with one-hour auto-delete",
    purpose: "Audit logs, job queue and temporary document storage",
  },
  {
    layer: "Exports",
    technology: "CSV and PDF generated in the browser",
    purpose: "Tally/ERP import files and audit compliance reports",
  },
];

const DISCLOSURES = [
  {
    category: "Primary self-hosted AI model",
    tool: "PaddleOCR-VL-1.6 (0.9B, Apache 2.0), QLoRA fine-tuned on English/Bangla trade bundles",
    scope: "Extraction of LCs, invoices, packing lists, POs and Bangla challans",
    phase: "Planned — Round 3 build",
  },
  {
    category: "Optional cloud fallback",
    tool: "Gemini, DeepSeek, Qwen or Mistral OCR through an opt-in router",
    scope: "Damaged scans or complex clauses read below 85% confidence",
    phase: "Planned — Round 3 build, optional",
  },
  {
    category: "In-app assistant",
    tool: "OpenAI GPT-6 Astra through the Lovable AI Gateway",
    scope: "Explains findings and trade rules in chat; never sets or changes a verdict",
    phase: "This prototype",
  },
  {
    category: "AI coding assistants",
    tool: "GitHub Copilot, Cursor, Google Gemini, Lovable",
    scope: "Scaffolding, type definitions and tests, reviewed by team members",
    phase: "Round 1 and Round 3",
  },
  {
    category: "Interface and export libraries",
    tool: "React, Tailwind CSS, shadcn/ui, Lucide, jsPDF",
    scope: "Workbench interface and browser-side CSV/PDF files",
    phase: "Round 1 and Round 3",
  },
];

const CELL = "px-4 py-3 align-top";
const HEAD_CELL = "px-4 py-2.5 font-medium";

function AboutPage(): ReactElement {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-10">
      <header>
        <h1 className="text-3xl font-semibold">About AuditDock</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          A privacy-first document exception workbench for trade and procurement teams, built by
          three Computer Science undergraduates at North South University.
        </p>
      </header>

      <section
        aria-labelledby="wrapper-heading"
        className="rounded-md bg-ink p-6 text-ink-foreground"
      >
        <h2 id="wrapper-heading" className="text-xl font-semibold">
          Not a basic AI wrapper
        </h2>
        <div className="mt-4 grid gap-6 text-sm sm:grid-cols-2">
          <p>
            <span className="block font-mono text-xs tracking-wider text-ink-muted uppercase">
              Reading
            </span>
            A small, self-hosted and fine-tuned document model reads English and Bangla scans. That
            is the only job the model has.
          </p>
          <p>
            <span className="block font-mono text-xs tracking-wider text-ink-muted uppercase">
              Deciding
            </span>
            All arithmetic, date windows, tolerance checks and UCP 600 verdicts run inside a
            compiled, deterministic rule engine. No language model does the maths.
          </p>
        </div>
      </section>

      <section aria-labelledby="team-heading">
        <h2 id="team-heading" className="text-xl font-semibold">
          Team NSU_TriAudit
        </h2>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {TEAM.map((member) => (
            <li key={member.name} className="bg-card p-5">
              <p className="font-mono text-xs text-primary">{member.tag}</p>
              <h3 className="mt-1 font-semibold">{member.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading" className="text-xl font-semibold">
          Planned technology
        </h2>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-border bg-muted text-xs tracking-wider text-muted-foreground uppercase">
              <tr>
                <th scope="col" className={HEAD_CELL}>
                  Layer
                </th>
                <th scope="col" className={HEAD_CELL}>
                  Technology
                </th>
                <th scope="col" className={HEAD_CELL}>
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {STACK.map((row) => (
                <tr key={row.layer}>
                  <th scope="row" className={`${CELL} font-medium`}>
                    {row.layer}
                  </th>
                  <td className={`${CELL} font-mono text-xs`}>{row.technology}</td>
                  <td className={`${CELL} text-muted-foreground`}>{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="disclosure-heading">
        <h2 id="disclosure-heading" className="text-xl font-semibold">
          AI, model and open-source disclosures
        </h2>
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="border-b border-border bg-muted text-xs tracking-wider text-muted-foreground uppercase">
              <tr>
                <th scope="col" className={HEAD_CELL}>
                  Category
                </th>
                <th scope="col" className={HEAD_CELL}>
                  Tool or model
                </th>
                <th scope="col" className={HEAD_CELL}>
                  Used for
                </th>
                <th scope="col" className={HEAD_CELL}>
                  Phase
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {DISCLOSURES.map((row) => (
                <tr key={row.category}>
                  <th scope="row" className={`${CELL} font-medium`}>
                    {row.category}
                  </th>
                  <td className={`${CELL} font-mono text-xs`}>{row.tool}</td>
                  <td className={`${CELL} text-muted-foreground`}>{row.scope}</td>
                  <td className={`${CELL} whitespace-nowrap text-muted-foreground`}>{row.phase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
