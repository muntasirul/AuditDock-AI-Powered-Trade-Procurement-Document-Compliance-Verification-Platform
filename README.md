# AuditDock — AI-Powered Trade & Procurement Document Compliance Verification Platform

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Event: Aethermind 2026](https://img.shields.io/badge/Aethermind-2026-purple.svg)
![Track: Industry & Enterprise Automation](https://img.shields.io/badge/Track-Industry%20%26%20Enterprise%20Automation-green.svg)
![UN SDG: Target 8.2](https://img.shields.io/badge/UN%20SDG-Target%208.2-red.svg)

> **Aethermind 2026 National Innovation Challenge** — Hosted by BRAC University Computer Club (BUCC)  
> **Team Name:** `NSU_TriAudit` *(3 Undergraduate CSE Members — North South University)*  
> **Repository:** https://github.com/muntasirul/AuditDock-AI-Powered-Trade-Procurement-Document-Compliance-Verification-Platform  
> **Live Round 1 Prototype:** https://context-to-interface-plan.lovable.app/  
> **Pitch Deck (Lean Canvas PDF):** https://drive.google.com/file/d/1gMiRKzypU-QTtp1uTs-bICLkSPtm91OU/view?usp=sharing
> **3-Minute Video Pitch:** https://youtu.be/v9jyGXOnobM

---

> ### ⚠️ Aethermind 2026 Rule Compliance Notice (Section 5.3)
> This public repository was created on or after **November 25, 2026**. In strict compliance with Aethermind 2026 rules, **this repository currently contains ONLY the Round 1 static frontend UI mockup and project documentation**. Zero backend logic, database schemas, model training scripts, or API integrations will be committed prior to **December 11, 2026 at 12:00 PM**.

---

## 1. Project Overview

### The Problem
Export-oriented RMG factories, buying houses, SME importers, and Clearing & Forwarding (C&F) agents in Bangladesh—and trade/procurement teams globally—still cross-check critical trade bundles (**Letters of Credit [LCs], Purchase Orders, Commercial Invoices, Packing Lists, and Bills of Lading**) manually across scanned English and Bangla PDFs and Excel spreadsheets.

* **65%–80%** of documentary credit presentations fail strict **UCP 600** bank compliance checks on first submission.
* A single mismatched 8-digit HS code, expired shipment date, or quantity error triggers **$60–$150+ in bank discrepancy fees**, 2–3 weeks of frozen export cash flow, port demurrage, and forced buyer discounts.
* Enterprise trade suites are prohibitively expensive and require months of ERP integration, while raw third-party LLM chat wrappers leak confidential financial data and hallucinate arithmetic.

### Our Solution: AuditDock
**AuditDock** is a **privacy-first, zero-hardware B2B Document Exception Workbench** that sits in front of bank submission or existing ERP/accounting software (Tally, QuickBooks, Xero) with zero third-party ERP integration required in V1.

1. **Upload Bundle:** Drag and drop 2–4 related trade PDFs or scans (English and Bangla).
2. **Self-Hosted Fine-Tuned AI Extraction:** Born-digital PDFs parse natively with zero GPU cost; scanned/Bangla documents are parsed by a self-hosted fine-tuned **PaddleOCR-VL-1.6 (0.9B)** vision-language model into strict structured JSON—keeping sensitive trade documents private.
3. **Compiled Deterministic Compliance Engine (Core Moat):** Pure compiled **Rust / Go** code executes all fixed-point financial math, **UCP 600** cross-document rules (Art. 14d, Art. 18, ±10% qualifier tolerances, 21-day presentation deadlines), and **Bangladesh Bank 2026** 8-digit HS code checks with zero LLM math guesswork.
4. **Actionable Exception UI & Export:** Displays discrepancies ranked `CRITICAL`, `WARNING`, and `PASS` with estimated fee risk, plain-English/বাংলা (Bangla) fix instructions, and browser-side export to **Tally/ERP CSV** and a bank-ready **Audit Compliance PDF**.

### UN SDG Alignment — Target 8.2
* **Target 8.2:** *Achieve higher levels of economic productivity through diversification, technological upgrading and innovation, including through a focus on high-value-added and labour-intensive sectors.*
* **Measurable KPIs:** >85% reduction in manual shipment audit time, $60–$150+ saved per prevented bank discrepancy, faster SME export payment cycles, and reduced paper waste.

---

## 2. Architecture & Tech Stack

### Phase A — Round 1 Static Frontend Prototype (Current Submission)
* **Live Prototype:** https://context-to-interface-plan.lovable.app/
* **Stack:** React, TypeScript, Tailwind CSS, Lucide Icons, static JSON sample bundles (no backend, database, or live AI calls).

### Phase B — Round 3 Production Architecture (To Be Built Dec 11 – Dec 20, 2026)
| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Frontend Web App** | **Next.js 16 (React 19, TypeScript) + Tailwind CSS v4 + shadcn/ui + TanStack Query** | High-speed workbench UI, side-by-side PDF diff viewer, and SSR SEO landing pages |
| **Core Backend & Rule Engine** | **Go (`Echo`/`Fiber` + `pgx`/`sqlc`)** or **Rust (`Axum` + `Tokio` + `rust_decimal`)** | High-throughput API, fixed-point financial arithmetic, and compiled deterministic UCP 600 / Bangladesh Bank rule engine |
| **Primary AI Inference (Self-Hosted)** | **Fine-Tuned PaddleOCR-VL-1.6 (0.9B, Apache 2.0)** via **Python (`FastAPI` + `vLLM` / `ONNX Runtime`)** | Privacy-first bilingual English/Bangla OCR & structured field/table extraction with confidence scoring |
| **Optional Escalation API Router** | **OpenAI-Compatible Fallback Router** *(Opt-In for <85% Confidence Edge Cases)* | Routes severely damaged scans or complex LC clauses to **Google Gemini 4 Argon**, **DeepSeek V4.1 Flash**, **Qwen3.6-Flash**, or **Mistral OCR** |
| **Database, Queue & Storage** | **PostgreSQL 17 + Valkey (Redis OSS) / NATS + Cloudflare R2** | Multi-tenant RBAC, audit logs, async job orchestration, and encrypted 1-hour auto-expiring PDF storage (zero-retention privacy) |
| **Client-Side Exports** | **`pdf.js`, SheetJS (`xlsx`), `jsPDF`** | Born-digital PDF fast path and zero-server-cost Tally/ERP CSV & Audit PDF exports |

---

## 3. Prototype Instructions (Round 1)

1. Open the live Round 1 static UI prototype at **https://context-to-interface-plan.lovable.app/**.
2. Select or load a sample trade document bundle (**RMG Export LC + Commercial Invoice + Packing List** or bilingual procurement bundle).
3. Run the simulated 4-stage compliance audit to inspect flagged discrepancies (`CRITICAL`, `WARNING`, `PASS`), toggle between **English and বাংলা (Bangla)** remediation instructions, and preview the **Tally/ERP CSV** and **Audit Compliance PDF** exports.

---

## 4. AI Tools, Video Generation, Coding Assistants & Library Disclosures (Section 7.2)

In full compliance with **Section 7.2 of the Aethermind 2026 Official Rulebook**, all AI video/media tools, AI coding and prototyping assistants, planned ML models, external APIs, and open-source libraries are transparently disclosed below.

### Not a Basic AI Wrapper
AuditDock strictly separates **document perception** from **financial and legal verification**. AI models only extract structured fields from unstructured English/Bangla scans. Every calculation, tolerance threshold, date check, and UCP 600 compliance verdict runs inside our custom compiled **deterministic Rust/Go rule engine**.

### A. Video-Making, Audio & Visual AI Tools (Pitch Video & Slides)
| Tool / Model | Provider | Exact Usage Scope | Disclosure / Labeling Compliance |
| :--- | :--- | :--- | :--- |
| **Google Gemini Video (Veo)** | Google | Generating animated presentation video clips, visual transitions, and AI voiceover/audio cues for the 3-minute Round 1 YouTube pitch video | All AI-generated video clips carry an on-screen disclosure label/watermark and Google SynthID watermark per Section 7.2 |
| **Google Gemini (Text & Slide Drafting)** | Google | Structuring the 3-minute pitch script, scene prompts, and 7-slide Lean Canvas pitch deck copy | Human-edited and verified by team members |
| **Canva / Video Editor** *(edit if applicable)* | Canva / CapCut | Final slide layout, screen-recording stitching, and audio sync for the live prototype walkthrough | Standard design & editing software |

### B. AI Assistant Coding & UI Prototyping Tools
| Tool | Provider | Exact Usage Scope | Human Oversight & Commit Policy |
| :--- | :--- | :--- | :--- |
| **Lovable** | Lovable (`lovable.app`) | Rapid AI-assisted generation and deployment of the Round 1 static frontend UI prototype (`https://context-to-interface-plan.lovable.app/`) | Static UI mockup only (zero backend/AI logic); reviewed and validated by the team |
| **Google Gemini** | Google | System architecture planning, prompt engineering templates, `README.md` documentation drafting, and code review guidance | All decisions and outputs verified by the team |
| **GitHub Copilot** | GitHub / Microsoft | Inline IDE autocomplete, boilerplate scaffolding, and deterministic unit-test drafting | All code reviewed, modified, and pushed individually from each member's GitHub account |
| **Cursor** | Anysphere | AI-assisted IDE refactoring, TypeScript/Go/Rust type scaffolding, and debugging during development | All logic verified and committed individually by team members |

### C. Core Product AI Models & Optional External APIs (Planned for Round 3: Dec 11–20)
| Model / API | License / Access | Role in AuditDock | Phase Used |
| :--- | :--- | :--- | :--- |
| **PaddleOCR-VL-1.6 (0.9B)** *(Base Model for Fine-Tuning)* | Apache 2.0 (Self-Hosted) | Primary bilingual (English/Bangla) trade document OCR and structured extraction fine-tuned via QLoRA | Planned (Round 3 Build) |
| **Google Gemini 4 Argon / Gemini API** *(Optional Fallback)* | Commercial API (Opt-In) | Escalation fallback only for severely degraded scans or complex multi-document LC clauses (<85% confidence) | Planned (Round 3 Optional) |
| **DeepSeek V4.1 Flash / Qwen3.6-Flash / Mistral OCR** *(Optional Fallback)* | Commercial API (Opt-In) | Cost-optimized fallback routing options via OpenAI-compatible router | Planned (Round 3 Optional) |

### D. Open-Source Frameworks, Libraries & Hosting
* **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, Lucide React
* **Backend & Systems (Round 3):** Go (`Echo`/`Fiber`, `pgx`, `sqlc`, `shopspring/decimal`) or Rust (`Axum`, `Tokio`, `SQLx`, `rust_decimal`), Python (`FastAPI`, `vLLM`, `PEFT`, `ONNX Runtime`)
* **Parsing & Export (Round 3):** Mozilla `pdf.js`, SheetJS (`xlsx`), `jsPDF`
* **Infrastructure:** PostgreSQL 17, Valkey / NATS, Cloudflare Pages & R2

---

## 5. Team — `NSU_TriAudit` (North South University)

| Member | Student ID | Program & University | Primary Role | Email |
| :--- | :--- | :--- | :--- | :--- |
| **N. M. Muntasirul Haque** *(Team Leader)* | `2122102042` | B.Sc. in CSE — North South University (STEM) | AI/ML Fine-Tuning Pipeline, Prompt Guardrails & Team Lead | `muntasirul.haque@northsouth.edu` |
| **Md. Minhajul Islam** | `2211022042` | B.Sc. in CSE — North South University (STEM) | Go/Rust Backend, Deterministic UCP 600 Rule Engine & Database | `minhajul.islam123@northsouth.edu` |
| **Azmain Iqtidar Arnob** | `2211786042` | B.Sc. in CSE — North South University (STEM) | Next.js 16 Frontend UI/UX, Exports, Market Discovery & SDG Impact | `azmain.arnob@northsouth.edu` |

---

## 6. License

This project is open-sourced under the **MIT License** — see the [`LICENSE`](./LICENSE) file for full details. All team members retain 100% ownership of the product and code created.
