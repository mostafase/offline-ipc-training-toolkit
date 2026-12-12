"""Tests for tools/ipc_train_tool.py v2.0.0 (Python stdlib unittest; zero network).

Run: python3 -m unittest tests/test_ipc_train_tool.py -v

License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
"""
import contextlib
import io
import json
import os
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "tools"))
import ipc_train_tool  # noqa: E402

SAMPLE = os.path.join(ROOT, "sample-data", "practice-training-backup.json")
SAMPLE_ENC = os.path.join(ROOT, "sample-data", "sample-encrypted-backup.json")
UNICODE = os.path.join(HERE, "fixtures", "unicode-training-backup.json")
CSV_A = os.path.join(ROOT, "sample-data", "sample-training-summary.csv")
CSV_B = os.path.join(HERE, "fixtures", "second-training-summary.csv")


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def resign(b):
    b["checksum"] = ipc_train_tool.checksum(b["data"])
    return b


class BackupValidationTests(unittest.TestCase):
    def test_js_sample_backup_validates_in_python(self):
        with open(SAMPLE, encoding="utf-8") as fh:
            obj, errs = ipc_train_tool.check_backup_text(fh.read())
        self.assertEqual(errs, [])
        self.assertEqual(obj["mode"], "practice")

    def test_encrypted_aes_256_gcm_envelope_validates_in_python(self):
        with open(SAMPLE_ENC, encoding="utf-8") as fh:
            obj, errs = ipc_train_tool.check_backup_text(fh.read())
        self.assertEqual(errs, [])
        self.assertEqual(obj["cipher"], "AES-256-GCM")
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            rc = ipc_train_tool.main(["check-backup", SAMPLE_ENC])
        self.assertEqual(rc, 0)
        self.assertIn("VALID ENCRYPTED", out.getvalue())

    def test_unicode_utf8_checksum_parity_with_js(self):
        b = load(UNICODE)
        self.assertEqual(ipc_train_tool.checksum(b["data"]), b["checksum"])
        _, errs = ipc_train_tool.check_backup_text(json.dumps(b, ensure_ascii=False))
        self.assertEqual(errs, [])

    def test_tampered_backup_rejected(self):
        b = load(SAMPLE)
        b["data"]["settings"]["passThreshold"] = 55
        _, errs = ipc_train_tool.check_backup_text(json.dumps(b))
        self.assertTrue(any("checksum" in e for e in errs), errs)

    def test_extra_identifier_field_rejected_even_with_valid_checksum(self):
        b = load(SAMPLE)
        b["data"]["settings"]["employeeId"] = "EMP-999"
        _, errs = ipc_train_tool.check_backup_text(json.dumps(resign(b)))
        self.assertIn('settings: unexpected field "employeeId"', errs)

    def test_boolean_rejected_where_int_required(self):
        b = load(SAMPLE)
        b["data"]["meta"]["sessionsLogged"] = True
        _, errs = ipc_train_tool.check_backup_text(json.dumps(resign(b)))
        self.assertTrue(errs)

    def test_cli_check_backup_exit_codes(self):
        with tempfile.TemporaryDirectory(dir=HERE) as tmp:
            bad = os.path.join(tmp, "bad.json")
            with open(bad, "w", encoding="utf-8") as fh:
                fh.write("corrupt")
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                self.assertEqual(ipc_train_tool.main(["check-backup", SAMPLE]), 0)
                self.assertEqual(ipc_train_tool.main(["check-backup", SAMPLE, bad]), 1)
            self.assertIn("VALID", out.getvalue())
            self.assertIn("INVALID", out.getvalue())


