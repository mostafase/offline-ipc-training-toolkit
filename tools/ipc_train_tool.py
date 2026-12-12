#!/usr/bin/env python3
"""Offline IPC Training & Knowledge Toolkit desktop helper v2.0.0 (Python 3.8+, stdlib only).

Read-only verification, aggregation, and DHIS2 reporting utilities:

  check-backup FILE...
      Verify backup JSON files made by ipc-training-kit.html:
      - Plain backups (ipc-training-kit-backup): format, schema v1/v2, UTF-8 CRC32
        checksum, and strict zero-PHI property allowlist.
      - Passphrase-encrypted backups (ipc-training-kit-encrypted-backup): PBKDF2-SHA256
        + AES-256-GCM envelope structure, salt/IV/ciphertext base64 lengths, and mode.

  combine-training-reports CSV... [--by track|all] [-o OUT]
      Combine anonymous role-based training completion CSV exports by summing raw
      counts first before recalculating percentages, with hardened spreadsheet
      formula-injection protection on all output cells.

  export-dhis2 BACKUP_JSON [--format json|csv] [--org-unit UID] [--dataset UID] [--period YYYYMM] [-o OUT]
      Export verified aggregate zero-PHI IPC training indicators in official DHIS2
      dataValueSets JSON or DHIS2 Flat Import CSV format.

  verify-catalog [ROOT]
      Verify offline link hygiene, zero external runtime dependencies, strict CSP
      headers, zero <script> tags in field-kit/, and [E-xx] evidence ID parity
      between ipc-training-kit.html and evidence/evidence-register.csv.

Never makes network requests.
License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
"""

import argparse
import base64
import csv
import io
import json
import os
import re
import sys
import zlib
from datetime import date

TOOL_VERSION = "2.0.0"
BACKUP_FORMAT = "ipc-training-kit-backup"
ENCRYPTED_BACKUP_FORMAT = "ipc-training-kit-encrypted-backup"
MAX_BACKUP_BYTES = 8 * 1024 * 1024
MAX_COUNT = 100000

TRACK_IDS = {"all", "clinical", "evs", "cssd", "ipc_lead"}
LANG_RE = re.compile(r"^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$")
BAD_TEXT_RE = re.compile(r"[\x00-\x1f\x7f<>]")
MODULE_ID_RE = re.compile(r"^m([1-9]|[12]\d|30)$")
QUIZ_ID_RE = re.compile(r"^q([1-9]\d{0,3})$")
BOOKMARK_ID_RE = re.compile(r"^(m([1-9]|[12]\d|30)|iso-[a-z0-9-]+|dev-\d{2,3}|lit-\d{2,3})$")
EVIDENCE_ID_RE = re.compile(r"\bE-(\d{2})\b")
DHIS2_CODE_RE = re.compile(r"^[A-Za-z0-9_-]{0,64}$")
DHIS2_PERIOD_RE = re.compile(r"^\d{4}(0[1-9]|1[0-2]|Q[1-4])$")
FORMULA_TRIGGER_RE = re.compile(r"^[\s\x00-\x1f]*[=+\-@|]|^[\t\r\n]")

REPORT_HEADER = [
    "track",
    "sessions",
    "modules_reviewed",
    "questions_answered",
    "questions_correct",
    "accuracy_percent",
]

DHIS2_CSV_HEADER = [
    "dataelement",
    "period",
    "orgunit",
    "categoryoptioncombo",
    "attributeoptioncombo",
    "value",
    "storedby",
    "lastupdated",
    "comment",
    "followup",
]


def is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)


def is_count(v, top=MAX_COUNT):
    return is_int(v) and 0 <= v <= top


def valid_date(s):
    if not isinstance(s, str) or not re.match(r"^\d{4}-\d{2}-\d{2}$", s):
        return False
    try:
        date.fromisoformat(s)
        return True
    except ValueError:
        return False


