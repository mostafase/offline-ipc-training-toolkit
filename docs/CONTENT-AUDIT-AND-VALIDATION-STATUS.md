# Content Audit, Release Review Gates & Pre-Clinical Validation Status (`v2.0.0`)

> **IMPORTANT LEGAL & CLINICAL STATUS (`v2.0.0`):**
> **This toolkit is an educational and operational training aid and has NOT undergone formal clinical validation by independent licensed human consultant clinicians (`status: untested`).**
> Automated test suites, HTTP URL availability checks (`2026-11`), and AI-assisted heuristic review passes are **software engineering QA checks — NOT human clinical peer review, regulatory clearance, or medical endorsement**. Training participation and quiz/exam scores are **practice self-assessment results only** and do not authorize independent clinical work. Complete [`field-kit/ipc-lead-review-and-pilot-checklist.html`](../field-kit/ipc-lead-review-and-pilot-checklist.html) before any care-area training use.

---

## 1. Release Review Gates (`verified` / `failed` / `untested`)

Per the `v2.0.0` pre-release governance framework, every verification surface is recorded strictly as **`verified`**, **`failed`**, or **`untested`** against the exact modular build (`tools/build_toolkit.py` → `ipc-training-kit.html` & `dist/SHA256SUMS.txt`):

| Review Gate / Surface | Status (`v2.0.0`) | Evidence / Exact Command & Observed Scope | Required Owner & Acceptance Gate Before Operational Claim |
| --- | --- | --- | --- |
| **Deterministic dual-build parity & release archive manifest** | **`verified`** | `python3 tools/build_toolkit.py --check` & two clean runs of `python3 tools/build_release.py --out-dir dist --version 2.0.0` compared via `sha256sum` (`.github/workflows/ci.yml`). | Maintainer — automated on every push/PR in CI. |
| **Offline `file://` launch, strict CSP (`default-src 'none'; connect-src 'none'`), zero network requests & 1-page A4 print pagination (Linux Firefox)** | **`untested` for the revised candidate** | Maintainer’s previous build: `python3 -m unittest tests/test_browser_e2e.py -v` (headless Mozilla Firefox on Linux `x86_64`, WebDriver BiDi over `file://`, `0` HTTP/HTTPS requests, 6 one-page `field-kit/*.html` cards verified `pages == 1`). | Maintainer — rerun both Firefox suites on the exact revised candidate before using browser verification claims. |
| **Core calculators, schema v1→v2 upgrade, strict field allowlist, OWASP CSV formula guard, Web Crypto `AES-256-GCM` & `1,060`-item catalog integrity** | **`verified`** | `node tests/test_core.js` (`19/19` suites) + `python3 -m unittest tests/test_ipc_train_tool.py -v` (`15/15` tests) + `python3 tools/ipc_train_tool.py verify-catalog` (`75/75` IDs, script-free printable sheets). | Maintainer — verified in Node 18+ and Python 3 stdlib. |
| **Independent human clinical & competency review (`30` modules, `12` job aids, `117` conditions, `44` devices, `1,060` questions)** | **`untested`** | Automated consistency checks + 10 AI-persona heuristic QA passes only; **zero** independent human consultant clinician sign-offs recorded on repository build. | **Facility IPC lead + second qualified clinical reviewer** — must review all 12 job aids, high-consequence branches, escalation paths, and teaching cases for a specific setting, version, and jurisdiction (`Sheet 9`). |
| **Human clinical translation review (`ar`, `fr`, `es`, `ru`, `zh` UI locales & English content fallback)** | **`untested`** | Key/placeholder parity & `ar` RTL direction verified (`test_core.js`, `test_browser_e2e.py`); AI glossary check only (`docs/TRANSLATING.md`). Lessons, job-aid rows, quizzes, and printouts remain English. | **Fluent clinical IPC reviewer** — separate written sign-off required for translated UI controls and safety-critical clinical teaching content (`Sheet 9`, Item A4). |
| **Physical-device platform verification (Windows 10/11, macOS, physical Android, iOS)** | **`untested`** | Android WebView fallback simulated via UA override on desktop Linux Firefox only (`docs/DEVICE-TESTING.md`). | **QA owner / pilot site** — photograph-free device records (OS, browser version, `file://` launch route, `Check this device` output, pass/fail & limitations) before advertising non-Linux platform verification. |
| **Live / staging DHIS2 server import reconciliation** | **`untested`** | Payload syntax & `DHIS2_CODE_RE`/`DHIS2_PERIOD_RE` tested against DHIS2 v2.40 Web API spec (`docs/DHIS2-INTEGRATION.md`); default `IPC_TRN_DATASET` uses `CODE` scheme. | **DHIS2 administrator** — reconcile synthetic golden JSON/CSV against a named DHIS2 version and staging dataset (`dryRun=true` + `idScheme=CODE` or mapped UIDs) before advertising live DHIS2 compatibility. |
| **Low-end Android performance profiling & WCAG 2.2 keyboard / screen-reader / 200% zoom accessibility audit** | **`untested`** | Semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `<label>`, `aria-live`, and 44 px `.quiz-opt` targets implemented in `src/template.html`, but no formal assistive-technology or low-end hardware benchmark run yet. | **Accessibility & pilot QA tester** — walk through core lesson, job aid, and 25-Q practice exam with keyboard + screen reader + 200% zoom + Arabic/English A4 & US Letter print, and benchmark median/slowest 3-run timings on low-end Android & laptop (initial calibration targets: `<3 s` cold open, `<300 ms` search/selection). |

