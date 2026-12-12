#!/usr/bin/env python3
"""Deterministic offline release ZIP & SHA-256 checksum builder for CI and local releases.

Usage:
  python3 tools/build_release.py [--out-dir dist] [--version 2.0.0]

Creates:
  <out-dir>/offline-ipc-training-toolkit-v<version>-noncommercial.zip
  <out-dir>/SHA256SUMS.txt

Packages all tracked end-user & source-available files (including ipc-training-kit.html,
START-HERE.html, field-kit/, evidence/, docs/, sample-data/, src/, tools/, and tests/)
with deterministic timestamps and permissions, excluding .git/, .github/, dist/,
tests/.work/, and __pycache__.

Standard library only. Zero network access.
License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
"""

from __future__ import annotations

import argparse
import hashlib
import os
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

EXCLUDE_PREFIXES = (
    ".git/",
    ".github/",
    "dist/",
    "tests/.work/",
)
EXCLUDE_NAMES = {
    ".gitignore",
    ".DS_Store",
}


def should_include(rel_path: str) -> bool:
    norm = rel_path.replace("\\", "/")
    for pref in EXCLUDE_PREFIXES:
        if norm.startswith(pref):
            return False
    parts = norm.split("/")
    if "__pycache__" in parts:
        return False
    if parts[-1] in EXCLUDE_NAMES or parts[-1].endswith(".pyc"):
        return False
    return True


def collect_files(root_dir: str, extra_exclude_dir: str | None = None) -> list[str]:
    extra_pref = None
    if extra_exclude_dir:
        abs_out = os.path.abspath(extra_exclude_dir)
        abs_root = os.path.abspath(root_dir)
        if abs_out.startswith(abs_root + os.sep):
            extra_pref = os.path.relpath(abs_out, abs_root).replace("\\", "/").rstrip("/") + "/"

    def _allowed(rel_p: str) -> bool:
        if extra_pref and (rel_p + "/").startswith(extra_pref):
            return False
        if rel_p.startswith("dist-") or "/dist-" in rel_p:
            return False
        return should_include(rel_p)

    git_dir = os.path.join(root_dir, ".git")
    if os.path.exists(git_dir):
        import subprocess
        try:
            raw = subprocess.check_output(["git", "ls-files"], cwd=root_dir).decode("utf-8")
            tracked = [ln.strip() for ln in raw.splitlines() if ln.strip()]
            return sorted(p for p in tracked if _allowed(p) and os.path.isfile(os.path.join(root_dir, p)))
        except Exception:
            pass

    found: list[str] = []
    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = sorted(d for d in dirnames if d not in {".git", "__pycache__", "dist", ".work"} and not d.startswith("dist-"))
        for fn in sorted(filenames):
            abs_p = os.path.join(dirpath, fn)
            rel_p = os.path.relpath(abs_p, root_dir).replace("\\", "/")
            if _allowed(rel_p):
                found.append(rel_p)
    return sorted(found)


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        while True:
            chunk = fh.read(65536)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def build_release_zip(out_dir: str, version: str) -> tuple[str, str, str]:
    os.makedirs(out_dir, exist_ok=True)
    zip_name = f"offline-ipc-training-toolkit-v{version}-noncommercial.zip"
    zip_path = os.path.join(out_dir, zip_name)
    files = collect_files(ROOT, extra_exclude_dir=out_dir)

    # Fixed deterministic timestamp (2026-11-26 00:00:00) for reproducible builds
    fixed_dt = (2026, 11, 26, 0, 0, 0)

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel_p in files:
            abs_p = os.path.join(ROOT, rel_p)
            arcname = f"offline-ipc-training-toolkit/{rel_p}"
            zi = zipfile.ZipInfo(filename=arcname, date_time=fixed_dt)
            zi.compress_type = zipfile.ZIP_DEFLATED
            is_exec = rel_p.startswith("tools/") and (rel_p.endswith(".py") or rel_p.endswith(".js"))
            zi.external_attr = (0o755 if is_exec else 0o644) << 16
            with open(abs_p, "rb") as fh:
                zf.writestr(zi, fh.read())

    zip_hash = sha256_file(zip_path)
    app_hash = sha256_file(os.path.join(ROOT, "ipc-training-kit.html"))
    sums_path = os.path.join(out_dir, "SHA256SUMS.txt")
    with open(sums_path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(f"{zip_hash}  {zip_name}\n")
        fh.write(f"{app_hash}  ipc-training-kit.html\n")

    return zip_path, sums_path, zip_hash


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build deterministic release ZIP and SHA256SUMS.txt")
    parser.add_argument("--out-dir", default=os.path.join(ROOT, "dist"))
    parser.add_argument("--version", default="2.0.0")
    args = parser.parse_args(argv)

    zip_path, sums_path, zip_hash = build_release_zip(args.out_dir, args.version)
    size_kb = os.path.getsize(zip_path) / 1024.0
    print(f"Built release archive: {zip_path} ({size_kb:.1f} KB)")
    print(f"SHA-256: {zip_hash}")
    print(f"Checksums written to: {sums_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