def csv_safe_cell(val):
    """Hardened OWASP spreadsheet formula-injection guard matching IPCTrainCore.csvSafeCell."""
    if isinstance(val, (int, float)) and not isinstance(val, bool):
        return str(val)
    s = "" if val is None else str(val)
    if FORMULA_TRIGGER_RE.match(s):
        s = "'" + s
    return s


def write_guarded_csv(rows):
    buf = io.StringIO()
    writer = csv.writer(buf, lineterminator="\r\n")
    for r in rows:
        writer.writerow([csv_safe_cell(c) for c in r])
    return buf.getvalue()


def checksum(data):
    """CRC32 of compact UTF-8 JSON, identical to ipc-training-kit.html crc32(JSON.stringify(data))."""
    text = json.dumps(data, separators=(",", ":"), ensure_ascii=False)
    return format(zlib.crc32(text.encode("utf-8")) & 0xFFFFFFFF, "08x")


def _reject_constant(name):
    raise ValueError("invalid JSON constant " + name)


def keys_exactly(obj, allowed, path, errs):
    if not isinstance(obj, dict):
        errs.append(f"{path}: not an object")
        return False
    for k in obj:
        if k not in allowed:
            errs.append(f'{path}: unexpected field "{str(k)[:30]}"')
    for k in allowed:
        if k not in obj:
            errs.append(f'{path}: missing field "{k}"')
    return True


def _valid_b64_len(s, min_bytes, exact_bytes=None):
    if not isinstance(s, str) or not re.match(r"^[A-Za-z0-9+/]*={0,2}$", s) or len(s) % 4 != 0:
        return False
    try:
        raw = base64.b64decode(s, validate=True)
    except Exception:
        return False
    if exact_bytes is not None:
        return len(raw) == exact_bytes
    return len(raw) >= min_bytes


def validate_encrypted_envelope(obj):
    errs = []
    allowed = {
        "format",
        "formatVersion",
        "appVersion",
        "createdAt",
        "mode",
        "kdf",
        "iterations",
        "cipher",
        "saltB64",
        "ivB64",
        "ciphertextB64",
    }
    if not keys_exactly(obj, allowed, "encryptedBackup", errs):
        return errs
    if obj.get("format") != ENCRYPTED_BACKUP_FORMAT:
        errs.append("encryptedBackup.format")
    if obj.get("formatVersion") != 1:
        errs.append("encryptedBackup.formatVersion")
    if not isinstance(obj.get("appVersion"), str) or not obj["appVersion"]:
        errs.append("encryptedBackup.appVersion")
    if obj.get("mode") not in ("practice", "facility"):
        errs.append("encryptedBackup.mode")
    ca = obj.get("createdAt")
    if not isinstance(ca, str) or not valid_date(ca[:10]):
        errs.append("encryptedBackup.createdAt")
    if obj.get("kdf") != "PBKDF2-HMAC-SHA256":
        errs.append("encryptedBackup.kdf")
    it = obj.get("iterations")
    if not is_int(it) or not (10000 <= it <= 2000000):
        errs.append("encryptedBackup.iterations")
    if obj.get("cipher") != "AES-256-GCM":
        errs.append("encryptedBackup.cipher")
    if not _valid_b64_len(obj.get("saltB64"), 16, exact_bytes=16):
        errs.append("encryptedBackup.saltB64")
    if not _valid_b64_len(obj.get("ivB64"), 12, exact_bytes=12):
        errs.append("encryptedBackup.ivB64")
    if not _valid_b64_len(obj.get("ciphertextB64"), 20):
        errs.append("encryptedBackup.ciphertextB64")
    return errs


