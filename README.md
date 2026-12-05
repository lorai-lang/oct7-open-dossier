**English · [עברית](README.he.md) · [العربية](README.ar.md)**

# Oct 7 Open Dossier — Gaza Border Fortifications & Forensic Observatory

> **Trilingual (`EN` / `HE` / `AR`) open-source forensic engineering, intelligence, and 3D spatial dossier.**  
> 100% static and offline-capable — zero backend servers, zero tracking, zero external runtime dependencies.
>
> **Live Observatory (GitHub Pages):** https://lorai-lang.github.io/oct7-open-dossier/  
> **Repository:** https://github.com/lorai-lang/oct7-open-dossier

---

## 1. Scope & Evidentiary Methodology

**Oct 7 Open Dossier** examines the engineering architecture of the 65 km Gaza perimeter smart barrier (*HaMikhshol* / "Iron Wall" — ~$1.1B, 27 sensor and C4I layers), the sector-by-sector collapse on the morning of October 7, 2023, and the military, judicial, political, censorship, and defense-industry record through 2026 — compiled exclusively from **verifiable open-source primary records** (2025 IDF operational probes, the Nov 2025 Sami Turgeman External Review Panel, the Mar 2025 Shin Bet inquiry, 2025–2026 Israeli High Court of Justice rulings, FOIA disclosures, U.S. Congressional Research Service / NDAA filings, SEC 10-K/20-F & TASE corporate filings, and Hebrew/international investigative journalism).

Every dataset enforces a **dual-verification epistemic model**:
- **Explicit Provenance Classification:** `Official` | `Investigative / OSINT` | `Disputed / Contested` | `Undisclosed / Redacted` | `Structural Counterfactual`.
- **Mandatory Counter-Evidence Pairing (`counter_position`):** Every allegation, anomaly, or investigative lead is rendered side-by-side with official denials, technical counter-constraints, financial audits, or court rulings (e.g., the 100× shekel/agorot correction and ISA/TASE clearance on Oct 2 short-selling, or distinguishing verified judicial rulings such as the May 21, 2025 HCJ dismissal ruling from unproven stand-down claims).
- **Institutional-Technical Focus:** Strictly concentrated on defense engineering, intelligence pipelines, C4I architecture, command accountability, military censorship, and defense/energy economics.

---

## 2. Observatory Architecture

| Module | Contents |
|---|---|
| **Trilingual Interface & Expert UI** | 1:1 structural parity across **English (default LTR)**, **Hebrew (RTL)**, and **Arabic (RTL)** · Dual theme (`Editorial Ink` & `Archival Paper`) · **`Brief` ↔ `Expert`** mode toggle with slide-over **Split Forensic Drawer**, provenance multi-filter rail, and shareable deep-links (`#mode=...&cable=...&lang=...&ui=...`). |
| **01 · Watch 3D Story** | **5 Acts / 18 Scenes** with Cold Open forensic hook, per-scene investigation questions, direct dive actions (`Open Cable`, `Inspect Model`, `Test 3D Counterfactual`), and 2024–2026 accountability/scandals/finance Act 5. |
| **02 · Evidence Graph & Live 3D** | **58-node / 93-link** cross-referenced graph paired with an offline WebGL Three.js 3D perimeter simulation (`Esri + OSM` regional tiles) supporting **3 live scenarios** (`Oct 7 Actual`: 0 holding / 0 contested / 12 breached · `Normal Day 2021`: 5 / 7 / 0 · `2018 High-Alert`: 10 / 2 / 0) and **4 isolated variable toggles** (`V1`, `V3`, `V4`, `V8`). |
| **03 · Research Dossier** | **7 Interactive CAD Models** · 14-variable Counterfactual Lab · 12-sector timeline · **15-officer Commanders Ledger & Turgeman Panel (`10 Green / 10 Orange / 5 Red`)** · **US Primes & Local TASE Defense Ledger** · **Eastern Med Energy & Corridors (`Gaza Marine`, `IMEC`, `OBR4 Zone G`)**. |
| **04 · Leaks & Cables Vault** | **20 documented cables (`CABLE-01`..`CABLE-20`)** — including *Jericho Wall*, *Aman FOIA Letters*, *Site 512 (`W912GB-23-C-0005`)*, *04:00 "Burning Sources" Hold*, *Qatargate*, *BibiLeaks / Bild*, *Ronen Bar HCJ Affidavit & Ruling*, *Haliva Audio & Turgeman Panel*, and *IDF Military Censor FOIA Surge (`3,316 → 7,900 → 5,727`)* — plus **6 Secrecy Layers**, **Political Contradictions Matrix**, and **Verified vs. Debunked Matrix**. |
| **Written Research Dossiers** | **8 complete reference chapters** under [`docs/`](docs/). |

