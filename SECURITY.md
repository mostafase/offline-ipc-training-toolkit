# Security, Data Lifecycle & Coordinated Disclosure Policy (`SECURITY.md`)

## 1. Supported Versions

| Version | Status | Notes |
| --- | --- | --- |
| `2.0.x` | **Supported** | Current noncommercial source-available release (`schema: 2`, backward-compatible import of `v1.0.0` `schema: 1` backups). |
| `1.0.x` | Unsupported | Upgrade to `v2.0.0`; export a JSON backup from `v1.0.0` first and restore it into `v2.0.0`. |

---

## 2. Private Security & Clinical-Safety Defect Reporting

- **Do NOT post exploitable security vulnerabilities, passphrase-protected files, or real facility exports in public GitHub Issues.**
- Report security vulnerabilities, schema-bypass defects, or high-consequence instructional errors privately via **GitHub Private Vulnerability Reporting** (`Security → Report a vulnerability` on `https://github.com/mostafase`) or direct maintainer contact on [`@mostafase`](https://github.com/mostafase).
- Include:
  1. Toolkit version, commit hash or `SHA256SUMS.txt` digest, OS, and browser version.
  2. Minimal synthetic reproduction steps (**never** attach real staff, patient, or identifiable facility data).
  3. Potential security, privacy, or training-safety impact.
- Confirmed defects will be documented with affected versions, workflow impact, fix version, and regression test coverage in `tests/` following coordinated remediation.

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