def validate_data(d):
    errs = []
    if not keys_exactly(d, {"schema", "settings", "progress", "notes", "meta"}, "data", errs):
        return errs
    schema_v = d.get("schema")
    if schema_v not in (1, 2):
        errs.append("schema")
        return errs

    s = d.get("settings")
    s_allowed = (
        {"facilityLabel", "activeTrack", "language", "passThreshold", "quickChecklist"}
        if schema_v == 1
        else {"facilityLabel", "activeTrack", "language", "passThreshold", "quickChecklist", "dhis2"}
    )
    if keys_exactly(s, s_allowed, "settings", errs):
        fl = s.get("facilityLabel")
        if not isinstance(fl, str) or len(fl) > 60 or BAD_TEXT_RE.search(fl):
            errs.append("settings.facilityLabel")
        if s.get("activeTrack") not in TRACK_IDS:
            errs.append("settings.activeTrack")
        lang = s.get("language")
        if not isinstance(lang, str) or not LANG_RE.match(lang):
            errs.append("settings.language")
        pt = s.get("passThreshold")
        if not is_int(pt) or not (50 <= pt <= 100):
            errs.append("settings.passThreshold")
        qc = s.get("quickChecklist")
        if keys_exactly(qc, {"reviewedModule", "usedJobAid", "passedQuickCheck", "checkedDevice", "madeBackup"}, "settings.quickChecklist", errs):
            for k, v in qc.items():
                if not isinstance(v, bool):
                    errs.append(f"settings.quickChecklist.{k}")
        if schema_v == 2:
            dh = s.get("dhis2")
            if keys_exactly(dh, {"orgUnit", "dataSet", "period"}, "settings.dhis2", errs):
                ou = dh.get("orgUnit")
                ds = dh.get("dataSet")
                per = dh.get("period")
                if not isinstance(ou, str) or not DHIS2_CODE_RE.match(ou):
                    errs.append("settings.dhis2.orgUnit")
                if not isinstance(ds, str) or not DHIS2_CODE_RE.match(ds):
                    errs.append("settings.dhis2.dataSet")
                if not isinstance(per, str) or (per != "" and not DHIS2_PERIOD_RE.match(per)):
                    errs.append("settings.dhis2.period")

    pr = d.get("progress")
    if keys_exactly(pr, {"reviewedModules", "quizAnswers", "bookmarks"}, "progress", errs):
        rm = pr.get("reviewedModules")
        if not isinstance(rm, list) or len(rm) > 60:
            errs.append("progress.reviewedModules")
        else:
            seen_m = set()
            for mid in rm:
                if not isinstance(mid, str) or not MODULE_ID_RE.match(mid) or mid in seen_m:
                    errs.append("progress.reviewedModules.item")
                    break
                seen_m.add(mid)

        qa = pr.get("quizAnswers")
        if not isinstance(qa, dict) or len(qa) > 5000:
            errs.append("progress.quizAnswers")
        else:
            for qid, ans in qa.items():
                if not isinstance(qid, str) or not QUIZ_ID_RE.match(qid):
                    errs.append("progress.quizAnswers.key")
                    break
                if not keys_exactly(ans, {"choice", "correct"}, f"progress.quizAnswers.{qid}", errs):
                    break
                if not is_int(ans.get("choice")) or not (0 <= ans["choice"] <= 5):
                    errs.append(f"progress.quizAnswers.{qid}.choice")
                if not isinstance(ans.get("correct"), bool):
                    errs.append(f"progress.quizAnswers.{qid}.correct")

        bm = pr.get("bookmarks")
        if not isinstance(bm, list) or len(bm) > 250:
            errs.append("progress.bookmarks")
        else:
            seen_b = set()
            for b in bm:
                if not isinstance(b, str) or not BOOKMARK_ID_RE.match(b) or b in seen_b:
                    errs.append("progress.bookmarks.item")
                    break
                seen_b.add(b)

    notes = d.get("notes")
    if not isinstance(notes, list) or len(notes) > 100:
        errs.append("notes")
    else:
        for idx, n in enumerate(notes):
            if not keys_exactly(n, {"id", "topicCode", "policySummary", "updatedDate"}, f"notes[{idx}]", errs):
                break
            if not isinstance(n.get("id"), str) or not re.match(r"^n\d{1,6}$", n["id"]):
                errs.append(f"notes[{idx}].id")
            tc = n.get("topicCode")
            if not isinstance(tc, str) or not re.match(r"^[A-Z0-9-]{2,20}$", tc):
                errs.append(f"notes[{idx}].topicCode")
            ps = n.get("policySummary")
            if not isinstance(ps, str) or not ps.strip() or len(ps) > 240 or BAD_TEXT_RE.search(ps):
                errs.append(f"notes[{idx}].policySummary")
            if not valid_date(n.get("updatedDate")):
                errs.append(f"notes[{idx}].updatedDate")

    meta = d.get("meta")
    if keys_exactly(meta, {"nextId", "lastBackupAt", "sessionsLogged"}, "meta", errs):
        if not is_int(meta.get("nextId")) or not (1 <= meta["nextId"] <= 10000000):
            errs.append("meta.nextId")
        lb = meta.get("lastBackupAt")
        if lb is not None and (not isinstance(lb, str) or not valid_date(lb[:10])):
            errs.append("meta.lastBackupAt")
        if not is_count(meta.get("sessionsLogged"), 100000):
            errs.append("meta.sessionsLogged")

    return errs


