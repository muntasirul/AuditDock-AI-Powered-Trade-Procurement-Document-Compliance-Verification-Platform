# AuditDock — User Interface Plan

## Goal

A clickable front-end mockup of the AuditDock Document Exception Workbench, matching the Round 1 scope in the brief: sample trade bundles, a simulated 4-stage audit, side-by-side discrepancy review with English / বাংলা fix steps, working CSV and PDF exports, and an AI chatbot that explains findings and answers trade-compliance questions. Audit data is realistic sample data built into the app; no real document reading or rule engine yet. The chatbot is the one live AI part.

## Screens

```text
/            Landing page
/workbench   Upload -> Run audit -> Results (one flow, three states)
/history     Past audits (sample list)
/about       Team, tech and AI disclosures, SDG 8.2

AI assistant: chat panel available on every screen
```

### 1. Landing page (/)

- Top bar: AuditDock wordmark, links (Workbench, History, About), "Open Workbench" button.
- Opening section: headline on catching LC discrepancies before the bank does, short subline, two buttons ("Try a sample audit", "How it works"), and a preview of a results table with CRITICAL / WARNING / PASS rows.
- Problem strip: three figures from the brief (65–80% first-presentation failures, $60–$150+ fee per discrepancy, verified result in under 15 seconds).
- How it works: four steps (Upload, Private extraction, Deterministic rule engine, Audit and export).
- Why AuditDock: privacy-first (documents auto-deleted after 1 hour), zero LLM math, bilingual Bangla/English, no ERP lock-in.
- Who it is for: RMG exporters, buying houses, SME importers, C&F agents.
- SDG Target 8.2 block with the impact metrics.
- Footer: team name, GitHub link, MIT license.

### 2. Workbench (/workbench)

State A — Upload
- Drag-and-drop area for 2–4 documents (files are listed by name and type only; contents are not read in the mockup).
- Two sample buttons: "Load Sample RMG Export Bundle" and "Load Bilingual Local Procurement Bundle".
- Document slots showing what is loaded: LC, Purchase Order, Commercial Invoice, Packing List, Bill of Lading / Bangla Challan, each with a detected-type tag and language tag (EN / বাংলা).
- "Run Compliance Audit" button, enabled once at least 2 documents are loaded.

State B — Audit running
- Four-stage progress tracker that advances over about 6 seconds:
  1. Document intake and type detection
  2. Extraction (native text fast-path or self-hosted model, with per-document confidence %)
  3. Rule engine (UCP 600 Art. 14(d), 18, 30; ±10% tolerance; 21-day presentation; 8-digit HS code)
  4. Verdict and report
- Live log lines under each stage; a notice when a document falls below 85% confidence and would use the opt-in fallback.

State C — Results
- Summary bar: overall verdict (e.g. "Not ready for bank submission"), counts of CRITICAL / WARNING / PASS, estimated fees avoided, time taken.
- Filter tabs: All, Critical, Warning, Pass.
- Discrepancy list (left) and detail panel (right):

```text
+---------------------------+--------------------------------------+
| Findings                  | Selected finding                     |
| [CRITICAL] HS code        | Rule: Bangladesh Bank 8-digit HS     |
| [CRITICAL] Shipment date  | LC value        | Invoice value      |
| [WARNING]  Quantity +7%   | 6109.10.00      | 6109.1000 (diff)   |
| [PASS]     Beneficiary    | Source snippet  | Source snippet     |
| ...                       | Fix steps   [English | বাংলা]         |
+---------------------------+--------------------------------------+
```

- Detail panel shows the rule reference, the two conflicting values side by side with the differing part highlighted, a mock document snippet for each side, and numbered fix steps with an English / বাংলা toggle.
- Actions: "Export Tally/ERP CSV", "Download Audit Report PDF", "Start new audit".
- On phones, the list and detail stack, and the detail opens as a slide-up panel.

### 3. History (/history)

- Table of sample past audits: date, bundle name, buyer, document count, verdict, findings count.
- Opening a row shows that audit's results in the Workbench results view.

### 4. About (/about)

- Team NSU_TriAudit with the three members and roles.
- Planned technology table and the AI / open-source disclosure table from the brief.
- "Not a basic AI wrapper" explanation: perception by the model, all verdicts by the rule engine.

