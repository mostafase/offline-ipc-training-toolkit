# DHIS2 Aggregate Export Specification & Administrator Mapping Guide (`docs/DHIS2-INTEGRATION.md`)

> **Verification & Live-Import Status (`v2.0.0`): `untested` against a live DHIS2 server.**
> This toolkit **exports aggregate training data for mapping and dry-run testing with a DHIS2 administrator**. JSON and CSV payload structures are unit-tested against the published **DHIS2 v2.40 Web API `dataValueSets` specification** (`tests/test_core.js`, `tests/test_ipc_train_tool.py`), but have **not** been reconciled against a live staging DHIS2 server instance. Always perform a metadata mapping check and staging dry-run (`dryRun=true`) with your DHIS2 administrator before operational import.
>
> **Aggregate Data Design:** Exports include only the **6 aggregate numeric indicators** listed below plus `orgUnit`, `dataSet`, `period`, `completeDate`, and sanitized role-track comment (`track:<id>`). Free-text `notes` and individual `quizAnswers` are excluded. Avoid exporting role tracks with `<5` learners where small-cohort counts could identify an individual (`DISCLAIMER.md`).

---

## 1. Export Formats & Scheme Requirements (`UID` vs. `CODE`)

The toolkit generates two aggregate machine-readable formats (via **Backup, DHIS2 & Settings** in `ipc-training-kit.html` or `python3 tools/ipc_train_tool.py export-dhis2`):

1. **DHIS2 `dataValueSets` JSON** (`POST /api/dataValueSets`)
2. **Toolkit 10-Column DHIS2 Import CSV Template** (`dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup`)

### Critical Metadata Scheme Rule (`idScheme=CODE` vs. 11-Character `UID`)
- By default, DHIS2's `/api/dataValueSets` endpoint expects **11-character alphanumeric UIDs** (`[A-Za-z][A-Za-z0-9]{10}`, e.g., `Rp268JB6Ne4`).
- The toolkit's default sample dataset string (`IPC_TRN_DATASET`), org-unit placeholder (`FACILITY_OU_UID`), and 6 data element identifiers (`IPC_TRN_*`) are **human-readable `CODE` identifiers, NOT 11-character DHIS2 UIDs**.
- **Before importing into DHIS2, your DHIS2 administrator must map the codes and confirm the correct metadata scheme:**
  1. **Code Scheme (`CODE`):** Assign the `IPC_TRN_*` codes to matching aggregate Data Elements and `IPC_TRN_DATASET` to your DataSet in DHIS2, set a valid `orgUnit` UID (or code), and pass **`?dataElementIdScheme=CODE&dataSetIdScheme=CODE&orgUnitIdScheme=UID`** on import; **OR**
  2. **UID Transformation:** Map `IPC_TRN_DATASET` and the 6 `IPC_TRN_*` codes to your staging/production 11-character DHIS2 UIDs prior to import.

---

## 2. Aggregate Data Element Mapping & Zero-vs-Missing Semantics

| Toolkit `dataElement` (`CODE`) | DHIS2 Value Type | Aggregation | Zero / Missing Semantics | Example |
| :--- | :--- | :--- | :--- | :--- |
| `IPC_TRN_SESSIONS` | Zero or Positive Integer | `SUM` | Exports the stored number of sessions, including zero. The app does not automatically count sessions, so reconcile against an approved facilitator log before reporting. | `"3"` |
| `IPC_TRN_MODULES_REV` | Zero or Positive Integer | `SUM` | Emits `"0"` explicitly if zero modules were reviewed (`0`–`30` per workspace) | `"18"` |
| `IPC_TRN_QUIZ_ANS` | Zero or Positive Integer | `SUM` | Emits `"0"` explicitly if no quiz items were answered (denominator for accuracy) | `"75"` |
| `IPC_TRN_QUIZ_CORR` | Zero or Positive Integer | `SUM` | Emits `"0"` explicitly if zero items were answered correctly (`<= IPC_TRN_QUIZ_ANS`) | `"68"` |
| `IPC_TRN_QUIZ_PCT` | Number (1 decimal) | `AVERAGE` | `"0.0"` when `IPC_TRN_QUIZ_ANS == 0`, else `100 * CORR / ANS` formatted to `0.1` | `"90.7"` |
| `IPC_TRN_PASS_FLAG` | Integer (`1` or `0`) | `SUM` | `"1"` only when `IPC_TRN_QUIZ_ANS > 0` and `PCT >= passThreshold`, else `"0"` | `"1"` |

### Disaggregation (`categoryOptionCombo` / `attributeOptionCombo`), Period & CSV Notes
- **Category & Attribute Option Combos:** Omitted in JSON and left empty (`""`) in the 10-column CSV by default. While DHIS2 JSON imports resolve omitted `categoryOptionCombo` to the server's `default` COC automatically, **some DHIS2 CSV import versions require an explicit 11-character `default` COC UID in columns 4 and 5** (plus *Skip first row = Yes*). Supply `--coc <DEFAULT_COC_UID>` via `tools/ipc_train_tool.py export-dhis2` if your DHIS2 server requires explicit COC UIDs in CSV imports.
- **Supported Period Formats (`DHIS2_PERIOD_RE`):** Monthly ISO (`YYYYMM`, e.g., `202611`) or Quarterly ISO (`YYYYQn`, e.g., `2026Q4`), validated in both browser and CLI.
- **CSV Quoting vs. Machine Import:** Both browser and CLI enforce `DHIS2_CODE_RE` (`^[A-Za-z0-9_-]{0,64}$`), numeric values, ISO `YYYY-MM-DD` dates, and sanitized `track:<id>` comments. Because none of these valid machine tokens begin with spreadsheet formula characters (`=`, `+`, `-`, `@`, `|`), OWASP formula-injection guarding does not alter valid machine-import fields while still blocking malformed CSV inputs.
- **Duplicate Prevention:** Re-importing the same `(dataElement, period, orgUnit, categoryOptionCombo, attributeOptionCombo)` tuple in DHIS2 overwrites the existing aggregate value for that period/orgUnit under default `CREATE_AND_UPDATE` strategy; aggregate multiple ward backups **once per period** via CLI before importing.

---

## 3. CLI Aggregation & Mandatory Staging Dry-Run Workflow

```bash
# 1. Aggregate multiple validated ward backups into a single period payload (with optional --coc UID):
python3 tools/ipc_train_tool.py export-dhis2 \
  ward-icu-backup.json ward-or-backup.json \
  --org-unit Rp268JB6Ne4 \
  --dataset IPC_TRN_DATASET \
  --period 202611 \
  --format json \
  --out staging-dhis2-202611.json

# 2. MANDATORY: Run a staging Dry Run (dryRun=true) and inspect importCount / conflicts first!
curl -u username:password -H "Content-Type: application/json" \
  -d @staging-dhis2-202611.json \
  "https://staging-dhis2.example.org/api/dataValueSets?dryRun=true&dataElementIdScheme=CODE&dataSetIdScheme=CODE&orgUnitIdScheme=UID"
```