def check_backup_text(raw_text):
    errs = []
    if not raw_text or not raw_text.strip():
        return None, ["empty file"]
    if len(raw_text.encode("utf-8")) > MAX_BACKUP_BYTES:
        return None, ["file exceeds 8 MB limit"]
    try:
        obj = json.loads(raw_text, parse_constant=_reject_constant)
    except Exception as exc:
        return None, [f"invalid JSON: {exc}"]

    if isinstance(obj, dict) and obj.get("format") == ENCRYPTED_BACKUP_FORMAT:
        env_errs = validate_encrypted_envelope(obj)
        if env_errs:
            return None, env_errs
        return obj, []

    if not keys_exactly(obj, {"format", "formatVersion", "appVersion", "createdAt", "mode", "checksum", "data"}, "backup", errs):
        return None, errs
    if obj.get("format") != BACKUP_FORMAT:
        errs.append("not an Offline IPC Training & Knowledge Toolkit backup")
    if obj.get("formatVersion") != 1:
        errs.append("unsupported formatVersion")
    if not isinstance(obj.get("appVersion"), str) or not obj["appVersion"]:
        errs.append("missing appVersion")
    if obj.get("mode") not in ("practice", "facility"):
        errs.append("invalid mode")
    ca = obj.get("createdAt")
    if not isinstance(ca, str) or not valid_date(ca[:10]):
        errs.append("invalid createdAt date")
    if errs:
        return None, errs

    if checksum(obj["data"]) != obj.get("checksum"):
        return None, ["checksum mismatch (file damaged or edited)"]

    data_errs = validate_data(obj["data"])
    if data_errs:
        return None, data_errs
    return obj, []


def cmd_check_backup(files):
    rc = 0
    for path in files:
        try:
            with open(path, encoding="utf-8") as fh:
                raw = fh.read()
        except OSError as exc:
            print(f"INVALID  {path}: cannot read ({exc})")
            rc = 1
            continue
        obj, errs = check_backup_text(raw)
        if errs:
            print(f"INVALID  {path}")
            for e in errs:
                print(f"  - {e}")
            rc = 1
        elif obj.get("format") == ENCRYPTED_BACKUP_FORMAT:
            print(f"VALID ENCRYPTED  {path}")
            print(f"  made: {obj['createdAt']}  mode: {obj['mode']}  cipher: {obj['cipher']} ({obj['kdf']} {obj['iterations']} iters)")
        else:
            d = obj["data"]
            n_mod = len(d["progress"]["reviewedModules"])
            n_q = len(d["progress"]["quizAnswers"])
            n_ok = sum(1 for v in d["progress"]["quizAnswers"].values() if v["correct"])
            print(f"VALID    {path}")
            print(f"  made: {obj['createdAt']}  mode: {obj['mode']}  app: {obj['appVersion']}")
            print(f"  track: {d['settings']['activeTrack']}  modules reviewed: {n_mod}/30  quiz: {n_ok}/{n_q} correct")
    return rc


