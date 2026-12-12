# Security, Data Lifecycle & Coordinated Disclosure Policy (`SECURITY.md`)

## 1. Supported Versions

| Version | Status | Notes |
| --- | --- | --- |
| `2.0.x` | **Supported** | Current noncommercial source-available release (`schema: 2`, backward-compatible import of `v1.0.0` `schema: 1` backups). |
| `1.0.x` | Unsupported | Upgrade to `v2.0.0`; export a JSON backup from `v1.0.0` first and restore it into `v2.0.0`. |

---

## 2. Report a vulnerability privately

Use [Report a vulnerability](https://github.com/mostafase/offline-ipc-training-toolkit/security/advisories/new) for suspected vulnerabilities, privacy bypasses or unsafe handling of data. If the form is unavailable, use a private contact method published by [@mostafase](https://github.com/mostafase). For a serious instructional concern, alert your local IPC lead if the toolkit is in use and contact the maintainer privately without facility or patient details.

Include the affected toolkit version, operating system, browser, workflow, expected and observed behavior, and potential impact. Use synthetic examples. Keep passphrases, credentials, real backups, staff and patient information and identifiable facility data out of reports. Coordinate publication of vulnerability details with the maintainer.

Use the public issue templates for ordinary software bugs, training corrections and accessibility barriers.

---

## 3. Data Lifecycle, Persistence Locations & Clearing Instructions

Because `ipc-training-kit.html` operates entirely offline over `file://` without a server, data can persist in up to **four local locations** on a workstation or tablet:

| Persistence Surface | Keys / Files | Readability & Control Boundary | How to Clear Completely |
| --- | --- | --- | --- |
| **Browser `localStorage`** (scoped to browser profile + `file://` path) | `ipc_train_mode_v1`, `ipc_train_depth_v1`, `ipc_train_data_practice_v1`, `ipc_train_data_facility_v1`, `ipc_train_safety_before_restore_v1`, `ipc_train_lock_*` | Readable JSON on disk within the OS user profile **unless** the workspace passphrase lock (`AES-256-GCM`) is active. | Click **Settings → Erase facility workspace** (`ERASE`) + **Reset practice workspace**, and clear browser site/file data for `file://`. |
| **Browser `IndexedDB` Shadow Mirror** | Database `ipc_train_idb_v2`, object store `kv` | Mirrors `localStorage` automatically (stores encrypted envelope when workspace lock is active; plaintext JSON when unlocked). | Erased automatically when clicking **Erase facility workspace**, or via browser **Clear browsing data → Cookies and site data**. |
| **Optional Linked Local Disk Auto-Sync File** (Chromium only) | User-chosen `.json` file via `showSaveFilePicker` | Workspace-scoped handle for the current tab. Switching or resetting the workspace or changing the lock detaches the file. The linked file receives encrypted JSON if the lock is active, otherwise readable JSON. A write already underway can finish to its original file. | Close the browser tab to revoke the live handle, and delete the chosen `.json` file from the OS filesystem. |
| **Downloaded Exports on Disk / USB** | Plain `.json` backups, Encrypted `.json` backups, `.csv` summaries, DHIS2 `.json`/`.csv`, `ipc-training-kit_PORTABLE_*.html` | **Important:** Enabling or changing the in-browser workspace lock **does NOT encrypt or delete files already exported to disk**. Plain backups, CSVs, DHIS2 files, and unlocked Portable HTML copies remain readable on disk. | Delete exported files from the `Downloads` folder, shared drives, and USB media per facility data-retention policy, and empty the OS trash/recycle bin. |

---

## 4. Upgrading Versions or Moving Folders Safely (`v1.0.0` → `v2.0.0`)

Because browsers partition `file://` storage by directory path and browser profile:
1. **Before moving folders or upgrading to a new release:** Open the existing `ipc-training-kit.html` in the same browser and click **Backup, DHIS2 & Settings → Download Backup File** (or **Download Encrypted Backup**).
2. Extract the new release ZIP into your permanent target folder and open the new `ipc-training-kit.html`.
3. Choose your workspace (`Practice` or `Facility`), go to **Restore from Backup**, select the saved `.json` file, click **Validate Backup**, review the summary, confirm overwrite, and restore (`schema: 1` backups upgrade automatically to `schema: 2`).
