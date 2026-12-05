# AuditDock — AI-Powered Trade & Procurement Document Compliance Verification Platform

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Event: Aethermind 2026](https://img.shields.io/badge/Aethermind-2026-purple.svg)
![Track: Industry & Enterprise Automation](https://img.shields.io/badge/Track-Industry%20%26%20Enterprise%20Automation-green.svg)
![UN SDG: Target 8.2](https://img.shields.io/badge/UN%20SDG-Target%208.2-red.svg)

> **Aethermind 2026 National Innovation Challenge** — Hosted by BRAC University Computer Club (BUCC)  
> **Team Name:** `NSU_TriAudit` *(3 Undergraduate CSE Members — North South University)*  
> **GitHub Repository:** https://github.com/muntasirul/AuditDock-AI-Powered-Trade-Procurement-Document-Compliance-Verification-Platform  
> **Live Round 1 Prototype:** `[https://your-mockup-url.pages.dev]`  
> **Pitch Deck (Lean Canvas PDF):** `[https://drive.google.com/...]`  
> **3-Minute Video Pitch:** `[https://youtu.be/...]`

---

> ### ⚠️ Aethermind 2026 Rule Compliance Notice (Section 5.3)
> This public repository was created on or after **November 25, 2026**. In strict compliance with Aethermind 2026 rules, **this repository currently contains ONLY the Round 1 static frontend UI mockup (`index.html`) and project documentation**. Zero backend logic, model training scripts, database schemas, or API integrations will be committed prior to **December 11, 2026 at 12:00 PM**.

---

## 1. Project Overview

### The Problem
Export-oriented RMG factories, buying houses, SME importers, and Clearing & Forwarding (C&F) agents in Bangladesh—and trade/procurement teams globally—still cross-check critical trade bundles (**Letters of Credit [LCs], Purchase Orders, Commercial Invoices, Packing Lists, and Bills of Lading**) manually across scanned Bangla/English PDFs and Excel spreadsheets.

* **65%–80%** of documentary credit presentations fail bank compliance checks on first submission under **UCP 600** strict compliance rules.
* A single mismatched HS code, expired shipment date, or quantity discrepancy triggers **$60–$150+ in bank discrepancy fees**, multi-week payment delays, port demurrage, and forced invoice discounts.
* Enterprise trade-finance platforms are too expensive for SMEs, while public third-party LLM chat tools hallucinate arithmetic and expose confidential commercial pricing to external servers.

### Our Solution: AuditDock
**AuditDock** is a **privacy-first, zero-hardware B2B Document Exception Workbench** that sits in front of bank submission or existing accounting software (Tally, QuickBooks, Xero)—delivering verified results in under 15 seconds with zero ERP lock-in.

1. **Upload:** Drag and drop 2–4 related trade PDFs/scans (English & Bangla).
2. **Self-Hosted Fine-Tuned Extraction (Privacy-First):** Clean digital PDFs take a $0 native text fast-path; scanned/bilingual documents are parsed inside our own VPC by a **QLoRA fine-tuned `PaddleOCR-VL-1.6` (0.9B)** model—with an optional, opt-in cloud API fallback router only for low-confidence (<85%) edge cases.
3. **Compiled Deterministic Rule Engine (Core Moat):** A compiled **Go or Rust** compliance engine executes fixed-point decimal math, UCP 600 Art. 14(d)/18/30 rules, ±10% qualifier tolerances, 21-day presentation timelines, and Bangladesh Bank 2026 8-digit HS code rules with zero LLM math.
4. **Actionable Audit UI & Export:** Highlights discrepancies side by side (`CRITICAL`, `WARNING`, `PASS`) with English/Bangla fix steps and exports **Tally/ERP CSV** and **Audit Compliance PDFs** client-side.

### UN SDG Alignment — Target 8.2
* **Target 8.2:** *Achieve higher levels of economic productivity through diversification, technological upgrading and innovation, including through a focus on high-value added and labour-intensive sectors.*
* **Measurable Impact Metrics:** >85% reduction in manual audit time per shipment, $60–$150+ bank discrepancy fees prevented per shipment, and accelerated SME export cash flow.

---

## 2. Tech Stack

### Phase A — Round 1 Static Frontend Mockup (Current Repo Contents)
* **Frontend:** Single-file static HTML5 + Tailwind CSS + Lucide Icons (`index.html`)
* **Data Layer:** Hardcoded realistic Bangladesh RMG Export & Bilingual Bangla-English procurement fixtures
* **Hosting:** Cloudflare Pages (`*.pages.dev`)

### Phase B — Round 3 Full Working Product (To Be Built Dec 11 – Dec 20, 2026)
| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Web App** | **Next.js 16 (React 19, TypeScript) + Tailwind CSS v4 + shadcn/ui** | Responsive workbench UI, SSE live progress, side-by-side PDF diff viewer |
| **Core API & Rule Engine** | **Go (`Echo`/`Fiber` + `shopspring/decimal`)** *or* **Rust (`Axum` + `Tokio` + `rust_decimal`)** | High-throughput API + compiled deterministic UCP 600 & Bangladesh Bank 2026 rule engine (zero LLM math) |
| **Self-Hosted AI Worker** | **Fine-Tuned `PaddleOCR-VL-1.6` (0.9B, Apache 2.0)** via **FastAPI + vLLM/ONNX** | Primary bilingual (English/Bangla) document extraction inside our VPC (~$0.003–$0.01/bundle) |
| **Optional Fallback Router** | **OpenAI-Compatible Router** *(Opt-in: Google Gemini 4 Argon / DeepSeek V4.1 Flash / Qwen3.6-Flash / Mistral OCR)* | Escalation path strictly for <85% confidence illegible scans or complex non-standard clauses |
| **Database, Queue & Storage** | **PostgreSQL 17 + Valkey + Cloudflare R2 (1-hr Auto-Delete TTL)** | Multi-tenant RBAC, immutable audit logs, async job queue, and zero-retention temporary PDF storage |
| **Client-Side Exports** | **SheetJS (`xlsx`) + `jsPDF`** | Zero-server-cost Excel/Tally CSV and Audit Compliance PDF generation |

---

## 3. Prototype Instructions (Round 1 Static Mockup)

### Option 1: View Live Deployed Prototype (Recommended)
1. Open **`[https://your-mockup-url.pages.dev]`** in any modern browser.
2. Click **"Load Sample RMG Export Bundle"** or **"Load Bilingual Local Procurement Bundle"**.
3. Click **"Run Compliance Audit"** to watch the 4-stage pipeline, inspect side-by-side discrepancies, toggle **English / বাংলা** fix instructions, and test **Export Tally/ERP CSV** and **Audit Report PDF**.

### Option 2: Run Locally
```bash
git clone https://github.com/muntasirul/AuditDock-AI-Powered-Trade-Procurement-Document-Compliance-Verification-Platform.git
cd AuditDock-AI-Powered-Trade-Procurement-Document-Compliance-Verification-Platform
npx serve .
# Or simply open index.html directly in your browser
```

---

## 4. AI, Model & Open-Source Library Disclosures (Section 7.2)

In accordance with **Section 7.2 of the Aethermind 2026 Rulebook**, all AI models, optional APIs, and open-source libraries are transparently disclosed below:

### Not a Basic AI Wrapper
AuditDock runs a **self-hosted, fine-tuned 0.9B document VLM** for bilingual perception while executing 100% of arithmetic, date windows, tolerance checks, and UCP 600 compliance verdicts inside a **compiled Rust/Go deterministic rule engine**.

| Category | Tool / Model / Library | Usage Scope | Phase Used |
| :--- | :--- | :--- | :--- |
| **Primary Self-Hosted AI Model** | **PaddleOCR-VL-1.6 (0.9B, Apache 2.0)** — QLoRA fine-tuned on English/Bangla trade bundles | Primary extraction of LCs, Invoices, Packing Lists, POs, and Bangla Challans | Planned (Round 3 Build: Dec 11–20) |
| **Optional Cloud API Fallback** | **Gemini 4 Argon / DeepSeek V4.1 Flash / Qwen3.6-Flash / Mistral OCR** (via opt-in router) | Low-confidence (<85%) damaged scan or complex clause escalation only | Planned (Round 3 Build — Optional) |
| **AI Coding Assistants** | **GitHub Copilot / Cursor / Google Gemini** | Boilerplate scaffolding, type definitions, and unit-test generation (all code reviewed and committed individually by team members) | Round 1 & Round 3 |
| **Frontend & Export Libraries** | **Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Lucide, SheetJS, jsPDF** | Workbench UI, responsive layout, client-side CSV/PDF generation | Round 1 & Round 3 |
| **Backend & Infra** | **Go (`Echo`/`Fiber`) or Rust (`Axum`), PostgreSQL 17, Valkey, Cloudflare R2 & Pages, FastAPI, vLLM/ONNX** | Core API, deterministic rule engine, async queue, edge hosting | Round 1 (Hosting) & Round 3 (Full Stack) |

---

## 5. Team — `NSU_TriAudit` (North South University)

| Member | ID & Program | Contact | Primary Role |
| :--- | :--- | :--- | :--- |
| **N. M. Muntasirul Haque** *(Team Leader)* | `2122102042` • CSE, NSU (STEM) | `muntasirul.haque@northsouth.edu` • `01778879556` | QLoRA Model Fine-Tuning (`PaddleOCR-VL-1.6`), FastAPI/vLLM Inference & Fallback Router |
| **Md. Minhajul Islam** | `2211022042` • CSE, NSU (STEM) | `minhajul.islam123@northsouth.edu` • `01738566629` | Go/Rust Core API, Compiled Deterministic UCP 600 Rule Engine, PostgreSQL 17 & Cloudflare R2 |
| **Azmain Iqtidar Arnob** | `2211786042` • CSE, NSU (STEM) | `azmain.arnob@northsouth.edu` • `01645104762` | Next.js 16 + Tailwind v4 UI/UX, Dhaka Trade Discovery, Business Model & SDG 8.2 Metrics |

---

## 6. License

Open-sourced under the **MIT License** — see [`LICENSE`](./LICENSE). All team members retain 100% ownership of the product and code created.