def _parse_nonneg_int(val, col):
    s = str(val or "").strip()
    if not re.match(r"^\d+$", s):
        raise ValueError(f"bad integer in {col}: {s!r}")
    return int(s)


def cmd_combine_reports(files, by_mode="track", out_path=None):
    groups = {}
    for path in files:
        with open(path, encoding="utf-8-sig", newline="") as fh:
            reader = csv.DictReader(fh)
            if not reader.fieldnames:
                raise ValueError(f"{path}: empty CSV")
            missing = [c for c in ("track", "sessions", "modules_reviewed", "questions_answered", "questions_correct") if c not in reader.fieldnames]
            if missing:
                raise ValueError(f"{path}: missing columns {missing}")
            for row in reader:
                tr = (row.get("track") or "").strip().lstrip("'")
                if not tr or tr.upper() == "ALL":
                    key = "ALL" if by_mode == "all" else tr or "unspecified"
                else:
                    key = "ALL" if by_mode == "all" else tr
                sess = _parse_nonneg_int(row.get("sessions"), "sessions")
                mods = _parse_nonneg_int(row.get("modules_reviewed"), "modules_reviewed")
                qa = _parse_nonneg_int(row.get("questions_answered"), "questions_answered")
                qc = _parse_nonneg_int(row.get("questions_correct"), "questions_correct")
                if qc > qa:
                    raise ValueError(f"{path}: questions_correct ({qc}) > questions_answered ({qa})")
                g = groups.setdefault(key, {"sessions": 0, "modules": 0, "qa": 0, "qc": 0})
                g["sessions"] += sess
                g["modules"] += mods
                g["qa"] += qa
                g["qc"] += qc

    rows = [REPORT_HEADER]
    for key in sorted(groups.keys()):
        g = groups[key]
        pct = ""
        if g["qa"] > 0:
            raw = 100.0 * g["qc"] / g["qa"]
            pct = f"{raw:.1f}"
        rows.append([key, g["sessions"], g["modules"], g["qa"], g["qc"], pct])

    csv_text = write_guarded_csv(rows).replace("\r\n", "\n")
    if out_path:
        with open(out_path, "w", encoding="utf-8-sig", newline="") as fh:
            fh.write(csv_text)
    else:
        sys.stdout.write(csv_text)
    return 0


