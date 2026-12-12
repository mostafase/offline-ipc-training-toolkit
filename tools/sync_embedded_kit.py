#!/usr/bin/env python3
"""
Synchronize standalone printable field-kit sheets, evidence register, and markdown
guides into:
  1. field-kit/ALL-PRINTABLE-SHEETS.html (single zero-script printable packet)
  2. <script id="ipc-embedded-kit"> inside ipc-training-kit.html (so every sheet &
     guide opens and prints inside the app even under Android content:// URIs)

Standard library only. Zero network access.
License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
"""

from __future__ import annotations

import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP_PATH = os.path.join(ROOT, "ipc-training-kit.html")
ALL_SHEETS_PATH = os.path.join(ROOT, "field-kit", "ALL-PRINTABLE-SHEETS.html")

KIT_START_MARKER = "<!-- EMBEDDED-KIT-START -->"
KIT_END_MARKER = "<!-- EMBEDDED-KIT-END -->"

HTML_SOURCES = [
    ("field-kit/index.html", "index", "Facilitator & Training Field Kit Index", False),
    ("field-kit/quick-start.html", "quick-start", "1. One-page training quick start", True),
    ("field-kit/pocket-card-precautions-and-ppe.html", "pocket-card-precautions-and-ppe", "2. Pocket card: Isolation precautions & PPE/ASTM tiers", True),
    ("field-kit/pocket-card-disinfectants-and-spaulding.html", "pocket-card-disinfectants-and-spaulding", "3. Pocket card: Disinfectant dilutions & Spaulding matrix", True),
    ("field-kit/competency-hand-hygiene-and-ppe.html", "competency-hand-hygiene-and-ppe", "4. Competency checklist: Hand hygiene & PPE don/doff", True),
    ("field-kit/competency-cleaning-and-reprocessing.html", "competency-cleaning-and-reprocessing", "5. Competency checklist: Cleaning & CSSD reprocessing", True),
    ("field-kit/facilitator-session-guide.html", "facilitator-session-guide", "6. Facilitator 45-minute workshop & debrief guide", True),
    ("field-kit/pre-post-training-assessment.html", "pre-post-training-assessment", "7. Printable 25-question pre/post test & answer key", True),
    ("field-kit/data-handling-and-training-log.html", "data-handling-and-training-log", "8. Role-based training log & data-handling plan", True),
    ("field-kit/ipc-lead-review-and-pilot-checklist.html", "ipc-lead-review-and-pilot-checklist", "9. IPC lead review & training pilot checklist", True),
    ("evidence/evidence-register.html", "evidence-register", "Offline evidence & source register", False),
]

MD_SOURCES = [
    ("docs/DEVICE-TESTING.md", "device-testing", "Device testing, platform coverage & storage guide"),
    ("docs/DHIS2-INTEGRATION.md", "dhis2-integration", "DHIS2 aggregate export & admin mapping guide"),
    ("docs/CONTENT-AUDIT-AND-VALIDATION-STATUS.md", "content-audit-status", "Content audit, review gates & pre-clinical status"),
    ("docs/TRANSLATING.md", "translating", "Interface locale matrix & translation guide"),
    ("docs/DEPENDENCY-REVIEW.md", "dependency-review", "Dependency & cryptography review"),
    ("SECURITY.md", "security-policy", "Security, data lifecycle & private reporting policy"),
]

CSV_SOURCES = [
    "evidence/evidence-register.csv",
]

MD_SCOPED_CSS = """
@page { size: auto; margin: 12mm; }
.fk-sheet-md, .fk-sheet-md * { box-sizing: border-box; }
.fk-sheet-md {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #111;
  background: #fff;
  padding: 10px;
  font-size: 13.5px;
  line-height: 1.45;
  max-width: 190mm;
  margin: 0 auto;
}
.fk-sheet-md h1 { font-size: 19px; margin: 0 0 8px 0; border-bottom: 2px solid #000; padding-bottom: 4px; }
.fk-sheet-md h2 { font-size: 15px; margin: 14px 0 6px 0; border-bottom: 1px solid #999; padding-bottom: 2px; }
.fk-sheet-md h3 { font-size: 13.5px; margin: 10px 0 4px 0; }
.fk-sheet-md p, .fk-sheet-md ul, .fk-sheet-md ol { margin: 6px 0; }
.fk-sheet-md ul, .fk-sheet-md ol { padding-left: 20px; }
.fk-sheet-md li { margin-bottom: 4px; }
.fk-sheet-md hr { border: 0; border-top: 1px solid #bbb; margin: 12px 0; }
.fk-sheet-md blockquote { margin: 8px 0; padding: 6px 10px; border-left: 3px solid #12324f; background: #f5f7fa; }
.fk-sheet-md code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; background: #eef1f5; padding: 1px 4px; border-radius: 3px; }
.fk-sheet-md pre { background: #f4f6f8; border: 1px solid #ccc; padding: 8px 10px; overflow-x: auto; font-size: 12px; line-height: 1.35; }
.fk-sheet-md pre code { background: transparent; padding: 0; }
.fk-sheet-md table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 12px; }
.fk-sheet-md th, .fk-sheet-md td { border: 1px solid #000; padding: 4px 6px; text-align: left; vertical-align: top; }
.fk-sheet-md th { background: #eee; }
@media print {
  .fk-sheet-md { padding: 0; font-size: 11px; max-width: 100%; }
}
""".strip()


