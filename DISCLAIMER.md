# Disclaimer

## 1. Intended use, operational boundaries, and pre-clinical validation status

The Offline IPC Training & Knowledge Toolkit supports healthcare personnel education, infection prevention and control (IPC) training workshops, interactive practice-reference job aids, and facility-level quality-improvement exercises.

This toolkit is an **educational and operational training aid only**. It is **not** a certified medical device, clinical decision support system (CDSS), diagnostic or prescribing tool, regulatory compliance auditor, or substitute for professional clinical judgment, approved national or facility IPC policies, manufacturer Instructions for Use (IFUs), or EPA/national disinfectant and sterilizer product labels.
- **Separation from clinical authorization:** Participation in training and practice quiz/exam scores are **self-assessment practice results only**; they do not certify clinical competency or authorize independent clinical work. Practical skills require separate observed return demonstration (`field-kit/` Sheets 4 & 5) under local clinical governance.
- **Escalation rule for unknown or conflicting inputs:** Whenever an clinical scenario, pathogen, device IFU, or product concentration is unknown or conflicts with local policy, stop and escalate to the facility IPC lead, infectious diseases consultant, or occupational health clinician.
- **Clinical validation status (`v2.0.0`): `untested` / NOT formally clinically validated.** Calculator formulas, schema constraints, and public source links were checked with automated software test suites and AI-assisted heuristic review passes during development, **not** validated or signed off by independent licensed human consultant clinicians. Complete [`field-kit/ipc-lead-review-and-pilot-checklist.html`](field-kit/ipc-lead-review-and-pilot-checklist.html) before any care-area training use. See [`docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md`](docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md).

## 2. Evidence sources, trademark notice, and standard boundaries

All curriculum modules, literature summaries, scenarios, and lookup tables are written in original instructional prose synthesized from publicly accessible guidance published by the World Health Organization (WHO), UNICEF, GTFCC, U.S. Centers for Disease Control and Prevention (CDC / HICPAC), SHEA/IDSA/APIC practice compendia summaries, and publicly documented regulatory/performance frameworks referencing ASTM International, ANSI/AAMI, ISO, USP, ASHRAE, U.S. FDA, NIOSH, and DHIS2 specifications.

Full proprietary standards (such as complete ASTM, ANSI/AAMI, ISO, ASHRAE, or USP test-method texts and subscription APIC chapters) and copyrighted third-party figures or tables are **not** bundled verbatim. Consult your organization's licensed copies or official publishers when formal specification testing, regulatory clearance verification, or accreditation audits are required. Working URLs in [`evidence/evidence-register.html`](evidence/evidence-register.html) verify endpoint availability at check date (`2026-11`) only.

In any reference to WHO, UNICEF, GTFCC, CDC, SHEA, IDSA, APIC, ASTM, ANSI/AAMI, ISO, USP, ASHRAE, FDA, NIOSH, or DHIS2 publications or trademarks, **there is no suggestion or implication that WHO or any cited organization endorses, sponsors, or has reviewed this toolkit, its author, or any adopting facility**.

## 3. Aggregate training data design, exact exported field allowlist, and small-cohort privacy

This toolkit is **designed for anonymous, device-local learning and aggregate role-based training data**. Keep protected health information (PHI), patient names, staff names, employee/national ID numbers, clinical case narratives with personal identifiers, and HR disciplinary records out of all app fields, paper logs, backups, and exports. The toolkit makes no claim of HIPAA, GDPR, or HR/LMS regulatory certification.

### Exact exported field allowlist (`src/core.js` & `tools/ipc_train_tool.py`)
1. **Plain Backup JSON (`ipc-training-kit-backup`) & Unlocked Portable HTML:** `format`, `formatVersion`, `appVersion`, `createdAt`, `mode` (`practice`|`facility`), `checksum`, `data.schema` (`2`), `data.settings.{facilityLabel (<=60 chars), activeTrack, language, passThreshold, quickChecklist, dhis2.{orgUnit, dataSet, period}}`, `data.progress.{reviewedModules (m1..m30), quizAnswers (q1..q1060 -> {choice, correct}), bookmarks (strict catalog IDs)}`, `data.notes[{id, topicCode, policySummary (<=240 chars), updatedDate}]`, `data.meta.{nextId, lastBackupAt, sessionsLogged}`.
2. **Encrypted Backup JSON (`ipc-training-kit-encrypted-backup`) & Locked Portable HTML:** `format`, `formatVersion`, `appVersion`, `createdAt`, `mode`, `kdf` (`PBKDF2-HMAC-SHA256`), `iterations`, `cipher` (`AES-256-GCM`), `saltB64`, `ivB64`, `ciphertextB64` (encrypting payload #1).
3. **Toolkit Training Summary CSV (`6` columns):** `track`, `sessions`, `modules_reviewed`, `questions_answered`, `questions_correct`, `accuracy_percent` (excludes `facilityLabel` and `notes`).
4. **DHIS2 Export (`dataValueSets` JSON & 10-column CSV template):** `dataSet`, `completeDate`, `period`, `orgUnit`, and `6` aggregate indicators (`IPC_TRN_SESSIONS`, `IPC_TRN_MODULES_REV`, `IPC_TRN_QUIZ_ANS`, `IPC_TRN_QUIZ_CORR`, `IPC_TRN_QUIZ_PCT`, `IPC_TRN_PASS_FLAG`) with sanitized `comment` (`track:<id>`); excludes `notes` and individual quiz answers.

### Small-cohort re-identification & workstation lock boundaries
- **Small cohorts:** In units with fewer than **5 learners** in a specific role track (e.g., a single `ipc_lead` or `cssd` technician on a known date), combining `facilityLabel` + `track` + `createdAt`/`period` can indirectly identify an individual's practice score. Combine small groups via `python3 tools/ipc_train_tool.py combine-training-reports --by all` before sharing aggregate summaries outside the unit.
- **Browser lock boundary:** The optional `AES-256-GCM` browser storage lock is a shared-workstation UI and local-storage control; it **does not protect files already exported to disk**. See [`SECURITY.md`](SECURITY.md) for data-persistence locations and clearing steps.

## 4. Empirical platform testing boundary

Automated `file://` browser tests (`tests/test_browser_e2e.py`) were executed in **headless Mozilla Firefox on Linux (`x86_64`)** and **Node.js 18+** (`tests/test_core.js`). Windows, macOS, Android, and iOS browsers remain **`untested`** on physical hardware by the maintainer; run **Check this device** ([`docs/DEVICE-TESTING.md`](docs/DEVICE-TESTING.md)) on target facility devices before live workshops.

## 5. Warranty and responsibility

The software and training materials are provided **"as is"** without warranty of any kind. See [LICENSE](LICENSE) and [LICENSE-CONTENT.md](LICENSE-CONTENT.md) for license terms, warranty disclaimers, and limitations of liability.