def build_dhis2_from_backup(backup_obj, org_unit=None, dataset=None, period=None, complete_date=None):
    if backup_obj.get("format") == ENCRYPTED_BACKUP_FORMAT:
        raise ValueError("Encrypted backup must be decrypted in browser before DHIS2 CLI export")
    d = backup_obj["data"]
    dh_cfg = d.get("settings", {}).get("dhis2", {})
    c_date = (complete_date or backup_obj.get("createdAt", "")[:10] or date.today().isoformat())
    ou = (org_unit or dh_cfg.get("orgUnit") or "FACILITY_OU_UID").strip()
    ds = (dataset or dh_cfg.get("dataSet") or "IPC_TRN_DATASET").strip()
    per = (period or dh_cfg.get("period") or (c_date[:4] + c_date[5:7])).strip()
    default_coc = ""

    if not ou or not DHIS2_CODE_RE.match(ou):
        raise ValueError(f"Invalid DHIS2 orgUnit: {ou!r}")
    if not ds or not DHIS2_CODE_RE.match(ds):
        raise ValueError(f"Invalid DHIS2 dataSet: {ds!r}")
    if not DHIS2_PERIOD_RE.match(per):
        raise ValueError(f"Invalid DHIS2 period (expected YYYYMM or YYYYQn): {per!r}")
    if not valid_date(c_date):
        raise ValueError(f"Invalid completeDate: {c_date!r}")

    qa_dict = d["progress"]["quizAnswers"]
    n_ans = len(qa_dict)
    n_corr = sum(1 for v in qa_dict.values() if v.get("correct") is True)
    pct_num = (100.0 * n_corr / n_ans) if n_ans > 0 else 0.0
    thr = d["settings"]["passThreshold"]
    passed = "1" if (n_ans > 0 and pct_num >= thr) else "0"
    sessions = d["meta"].get("sessionsLogged", 0)
    mods_rev = len(d["progress"]["reviewedModules"])
    comment = f"track:{d['settings']['activeTrack']}"

    elements = [
        ("IPC_TRN_SESSIONS", str(sessions)),
        ("IPC_TRN_MODULES_REV", str(mods_rev)),
        ("IPC_TRN_QUIZ_ANS", str(n_ans)),
        ("IPC_TRN_QUIZ_CORR", str(n_corr)),
        ("IPC_TRN_QUIZ_PCT", f"{pct_num:.1f}"),
        ("IPC_TRN_PASS_FLAG", passed),
    ]

    json_payload = {
        "dataSet": ds,
        "completeDate": c_date,
        "period": per,
        "orgUnit": ou,
        "dataValues": [
            {
                "dataElement": de,
                "value": val,
                "comment": comment,
            }
            for de, val in elements
        ],
    }

    csv_rows = [DHIS2_CSV_HEADER]
    for de, val in elements:
        csv_rows.append([de, per, ou, default_coc, default_coc, val, "ipc_toolkit_offline", c_date, comment, "false"])

    return json_payload, write_guarded_csv(csv_rows)