def scope_single_selector(sel: str, scope_cls: str) -> str:
    s = sel.strip()
    if not s:
        return s
    if s == "*":
        return f".{scope_cls}, .{scope_cls} *"
    if s in ("body", "html", "html body"):
        return f".{scope_cls}"
    if s.startswith("body") and (len(s) == 4 or s[4] in " .:#[>~+"):
        return f".{scope_cls}" + s[4:]
    if s.startswith("html") and (len(s) == 4 or s[4] in " .:#[>~+"):
        return f".{scope_cls}" + s[4:]
    return f".{scope_cls} {s}"


def scope_css(css_text: str, scope_cls: str, keep_page: bool = True) -> str:
    clean = re.sub(r"/\*.*?\*/", "", css_text, flags=re.DOTALL)
    out = []
    i = 0
    n = len(clean)
    while i < n:
        while i < n and clean[i].isspace():
            i += 1
        if i >= n:
            break
        brace_idx = clean.find("{", i)
        if brace_idx == -1:
            break
        header = clean[i:brace_idx].strip()
        depth = 1
        j = brace_idx + 1
        while j < n and depth > 0:
            if clean[j] == "{":
                depth += 1
            elif clean[j] == "}":
                depth -= 1
            j += 1
        inner = clean[brace_idx + 1 : j - 1]
        if header.startswith("@page"):
            if keep_page:
                out.append(f"{header} {{ {inner.strip()} }}")
        elif header.startswith("@media") or header.startswith("@supports"):
            scoped_inner = scope_css(inner, scope_cls, keep_page=False)
            if scoped_inner.strip():
                indented = "\n  ".join(scoped_inner.splitlines())
                out.append(f"{header} {{\n  {indented}\n}}")
        else:
            sels = [scope_single_selector(s, scope_cls) for s in header.split(",") if s.strip()]
            out.append(f"{', '.join(sels)} {{ {inner.strip()} }}")
        i = j
    return "\n".join(out)


def extract_html_parts(file_path: str) -> tuple[str, str, str]:
    with open(file_path, encoding="utf-8") as fh:
        raw = fh.read()
    title_m = re.search(r"<title>(.*?)</title>", raw, re.DOTALL | re.IGNORECASE)
    style_m = re.search(r"<style>(.*?)</style>", raw, re.DOTALL | re.IGNORECASE)
    body_m = re.search(r"<body>(.*?)</body>", raw, re.DOTALL | re.IGNORECASE)
    if not (title_m and style_m and body_m):
        raise ValueError(f"Could not extract title/style/body from {file_path}")
    title = html.unescape(title_m.group(1).strip())
    css = style_m.group(1).strip()
    body = body_m.group(1).strip()
    return title, css, body


SAFE_REL_HREF_RE = re.compile(r"^[A-Za-z0-9_./#-]+$")


def render_inline_md(text: str) -> str:
    tokens: list[str] = []

    def _stash_code(m: re.Match[str]) -> str:
        idx = len(tokens)
        tokens.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"\x00CODE{idx}\x00"

    stripped = re.sub(r"`([^`]+)`", _stash_code, text)
    escaped = html.escape(stripped, quote=True)
    escaped = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)\)",
        lambda m: (
            f'<a href="{html.escape(m.group(2), quote=True)}">{m.group(1)}</a>'
            if SAFE_REL_HREF_RE.match(m.group(2)) and not m.group(2).startswith("//")
            else m.group(1)
        ),
        escaped,
    )
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", escaped)
    for idx, tok in enumerate(tokens):
        escaped = escaped.replace(f"\x00CODE{idx}\x00", tok)
    return escaped


