# Device Testing, Platform Coverage & Storage Resilience (`docs/DEVICE-TESTING.md`)

> Verify the kit on your target facility device before training sessions or workshops. Keep personal names, staff IDs, and patient details out of all fields (`DISCLAIMER.md`).

The Offline IPC Training & Knowledge Toolkit (`ipc-training-kit.html`, `v2.0.0`) is a self-contained single-file offline web application.

---

## 1. Solving `file://` Browser Storage Fragility (4-Layer Defence)

Opening HTML files directly via `file://` has two well-known browser limitations: (1) `localStorage` is partitioned by exact file path and browser profile, so moving the folder or switching browsers starts blank, and (2) clearing browsing data silently wipes `localStorage`.

Version `2.0.0` mitigates this with **four complementary offline layers**:

1. **Global Backup-Aging Alert Banner (`#backupAlertBar`):** Displayed right below the top bar whenever no backup has been saved yet (`never`) or when the last backup is `>=3` days (`due_soon`) or `>=7` days (`overdue`) old, with a 1-click **Backup Now** button.
2. **Automatic `IndexedDB` Shadow Mirror + `navigator.storage.persist()`:** Every workspace save in `localStorage` is mirrored asynchronously into `IndexedDB` (`ipc_train_idb_v2`). If `localStorage` is cleared while `IndexedDB` survives, reopening the app automatically recovers the workspace.
3. **Self-Contained Portable HTML Snapshot (`Save Portable HTML Copy`):** Embeds your entire validated backup directly inside a downloaded copy of `ipc-training-kit_PORTABLE_YYYY-MM-DD.html`. Copy that single `.html` file to a USB drive, another folder, or another computer and click **Load Embedded Snapshot** on launch.
4. **Direct Local Disk File Auto-Sync (Chromium `File System Access API`):** On desktop Chrome or Edge, click **Link Local Disk Auto-Sync File** once to stream every subsequent change directly to a chosen `.json` file on disk.

---

## 2. Platform & Browser Coverage Matrix

> **Honest testing boundary:** Automated end-to-end `file://` tests (`tests/test_browser_e2e.py`) were executed **only in headless Mozilla Firefox on Linux (`x86_64`)** (plus Node.js 18+ engine/WebCrypto tests in `tests/test_core.js`). Windows, macOS, Android, and iOS rows below reflect W3C/browser specification behavior and **have not been empirically tested on physical hardware by the maintainer** — always run **Backup, DHIS2 & Settings → Check this device** on target facility hardware before training workshops.

| Platform | OS | Browser | `file://` Launch | `localStorage` + `IndexedDB` | Web Crypto `AES-256-GCM` | Portable HTML & JSON Export | Print / PDF | Empirical Test Status & Guidance |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Desktop / Laptop | Linux (`x86_64`) | Mozilla Firefox (headless E2E) | **Tested** | **Tested** (incl. IDB auto-recovery) | **Tested** (`crypto.subtle` active on `file://`) | **Tested** (`Blob` JSON, BOM CSV, DHIS2, Portable HTML) | **Tested** (`@media print` & 1-page A4 cards) | **Empirically tested in automated E2E suite** (`tests/test_browser_e2e.py`) |
| Desktop / Laptop | Windows 10/11 & macOS | Chrome, Edge, Firefox | Expected (untested on hardware) | Expected (+ Direct Disk Auto-Sync on Chrome/Edge) | Expected (`file://` treated as potentially trustworthy origin) | Expected | Expected | **Untested on physical OS hardware — verify via `Check this device`** (avoid macOS Safari for long-term `file://` storage; Safari ITP purges `file://` data after ~7 days) |
| Android Phone / Tablet | Android 10–15 | Firefox for Android / Chrome | Expected from internal storage (untested on hardware) | Expected | Expected (verify on device) | Expected | Expected via Android Print / Save PDF | **Untested on physical Android hardware — extract to internal storage and run `Check this device`** |
| Android / LineageOS | Android | System WebView (`; wv)`) / `content://` | Embedded sheets/guides avoid sibling `file://` navigation | Verify via **Check this device** | Verify via **Check this device** | **Copy-text fallback** auto-enabled | **Clean print view** + menu (`⋮ → Share/Print`) | **Simulated via UA override in desktop Firefox E2E only; verify on target Android device** |
| iPhone / iPad | iOS / iPadOS | Safari / Files QuickLook | Restricted preview in Files app | Ephemeral in QuickLook | Context-dependent (untested) | Use Copy text or Share | Print `field-kit/*.html` from desktop | **Untested on physical iOS hardware; use printed `field-kit/` sheets or a desktop browser** |

---

## 3. How to Open `ipc-training-kit.html` Safely by Platform

1. **Unzip into ONE permanent local folder first** (never double-click inside a `.zip` preview):
   - **Windows:** Extract into `C:\ipc-training-toolkit\` and open `START-HERE.html` or `ipc-training-kit.html` in Edge, Chrome, or Firefox.
   - **macOS:** Extract into `~/ipc-training-toolkit/` and open in **Chrome, Firefox, or Edge** (avoid Safari for multi-week local storage).
   - **Linux:** Extract into `~/ipc-training-toolkit/` and open in Firefox or Chromium/Chrome.
   - **Android:** Extract into internal storage and open `ipc-training-kit.html` in Firefox or Chrome. All 9 printable facilitator sheets, the 75-entry Evidence Register, and all Markdown guides are embedded inside `ipc-training-kit.html` so Android `content://` restrictions never break sibling links.
2. **Optional Passphrase Protection:** On shared ward workstations, enable **Optional App-Level Browser Storage Passphrase Lock** (`AES-256-GCM`) and/or export **Encrypted Backups** (`PBKDF2-HMAC-SHA256`, 210,000 iterations + `AES-256-GCM`).
3. **10-Minute Field Verification Protocol (Airplane Mode):**
   - Run **Backup, DHIS2 & Settings → Check this device** to confirm `localStorage`, `IndexedDB`, `Web Crypto AES-256-GCM`, file download, and print status.
   - Toggle between **Simple Fast Essentials (12 Modules · 30 Core Qs)** and **Extended Deep-Dive & Full Literature (30 Modules · 1,050+ Cases)**.
   - Test one Job Aid (e.g., `1000 ppm` bleach or NaDCC tablet calculation), answer 3 quiz scenarios, export both a plain and encrypted backup, quit/reopen the browser, verify persistence, and preview a DHIS2 export.