class ReportDhis2AndCatalogTests(unittest.TestCase):
    def test_combine_reports_sums_counts_then_recalculates(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            rc = ipc_train_tool.cmd_combine_reports([CSV_A, CSV_B], by_mode="all")
        self.assertEqual(rc, 0)
        lines = out.getvalue().strip().splitlines()
        self.assertEqual(len(lines), 2)
        self.assertEqual(lines[1], "ALL,4,7,10,9,90.0")

    def test_formula_injection_guard_in_python_csv_and_combine(self):
        self.assertEqual(ipc_train_tool.csv_safe_cell("=CMD()"), "'=CMD()")
        self.assertEqual(ipc_train_tool.csv_safe_cell("  =1+1"), "'  =1+1")
        self.assertEqual(ipc_train_tool.csv_safe_cell("|calc"), "'|calc")
        with tempfile.TemporaryDirectory(dir=HERE) as tmp:
            mal_csv = os.path.join(tmp, "mal.csv")
            with open(mal_csv, "w", encoding="utf-8") as fh:
                fh.write("track,sessions,modules_reviewed,questions_answered,questions_correct,accuracy_percent\n")
                fh.write("=CMD()|calc,1,2,5,4,80.0\n")
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                rc = ipc_train_tool.cmd_combine_reports([mal_csv], by_mode="track")
            self.assertEqual(rc, 0)
            lines = out.getvalue().strip().splitlines()
            self.assertTrue(lines[1].startswith("'=CMD()|calc,"), lines[1])

    def test_export_dhis2_json_and_csv(self):
        out_json = io.StringIO()
        with contextlib.redirect_stdout(out_json):
            rc = ipc_train_tool.main([
                "export-dhis2", CSV_A, CSV_B,
                "--org-unit", "Rp268JB6Ne4", "--dataset", "IPC_TRN_DATASET",
                "--period", "202611", "--format", "json"
            ])
        self.assertEqual(rc, 0)
        payload = json.loads(out_json.getvalue())
        self.assertEqual(payload["orgUnit"], "Rp268JB6Ne4")
        self.assertEqual(payload["period"], "202611")
        dv = {x["dataElement"]: x["value"] for x in payload["dataValues"]}
        self.assertEqual(dv["IPC_TRN_SESSIONS"], "4")
        self.assertEqual(dv["IPC_TRN_QUIZ_ANS"], "10")
        self.assertEqual(dv["IPC_TRN_QUIZ_CORR"], "9")
        self.assertEqual(dv["IPC_TRN_QUIZ_PCT"], "90.0")

        out_csv = io.StringIO()
        with contextlib.redirect_stdout(out_csv):
            rc2 = ipc_train_tool.main([
                "export-dhis2", SAMPLE,
                "--org-unit", "Rp268JB6Ne4", "--dataset", "IPC_TRN_DATASET",
                "--period", "2026Q4", "--format", "csv"
            ])
        self.assertEqual(rc2, 0)
        csv_lines = out_csv.getvalue().strip().splitlines()
        self.assertEqual(
            csv_lines[0],
            "dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup"
        )
        self.assertEqual(len(csv_lines), 7)

    def test_dhis2_export_preserves_zero_logged_sessions(self):
        output = io.StringIO()
        with tempfile.TemporaryDirectory(dir=HERE) as tmp:
            path = os.path.join(tmp, "zero.csv")
            with open(path, "w", encoding="utf-8") as stream:
                stream.write("track,sessions,modules_reviewed,questions_answered,questions_correct\nALL,0,0,0,0\n")
            with contextlib.redirect_stdout(output):
                result = ipc_train_tool.cmd_export_dhis2([path], org_unit="UNIT", period="202612")
        self.assertEqual(result, 0)
        data = json.loads(output.getvalue())["dataValues"]
        self.assertEqual(next(item["value"] for item in data if item["dataElement"] == "IPC_TRN_SESSIONS"), "0")

    def test_verify_catalog_passes_75_entries(self):
        errs, n_reg, n_app = ipc_train_tool.verify_catalog(ROOT)
        self.assertEqual(errs, [])
        self.assertEqual(n_reg, 75)
        self.assertGreaterEqual(n_app, 70)

    def test_30_modules_and_1050_plus_questions_accepted_in_backup(self):
        b = load(SAMPLE)
        b["data"]["progress"]["reviewedModules"] = [f"m{i}" for i in range(1, 31)]
        b["data"]["progress"]["quizAnswers"]["q33"] = {"choice": 1, "correct": True}
        b["data"]["progress"]["quizAnswers"]["q1050"] = {"choice": 2, "correct": True}
        b["data"]["progress"]["bookmarks"] = ["m1", "m30", "iso-cdiff", "dev-01", "lit-12"]
        _, errs = ipc_train_tool.check_backup_text(json.dumps(resign(b)))
        self.assertEqual(errs, [])

    def test_free_text_phi_bookmark_rejected_and_dhis2_csv_track_sanitized(self):
        b = load(SAMPLE)
        b["data"]["progress"]["bookmarks"] = ["Nurse Jane Doe"]
        _, errs = ipc_train_tool.check_backup_text(json.dumps(resign(b)))
        self.assertIn("progress.bookmarks.item", errs)

        with tempfile.TemporaryDirectory(dir=HERE) as tmp:
            phi_csv = os.path.join(tmp, "untrusted.csv")
            with open(phi_csv, "w", encoding="utf-8") as fh:
                fh.write("track,sessions,modules_reviewed,questions_answered,questions_correct,accuracy_percent\n")
                fh.write("JaneDoe_WardA,2,4,10,8,80.0\n")
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                rc = ipc_train_tool.main([
                    "export-dhis2", phi_csv,
                    "--org-unit", "Rp268JB6Ne4", "--dataset", "IPC_TRN_DATASET",
                    "--period", "202611", "--format", "json"
                ])
            self.assertEqual(rc, 0)
            payload = json.loads(out.getvalue())
            for dv in payload["dataValues"]:
                self.assertEqual(dv["comment"], "track:custom")
                self.assertNotIn("JaneDoe", dv["comment"])

    def test_tool_has_no_network_imports(self):
        with open(os.path.join(ROOT, "tools", "ipc_train_tool.py"), encoding="utf-8") as fh:
            src = fh.read()
        for mod in ("socket", "urllib", "http", "requests", "ftplib", "smtplib"):
            self.assertNotRegex(src, r"^\s*(import|from)\s+%s\b" % mod)


if __name__ == "__main__":
    unittest.main()