def render_markdown(md_text: str) -> str:
    lines = md_text.splitlines()
    out: list[str] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1
            continue
        if s.startswith("<!--") and s.endswith("-->"):
            i += 1
            continue
        if s.startswith("```"):
            i += 1
            code_lines = []
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            out.append("<pre><code>" + html.escape("\n".join(code_lines)) + "</code></pre>")
            continue
        if re.match(r"^---+$", s):
            out.append("<hr>")
            i += 1
            continue
        hm = re.match(r"^(#{1,4})\s+(.*)$", s)
        if hm:
            lvl = len(hm.group(1))
            out.append(f"<h{lvl}>{render_inline_md(hm.group(2))}</h{lvl}>")
            i += 1
            continue
        if s.startswith(">"):
            quote_lines = []
            while i < n and lines[i].strip().startswith(">"):
                quote_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            out.append("<blockquote>" + "<br>".join(render_inline_md(x) for x in quote_lines) + "</blockquote>")
            continue
        if s.startswith("|") and i + 1 < n and re.match(r"^\|[\s:|-]+\|?\s*$", lines[i + 1].strip()):
            def _split_row(r: str) -> list[str]:
                r = r.strip().strip("|")
                return [c.strip() for c in r.split("|")]

            headers = _split_row(s)
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(_split_row(lines[i]))
                i += 1
            tbl = ["<table><thead><tr>" + "".join(f"<th>{render_inline_md(h)}</th>" for h in headers) + "</tr></thead><tbody>"]
            for row in rows:
                padded = row + [""] * max(0, len(headers) - len(row))
                tbl.append("<tr>" + "".join(f"<td>{render_inline_md(c)}</td>" for c in padded[: len(headers)]) + "</tr>")
            tbl.append("</tbody></table>")
            out.append("".join(tbl))
            continue

        if re.match(r"^[-*]\s+", s) or re.match(r"^\d+\.\s+", s):
            def _parse_list(start_idx: int, min_indent: int) -> tuple[str, int]:
                first_s = lines[start_idx].strip()
                tag = "ol" if re.match(r"^\d+\.\s+", first_s) else "ul"
                items_html = [f"<{tag}>"]
                idx = start_idx
                while idx < n:
                    raw_l = lines[idx]
                    st = raw_l.strip()
                    if not st:
                        idx += 1
                        break
                    ind = len(raw_l) - len(raw_l.lstrip(" "))
                    if ind < min_indent:
                        break
                    if ind > min_indent and (re.match(r"^[-*]\s+", st) or re.match(r"^\d+\.\s+", st)):
                        sub_html, idx = _parse_list(idx, ind)
                        if items_html[-1].endswith("</li>"):
                            items_html[-1] = items_html[-1][:-5] + sub_html + "</li>"
                        else:
                            items_html.append(sub_html)
                        continue
                    m_li = re.match(r"^(?:[-*]|\d+\.)\s+(.*)$", st)
                    if not m_li:
                        break
                    cur_is_ol = bool(re.match(r"^\d+\.\s+", st))
                    if (tag == "ol") != cur_is_ol and ind == min_indent:
                        break
                    items_html.append(f"<li>{render_inline_md(m_li.group(1))}</li>")
                    idx += 1
                items_html.append(f"</{tag}>")
                return "".join(items_html), idx

            base_indent = len(line) - len(line.lstrip(" "))
            list_html, i = _parse_list(i, base_indent)
            out.append(list_html)
            continue

        para = [s]
        i += 1
        while i < n:
            ns = lines[i].strip()
            if (
                not ns
                or ns.startswith("#")
                or ns.startswith("```")
                or ns.startswith(">")
                or re.match(r"^---+$", ns)
                or re.match(r"^[-*]\s+", ns)
                or re.match(r"^\d+\.\s+", ns)
                or (ns.startswith("|") and i + 1 < n and re.match(r"^\|[\s:|-]+\|", lines[i + 1].strip()))
            ):
                break
            para.append(ns)
            i += 1
        out.append("<p>" + render_inline_md(" ".join(para)) + "</p>")

    return "\n".join(out)


