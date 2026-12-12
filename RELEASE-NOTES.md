# Release Notes — Offline IPC Training & Knowledge Toolkit `v2.0.0`

## Prepublication review corrections

- Reframed the exposure job aid around prompt reporting and local assessment. Updated the occupational-health lesson and practice items q483, q491 and q493. For migration from an earlier preview, use a fresh Practice workspace after saving any progress you wish to retain.
- Preserved zero logged sessions in CSV and DHIS2 exports. The reporting workflow still requires a facilitator count and staging reconciliation.
- Stopped counting text previews and failed download attempts as fresh backups. Bounded selected backup-file size before reading. Detached linked files when switching or resetting a workspace or changing its lock.
- The revised candidate still needs browser E2E, device testing and human clinical review before any expansion of use.

- **Release Tag:** `v2.0.0`
- **Offline Package Asset:** `offline-ipc-training-toolkit-v2.0.0-noncommercial.zip` (+ `SHA256SUMS.txt`)
- **Distribution Model:** Source available for noncommercial use (not OSI open source; commercial waivers require separate written permission)
- **Software Code License:** PolyForm Noncommercial 1.0.0 (`LICENSE`)
- **Training Prose & Documentation License:** CC BY-NC-SA 4.0 (`LICENSE-CONTENT.md`)
- **Project Owner:** `@mostafase`

## Major Highlights & Honest Scope in `v2.0.0`

1. **Dual-Mode English Curriculum (`30` Modules) + `50`-Entry Synthesized Literature Compendium:**
   - **Simple Fast Essentials (`core`):** `12` core modules (`m1`–`m12`) + `30` core practice questions (`q1`–`q30`).
   - **Extended Deep-Dive & Full Literature (`full`):** All **`30` English modules** (`12` core + `18` extended specialty modules `m13`–`m30`), extended technical tables, SOP checklists, and **`50` original synthesized literature summaries** referencing public WHO, CDC/HICPAC, SHEA/IDSA/APIC, and FDA/NIOSH/ASTM/AAMI/ISO/USP frameworks.
2. **`12` Interactive Training Job Aids & Practice References (`117` Conditions & `44` Devices):**
   - **(1)** `117`-card CDC Appendix A (2024 updates) + Nursing Home Enhanced Barrier Precautions (`EBP`) + syndromic triage practice lookup; **(2)** PPE & ASTM/NIOSH/PB70/VHF buddy practice selector; **(3)** Spaulding classification + `44`-device reprocessing lookup; **(4)** Chlorine dilution calculator (liquid bleach, HTH powder & NaDCC tablets, with minimum-measurable-dose safety guard) + `9`-class biocide spectrum table; **(5)** WHO local ABHR batch + ward `L / 1,000 patient-days` calculator; **(6)** Airborne ACH clearance & HVAC checker; **(7)** Construction ICRA Class I–IV practice permit generator; **(8)** Occupational exposure PEP training reference; **(9)** HAI surveillance rate / DUR / SIR / outbreak 2×2 RR / pooled hand-hygiene calculator; **(10)** All-or-none care bundles practice scorer (`CLABSI`, `CAUTI`, `VAE/NV-HAP`, `SSI`, `PIV`); **(11)** WHO IPCAF 800-point maturity scorer; **(12)** Healthcare waste & UN 3373 / UN 2814 triple-packaging lookup.
   - Localized **intended-use medical/educational & operational-aid disclaimers** now appear on the Welcome screen, at the top of all 12 training job aids, on Quiz/Practice Exam screens, on printed summaries, in the persistent app footer (across all 6 UI languages), and on all 9 printable `field-kit/` sheets.
3. **`1,060` Unique English Practice Questions & 25-Q Practice Exam Engine:**
   - Expanded from `75` to **`1,060` unique single-best-answer English items** (`30` core checks + `1,030` extended clinical vignettes and knowledge checks) with 30-per-page pagination, filters, deterministic **Draw 25-Q Practice Exam** sampling, and explicit **practice self-assessment score framing** (separate from observed return demonstration and clinical work authorization).
4. **Interface in `6` Languages, Storage Recovery, Encryption Scope & DHIS2 Administrator Export:**
   - **Interface Localization (`en`, `ar` RTL, `fr`, `es`, `ru`, `zh`):** UI navigation, controls, and disclaimers are localized in 6 languages with an automatic `#langFallbackBanner` when non-English UI modes display English lessons/quizzes/job-aid rows (`docs/TRANSLATING.md`).
   - **Aggregate Data Schema & Formula Guard:** Strict recursive field allowlist (`DISCLAIMER.md`), small-cohort re-identification guidance, and OWASP spreadsheet formula-injection neutralization across JS and Python CSV exports.
   - **Web Crypto `AES-256-GCM` Backups & Shared-Workstation Storage Lock:** Tested over `file://` in headless Mozilla Firefox on Linux (`x86_64`) and Node.js 18+ (`PBKDF2-HMAC-SHA256`, `210,000` iterations). Explicit UI disclosure distinguishes encrypted exports from readable plain backups/CSVs/unlocked Portable HTML copies and notes that browser locks do not control previously exported disk files (`SECURITY.md`).
   - **4-Layer `file://` Recovery & Completed-Backup Freshness:** `localStorage` + `IndexedDB` shadow mirror + Portable HTML Snapshots + optional Chromium disk auto-sync + top-level `#backupAlertBar` (recording download requests. Verify the saved file and test restore). Upgrading from `v1.0.0` (`schema: 1`) preserves progress via JSON backup restore.
   - **DHIS2 Aggregate Export (`untested` on live DHIS2 server):** Generates `dataValueSets` JSON and a 10-column CSV template for `idScheme=CODE` / `UID` mapping and `dryRun=true` staging verification with a DHIS2 administrator (`docs/DHIS2-INTEGRATION.md`).
5. **Pre-Clinical Review Gates (`verified` / `untested`), `SECURITY.md` & Reproducible Two-Build CI:**
   - Documented `75` source & design entries (`72` external references with `2026-11` HTTP URL availability checks + `3` design entries), published explicit **`verified` / `untested` release review gates** in `docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md`, added `SECURITY.md`, and configured two-stage least-privilege CI (`.github/workflows/ci.yml`) verifying dual-build byte reproducibility + `SHA256SUMS.txt`.
