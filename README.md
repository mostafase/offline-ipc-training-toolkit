# Offline IPC Training & Knowledge Toolkit (v2.0.0)

An offline infection prevention and control (IPC) training curriculum, **12-tool interactive training job-aid & practice-reference suite**, **1,060-item English single-best-answer practice question bank**, aggregate DHIS2 export generator, and printable facilitator kit for clinics, hospitals, academic programs, and NGOs operating with limited connectivity. Runs from a single self-contained HTML file ([`ipc-training-kit.html`](ipc-training-kit.html)) with the **interface available in 6 languages** (`English`, `العربية` RTL, `中文`, `Français`, `Русский`, `Español`; lessons, job-aid reference rows, quiz items, and printable sheets remain in English — see the [per-locale coverage & review matrix](docs/TRANSLATING.md)) and zero servers, accounts, or external runtime dependencies.

> **Intended Use & Pre-Clinical Validation Notice (`v2.0.0`):**
> **Educational and operational training aid only — NOT formally clinically validated (`untested` by independent human consultant clinicians).** Not a certified medical device, clinical decision support system, or substitute for clinical judgment, approved national/facility policies, or manufacturer Instructions for Use (IFUs). Practice scores do not certify clinical competency or authorize independent work. Designed for **aggregate training data**: keep personal names, staff IDs, patient details, and small-cohort identifiers (`<5` learners) out of all fields, logs, and exports. Complete [`field-kit/ipc-lead-review-and-pilot-checklist.html`](field-kit/ipc-lead-review-and-pilot-checklist.html) before any care-area training use. See [Disclaimer & Exported Field Allowlist](DISCLAIMER.md), [Content Audit & Review Gates](docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md), and [Security & Data Lifecycle](SECURITY.md).

**Project owner:** [@mostafase](https://github.com/mostafase). **Source available for noncommercial use** (note: neither license below is an OSI-approved "open source" license; code and content carry separate licenses, and commercial waivers require separate written permission):
- **Software code** (`src/core.js`, `src/app.js`, `src/template.html`, JS wrappers, `tools/`, `tests/`): **PolyForm Noncommercial 1.0.0** ([LICENSE](LICENSE))
- **Original training prose & documentation** (`src/curriculum/`, `src/quizzes/`, `src/job_aids_data.js`, `src/strings.js`, `docs/`, `field-kit/`, `evidence/`): **CC BY-NC-SA 4.0** ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)). See [Licensing at a glance](LICENSE.md).

## Commercial waiver requests