### 5. AI assistant (chat panel on every screen)

- A round "Ask AuditDock" button fixed at the bottom-right; it opens a chat panel on the right (full screen on phones).
- Answers questions about trade compliance: UCP 600 articles, LC terms, tolerances, presentation periods, HS codes, how to fix a discrepancy.
- Aware of the current audit: on the Workbench results view it knows the loaded bundle and its findings, so it can answer "Why is the HS code critical?" or "What should I fix first?".
- "Ask AI about this finding" button in the finding detail panel opens the chat with that finding already attached.
- Suggested starter questions when the chat is empty, changing with the screen (landing: general questions; results: questions about the current findings).
- Replies appear word by word, with formatted lists and tables, and in the language the person writes in (English or বাংলা).
- Stop button while a reply is being written; "New chat" to clear the conversation.
- A short note under the input: the assistant explains and advises, while verdicts always come from the rule engine; it never recalculates amounts or changes a verdict.
- A clear message if the assistant is unavailable or out of credits, with the typed question kept in the box.
- The conversation lasts while the app is open and is not saved.

## Look and feel

- Direction: a precise, document-office feel — warm paper-white background, deep ink-navy text and panels, a single dock-teal accent for actions.
- Status colours reserved strictly for findings: red (CRITICAL), amber (WARNING), green (PASS).
- Typefaces: a sharp grotesque for headings, a monospaced face for values, codes and amounts, and Noto Sans Bengali for Bangla text.
- Dense but calm tables, thin rules instead of heavy cards, subtle motion only on the audit progress tracker.
- Light theme only for the mockup.

## Sample data

- RMG export bundle: LC, PO, Commercial Invoice, Packing List, Bill of Lading for a knitwear shipment from Gazipur to Hamburg, with about 12 checks including an HS code mismatch, a late shipment date, a quantity over tolerance, and several passes.
- Bilingual procurement bundle: PO, Bangla Challan, Invoice for a local fabric purchase, with about 8 checks including a Bangla/English quantity mismatch and a low-confidence scan.
- All company names, amounts and reference numbers are invented.

## Technical details

- The project is TanStack Start (React 19, Tailwind v4), not Next.js as named in the brief for Round 3; the UI is built on the existing stack with file routes `index.tsx`, `workbench.tsx`, `history.tsx`, `about.tsx`, each with its own `head()` title and description.
- Design tokens (ink, paper, teal accent, critical / warning / pass) defined in `src/styles.css` in oklch; fonts loaded via `<link>` in the root head. shadcn components added as needed (button, tabs, badge, table, progress, sheet).
- Fixtures in `src/lib/fixtures/` as typed data (bundle, documents, findings with `severity`, `rule`, `left`/`right` values, `fix.en`, `fix.bn`).
- Workbench state as a small state machine (`idle | loaded | running | done`) in a hook; the audit run is a timed simulation. Selected bundle, finding and severity filter kept in URL search params.
- Exports run in the browser: CSV built by hand (no extra library), PDF via `jspdf` + `jspdf-autotable`; Bangla text in the PDF needs an embedded Bengali font.
- Small tests for the summary counts and the CSV builder.
- AI assistant: a streaming server route calls the Lovable AI Gateway through `@lovable.dev/ai-gateway` with the workspace default chat model (`openai/gpt-6-astra`, Responses surface). `LOVABLE_API_KEY` is created for the project; prompts and the SDK call stay on the server.
- The route receives the full conversation plus a compact summary of the current bundle and findings (from the fixtures) as context; the system prompt limits the assistant to trade compliance, forbids overriding rule-engine verdicts, and sets reply language to match the user.
- Client: chat state in a hook shared via a provider in the root layout; typed stream events adapted to incremental text; replies rendered with `react-markdown`; `GatewayError` handled with distinct messages for credit and rate-limit cases; abort only on the user's Stop.
- No sign-in or stored data in this phase; Lovable Cloud is not needed.

## Optional ideas

- Sign-in and saved audit history per company.
- Saved chat history per audit.
- Real document reading for clean digital PDFs.
- Dark theme.
- Full Bangla interface, not only fix steps.