def build_embedded_payload() -> tuple[dict, str]:
    docs: dict[str, dict] = {}
    order: list[str] = []
    pack_css_parts: list[str] = ["@page { size: auto; margin: 12mm; }", ".pack-toc { border: 1.5px solid #000; padding: 10px 14px; margin: 0 auto 14px auto; max-width: 190mm; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 12px; background: #fff; color: #000; }", ".pack-toc h1 { font-size: 18px; margin: 0 0 6px 0; border-bottom: 2px solid #000; padding-bottom: 4px; }", ".pack-toc ul { margin: 6px 0; padding-left: 18px; }", ".pack-toc li { margin: 3px 0; }", ".pack-toc a { color: #000; }", ".pack-sep { page-break-before: always; break-before: page; border-top: 2px dashed #666; padding-top: 10px; margin-top: 16px; }", "@media print { .no-print, .nav-bar { display: none !important; } .pack-sep { border-top: 0; padding-top: 0; margin-top: 0; } }"]
    pack_toc_items: list[str] = []
    pack_sections: list[str] = []

    for rel_path, slug, label, in_all in HTML_SOURCES:
        abs_path = os.path.join(ROOT, rel_path)
        title, css, body = extract_html_parts(abs_path)
        scope_cls = f"fk-sheet-{slug}"
        scoped_css = scope_css(css, scope_cls, keep_page=True)
        docs[rel_path] = {
            "id": rel_path,
            "slug": slug,
            "label": label,
            "title": title,
            "scopeClass": scope_cls,
            "scopedCss": scoped_css,
            "bodyHtml": body,
            "inAllSheets": in_all,
        }
        order.append(rel_path)

        if in_all:
            pack_css_parts.append(scope_css(css, scope_cls, keep_page=False))
            anchor = f"sheet-{slug}"
            pack_toc_items.append(f'<li><a href="#{anchor}">{html.escape(label)}</a></li>')
            sep_cls = " pack-sep" if pack_sections else ""
            pack_sections.append(f'<section id="{anchor}" class="{scope_cls}{sep_cls}">\n{body}\n</section>')

    for rel_path, slug, label in MD_SOURCES:
        abs_path = os.path.join(ROOT, rel_path)
        with open(abs_path, encoding="utf-8") as fh:
            md_raw = fh.read()
        body_html = render_markdown(md_raw)
        docs[rel_path] = {
            "id": rel_path,
            "slug": slug,
            "label": label,
            "title": label + " – Offline IPC Training & Knowledge Toolkit v2.0.0",
            "scopeClass": "fk-sheet-md",
            "scopedCss": MD_SCOPED_CSS,
            "bodyHtml": body_html,
            "inAllSheets": False,
        }
        order.append(rel_path)

    csvs: dict[str, str] = {}
    for rel_path in CSV_SOURCES:
        abs_path = os.path.join(ROOT, rel_path)
        with open(abs_path, encoding="utf-8") as fh:
            csvs[rel_path] = fh.read()

    payload = {"order": order, "docs": docs, "csvs": csvs}

    all_sheets_html = "\n".join([
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '  <meta charset="utf-8">',
        '  <meta name="viewport" content="width=device-width, initial-scale=1">',
        '  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">',
        "  <title>All Printable Training Sheets Combined – Offline IPC Training &amp; Knowledge Toolkit v2.0.0</title>",
        "  <style>",
        "\n".join(pack_css_parts),
        "  </style>",
        "</head>",
        "<body>",
        '  <div class="pack-toc">',
        '    <div class="no-print" style="margin-bottom:6px;font-size:11px;">',
        '      <a href="index.html">← Field Kit Index</a> · <a href="../ipc-training-kit.html">Open App (ipc-training-kit.html)</a> · Print this entire file (Ctrl+P / Cmd+P or Android browser ⋮ → Share/Print)',
        "    </div>",
        "    <h1>Offline IPC Training &amp; Knowledge Toolkit v2.0.0 – All 9 Printable Facilitator Sheets</h1>",
        "    <p><strong>Self-contained printable packet:</strong> All links below jump within this single file (safe on Android <code>content://</code> URIs). Zero scripts, zero external resources. <em>Do not write personal names, staff IDs, or patient details on any sheet.</em></p>",
        "    <ul>",
        "      " + "\n      ".join(pack_toc_items),
        "    </ul>",
        "  </div>",
        "\n".join(pack_sections),
        "</body>",
        "</html>",
        "",
    ])

    return payload, all_sheets_html


def format_embedded_block(payload: dict) -> str:
    json_text = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    json_text = json_text.replace("</", "<\\/")
    return "\n".join([
        KIT_START_MARKER,
        '<script id="ipc-embedded-kit">',
        "window.IPC_EMBEDDED_KIT = " + json_text + ";",
        "</script>",
        KIT_END_MARKER,
    ])


def inject_into_app(payload: dict) -> None:
    with open(APP_PATH, encoding="utf-8") as fh:
        app_html = fh.read()

    if KIT_START_MARKER not in app_html or KIT_END_MARKER not in app_html:
        raise ValueError(f"Could not find {KIT_START_MARKER} ... {KIT_END_MARKER} in {APP_PATH}")

    replacement = format_embedded_block(payload)

    pattern = re.escape(KIT_START_MARKER) + r".*?" + re.escape(KIT_END_MARKER)
    updated, count = re.subn(pattern, lambda _m: replacement, app_html, count=1, flags=re.DOTALL)
    if count != 1:
        raise ValueError("Expected exactly one embedded-kit marker block in ipc-training-kit.html")

    with open(APP_PATH, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(updated)


def main() -> int:
    payload, all_sheets_html = build_embedded_payload()
    with open(ALL_SHEETS_PATH, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(all_sheets_html)
    inject_into_app(payload)
    print(f"Synced {len(HTML_SOURCES)} HTML docs, {len(MD_SOURCES)} Markdown guides, and {len(CSV_SOURCES)} CSV files into ipc-training-kit.html and ALL-PRINTABLE-SHEETS.html.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