Private clinics, for-profit hospitals, and commercial partners can request a **free or low-cost commercial waiver** (separate written permission) for uses that support healthcare teams, especially in low-resource settings. Open a licensing request via [@mostafase](https://github.com/mostafase) on GitHub including organization type, intended use, redistribution/charging plans, and public-health benefit. Keep personal, staff, patient, and security-sensitive records out of public issues (see [`SECURITY.md`](SECURITY.md)).

---

## 1. Quick Start (5 Minutes, Airplane Mode)

1. **Extract into ONE permanent local folder** (never open `ipc-training-kit.html` inside a `.zip` preview; `file://` browser storage behavior varies by browser and can change with the file location or browser profile):
   - **Linux (`x86_64`):** The maintainer reports headless Firefox verification on the prior build. Rerun the included browser tests against this revised candidate.
   - **Windows 10/11, macOS & Android:** Currently **`untested`** on physical hardware by the maintainer — extract locally, open in Firefox, Chrome, or Edge (verify storage and restore on the exact browser and launch route), and run **Backup, DHIS2 & Settings → Check this device** first ([`docs/DEVICE-TESTING.md`](docs/DEVICE-TESTING.md)).
2. **Choose your depth mode & complete a 5-minute practice run:**
   - **Simple Fast Essentials (`core`):** `12` core modules (`m1`–`m12`) + `30` core practice questions (`q1`–`q30`).
   - **Extended Deep-Dive & Full Literature (`full`):** All **`30` English modules** (`12` core + `18` extended specialty modules `m13`–`m30`), **`50` synthesized literature summaries**, SOP checklists, **`12` interactive training job aids & practice references** (`117` condition/syndrome precaution cards + `44` device reprocessing entries), and **`1,060` unique English single-best-answer items** (`30` core checks + `1,030` extended scenario/knowledge questions) with a **Draw 25-Q Practice Exam** mode.
3. **Understand storage, encryption scope & DHIS2 administrator mapping:**
   - **4-Layer `file://` Recovery:** `localStorage` + `IndexedDB` shadow mirror + **Save Portable HTML Copy** + optional Chromium local-file auto-sync + global **N-days backup freshness banner** (tracks downloads requested by the app. Check the saved file and perform a restore before relying on it).
   - **Encryption vs. Readable Exports:** Plain JSON backups, 6-column CSV summaries, DHIS2 exports, and unlocked Portable HTML copies contain **readable** aggregate progress and policy notes. Use **AES-256-GCM Passphrase-Encrypted Backup** (`PBKDF2-HMAC-SHA256`, `210,000` iterations) when confidentiality matters. The optional browser storage lock is a **shared-workstation UI and local-storage control** and does not protect files already exported to disk ([`SECURITY.md`](SECURITY.md)).
   - **DHIS2 Export (`untested` on live DHIS2 server):** Exports 6 aggregate indicators for mapping and `dryRun=true` staging verification with a DHIS2 administrator using `idScheme=CODE` or mapped 11-char UIDs ([`docs/DHIS2-INTEGRATION.md`](docs/DHIS2-INTEGRATION.md)).

---

## 2. Included Files & Exact Generated Counts

| Path | Scope & Verification Status |
| :--- | :--- |
| [`START-HERE.html`](START-HERE.html) | Offline welcome entry point with medical/training disclaimer, file guide, and license links |
| [`ipc-training-kit.html`](ipc-training-kit.html) | Deterministic single-file offline web app compiled from [`src/`](src/) + [`field-kit/`](field-kit/) via [`tools/build_toolkit.py`](tools/build_toolkit.py) |
| [`src/`](src/) | Modular source (`core.js`, `template.html`, `strings.js` [6 UI locales], `app.js`, `job_aids_data.js` [`117` conditions, `44` devices], `curriculum/` [`30` modules, `50` lit entries], `quizzes/` [`1,060` English items]) |
| [`field-kit/`](field-kit/) | `9` script-free printable facilitator sheets, pocket cards, observed return-demo checklists, 25-Q written assessment, plus [`ALL-PRINTABLE-SHEETS.html`](field-kit/ALL-PRINTABLE-SHEETS.html) (all carrying intended-use disclaimers) |
| [`evidence/evidence-register.html`](evidence/evidence-register.html) & [`.csv`](evidence/evidence-register.csv) | **`75`-entry Source & Design Register** (`72` external public guidance/standard summaries + `3` kit/facility design entries; HTTP URL availability checked `2026-11` — clinical content requires local human IPC review) |
| [`docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md`](docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md) | Release review gates (`verified` / `untested`), 25-Q exam blueprint, AI-QA defect log, accessibility/performance targets, and mandatory human sign-off protocol |
| [`docs/TRANSLATING.md`](docs/TRANSLATING.md) | Per-locale coverage matrix (`en`, `ar`, `fr`, `es`, `ru`, `zh`), English content fallback behavior, and clinical translation sign-off rules |
| [`docs/DHIS2-INTEGRATION.md`](docs/DHIS2-INTEGRATION.md) | Aggregate DHIS2 `dataValueSets` JSON & 10-column CSV template mapping, `UID` vs. `CODE` scheme rules, COC handling, and mandatory `dryRun=true` staging protocol |
| [`docs/DEVICE-TESTING.md`](docs/DEVICE-TESTING.md) | Maintainer’s prior Linux headless Firefox results and a 10-minute offline device protocol |
| [`docs/DEPENDENCY-REVIEW.md`](docs/DEPENDENCY-REVIEW.md) & [`SECURITY.md`](SECURITY.md) | Zero-dependency, Web Crypto `AES-256-GCM`, untrusted-backup guard, OWASP CSV guard, local storage lifecycle, and private vulnerability disclosure policy |
| [`tools/`](tools/) & [`tests/`](tests/) | Build and CLI tools, Node/Python/Firefox tests, and release checksum generation. The maintainer’s GitHub workflow is maintained in the repository. |

---

## 3. Reproducible Build, Dual-Build Verification & Offline Test Commands

```bash
# 1. Build (or verify byte-for-byte parity of) generated ipc-training-kit.html & ALL-PRINTABLE-SHEETS.html
python3 tools/build_toolkit.py --check

# 2. Validate plain and AES-256-GCM encrypted backups & export aggregate DHIS2 JSON for staging dry-run
python3 tools/ipc_train_tool.py check-backup sample-data/practice-training-backup.json sample-data/sample-encrypted-backup.json
python3 tools/ipc_train_tool.py export-dhis2 sample-data/practice-training-backup.json --org-unit Rp268JB6Ne4 --dataset IPC_TRN_DATASET --period 202611 --format json

# 3. Run catalog check, Node 18+ unit suite, Python CLI suite & Linux headless Firefox file:// E2E suite
python3 tools/ipc_train_tool.py verify-catalog
node tests/test_core.js
python3 -m unittest tests/test_ipc_train_tool.py -v
python3 -m unittest tests/test_browser_e2e.py -v

# 4. Build deterministic release ZIP + SHA256SUMS.txt
python3 tools/build_release.py --out-dir dist --version 2.0.0
```