---

## 2. Exact Generated Asset Counts & Source Reuse Tracking (`v2.0.0`)

To prevent ambiguity between scenarios, single-best-answer questions, UI locales, and bibliographic references:
- **Curriculum Modules (`src/curriculum/modules_*.js`):** **`30` English modules** (`12` Core Essentials `m1`–`m12` + `18` Extended Deep-Dive specialty modules `m13`–`m30`), each with core sections, extended deep-dive sections, and SOP checklists.
- **Literature Compendium (`src/curriculum/literature_compendium.js`):** **`50` original synthesized English summaries** of landmark public guidelines/frameworks (`0` verbatim third-party articles bundled).
- **Interactive Training Job Aids (`src/core.js`, `src/job_aids_data.js`, `src/app.js`):** **`12` interactive tools**, backed by **`117` condition/syndrome precaution cards** (`ISOLATION_DB`), **`44` reusable device reprocessing entries** (`DEVICE_DB`), **`9` biocide classes**, **`5` care bundles**, and **`34` waste/packaging items**.
- **Practice Question Bank (`src/quizzes/bank_*.js`):** **`1,060` unique English 4-option single-best-answer items** (`30` core rapid-check items `q1`–`q30` + `1,030` extended clinical case vignettes and calculation/guideline questions `q31`–`q1060`, each linked to `mod` `m1`–`m30`, role `tracks`, rationale `expl`, and register ID `ev`). Zero translated variants are counted toward the `1,060` total.
- **Interface Locales (`src/strings.js`):** **`6` UI interface dictionaries** (`en`, `ar`, `fr`, `es`, `ru`, `zh`) covering navigation, controls, and disclaimers only (`docs/TRANSLATING.md`).
- **Source & Design Register (`evidence/evidence-register.csv` & `.html`):** **`75` entries** (`72` external public guidance/standard entries `E-01`–`E-39`, `E-42`–`E-74` + `3` kit/facility design entries `E-40`, `E-41`, `E-75`). Every entry records original-synthesis reuse (`zero` verbatim paywalled ASTM/AAMI/ISO/USP/APIC text or WHO figures copied) and `2026-11` HTTP URL availability check date (a working URL confirms availability at check time only, not clinical endorsement or currency).

---

## 3. 25-Question Practice Exam Blueprint, Score Framing & Escalation Rules

