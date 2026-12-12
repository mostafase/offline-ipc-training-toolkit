#!/usr/bin/env python3
"""End-to-end offline browser test
License: PolyForm Noncommercial 1.0.0 (see LICENSE).
Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)

 Suite for ipc-training-kit.html v2.0.0 using Firefox WebDriver BiDi.

Launches headless Firefox directly against local file:// URLs with no network server,
drives real DOM interactions via WebDriver BiDi over local WebSocket (stdlib only),
and verifies:
  1. Fresh offline launch from file:// with strict CSP & zero external HTTP/HTTPS requests
  2. Global N-days backup alert bar (#backupAlertBar) transitioning from warning to fresh
  3. Dual-depth Curriculum: 12 Simple Fast modules vs 30 Extended Deep-Dive modules +
     Literature Compendium (45+ entries), SOP checklists, bookmarks & zero-PHI policy notes
  4. All 12 Interactive Clinical & Engineering Job Aids (105+ Isolation incl. LTC EBP,
     PPE/ASTM/VHF, Spaulding + 40+ devices, Chlorine liquid/powder/NaDCC tablets, WHO ABHR
     batch + L/1,000 pt-days, ACH air clearance, Construction ICRA, Exposure PEP,
     Surveillance/SIR/RR/Pooled HH, Care Bundles, WHO IPCAF 800-pt, Waste & UN 3373/2814)
  5. Paginated 1,050+ Competency Quiz Bank, keyword search, 25-Q Practice Exam & rationales
  6. Web Crypto PBKDF2-SHA256 + AES-256-GCM backup encryption/decryption over file://,
     Untrusted-backup overwrite warning + 1-click safety copy + Undo, and App-Level Storage Lock
  7. IndexedDB automatic recovery when localStorage is cleared + Self-Contained Portable HTML
     Snapshot opened in a clean browser profile
  8. DHIS2 dataValueSets JSON & 10-column CSV export, 6 UN languages + Arabic RTL,
     Android WebView Clean print view, and 1-page A4 PDF pagination of printable cards
"""

import base64
import json
import os
import re
import shutil
import socket
import struct
import subprocess
import sys
import tempfile
import time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HTML_PATH = os.path.join(ROOT, "ipc-training-kit.html")
WORK_DIR = os.path.join(HERE, ".work")


class BiDiClient:
    """Minimal WebDriver BiDi client using Python standard library only."""

    def __init__(self, port):
        self.sock = socket.create_connection(("127.0.0.1", port), timeout=20)
        self.sock.settimeout(25)
        req = (
            "GET /session HTTP/1.1\r\n"
            "Host: 127.0.0.1:%d\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n"
            "Sec-WebSocket-Version: 13\r\n\r\n" % port
        )
        self.sock.sendall(req.encode("ascii"))
        buf = b""
        while b"\r\n\r\n" not in buf:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise RuntimeError("WebSocket handshake failed")
            buf += chunk
        self._buf = buf.split(b"\r\n\r\n", 1)[1]
        self._next_id = 1
        self.events = []

    def _recv_exact(self, n):
        while len(self._buf) < n:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise RuntimeError("Socket closed while reading frame")
            self._buf += chunk
        out, self._buf = self._buf[:n], self._buf[n:]
        return out

    def _read_frame(self):
        b1, b2 = self._recv_exact(2)
        opcode = b1 & 0x0F
        masked = (b2 & 0x80) != 0
        length = b2 & 0x7F
        if length == 126:
            length = struct.unpack(">H", self._recv_exact(2))[0]
        elif length == 127:
            length = struct.unpack(">Q", self._recv_exact(8))[0]
        mask = self._recv_exact(4) if masked else b""
        payload = self._recv_exact(length)
        if masked:
            payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        if opcode == 0x8:
            raise RuntimeError("WebSocket closed by browser")
        return payload.decode("utf-8", errors="replace")

    def _send_frame(self, text):
        data = text.encode("utf-8")
        header = bytearray([0x81])
        mask = b"\x12\x34\x56\x78"
        n = len(data)
        if n < 126:
            header.append(0x80 | n)
        elif n < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack(">H", n))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack(">Q", n))
        header.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
        self.sock.sendall(bytes(header) + masked)

    def call(self, method, params):
        cid = self._next_id
        self._next_id += 1
        self._send_frame(json.dumps({"id": cid, "method": method, "params": params}))
        while True:
            msg = json.loads(self._read_frame())
            if msg.get("id") == cid:
                if msg.get("type") == "error" or "error" in msg:
                    raise RuntimeError("BiDi error in %s: %s" % (method, msg))
                return msg.get("result", {})
            self.events.append(msg)

    def eval_js(self, context_id, expression):
        res = self.call("script.evaluate", {
            "expression": expression,
            "target": {"context": context_id},
            "awaitPromise": True,
            "resultOwnership": "none"
        })
        if res.get("type") == "exception":
            raise RuntimeError("JS exception: %s" % json.dumps(res.get("exceptionDetails")))
        return self._decode_value(res.get("result", {}))

    def _decode_value(self, v):
        t = v.get("type")
        if t in ("undefined", "null"):
            return None
        if t in ("string", "number", "boolean"):
            return v.get("value")
        if t == "array":
            return [self._decode_value(x) for x in v.get("value", [])]
        if t == "object":
            return {k: self._decode_value(val) for k, val in v.get("value", [])}
        return v

    def close(self):
        try:
            self.sock.close()
        except OSError:
            pass