---

## 3. Research Dossiers Index (`docs/`)

1. [`00-methodology-epistemic-and-interpretations.md`](docs/00-methodology-epistemic-and-interpretations.md) — Epistemic methodology, verification tiers, and interpretive frameworks.
2. [`01-march-of-return-vs-oct7-and-full-tech-stack.md`](docs/01-march-of-return-vs-oct7-and-full-tech-stack.md) — 2018–2019 Great March of Return vs. Oct 7 comparative baseline and 5-layer defense technology stack.
3. [`02-fortification-engineering-contractors-and-ndaa.md`](docs/02-fortification-engineering-contractors-and-ndaa.md) — Subterranean/surface barrier engineering, contractors, NDAA funding tilt (`3.6:1` anti-tunnel vs. C-UAS), and Site 512 (`W912GB-23-C-0005`).
4. [`03-pre-oct7-warnings-and-exposed-blueprint.md`](docs/03-pre-oct7-warnings-and-exposed-blueprint.md) — *Jericho Wall*, 4 Aman FOIA warning letters, Unit 8200 / Unit 414 warnings, and seized planning minutes.
5. [`04-oct7-sector-collapse-anomalies-and-variables.md`](docs/04-oct7-sector-collapse-anomalies-and-variables.md) — 12-sector collapse chronology, governing variables (`V1–V14`), Nir Am control case, C4I blindness, and IAF response.
6. [`05-military-asymmetry-audit.md`](docs/05-military-asymmetry-audit.md) — Quantitative military asymmetry audit, *Gideon*/*Momentum* force cuts, `Trophy APS` top-attack zenith blind spot, and 1992 *Mamad* code.
7. [`06-security-audits-cloud-ai-and-international-supply.md`](docs/06-security-audits-cloud-ai-and-international-supply.md) — Cloud/AI architecture, arms export supply chains, financial/short-selling audits, Qatari funding channel, and State Comptroller HCJ rulings.
8. [`07-commanders-political-scandals-local-press-and-firms.md`](docs/07-commanders-political-scandals-local-press-and-firms.md) — 15-officer accountability ledger, Turgeman Panel, *Qatargate* / *BibiLeaks* / Ronen Bar HCJ ruling, IDF Censor FOIA surge (`7,900`), Hebrew press record, US & local TASE defense firms, Eastern Med energy (`OBR4`/`IMEC`), and Verified vs. Debunked matrix.

---

## 4. Local Usage & GitHub Pages Deployment

- **Zero-server offline open:** Open [`web/index.html`](web/index.html) directly in any modern browser (all datasets, `three.min.js`, and regional basemap tiles are bundled locally).
- **Optional local HTTP preview:**
  ```bash
  python -m http.server 8080 --directory web
  ```
- **Automatic GitHub Pages deployment:** Push to `main` triggers [`.github/workflows/pages.yml`](.github/workflows/pages.yml), publishing `./web` automatically (enable **Settings → Pages → Source: GitHub Actions** once on GitHub).

---

## 5. License

- **Code & interactive UI:** MIT License ([`LICENSE`](LICENSE)).
- **Research dossiers & structured trilingual datasets:** CC-BY-4.0 (preserve epistemic provenance tags and primary-source attribution).