def cmd_export_dhis2(input_files, fmt="json", org_unit=None, dataset=None, period=None, coc="", out_path=None):
    total_sessions = 0
    total_mods = 0
    total_qa = 0
    total_qc = 0
    tracks = set()
    inferred_ou = None
    inferred_ds = None
    inferred_per = None
    inferred_date = None
    pass_thr = 80

    for path in input_files:
        if path.lower().endswith(".csv"):
            try:
                with open(path, encoding="utf-8-sig", newline="") as fh:
                    reader = csv.DictReader(fh)
                    if not reader.fieldnames:
                        sys.stderr.write(f"ERROR ({path}): empty CSV\n")
                        return 1
                    missing = [c for c in ("track", "sessions", "modules_reviewed", "questions_answered", "questions_correct") if c not in reader.fieldnames]
                    if missing:
                        sys.stderr.write(f"ERROR ({path}): missing columns {missing}\n")
                        return 1
                    for r in reader:
                        raw_tr = (r.get("track") or "ALL").strip().lstrip("'")
                        norm_tr = "ALL" if raw_tr.upper() == "ALL" else (raw_tr.lower() if raw_tr.lower() in TRACK_IDS else "custom")
                        tracks.add(norm_tr)
                        sess = _parse_nonneg_int(r.get("sessions") or "0", "sessions")
                        mods = _parse_nonneg_int(r.get("modules_reviewed") or "0", "modules_reviewed")
                        qa = _parse_nonneg_int(r.get("questions_answered") or "0", "questions_answered")
                        qc = _parse_nonneg_int(r.get("questions_correct") or "0", "questions_correct")
                        if qc > qa:
                            sys.stderr.write(f"ERROR ({path}): questions_correct ({qc}) > questions_answered ({qa})\n")
                            return 1
                        total_sessions += sess
                        total_mods += mods
                        total_qa += qa
                        total_qc += qc
            except (OSError, ValueError) as exc:
                sys.stderr.write(f"ERROR ({path}): {exc}\n")
                return 1
        else:
            with open(path, encoding="utf-8") as fh:
                obj, errs = check_backup_text(fh.read())
            if errs:
                for e in errs:
                    sys.stderr.write(f"ERROR ({path}): {e}\n")
                return 1
            if obj.get("format") == ENCRYPTED_BACKUP_FORMAT:
                sys.stderr.write(f"ERROR ({path}): Encrypted backup must be decrypted in browser before DHIS2 CLI export\n")
                return 1
            d = obj["data"]
            dh_cfg = d.get("settings", {}).get("dhis2", {})
            inferred_ou = inferred_ou or dh_cfg.get("orgUnit")
            inferred_ds = inferred_ds or dh_cfg.get("dataSet")
            inferred_per = inferred_per or dh_cfg.get("period")
            inferred_date = inferred_date or (obj.get("createdAt") or "")[:10]
            pass_thr = d["settings"]["passThreshold"]
            tracks.add(d["settings"]["activeTrack"])
            total_sessions += d["meta"].get("sessionsLogged", 0)
            total_mods += len(d["progress"]["reviewedModules"])
            qa_dict = d["progress"]["quizAnswers"]
            total_qa += len(qa_dict)
            total_qc += sum(1 for v in qa_dict.values() if v.get("correct") is True)

    c_date = inferred_date if (inferred_date and valid_date(inferred_date)) else date.today().isoformat()
    ou = (org_unit or inferred_ou or "FACILITY_OU_UID").strip()
    ds = (dataset or inferred_ds or "IPC_TRN_DATASET").strip()
    per = (period or inferred_per or (c_date[:4] + c_date[5:7])).strip()
    default_coc = (coc or "").strip()

    if not ou or not DHIS2_CODE_RE.match(ou):
        sys.stderr.write(f"ERROR: Invalid DHIS2 orgUnit: {ou!r}\n")
        return 1
    if not ds or not DHIS2_CODE_RE.match(ds):
        sys.stderr.write(f"ERROR: Invalid DHIS2 dataSet: {ds!r}\n")
        return 1
    if not DHIS2_PERIOD_RE.match(per):
        sys.stderr.write(f"ERROR: Invalid DHIS2 period (expected YYYYMM or YYYYQn): {per!r}\n")
        return 1
    if default_coc and not DHIS2_CODE_RE.match(default_coc):
        sys.stderr.write(f"ERROR: Invalid DHIS2 categoryOptionCombo: {default_coc!r}\n")
        return 1

    pct_num = (100.0 * total_qc / total_qa) if total_qa > 0 else 0.0
    passed = "1" if (total_qa > 0 and pct_num >= pass_thr) else "0"
    comment = f"track:{sorted(tracks)[0]}" if len(tracks) == 1 else f"tracks:{len(tracks)}"

    elements = [
        ("IPC_TRN_SESSIONS", str(total_sessions)),
        ("IPC_TRN_MODULES_REV", str(total_mods)),
        ("IPC_TRN_QUIZ_ANS", str(total_qa)),
        ("IPC_TRN_QUIZ_CORR", str(total_qc)),
        ("IPC_TRN_QUIZ_PCT", f"{pct_num:.1f}"),
        ("IPC_TRN_PASS_FLAG", passed),
    ]

    data_values = []
    for de, val in elements:
        dv = {"dataElement": de, "value": val, "comment": comment}
        if default_coc:
            dv["categoryOptionCombo"] = default_coc
        data_values.append(dv)

    json_payload = {
        "dataSet": ds,
        "completeDate": c_date,
        "period": per,
        "orgUnit": ou,
        "dataValues": data_values,
    }
    if default_coc:
        json_payload["attributeOptionCombo"] = default_coc

    csv_rows = [DHIS2_CSV_HEADER]
    for de, val in elements:
        csv_rows.append([de, per, ou, default_coc, default_coc, val, "ipc_toolkit_offline", c_date, comment, "false"])

    text = json.dumps(json_payload, indent=2) + "\n" if fmt == "json" else write_guarded_csv(csv_rows)
    if out_path:
        with open(out_path, "w", encoding="utf-8", newline="") as fh:
            fh.write(text)
    else:
        sys.stdout.write(text)
    return 0