class BrowserSession:
    def __init__(self, profile_dir, home_dir, port=9241):
        self.profile_dir = profile_dir
        self.home_dir = home_dir
        self.port = port
        self.proc = None
        self.bidi = None
        self.context = None

    def start(self):
        os.makedirs(self.profile_dir, exist_ok=True)
        os.makedirs(self.home_dir, exist_ok=True)
        env = os.environ.copy()
        env["HOME"] = self.home_dir
        cmd = [
            "firefox", "-headless", "-no-remote",
            "-profile", self.profile_dir,
            "--remote-debugging-port=%d" % self.port,
            "about:blank"
        ]
        self.proc = subprocess.Popen(cmd, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        deadline = time.time() + 40
        last_err = None
        while time.time() < deadline:
            try:
                self.bidi = BiDiClient(self.port)
                break
            except Exception as e:
                last_err = e
                time.sleep(0.4)
        if not self.bidi:
            self.stop()
            raise RuntimeError("Could not connect to Firefox BiDi: %s" % last_err)
        self.bidi.call("session.new", {"capabilities": {}})
        tree = self.bidi.call("browsingContext.getTree", {})
        self.context = tree["contexts"][0]["context"]

    def navigate_file(self, path):
        url = "file://" + os.path.abspath(path)
        self.bidi.call("browsingContext.navigate", {
            "context": self.context,
            "url": url,
            "wait": "complete"
        })

    def js(self, code):
        return self.bidi.eval_js(self.context, code)

    def stop(self):
        if self.bidi:
            try:
                self.bidi.call("browser.close", {})
            except Exception:
                pass
            self.bidi.close()
            self.bidi = None
        if self.proc:
            try:
                self.proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                self.proc.terminate()
                try:
                    self.proc.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    self.proc.kill()
            self.proc = None


class EndToEndBrowserTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.prof = os.path.join(WORK_DIR, "e2e_prof")
        cls.home = os.path.join(WORK_DIR, "e2e_home")
        shutil.rmtree(cls.prof, ignore_errors=True)
        shutil.rmtree(cls.home, ignore_errors=True)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(WORK_DIR, ignore_errors=True)

    def test_full_v2_workflow_12_aids_1050_quizzes_webcrypto_idb_portable_and_dhis2(self):
        # --- Session 1: Fresh offline launch from file:// ---
        b = BrowserSession(self.prof, self.home, port=9241)
        portable_html_path = os.path.join(WORK_DIR, "portable_snapshot.html")
        try:
            b.start()
            b.bidi.call("session.subscribe", {"events": ["network.beforeRequestSent"]})
            b.navigate_file(HTML_PATH)
            b.js("window.__IPC_TEST_TODAY = '2026-11-26';")

            info = b.js("""({
              protocol: location.protocol,
              hasWelcome: !!document.getElementById('btnStartPractice') && !!document.getElementById('btnStartFacility'),
              welcomeDisc: (document.getElementById('welcomeMedDisclaimer') || {}).textContent || '',
              footerText: (document.getElementById('appFooter') || {}).textContent || '',
              csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]').content
            })""")
            self.assertEqual(info["protocol"], "file:")
            self.assertTrue(info["hasWelcome"])
            self.assertIn("NOT a certified medical device", info["welcomeDisc"])
            self.assertIn("NOT a certified medical device", info["footerText"])
            self.assertIn("default-src 'none'", info["csp"])
            self.assertIn("connect-src 'none'", info["csp"])

            http_reqs = [
                ev for ev in b.bidi.events
                if ev.get("method") == "network.beforeRequestSent"
                and str(ev.get("params", {}).get("request", {}).get("url", "")).startswith(("http://", "https://"))
            ]
            self.assertEqual(http_reqs, [])

            # Start Practice Mode & verify #backupAlertBar warns about missing backup
            b.js("document.getElementById('btnStartPractice').click();")
            p0 = b.js("""({
              badge: document.getElementById('modeBadge').textContent,
              saveOk: document.getElementById('saveStatus').classList.contains('ok'),
              alertShown: document.getElementById('backupAlertBar').classList.contains('show'),
              alertFresh: document.getElementById('backupAlertBar').classList.contains('fresh'),
              alertText: document.getElementById('backupAlertBar').textContent
            })""")
            self.assertIn("PRACTICE", p0["badge"])
            self.assertTrue(p0["saveOk"])
            self.assertTrue(p0["alertShown"])
            self.assertFalse(p0["alertFresh"])
            self.assertIn("No backup", p0["alertText"])

            # Curriculum: 12 Simple Fast modules -> 30 Extended Deep-Dive modules + Literature Compendium
            cur_res = b.js("""(() => {
              document.querySelector('[data-tab="curriculum"]').click();
              document.getElementById('curTrackSel').value = 'all';
              document.getElementById('curTrackSel').dispatchEvent(new Event('change'));
              const coreModCount = document.querySelectorAll('.mod-card').length;
              document.querySelector('.btn-open-mod[data-id="m4"]').click();
              const hadExtInCore = !!document.getElementById('modExtendedSections');
              document.getElementById('btnSwitchToFullMod').click();
              const hasExtInFull = !!document.getElementById('modExtendedSections') && !!document.getElementById('modSopChecklist');
              document.getElementById('btnToggleRev').click();
              document.getElementById('btnToggleBm').click();
              document.getElementById('btnModBack').click();
              const fullModCount = document.querySelectorAll('.mod-card').length;
              document.querySelector('.btn-open-mod[data-id="m19"]').click();
              const m19Text = document.getElementById('view').textContent;
              document.getElementById('btnModBack').click();

              // Open Literature Compendium sub-tab
              document.getElementById('btnCurSubLit').click();
              const litCount = document.querySelectorAll('#litResults .lit-card').length;
              document.getElementById('btnCurSubMods').click();

              document.getElementById('noteTopicIn').value = 'ASTM-F2100';
              document.getElementById('noteTextIn').value = 'OR uses ASTM F2100 Level 3 masks for splash cases.';
              document.getElementById('btnAddNote').click();
              return { coreModCount, fullModCount, hadExtInCore, hasExtInFull, m19Text, litCount };
            })()""")
            self.assertEqual(cur_res["coreModCount"], 12)
            self.assertEqual(cur_res["fullModCount"], 30)
            self.assertFalse(cur_res["hadExtInCore"])
            self.assertTrue(cur_res["hasExtInFull"])
            self.assertIn("Candida auris", cur_res["m19Text"])
            self.assertGreaterEqual(cur_res["litCount"], 45)

            # Test all 12 Interactive Job Aids
            aid_res = b.js("""(() => {
              document.querySelector('[data-tab="aids"]').click();
              const aidSubCount = document.querySelectorAll('button[data-aidsub]').length;
              const totalIso = document.querySelectorAll('#isoResults .card').length;
              document.querySelector('.btn-iso-tier[data-tier="ebp"]').click();
              const ebpCount = document.querySelectorAll('#isoResults .card').length;

              document.querySelector('[data-aidsub="ppe"]').click();
              document.getElementById('ppeTrans').value = 'vhf';
              document.getElementById('ppeTrans').dispatchEvent(new Event('change'));
              const ppeText = document.getElementById('ppeOutput').textContent;

              document.querySelector('[data-aidsub="spaulding"]').click();
              const devRows = document.querySelectorAll('#spDeviceResults tbody tr').length;

              document.querySelector('[data-aidsub="bleach"]').click();
              document.getElementById('blForm').value = 'tablet';
              document.getElementById('blForm').dispatchEvent(new Event('change'));
              const blTabText = document.getElementById('bleachOut').textContent;

              document.querySelector('[data-aidsub="abhr"]').click();
              const abhrOut = document.getElementById('abhrOut').textContent;
              const abhrUsage = document.getElementById('abhrUsageOut').textContent;

              document.querySelector('[data-aidsub="air"]').click();
              const airOut = document.getElementById('airOut').textContent;

              document.querySelector('[data-aidsub="icra"]').click();
              const icraOut = document.getElementById('icraOut').textContent;

              document.querySelector('[data-aidsub="pep"]').click();
              const pepOut = document.getElementById('pepOut').textContent;

              document.querySelector('[data-aidsub="epi"]').click();
              const epiOut = document.getElementById('epiOut').textContent;

              document.querySelector('[data-aidsub="bundles"]').click();
              const bundleOut = document.getElementById('bundleOut').textContent;

              document.querySelector('[data-aidsub="ipcaf"]').click();
              const ipcafOut = document.getElementById('ipcafOut').textContent;

              document.querySelector('[data-aidsub="waste"]').click();
              const wasteCards = document.querySelectorAll('#wasteResults .card').length;

              return { aidSubCount, totalIso, ebpCount, ppeText, devRows, blTabText, abhrOut, abhrUsage, airOut, icraOut, pepOut, epiOut, bundleOut, ipcafOut, wasteCards };
            })()""")
            self.assertEqual(aid_res["aidSubCount"], 12)
            self.assertGreaterEqual(aid_res["totalIso"], 105)
            self.assertGreaterEqual(aid_res["ebpCount"], 2)
            self.assertIn("Trained Observer", aid_res["ppeText"])
            self.assertGreaterEqual(aid_res["devRows"], 40)
            self.assertIn("tablet", aid_res["blTabText"])
            self.assertIn("8333 mL", aid_res["abhrOut"])
            self.assertIn("25 L per 1,000", aid_res["abhrUsage"])
            self.assertIn("23 min", aid_res["airOut"])
            self.assertIn("ICRA Class", aid_res["icraOut"])
            self.assertIn("contact occupational health", aid_res["pepOut"])
            self.assertIn("per 1,000 device-days", aid_res["epiOut"])
            self.assertIn("All-or-None", aid_res["bundleOut"])
            self.assertIn("/ 800", aid_res["ipcafOut"])
            self.assertGreaterEqual(aid_res["wasteCards"], 30)

            # Quizzes: 1,050+ total in Full mode, 30 in Core mode, search q55, Draw 25-Q Practice Exam
            qz_res = b.js("""(() => {
              document.querySelector('[data-tab="quiz"]').click();
              document.getElementById('qzTrackSel').value = 'all';
              document.getElementById('qzTrackSel').dispatchEvent(new Event('change'));
              const fullTotalScoped = Number(document.getElementById('qzPagerTop').getAttribute('data-total-scoped'));
              const page1Cards = document.querySelectorAll('.card[data-qid]').length;

              document.getElementById('btnDepthCore').click();
              const coreTotalScoped = Number(document.getElementById('qzPagerTop').getAttribute('data-total-scoped'));
              for (const qid of ['q1', 'q2', 'q14']) {
                const rad = document.querySelector(`input[name="q_${qid}"][value="1"]`);
                rad.checked = true;
                rad.dispatchEvent(new Event('change'));
                document.querySelector(`.btn-check-q[data-qid="${qid}"]`).click();
              }

              document.getElementById('btnDepthFull').click();
              document.getElementById('qzSearchIn').value = 'q55';
              document.getElementById('qzSearchIn').dispatchEvent(new Event('input'));
              const rad55 = document.querySelector('input[name="q_q55"][value="1"]');
              rad55.checked = true;
              rad55.dispatchEvent(new Event('change'));
              document.querySelector('.btn-check-q[data-qid="q55"]').click();
              document.getElementById('qzSearchIn').value = '';
              document.getElementById('qzSearchIn').dispatchEvent(new Event('input'));

              document.getElementById('btnDrawExam').click();
              const examScoped = Number(document.getElementById('qzPagerTop').getAttribute('data-total-scoped'));
              document.getElementById('btnExitExam').click();

              return {
                fullTotalScoped, page1Cards, coreTotalScoped, examScoped,
                banner: document.getElementById('qzScoreBanner').textContent
              };
            })()""")
            self.assertGreaterEqual(qz_res["fullTotalScoped"], 1050)
            self.assertEqual(qz_res["page1Cards"], 30)
            self.assertEqual(qz_res["coreTotalScoped"], 30)
            self.assertEqual(qz_res["examScoped"], 25)
            self.assertIn("4 of 4 answered (100%)", qz_res["banner"])

            # Settings: Device check (Web Crypto + IDB), AES-256-GCM Encrypted Backup, DHIS2 Preview & Portable HTML Snapshot
            sec_res = b.js("""(async () => {
              document.querySelector('[data-tab="settings"]').click();
              document.getElementById('btnCheckDevice').click();
              const dc = document.getElementById('deviceCheckOut').value;
              const untrustedWarn = document.getElementById('untrustedBackupWarn').textContent;
              const hasSafetyBtn = !!document.getElementById('btnSaveSafetyNow');

              // Plain backup
              document.getElementById('btnDownloadBackup').click();
              document.getElementById('btnShowBackupText').click();
              const plainBk = document.getElementById('backupTextOut').value;
              const alertFreshAfter = document.getElementById('backupAlertBar').classList.contains('fresh');

              const waitFor = async (pred, timeoutMs = 5000) => {
                const t0 = Date.now();
                while (Date.now() - t0 < timeoutMs) {
                  if (pred()) return true;
                  await new Promise(r => setTimeout(r, 50));
                }
                return false;
              };

              // Encrypted AES-256-GCM backup over file://
              document.getElementById('encPassIn').value = 'Ward-Passphrase-2026!';
              document.getElementById('btnShowEncBackupText').click();
              await waitFor(() => {
                const el = document.getElementById('backupTextOut');
                return el && el.value.includes('AES-256-GCM');
              });
              const encBk = document.getElementById('backupTextOut').value;

              // Test decrypting encrypted backup in Restore (wrong passphrase then right passphrase)
              document.getElementById('backupTextIn').value = encBk;
              document.getElementById('btnCheckBackup').click();
              const hasDecPrompt = !!document.getElementById('decryptPromptWrap');
              document.getElementById('decPassIn').value = 'WrongPass123';
              document.getElementById('btnDecryptBackup').click();
              await waitFor(() => {
                const el = document.getElementById('restoreErrMsg');
                return el && el.textContent.toLowerCase().includes('incorrect passphrase');
              });
              const badPassErr = document.getElementById('restoreErrMsg').textContent;

              document.getElementById('decPassIn').value = 'Ward-Passphrase-2026!';
              document.getElementById('btnDecryptBackup').click();
              await waitFor(() => !!document.getElementById('restoreOkMsg'));
              const decOkMsg = document.getElementById('restoreOkMsg').textContent;

              // DHIS2 preview
              document.getElementById('dhis2OrgUnit').value = 'Rp268JB6Ne4';
              document.getElementById('dhis2Period').value = '202611';
              document.getElementById('btnShowDhis2Preview').click();
              const dhis2Prev = document.getElementById('dhis2PreviewOut').value;

              // Capture Portable HTML Snapshot via Blob intercept
              const OrigBlob = window.Blob;
              let portableHtml = '';
              window.Blob = function (parts, opts) {
                if (opts && String(opts.type || '').includes('text/html') && Array.isArray(parts)) {
                  portableHtml = String(parts[0] || '');
                }
                return new OrigBlob(parts, opts);
              };
              try {
                document.getElementById('btnSavePortableHtml').click();
              } finally {
                window.Blob = OrigBlob;
              }
              await new Promise(r => setTimeout(r, 250));
              return { dc, untrustedWarn, hasSafetyBtn, plainBk, alertFreshAfter, encBk, hasDecPrompt, badPassErr, decOkMsg, dhis2Prev, portableHtml };
            })()""")
            self.assertIn("Web Crypto AES-256-GCM (file://): works", sec_res["dc"])
            self.assertIn("IndexedDB mirror: works", sec_res["dc"])
            self.assertIn("CRC32", sec_res["untrustedWarn"])
            self.assertTrue(sec_res["hasSafetyBtn"])
            self.assertTrue(sec_res["alertFreshAfter"])
            self.assertIn("AES-256-GCM", sec_res["encBk"])
            self.assertTrue(sec_res["hasDecPrompt"])
            self.assertIn("incorrect passphrase", sec_res["badPassErr"])
            self.assertIn("AES-256-GCM", sec_res["decOkMsg"])
            self.assertIn("IPC_TRN_QUIZ_CORR", sec_res["dhis2Prev"])
            self.assertIn("ipc-portable-snapshot", sec_res["portableHtml"])

            with open(portable_html_path, "w", encoding="utf-8") as fh:
                fh.write(sec_res["portableHtml"])

            # Clear localStorage ONLY (keeping IndexedDB intact) to test automatic IndexedDB recovery!
            b.js("window.localStorage.clear();")
        finally:
            b.stop()

        # --- Session 2: Reopen same profile -> verify automatic IndexedDB recovery after localStorage clear + App Storage Lock ---
        b2 = BrowserSession(self.prof, self.home, port=9242)
        try:
            b2.start()
            b2.navigate_file(HTML_PATH)
            idb_rec = b2.js("""(async () => {
              await new Promise(r => setTimeout(r, 350));
              return {
                modeBadge: document.getElementById('modeBadge').textContent,
                homeQuiz: document.getElementById('homeQuizSummary') ? document.getElementById('homeQuizSummary').textContent : ''
              };
            })()""")
            self.assertIn("PRACTICE", idb_rec["modeBadge"])
            self.assertIn("4 of 4 answered (100%)", idb_rec["homeQuiz"])

            # Test Optional App-Level Browser Storage Passphrase Lock
            b2.js("""(async () => {
              document.querySelector('[data-tab="settings"]').click();
              document.getElementById('lockPassIn').value = 'LockWardPC99!';
              document.getElementById('btnSetStorageLock').click();
              await new Promise(r => setTimeout(r, 350));
            })()""")
            b2.navigate_file(HTML_PATH)
            lock_res = b2.js("""(async () => {
              const hasUnlockCard = !!document.getElementById('unlockCard');
              document.getElementById('unlockPassIn').value = 'LockWardPC99!';
              document.getElementById('btnUnlockWorkspace').click();
              await new Promise(r => setTimeout(r, 400));
              const unlockedQuiz = document.getElementById('homeQuizSummary').textContent;
              return { hasUnlockCard, unlockedQuiz };
            })()""")
            self.assertTrue(lock_res["hasUnlockCard"])
            self.assertIn("4 of 4 answered (100%)", lock_res["unlockedQuiz"])
        finally:
            b2.stop()

        # --- Session 3: Brand-new browser profile opening Portable HTML Snapshot in another folder ---
        prof_port = os.path.join(WORK_DIR, "e2e_prof_portable")
        home_port = os.path.join(WORK_DIR, "e2e_home_portable")
        b_port = BrowserSession(prof_port, home_port, port=9244)
        try:
            b_port.start()
            b_port.navigate_file(portable_html_path)
            port_res = b_port.js("""(() => {
              const hasBanner = !!document.getElementById('portableSnapshotBanner');
              document.getElementById('btnLoadPortableSnapshot').click();
              const quizAfter = document.getElementById('homeQuizSummary').textContent;
              return { hasBanner, quizAfter };
            })()""")
            self.assertTrue(port_res["hasBanner"])
            self.assertIn("4 of 4 answered (100%)", port_res["quizAfter"])
        finally:
            b_port.stop()

    def test_languages_rtl_webview_fieldkit_and_print_pagination(self):
        prof2 = os.path.join(WORK_DIR, "e2e_prof2")
        home2 = os.path.join(WORK_DIR, "e2e_home2")
        b3 = BrowserSession(prof2, home2, port=9243)
        try:
            b3.start()
            # 1. Verify ALL-PRINTABLE-SHEETS.html zero scripts, strict CSP, and 9 anchors
            b3.navigate_file(os.path.join(ROOT, "field-kit", "ALL-PRINTABLE-SHEETS.html"))
            all_info = b3.js("""(() => {
              const anchors = Array.from(document.querySelectorAll('.pack-toc a[href^="#"]')).map(a => a.getAttribute('href').slice(1));
              return {
                csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]').content,
                scripts: document.querySelectorAll('script').length,
                anchors: anchors.length,
                resolved: anchors.filter(id => !!document.getElementById(id)).length
              };
            })()""")
            self.assertIn("default-src 'none'", all_info["csp"])
            self.assertEqual(all_info["scripts"], 0)
            self.assertEqual(all_info["anchors"], 9)
            self.assertEqual(all_info["resolved"], 9)

            # 2. Verify 1-page A4 print layout for quick-start and pocket cards
            for rel in [
                "field-kit/quick-start.html",
                "field-kit/pocket-card-precautions-and-ppe.html",
                "field-kit/pocket-card-disinfectants-and-spaulding.html",
                "field-kit/competency-hand-hygiene-and-ppe.html",
                "field-kit/competency-cleaning-and-reprocessing.html",
                "field-kit/data-handling-and-training-log.html",
            ]:
                b3.navigate_file(os.path.join(ROOT, rel))
                pdf_res = b3.bidi.call("browsingContext.print", {
                    "context": b3.context,
                    "page": {"width": 21.0, "height": 29.7},
                    "margin": {"top": 1.0, "bottom": 1.0, "left": 1.0, "right": 1.0}
                })
                pdf_bytes = base64.b64decode(pdf_res["data"])
                pages = len(re.findall(br"/Type\s*/Page\b(?!s)", pdf_bytes))
                self.assertEqual(pages, 1, "%s overflowed to %d pages (expected 1)" % (rel, pages))

            # 3. Verify app embedded Field Kit (incl. DHIS2 & Content Audit guides), 6 UN languages, Arabic RTL & WebView
            b3.navigate_file(HTML_PATH)
            b3.js("document.getElementById('btnStartPractice').click();")

            kit_check = b3.js("""(() => {
              document.getElementById('btnHomeKit').click();
              const idxH1 = document.querySelector('#kitDocRender h1').textContent;
              const sel = document.getElementById('kitDocSelect');
              sel.value = 'docs/DHIS2-INTEGRATION.md';
              sel.dispatchEvent(new Event('change'));
              const dhis2H1 = document.querySelector('#kitDocRender h1').textContent;
              sel.value = 'evidence/evidence-register.html';
              sel.dispatchEvent(new Event('change'));
              const evH1 = document.querySelector('#kitDocRender h1').textContent;
              document.querySelector('#kitDocRender a[href="evidence-register.csv"]').click();
              const csvToast = document.getElementById('toast').textContent;
              return { idxH1, dhis2H1, evH1, csvToast };
            })()""")
            self.assertIn("Printable Facilitator Kit", kit_check["idxH1"])
            self.assertIn("DHIS2", kit_check["dhis2H1"])
            self.assertIn("E-01 to E-75", kit_check["evH1"])
            self.assertIn("evidence-register.csv", kit_check["csvToast"])

            lang_res = b3.js("""(() => {
              document.querySelector('[data-tab="aids"]').click();
              const aidsDiscEn = (document.getElementById('aidsMedDisclaimer') || {}).textContent || '';
              document.querySelector('[data-tab="quiz"]').click();
              const quizDiscEn = (document.getElementById('quizPracticeDisclaimer') || {}).textContent || '';
              document.querySelector('[data-tab="settings"]').click();
              const out = {};
              for (const code of ['ar', 'zh', 'ru', 'es', 'fr', 'en']) {
                document.getElementById('setLang').value = code;
                document.getElementById('btnSaveSettings').click();
                out[code] = {
                  lang: document.documentElement.lang,
                  dir: document.documentElement.dir,
                  homeTab: document.querySelector('[data-tab="home"]').textContent,
                  footer: (document.getElementById('appFooter') || {}).textContent || '',
                  brandDir: getComputedStyle(document.querySelector('header .brand')).direction
                };
              }
              document.getElementById('setLang').value = 'ar';
              document.getElementById('btnSaveSettings').click();
              const bkDir = document.getElementById('backupTextIn').getAttribute('dir');
              document.querySelector('[data-tab="home"]').click();
              const hasFallbackAr = !!document.getElementById('langFallbackBanner');
              document.querySelector('[data-tab="kit"]').click();
              const fkDir = getComputedStyle(document.querySelector('#kitDocRender .fk-doc')).direction;
              document.querySelector('[data-tab="settings"]').click();
              document.getElementById('setLang').value = 'en';
              document.getElementById('btnSaveSettings').click();
              document.querySelector('[data-tab="home"]').click();
              const hasFallbackEn = !!document.getElementById('langFallbackBanner');
              document.querySelector('[data-tab="settings"]').click();
              return { out, bkDir, fkDir, aidsDiscEn, quizDiscEn, hasFallbackAr, hasFallbackEn };
            })()""")
            self.assertIn("Interactive training job aids", lang_res["aidsDiscEn"])
            self.assertIn("Practice self-assessment only", lang_res["quizDiscEn"])
            self.assertTrue(lang_res["hasFallbackAr"])
            self.assertFalse(lang_res["hasFallbackEn"])
            for code in ("ar", "zh", "ru", "es", "fr", "en"):
                self.assertGreater(len(lang_res["out"][code]["footer"]), 80)
            self.assertNotEqual(lang_res["out"]["ar"]["footer"], lang_res["out"]["en"]["footer"])
            self.assertEqual(lang_res["out"]["ar"]["dir"], "rtl")
            self.assertEqual(lang_res["out"]["ar"]["brandDir"], "rtl")
            self.assertEqual(lang_res["out"]["ar"]["homeTab"], "الرئيسية")
            self.assertEqual(lang_res["out"]["fr"]["homeTab"], "Accueil")
            self.assertEqual(lang_res["bkDir"], "ltr")
            self.assertEqual(lang_res["fkDir"], "ltr")

            wv_res = b3.js("""(() => {
              const origDesc = Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent')
                || Object.getOwnPropertyDescriptor(navigator, 'userAgent');
              Object.defineProperty(navigator, 'userAgent', {
                value: 'Mozilla/5.0 (Linux; Android 14; LineageOS; wv) AppleWebKit/537.36 Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36',
                configurable: true
              });
              try {
                document.querySelector('[data-tab="settings"]').click();
                document.getElementById('btnCheckDevice').click();
                const devOut = document.getElementById('deviceCheckOut').value;
                document.querySelector('[data-tab="kit"]').click();
                const wvBanner = !!document.getElementById('kitWvBanner');
                document.getElementById('btnKitCleanView').click();
                const cleanOn = document.body.classList.contains('clean-print-mode');
                document.getElementById('btnExitCleanView').click();
                return { devOut, wvBanner, cleanOn };
              } finally {
                if (origDesc) Object.defineProperty(navigator, 'userAgent', origDesc);
              }
            })()""")
            self.assertIn("Android WebView detected", wv_res["devOut"])
            self.assertTrue(wv_res["wvBanner"])
            self.assertTrue(wv_res["cleanOn"])
        finally:
            b3.stop()


if __name__ == "__main__":
    unittest.main()
