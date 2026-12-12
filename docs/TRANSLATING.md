# Interface Localization Coverage & Clinical Translation Guide (`docs/TRANSLATING.md`)

> **Honest localization summary (`v2.0.0`):** **Interface available in 6 languages** (`en`, `ar` RTL, `fr`, `es`, `ru`, `zh`). Only the **application UI navigation, controls, and disclaimers** are translated; all **30 curriculum lessons, 50 literature entries, 12 training job-aid datasets, 1,060 quiz items/rationales, and 9 printable facilitator sheets remain in English**. Whenever a non-English interface language is selected, the app displays an explicit `#langFallbackBanner` notice informing learners of English content fallback and unreviewed translation status.

---

## 1. Per-Locale Coverage & Review Status Matrix (`v2.0.0`)

| Locale (`ISO`) | Direction | UI Navigation, Controls & Disclaimers | Curriculum Lessons (`m1`–`m30`) & Literature (`50`) | Quiz Stems, Options & Explanations (`1,060`) | Training Job-Aid Datasets (`117` Conditions, `44` Devices, Calculators) | Printable Sheets (`field-kit/*.html` & Print Summary) | CSV & DHIS2 Exports | Human Clinical Reviewer Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **English (`en`)** | `ltr` | **Complete** (reference dictionary) | **Complete** (`en`) | **Complete** (`en`) | **Complete** (`en`) | **Complete** (`en`) | ASCII schema headers & codes | **`untested` / unreviewed** by independent human consultant clinician |
| **Arabic (`ar`)** | `rtl` (`dir="rtl"`) | **Translated** (AI-checked vs. WHO EMRO glossary) | **English fallback** (`en`) | **English fallback** (`en`) | UI controls `ar`; clinical rows/results **`en` fallback** | Sheets `en` (`ltr`); Print Summary headers `ar` | ASCII schema headers & codes | **`untested` / unreviewed** — requires fluent human IPC clinician sign-off (`Sheet 9` A4) |
| **French (`fr`)** | `ltr` | **Translated** (AI-checked vs. WHO/SF2H glossary) | **English fallback** (`en`) | **English fallback** (`en`) | UI controls `fr`; clinical rows/results **`en` fallback** | Sheets `en`; Print Summary headers `fr` | ASCII schema headers & codes | **`untested` / unreviewed** — requires fluent human IPC clinician sign-off (`Sheet 9` A4) |
| **Spanish (`es`)** | `ltr` | **Translated** (AI-drafted vs. PAHO/WHO terms) | **English fallback** (`en`) | **English fallback** (`en`) | UI controls `es`; clinical rows/results **`en` fallback** | Sheets `en`; Print Summary headers `es` | ASCII schema headers & codes | **`untested` / unreviewed** — requires fluent human IPC clinician sign-off (`Sheet 9` A4) |
| **Russian (`ru`)** | `ltr` | **Translated** (AI-drafted vs. WHO terms) | **English fallback** (`en`) | **English fallback** (`en`) | UI controls `ru`; clinical rows/results **`en` fallback** | Sheets `en`; Print Summary headers `ru` | ASCII schema headers & codes | **`untested` / unreviewed** — requires fluent human IPC clinician sign-off (`Sheet 9` A4) |
| **Chinese (`zh`)** | `ltr` | **Translated** (AI-drafted vs. WHO terms) | **English fallback** (`en`) | **English fallback** (`en`) | UI controls `zh`; clinical rows/results **`en` fallback** | Sheets `en`; Print Summary headers `zh` | ASCII schema headers & codes | **`untested` / unreviewed** — requires fluent human IPC clinician sign-off (`Sheet 9` A4) |

---

## 2. How UI Strings & Fallback Behavior Work (`src/strings.js`)

1. `window.IPC_STRINGS` in `src/strings.js` maps ISO codes (`en`, `fr`, `ar`, `es`, `ru`, `zh`) to localized UI dictionaries.
2. `node tests/test_core.js` enforces **100% key and `{placeholder}` parity** across all 6 UI packs; at runtime, `t(key)` in `src/app.js` falls back cleanly to `STRINGS.en[key]` if a custom locale omits any key.
3. In **Arabic (`ar`)**, `<html lang="ar" dir="rtl">` mirrors navigation, cards, tables, and quiz option rows while keeping JSON/CSV/DHIS2 technical inputs (`dir="ltr"`) and English printable sheet previews (`.fk-doc`) left-to-right.
4. When `state.lang !== 'en'`, `#langFallbackBanner` (`lang_fallback_note`) is displayed automatically on Welcome, Home, Job Aids, and Quizzes so learners clearly distinguish localized UI controls from English clinical teaching content.

---

## 3. Adding or Clinically Validating a Translation

1. Edit `src/strings.js`, preserving all `{placeholders}` (`{n}`, `{c}`, `{a}`, `{p}`, `{t}`, `{v}`, `{time}`, `{when}`, `{f}`, `{mode}`, `{rev}`, `{ans}`, `{ok}`, `{notes}`) and keeping `set_erase_word` (`'ERASE'`) synchronized with `set_erase_confirm`.
2. Run `python3 tools/build_toolkit.py` and `node tests/test_core.js` to verify key parity.
3. Record separate human reviewer decisions for **(a) translated UI controls** and **(b) safety-critical clinical teaching content** (Standard/Transmission-Based/Enhanced Barrier Precautions, AIIR vs. Protective Environment, Spaulding/HLD, ASTM/NIOSH/PB70 PPE tiers, chlorine ppm dilutions, and PEP windows) on [`field-kit/ipc-lead-review-and-pilot-checklist.html`](../field-kit/ipc-lead-review-and-pilot-checklist.html) (Item A4) before clinical deployment.
