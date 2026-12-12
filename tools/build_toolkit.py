#!/usr/bin/env python3
"""Deterministic single-file compiler for Offline IPC Training & Knowledge Toolkit v2.0.0.

Compiles modular source files under src/ plus embedded printable sheets & guides
(via sync_embedded_kit.py) into standalone root ipc-training-kit.html.

Usage:
  python3 tools/build_toolkit.py          # Build ipc-training-kit.html + ALL-PRINTABLE-SHEETS.html
  python3 tools/build_toolkit.py --check  # Verify ipc-training-kit.html is byte-for-byte up to date

Standard library only. Zero external dependencies. Zero network access.
License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
"""

from __future__ import annotations

import glob
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC_DIR = os.path.join(ROOT, "src")
APP_OUT = os.path.join(ROOT, "ipc-training-kit.html")

sys.path.insert(0, HERE)
import sync_embedded_kit  # noqa: E402


def read_utf8(path: str) -> str:
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def assemble_data_script() -> str:
    cur_files = sorted(glob.glob(os.path.join(SRC_DIR, "curriculum", "*.js")))
    quiz_files = sorted(glob.glob(os.path.join(SRC_DIR, "quizzes", "*.js")))
    job_aids_path = os.path.join(SRC_DIR, "job_aids_data.js")

    if not cur_files:
        raise FileNotFoundError("No curriculum/*.js files found in src/curriculum/")
    if not os.path.isfile(job_aids_path):
        raise FileNotFoundError("Missing src/job_aids_data.js")
    if not quiz_files:
        raise FileNotFoundError("No quizzes/*.js files found in src/quizzes/")

    parts = [
        "/* ==========================================================================",
        "   IPC_KNOWLEDGE — Synthesized WHO, CDC/HICPAC, APIC, SHEA & ASTM/AAMI Data",
        "   Auto-assembled from modular src/curriculum/, src/job_aids_data.js & src/quizzes/",
        "   ========================================================================== */",
        "(function (root) {",
        "  'use strict';",
        "  var TRACKS = [",
        "    { id: 'all', code: 'ALL' },",
        "    { id: 'clinical', code: 'CLINICAL' },",
        "    { id: 'evs', code: 'EVS' },",
        "    { id: 'cssd', code: 'CSSD' },",
        "    { id: 'ipc_lead', code: 'IPC_LEAD' }",
        "  ];",
        "  var MODULES = [];",
        "  var LITERATURE_DB = [];",
        "  var ISOLATION_DB = [];",
        "  var SPAULDING_DB = [];",
        "  var DEVICE_DB = [];",
        "  var WASTE_DB = [];",
        "  var BUNDLES_DB = [];",
        "  var DISINFECTANT_DB = [];",
        "  var QUIZ_QUESTIONS = [];",
        "",
    ]

    for p in cur_files:
        parts.append(f"  /* --- {os.path.relpath(p, ROOT)} --- */")
        parts.append(read_utf8(p).strip())
        parts.append("")

    parts.append("  /* --- src/job_aids_data.js --- */")
    parts.append(read_utf8(job_aids_path).strip())
    parts.append("")

    for p in quiz_files:
        parts.append(f"  /* --- {os.path.relpath(p, ROOT)} --- */")
        parts.append(read_utf8(p).strip())
        parts.append("")

    parts.extend([
        "  root.IPC_KNOWLEDGE = {",
        "    TRACKS: TRACKS,",
        "    MODULES: MODULES,",
        "    LITERATURE_DB: LITERATURE_DB,",
        "    ISOLATION_DB: ISOLATION_DB,",
        "    SPAULDING_DB: SPAULDING_DB,",
        "    DEVICE_DB: DEVICE_DB,",
        "    WASTE_DB: WASTE_DB,",
        "    BUNDLES_DB: BUNDLES_DB,",
        "    DISINFECTANT_DB: DISINFECTANT_DB,",
        "    QUIZ_QUESTIONS: QUIZ_QUESTIONS",
        "  };",
        "})(typeof window !== 'undefined' ? window : globalThis);",
    ])
    return "\n".join(parts)


def build_html_string() -> tuple[str, str]:
    tpl = read_utf8(os.path.join(SRC_DIR, "template.html"))
    core_js = read_utf8(os.path.join(SRC_DIR, "core.js")).strip()
    data_js = assemble_data_script()
    strings_js = read_utf8(os.path.join(SRC_DIR, "strings.js")).strip()
    app_js = read_utf8(os.path.join(SRC_DIR, "app.js")).strip()

    for marker in ("/* __SLOT_CORE__ */", "/* __SLOT_DATA__ */", "/* __SLOT_STRINGS__ */", "/* __SLOT_APP__ */"):
        if marker not in tpl:
            raise ValueError(f"Missing slot marker {marker} in src/template.html")

    for name, js_blob in (("core.js", core_js), ("data", data_js), ("strings.js", strings_js), ("app.js", app_js)):
        if "</script" in js_blob.lower():
            raise ValueError(f"Unescaped </script sequence found in {name}; use <\\/script instead.")

    out = tpl
    out = out.replace("/* __SLOT_CORE__ */", core_js)
    out = out.replace("/* __SLOT_DATA__ */", data_js)
    out = out.replace("/* __SLOT_STRINGS__ */", strings_js)
    out = out.replace("/* __SLOT_APP__ */", app_js)

    payload, all_sheets_html = sync_embedded_kit.build_embedded_payload()
    embedded_block = sync_embedded_kit.format_embedded_block(payload)
    start_m = sync_embedded_kit.KIT_START_MARKER
    end_m = sync_embedded_kit.KIT_END_MARKER
    s_idx = out.index(start_m)
    e_idx = out.index(end_m) + len(end_m)
    out = out[:s_idx] + embedded_block + out[e_idx:]
    if not out.endswith("\n"):
        out += "\n"
    return out, all_sheets_html


def main(argv: list[str] | None = None) -> int:
    args = argv if argv is not None else sys.argv[1:]
    check_only = "--check" in args

    app_html, all_sheets_html = build_html_string()

    if check_only:
        cur_app = read_utf8(APP_OUT) if os.path.isfile(APP_OUT) else ""
        cur_sheets = read_utf8(sync_embedded_kit.ALL_SHEETS_PATH) if os.path.isfile(sync_embedded_kit.ALL_SHEETS_PATH) else ""
        if cur_app != app_html:
            print("ERROR: ipc-training-kit.html is out of sync with src/ or field-kit/. Run: python3 tools/build_toolkit.py")
            return 1
        if cur_sheets != all_sheets_html:
            print("ERROR: field-kit/ALL-PRINTABLE-SHEETS.html is out of sync. Run: python3 tools/build_toolkit.py")
            return 1
        print("OK: ipc-training-kit.html and ALL-PRINTABLE-SHEETS.html match modular sources byte-for-byte.")
        return 0

    with open(sync_embedded_kit.ALL_SHEETS_PATH, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(all_sheets_html)
    with open(APP_OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(app_html)
    print(f"Built {APP_OUT} ({len(app_html.encode('utf-8')):,} bytes) and {sync_embedded_kit.ALL_SHEETS_PATH}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