def verify_catalog(root_dir):
    errs = []
    app_path = os.path.join(root_dir, "ipc-training-kit.html")
    csv_path = os.path.join(root_dir, "evidence", "evidence-register.csv")
    fk_dir = os.path.join(root_dir, "field-kit")

    with open(csv_path, encoding="utf-8-sig", newline="") as fh:
        rows = list(csv.DictReader(fh))
    reg_ids = {r["id"].strip() for r in rows if r.get("id")}
    if not reg_ids:
        errs.append("evidence-register.csv has no IDs")

    with open(app_path, encoding="utf-8") as fh:
        app_html = fh.read()

    if "default-src 'none'" not in app_html:
        errs.append("ipc-training-kit.html missing strict default-src 'none' CSP")

    app_ids = set(f"E-{m}" for m in EVIDENCE_ID_RE.findall(app_html))
    unknown = sorted(app_ids - reg_ids)
    if unknown:
        errs.append(f"ipc-training-kit.html references unknown evidence IDs: {unknown}")

    for fn in sorted(os.listdir(fk_dir)):
        if not fn.endswith(".html"):
            continue
        p = os.path.join(fk_dir, fn)
        with open(p, encoding="utf-8") as fh:
            txt = fh.read()
        if re.search(r"<script\b", txt, re.IGNORECASE):
            errs.append(f"field-kit/{fn} contains <script> tag")
        if "default-src 'none'" not in txt:
            errs.append(f"field-kit/{fn} missing strict CSP")
        f_ids = set(f"E-{m}" for m in EVIDENCE_ID_RE.findall(txt))
        bad_f = sorted(f_ids - reg_ids)
        if bad_f:
            errs.append(f"field-kit/{fn} references unknown evidence IDs: {bad_f}")

    return errs, len(reg_ids), len(app_ids)


def main(argv=None):
    parser = argparse.ArgumentParser(description="Offline IPC Training & Knowledge Toolkit helper v2.0.0 (stdlib only)")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_chk = sub.add_parser("check-backup", help="Verify plain or AES-256-GCM encrypted backup JSON files")
    p_chk.add_argument("files", nargs="+")

    p_comb = sub.add_parser("combine-training-reports", help="Combine anonymous training CSV exports")
    p_comb.add_argument("files", nargs="+")
    p_comb.add_argument("--by", choices=["track", "all"], default="track")
    p_comb.add_argument("-o", "--out", default=None)

    p_dhis = sub.add_parser("export-dhis2", help="Export aggregate training data in DHIS2 JSON or CSV format")
    p_dhis.add_argument("files", nargs="+")
    p_dhis.add_argument("--format", choices=["json", "csv"], default="json")
    p_dhis.add_argument("--org-unit", default=None)
    p_dhis.add_argument("--dataset", default=None)
    p_dhis.add_argument("--period", default=None)
    p_dhis.add_argument("--coc", default="")
    p_dhis.add_argument("-o", "--out", default=None)

    p_ver = sub.add_parser("verify-catalog", help="Verify evidence IDs, strict CSP, and zero-script field-kit files")
    p_ver.add_argument("root", nargs="?", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

    args = parser.parse_args(argv)
    if args.cmd == "check-backup":
        return cmd_check_backup(args.files)
    if args.cmd == "combine-training-reports":
        return cmd_combine_reports(args.files, by_mode=args.by, out_path=args.out)
    if args.cmd == "export-dhis2":
        return cmd_export_dhis2(args.files, fmt=args.format, org_unit=args.org_unit, dataset=args.dataset, period=args.period, coc=args.coc, out_path=args.out)
    if args.cmd == "verify-catalog":
        errs, n_reg, n_app = verify_catalog(args.root)
        if errs:
            for e in errs:
                print("ERROR:", e)
            return 1
        print(f"OK  Evidence IDs in register: {n_reg}, referenced in app: {n_app}; all field-kit sheets script-free with strict CSP.")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())
