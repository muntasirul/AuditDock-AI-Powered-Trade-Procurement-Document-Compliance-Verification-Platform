# AuditDock — AI-Powered Trade & Procurement Document Compliance Verification Platform

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Event: Aethermind 2026](https://img.shields.io/badge/Aethermind-2026-purple.svg)
![Track: Industry & Enterprise Automation](https://img.shields.io/badge/Track-Industry%20%26%20Enterprise%20Automation-green.svg)
![UN SDG: Target 8.2](https://img.shields.io/badge/UN%20SDG-Target%208.2-red.svg)

> **Aethermind 2026 National Innovation Challenge** — Hosted by BRAC University Computer Club (BUCC)  
> **Team Name:** `[NSU_TriAudit]` *(3 Undergraduate Members — North South University)*  
> **Live Round 1 Prototype:** `[https://your-mockup-url.pages.dev]`  
> **Pitch Deck (Lean Canvas PDF):** `[https://drive.google.com/...]`  
> **3-Minute Video Pitch:** `[https://youtu.be/...]`

---

> ### ⚠️ Aethermind 2026 Rule Compliance Notice (Section 5.3)
> This public repository was created on or after **November 25, 2026**. In strict compliance with Aethermind 2026 rules, **this repository currently contains ONLY the Round 1 static frontend UI mockup and project documentation**. Zero backend logic, database schemas, API integrations, or AI/ML implementations will be committed prior to **December 11, 2026 at 12:00 PM**.

---

## 1. Project Overview

### The Problem
Export-oriented RMG factories, buying houses, SME importers, and Clearing & Forwarding (C&F) agents in Bangladesh—and small trade/procurement teams globally—still cross-check critical trade bundles (**Letters of Credit [LCs], Purchase Orders, Commercial Invoices, Packing Lists, and Bills of Lading**) manually across scanned Bangla/English PDFs and Excel spreadsheets.

* **65%–80%** of documentary credit presentations fail bank compliance checks on first submission under **UCP 600** strict compliance rules.
* A single mismatched HS code, expired shipment date, or quantity discrepancy triggers **$60–$150+ in bank discrepancy fees**, multi-week payment delays, port demurrage, and forced invoice discounts.
* Enterprise trade-finance platforms are too expensive and complex for SMEs, while raw LLM chat tools hallucinate arithmetic and cannot reliably enforce deterministic trade regulations.

### Our Solution: AuditDock
**AuditDock** is a **zero-hardware, single-player B2B Document Exception Workbench** that sits in front of a company's bank submission or existing accounting software (Tally, QuickBooks, Xero)—requiring zero complex ERP integrations in V1.

1. **Upload:** Drag and drop 2–4 related trade PDFs/scans (English and Bangla).
2. **Schema-Locked AI Extraction:** Vision-AI extracts structured fields (line items, quantities, HS codes, Incoterms, dates, totals) into strict, Zod-validated JSON—never trusting the LLM to perform math.
3. **Deterministic Compliance Rule Engine (Core Moat):** Pure TypeScript code verifies line-item arithmetic, cross-document consistency (UCP 600 Art. 14d & 18), tolerance thresholds, 21-day presentation timelines, and Bangladesh Bank 8-digit HS code requirements.
4. **Actionable Audit UI & Export:** Highlights discrepancies side by side by severity (`CRITICAL`, `WARNING`, `PASS`) with estimated fee risk, plain-English/Bangla fix steps, and one-click export to **Tally/ERP-ready Excel/CSV** and an **Audit Compliance PDF**.

### UN SDG Alignment — Target 8.2
* **Target 8.2:** *Achieve higher levels of economic productivity through diversification, technological upgrading and innovation, including through a focus on high-value added and labour-intensive sectors.*
* **Measurable Impact Metrics:** Hours saved per shipment audit, percentage reduction in manual clerical errors, bank discrepancy fees prevented per SME exporter, and faster export payment turnaround.

### Sustainable SaaS Business Model
* **Free Trial (PLG Hook):** 10 document-set audits ($0 / 0 BDT, no credit card) to prove ROI in under 60 seconds.
* **Starter (Solo):** 3,500–5,500 BDT/mo (BD) | $29–$49/mo (Global) — up to 150 documents/month.
* **Growth (Team):** 15,000–25,000 BDT/mo (BD) | $149–$299/mo (Global) — up to 1,000 documents/month, 5 seats, custom rule packs.
* **Go-To-Market:** Direct B2B adoption across Dhaka's buying houses, RMG offices, and C&F agents (Months 1–3 via bKash/Bank Transfer invoicing), followed by global self-serve expansion to freight forwarders and procurement teams via Merchant-of-Record checkout (Months 4–6).

---

## 2. Tech Stack

### Phase A — Round 1 Static Frontend Mockup (Current Repo Contents)
* **Framework & Styling:** Next.js 16 (Static Export) / React + TypeScript + Tailwind CSS *(or pure HTML5/Tailwind CSS)*
* **Icons & UI Components:** Lucide Icons
* **Data Layer:** Hardcoded, realistic sample JSON fixtures (Bangladesh RMG Letter of Credit vs. Commercial Invoice vs. Packing List with pre-built discrepancy scenarios)
* **Hosting:** Cloudflare Pages (`*.pages.dev`)

### Phase B — Round 3 Full Working Product (To Be Built Dec 11 – Dec 20, 2026)
| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend & Edge API** | **Next.js 16 (TypeScript) + Cloudflare Pages & Workers** | Responsive workbench UI and serverless API endpoints |
| **Database, Auth & Storage** | **Supabase (Postgres, Auth, Storage)** | User auth, rule-pack presets, JSON audit logs, and auto-expiring temporary file storage (zero-retention privacy) |
| **AI Extraction & Semantics** | **Google Gemini API (`gemini-3.5-flash-lite` & `gemini-3.8-flash`)** | Multimodal bilingual (English/Bangla) PDF/scan field extraction and ISBP 821 semantic goods-description comparison |
| **Deterministic Rule Engine** | **Custom TypeScript Engine + Zod** | Strict schema validation, arithmetic verification, UCP 600 / ISBP 821 / Bangladesh Bank compliance checks (zero LLM math) |
| **Client-Side Fast Path & Export** | **`pdf.js`, SheetJS (`xlsx`), `jsPDF`** | Browser-side digital text parsing and zero-server-cost Excel/CSV & PDF audit report generation |

---

## 3. Prototype Instructions (Round 1 Static Mockup)

### Option 1: View Live Deployed Prototype (Recommended)
1. Open **`[https://your-mockup-url.pages.dev]`** in any modern desktop or mobile browser.
2. Click **"Load Sample RMG Export Bundle"** (pre-loaded with a simulated Letter of Credit, Commercial Invoice, and Packing List).
3. Click **"Run Compliance Audit"** to preview the core user flow:
   * Inspect flagged discrepancies (`CRITICAL` quantity mismatch, `CRITICAL` expired shipment date, `WARNING` missing 8-digit HS code).
   * Toggle between **Side-by-Side Document View** and **Actionable Fix Checklist (English / Bangla)**.
   * Preview the **Export Audit PDF / ERP CSV** workflow.

### Option 2: Run Locally
```bash
# 1. Clone the repository
git clone [https://github.com/](https://github.com/)[your-username]/[your-repo-name].git
cd [your-repo-name]

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