- **25-Q Practice Exam Draw (`IPCTrainCore.sampleQuestions`):** Uses deterministic Mulberry32 PRNG shuffling over the active filtered pool (`core` = 30 items across `m1`–`m12`; `full` = up to `1,060` items across `m1`–`m30` or the selected role track/module filter) to draw **25 unique, non-repeating items** without replacement. For formal pre/post workshop comparability across a cohort, facilitators should use the fixed printable 25-question assessment in [`field-kit/pre-post-training-assessment.html`](../field-kit/pre-post-training-assessment.html) (Sheet 7: Q1–Q15 Core + Q16–Q25 Extended).
- **Practice Score Framing & Return Demonstration:** All in-app and printed quiz scores carry an explicit notice (`score_practice_note`) that scores represent **practice self-assessment results only** until validated locally, and must remain separate from independent work authorization. Psychomotor IPC skills (hand hygiene, PPE donning/doffing, EVS cleaning, spill management, CSSD inspection) require separate observed return demonstration using Sheets 4 and 5.
- **Escalation Path for High-Consequence Workflows:** Every job-aid screen displays `#aidsMedDisclaimer` instructing learners to verify dilutions, sterilization cycles, PPE tiers, PEP windows, and isolation rules against approved local SOPs and product IFUs, and to escalate unknown, atypical, or conflicting inputs to the facility IPC lead or occupational health clinician.

---

## 4. Build Assembly Architecture & Defect Remediation Log

### Generated vs. Hand-Maintained Files
- **Source of truth:** `src/template.html`, `src/core.js`, `src/strings.js`, `src/job_aids_data.js`, `src/curriculum/*.js`, `src/quizzes/*.js`, `src/app.js`, standalone `field-kit/*.html` (Sheets 1–9 + `index.html`), `evidence/evidence-register.{csv,html}`, `docs/*.md`, `DISCLAIMER.md`, and `SECURITY.md`.
- **Deterministically generated outputs (`python3 tools/build_toolkit.py`):**
  1. `field-kit/ALL-PRINTABLE-SHEETS.html` (combines Sheets 1–9 with scoped CSS via `tools/sync_embedded_kit.py`).
  2. `ipc-training-kit.html` (injects `src/*` plus `<script id="ipc-embedded-kit">` containing all printable sheets, evidence register HTML/CSV, and offline guides).
  3. `sample-data/*` & `tests/fixtures/*` (regenerated deterministically via `node tools/make_sample_data.js`).
  4. `dist/offline-ipc-training-toolkit-v2.0.0-noncommercial.zip` & `dist/SHA256SUMS.txt` (fixed `2026-11-26T00:00:00` ZIP metadata via `python3 tools/build_release.py`).

### Concrete Defects Fixed During Engineering QA & Pre-Publication Audit
1. **Chlorine ultra-small volume zero-dose rounding guard (`src/core.js`):** Blocked `<= 0` rounded powder/tablet doses (`err_dose_too_small`), advising `>= 1 L` preparation.
2. ***C. difficile* duration harmonization (`m3`, `ISOLATION_DB`, `E-12`):** Aligned Contact Precautions duration (`>= 48 h` post-diarrhea resolution or to discharge per facility policy).
3. **ICRA barrier terminology (`src/core.js`, `tests/test_core.js`):** Standardized on `floor-to-slab`.
4. **Arabic (`ar`) & French (`fr`) UI phrasing (`src/strings.js`):** Aligned UI terms with public WHO EMRO / WHO-SF2H glossaries and removed "clinical decision" phrasing from Arabic job-aid titles.
5. **Bookmark allowlist & prototype safety (`src/core.js`, `tools/ipc_train_tool.py`):** Restricted `progress.bookmarks` to `BOOKMARK_ID_RE` and used `Object.create(null)`.
6. **Encrypted Portable HTML, Banner Backup & Safety Copy parity + completed-backup freshness (`src/app.js`):** Ensured active `state.sessionLockPass` encrypts `#btnBannerBackupNow`, `#btnSavePortableHtml`, `#btnSaveSafetyNow`, and `KEY_SAFETY`, and excluded text previews, download fallbacks and linked-file selection from backup freshness. A browser download request still requires manual file and restore verification.
7. **Promise rejection & URI-scheme hardening (`src/core.js`, `tools/ipc_train_tool.py`, `tools/sync_embedded_kit.py`):** Wrapped `decryptBackupWithPassphrase` parsing in `try/catch`, sanitized DHIS2 CSV `track` comments (`track:custom` for unknown labels), and restricted inline markdown links to scheme-free relative paths (`SAFE_REL_HREF_RE`).
