/* ==========================================================================
   IPC TRAINING APP v2.0.0 — Offline UI, 30-Module Dual-Depth Curriculum +
   Literature Compendium, 12 Interactive Clinical Job Aids, 1,050+ Paginated
   Competency Quiz & Exam Engine, Triple-Redundant Storage, Web Crypto
   AES-256-GCM Backups & Storage Lock, DHIS2 Bridge, and Embedded Field Kit.
   SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
   License: PolyForm Noncommercial 1.0.0 (see LICENSE).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
   ========================================================================== */
(function () {
  'use strict';

  var C = window.IPCTrainCore;
  var K = window.IPC_KNOWLEDGE;
  var STRINGS = window.IPC_STRINGS;

  /* Capture pristine HTML shell before init() populates live DOM containers,
     allowing 1-click generation of self-contained Portable HTML Snapshots. */
  var INITIAL_DOC_HTML = (function () {
    try {
      return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
    } catch (e) {
      return '';
    }
  })();

  var KEY_MODE = 'ipc_train_mode_v1';
  var KEY_PRACTICE = 'ipc_train_data_practice_v1';
  var KEY_FACILITY = 'ipc_train_data_facility_v1';
  var KEY_SAFETY = 'ipc_train_restore_safety_v1';
  var KEY_DEPTH = 'ipc_train_depth_v1';
  var KEY_LOCK_PRACTICE = 'ipc_train_lock_practice_v2';
  var KEY_LOCK_FACILITY = 'ipc_train_lock_facility_v2';
  var IDB_NAME = 'ipc_train_idb_v2';
  var IDB_STORE = 'kv';
  var IDB_MIRROR_KEY = 'workspace_mirror';
  var PORTABLE_START = '<!-- PORTABLE-SNAPSHOT-START -->';
  var PORTABLE_END = '<!-- PORTABLE-SNAPSHOT-END -->';
  var ALL_SHEETS_ID = '__ALL_SHEETS__';

  var state = {
    mode: null,
    lang: 'en',
    tab: 'home',
    curSub: 'mods', // 'mods' | 'lit'
    litOrg: 'ALL',
    aidSub: 'iso',
    data: null,
    storageOk: false,
    idbOk: false,
    corruptNotice: false,
    portableSnapshot: null,
    portableDismissed: false,
    fsFileHandle: null,
    fsFileName: '',
    lockedEnvelope: null,
    sessionLockPass: null,
    unlockErr: '',
    selectedModId: null,
    curTrack: 'all',
    curQuery: '',
    curBookmarkedOnly: false,
    homeSearchQuery: '',
    /* Job Aid 1: Isolation (105+) */
    isoQuery: '',
    isoTier: 'all',
    isoGroup: 'all',
    /* Job Aid 2: PPE & ASTM / VHF */
    ppeInput: { transmission: 'standard', fluidRisk: 'low', sterile: false, chemo: false, agp: false, vhf: false },
    /* Job Aid 3: Spaulding & 40+ Devices */
    spQuery: '',
    spCat: 'all',
    /* Job Aid 4: Chlorine (Liquid, Powder, NaDCC Tablets) & Biocides */
    bleachInput: { form: 'liquid', stockPct: '5', targetPpm: '1000', totalMl: '1000' },
    bleachRes: null,
    /* Job Aid 5: WHO ABHR Batch & Consumption */
    abhrInput: { formulation: 'I', batchLiters: '10' },
    abhrRes: null,
    abhrUsageInput: { litersUsed: '25', patientDays: '1000' },
    abhrUsageRes: null,
    /* Job Aid 6: Air ACH & HVAC */
    airInput: { mode: 'ach', ach: '12', roomVolM3: '45', flowM3h: '540' },
    airRes: null,
    /* Job Aid 7: Construction ICRA */
    icraInput: { act: 'C', risk: 'high' },
    icraRes: null,
    /* Job Aid 8: Exposure PEP */
    pepInput: { pathogen: 'hbv' },
    /* Job Aid 9: Surveillance, DUR, SIR, Outbreak RR & Pooled HH */
    epiInput: {
      metric: 'device_rate',
      infections: '3', deviceDays: '1200', patientDays: '2500',
      observed: '4', predicted: '2.5',
      expCases: '12', expTotal: '30', unexpCases: '3', unexpTotal: '40',
      hhAct1: '85', hhOpp1: '110', hhAct2: '92', hhOpp2: '105'
    },
    epiRes: null,
    /* Job Aid 10: Care Bundles Audit */
    bundleType: 'clabsi',
    bundleChecks: {},
    /* Job Aid 11: WHO IPCAF 800-pt Scorer */
    ipcafInputs: ['75', '80', '70', '65', '70', '60', '55', '75'],
    ipcafRes: null,
    /* Job Aid 12: Waste & UN 3373/2814 */
    wasteQuery: '',
    wasteStream: 'all',
    /* Depth & Paginated Quiz / Practice Exam */
    depth: 'core',
    qzTrack: 'all',
    qzMod: 'all',
    qzQuery: '',
    qzStatus: 'all',
    qzPage: 1,
    qzPageSize: 30,
    qzExamIds: null,
    qzExamSeed: 1,
    qzDraftChoice: {},
    /* Field Kit, Backup, Encryption & DHIS2 */
    kitDoc: null,
    kitFallbackText: '',
    kitCleanView: false,
    printWebViewWarn: false,
    backupFallbackText: '',
    csvFallbackText: '',
    dhis2PreviewText: '',
    restoreText: '',
    pendingEncryptedEnv: null,
    pendingRestore: null,
    restoreError: null,
    restoreDetails: [],
    deviceCheckReport: ''
  };

  function today() {
    if (window.__IPC_TEST_TODAY && C.isValidDate(window.__IPC_TEST_TODAY)) return window.__IPC_TEST_TODAY;
    return C.isoDate(new Date());
  }
  function nowTimeStr() {
    var d = new Date();
    return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
  }
  function t(key, vars) {
    var pack = STRINGS[state.lang] || STRINGS.en;
    var s = (pack && pack[key] !== undefined) ? pack[key] : (STRINGS.en[key] !== undefined ? STRINGS.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return s;
  }
  function esc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function trackLabel(id) {
    return t('track_' + (id || 'all'));
  }
  function fmtBackupWhen(iso) {
    if (!iso) return t('never');
    var d = iso.slice(0, 10);
    if (!C.isValidDate(d)) return iso.slice(0, 16).replace('T', ' ');
    var diff = Math.round((C.parseDate(today()) - C.parseDate(d)) / 86400000);
    if (diff <= 0) return t('today_word') + ' (' + d + ')';
    return t('days_ago', { n: diff }) + ' (' + d + ')';
  }

  /* ---------- IndexedDB Shadow Mirror & Persistent Storage ---------- */
  function openIdb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined' || !indexedDB) { reject(new Error('no_idb')); return; }
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('idb_err')); };
      } catch (e) { reject(e); }
    });
  }

  function idbPut(key, val) {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        try {
          var tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(val, key);
          tx.oncomplete = function () { state.idbOk = true; db.close(); resolve(true); };
          tx.onerror = function () { db.close(); reject(tx.error); };
        } catch (e) { db.close(); reject(e); }
      });
    });
  }

  function idbGet(key) {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        try {
          var tx = db.transaction(IDB_STORE, 'readonly');
          var r = tx.objectStore(IDB_STORE).get(key);
          r.onsuccess = function () { state.idbOk = true; db.close(); resolve(r.result); };
          r.onerror = function () { db.close(); reject(r.error); };
        } catch (e) { db.close(); reject(e); }
      });
    });
  }

  function preserveInputFocus(renderFn) {
    var active = document.activeElement;
    var activeId = active && active.id ? active.id : null;
    var selStart = null;
    var selEnd = null;
    if (activeId && typeof active.selectionStart === 'number') {
      try { selStart = active.selectionStart; selEnd = active.selectionEnd; } catch (e) { /* ignore */ }
    }
    renderFn();
    if (activeId) {
      var nextEl = document.getElementById(activeId);
      if (nextEl && typeof nextEl.focus === 'function') {
        try {
          nextEl.focus();
          if (selStart !== null && typeof nextEl.setSelectionRange === 'function') {
            nextEl.setSelectionRange(selStart, selEnd);
          }
        } catch (e) { /* ignore */ }
      }
    }
  }

  function detachLinkedFile() {
    state.fsFileHandle = null;
    state.fsFileName = '';
  }

  function mirrorToIdbAndDisk() {
    try {
      var memJson = (!state.storageOk && state.data && !state.sessionLockPass) ? JSON.stringify(state.data) : null;
      var snap = {
        updatedAt: new Date().toISOString(),
        mode: state.mode,
        depth: state.depth,
        practice: state.storageOk ? window.localStorage.getItem(KEY_PRACTICE) : (state.mode === 'practice' ? memJson : null),
        facility: state.storageOk ? window.localStorage.getItem(KEY_FACILITY) : (state.mode === 'facility' ? memJson : null),
        lockPractice: state.storageOk ? window.localStorage.getItem(KEY_LOCK_PRACTICE) : null,
        lockFacility: state.storageOk ? window.localStorage.getItem(KEY_LOCK_FACILITY) : null
      };
      idbPut(IDB_MIRROR_KEY, snap).catch(function () { /* non-fatal */ });
    } catch (e) { /* ignore */ }

    var handle = state.fsFileHandle;
    if (handle && state.data && state.mode && !state.lockedEnvelope) {
      var backup = C.makeBackup(state.data, state.mode, new Date().toISOString());
      var writeLinkedBackup = function (payload) {
        if (state.fsFileHandle !== handle) return;
        return handle.createWritable().then(function (writable) {
          if (state.fsFileHandle !== handle) return writable.abort();
          return writable.write(JSON.stringify(payload, null, 2)).then(function () {
            return writable.close();
          });
        });
      };
      var output = state.sessionLockPass
        ? C.encryptBackupWithPassphrase(backup, state.sessionLockPass, 50000)
        : Promise.resolve(backup);
      output.then(writeLinkedBackup).catch(function () {
        if (state.fsFileHandle === handle) toast(t('rep_download_fail'));
      });
    }
  }

  /* ---------- Portable HTML Snapshot Helpers ---------- */
  function detectEmbeddedPortableSnapshot() {
    try {
      var el = document.getElementById('ipc-portable-snapshot');
      if (!el || !el.textContent || !el.textContent.trim()) return null;
      var parsed = C.parseBackup(el.textContent.trim());
      if (parsed && (parsed.ok || parsed.encrypted)) return { raw: el.textContent.trim(), parsed: parsed };
    } catch (e) { /* ignore */ }
    return null;
  }

  function buildPortableHtmlCopy(customPayloadObj) {
    if (!INITIAL_DOC_HTML || !state.data || !state.mode) return '';
    var payload = customPayloadObj || C.makeBackup(state.data, state.mode, new Date().toISOString());
    var safeJson = JSON.stringify(payload).replace(/<\//g, '<\\/');
    var block = PORTABLE_START + '\n<script id="ipc-portable-snapshot" type="application/json">' + safeJson + '<\/script>\n' + PORTABLE_END;
    var sIdx = INITIAL_DOC_HTML.indexOf(PORTABLE_START);
    var eIdx = INITIAL_DOC_HTML.indexOf(PORTABLE_END);
    if (sIdx >= 0 && eIdx > sIdx) {
      return INITIAL_DOC_HTML.slice(0, sIdx) + block + INITIAL_DOC_HTML.slice(eIdx + PORTABLE_END.length) + '\n';
    }
    return '';
  }

  /* ---------- localStorage & Optional AES-256-GCM Storage Lock ---------- */
  function probeStorage() {
    try {
      var k = '__ipc_train_probe__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  function saveKey(mode) { return mode === 'practice' ? KEY_PRACTICE : KEY_FACILITY; }
  function lockKey(mode) { return mode === 'practice' ? KEY_LOCK_PRACTICE : KEY_LOCK_FACILITY; }

  function updateSaveIndicator(savedJustNow) {
    var el = document.getElementById('saveStatus');
    if (!el) return;
    if (!state.storageOk) {
      el.className = 'bad';
      el.textContent = t('no_storage_short');
      return;
    }
    el.className = 'ok';
    el.textContent = savedJustNow ? t('saved_at', { time: nowTimeStr() }) : t('saved_loaded');
  }

  function saveCurrentData() {
    if (!state.mode || !state.data) return false;
    if (!state.storageOk) {
      updateSaveIndicator(false);
      mirrorToIdbAndDisk();
      return false;
    }
    try {
      window.localStorage.setItem(KEY_MODE, state.mode);
      if (state.sessionLockPass && C.hasWebCryptoSupport()) {
        /* Encrypt at rest; remove any plaintext slot */
        window.localStorage.removeItem(saveKey(state.mode));
        var modeSnap = state.mode;
        var dataSnap = C.upgradeDataIfNeeded(state.data);
        C.encryptLocalStore(dataSnap, modeSnap, state.sessionLockPass, 50000).then(function (env) {
          try {
            window.localStorage.setItem(lockKey(modeSnap), JSON.stringify(env));
            mirrorToIdbAndDisk();
          } catch (e) { /* ignore */ }
        });
        updateSaveIndicator(true);
        return true;
      }
      window.localStorage.setItem(saveKey(state.mode), JSON.stringify(state.data));
      updateSaveIndicator(true);
      mirrorToIdbAndDisk();
      return true;
    } catch (e) {
      state.storageOk = false;
      updateSaveIndicator(false);
      mirrorToIdbAndDisk();
      return false;
    }
  }

  function loadStoredData(mode) {
    state.lockedEnvelope = null;
    state.sessionLockPass = null;
    state.unlockErr = '';
    if (!state.storageOk) return mode === 'practice' ? C.demoData(today()) : C.emptyData();

    /* Check if optional app-level passphrase lock is active for this mode */
    var rawLock = null;
    try { rawLock = window.localStorage.getItem(lockKey(mode)); } catch (e) { rawLock = null; }
    if (rawLock) {
      try {
        var env = JSON.parse(rawLock);
        if (env && env.storeFormat === C.LOCKED_STORE_FORMAT) {
          state.lockedEnvelope = env;
          return C.emptyData();
        }
      } catch (e) { /* ignore */ }
    }

    var key = saveKey(mode);
    var raw = null;
    try { raw = window.localStorage.getItem(key); } catch (e) { state.storageOk = false; }
    if (!raw) {
      var fresh = mode === 'practice' ? C.demoData(today()) : C.emptyData();
      try { window.localStorage.setItem(key, JSON.stringify(fresh)); } catch (e) { state.storageOk = false; }
      return fresh;
    }
    try {
      var parsed = C.upgradeDataIfNeeded(JSON.parse(raw));
      if (C.validateData(parsed).length === 0) return parsed;
    } catch (e) { /* corrupt fallback */ }
    state.corruptNotice = true;
    try { window.localStorage.setItem(key + '_corrupt_' + Date.now(), raw); } catch (e) { /* ignore */ }
    var fallback = mode === 'practice' ? C.demoData(today()) : C.emptyData();
    try { window.localStorage.setItem(key, JSON.stringify(fallback)); } catch (e) { /* ignore */ }
    return fallback;
  }

  function setMode(mode, initFresh) {
    if (state.mode !== mode || initFresh) detachLinkedFile();
    state.mode = mode;
    state.lockedEnvelope = null;
    state.sessionLockPass = null;
    state.unlockErr = '';
    if (initFresh) {
      if (state.storageOk) {
        try { window.localStorage.removeItem(lockKey(mode)); } catch (e) { /* ignore */ }
      }
      state.data = mode === 'practice' ? C.demoData(today()) : C.emptyData();
      state.data.settings.language = state.lang;
      saveCurrentData();
    } else {
      state.data = loadStoredData(mode);
      if (!state.lockedEnvelope) {
        if (state.data && state.data.settings && state.data.settings.language && STRINGS[state.data.settings.language]) {
          state.lang = state.data.settings.language;
        }
        saveCurrentData();
      }
    }
    state.curTrack = state.data.settings.activeTrack || 'all';
    state.qzTrack = state.data.settings.activeTrack || 'all';
    state.pendingRestore = null;
    state.pendingEncryptedEnv = null;
    state.restoreError = null;
    state.selectedModId = null;
    state.tab = 'home';
    render();
  }

  /* ---------- Toast & Modals ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.innerHTML = '<div>' + esc(msg) + '</div>';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.innerHTML = ''; }, 4200);
  }
  function closeModal() {
    var root = document.getElementById('modalRoot');
    if (root) root.innerHTML = '';
  }
  function confirmModal(message, onYes, requireWord) {
    var root = document.getElementById('modalRoot');
    if (!root) return;
    var wordHtml = requireWord
      ? '<input type="text" id="modalWordInput" autocomplete="off" placeholder="' + esc(requireWord) + '" style="margin-top:.6rem">'
      : '';
    var yesClass = requireWord ? 'danger solid' : 'primary';
    root.innerHTML =
      '<div class="modal-back" role="dialog" aria-modal="true">' +
        '<div class="modal">' +
          '<p style="font-weight:600;font-size:1.05rem">' + esc(message) + '</p>' +
          wordHtml +
          '<div class="row" style="margin-top:1rem;justify-content:flex-end">' +
            '<button type="button" id="modalCancel">' + esc(t('btn_cancel')) + '</button>' +
            '<button type="button" class="' + yesClass + '" id="modalYes"' + (requireWord ? ' disabled' : '') + '>' + esc(t('btn_yes')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.getElementById('modalCancel').onclick = closeModal;
    var yesBtn = document.getElementById('modalYes');
    if (requireWord) {
      var wordIn = document.getElementById('modalWordInput');
      wordIn.oninput = function () { yesBtn.disabled = wordIn.value.trim() !== requireWord; };
      wordIn.focus();
    }
    yesBtn.onclick = function () {
      if (requireWord) {
        var cur = document.getElementById('modalWordInput');
        if (!cur || cur.value.trim() !== requireWord) return;
      }
      closeModal();
      onYes();
    };
  }

  /* ---------- WebView, Download, Copy & Print Helpers ---------- */
  function isAndroidWebView() {
    try {
      var ua = (navigator && navigator.userAgent) ? String(navigator.userAgent) : '';
      return /Android/i.test(ua) && /(?:;\s*wv\b|\bwv\)|Build\/.*\bVersion\/4\.0\b)/i.test(ua);
    } catch (e) { return false; }
  }
  function syncCleanPrintMode() {
    if (!document.body || !document.body.classList) return;
    var isClean = !!(state.tab === 'kit' && state.kitCleanView);
    if (isClean) document.body.classList.add('clean-print-mode');
    else document.body.classList.remove('clean-print-mode');
  }
  function copyTextValue(text, textareaId) {
    var el = textareaId ? document.getElementById(textareaId) : null;
    if (el) {
      el.focus();
      el.select();
      try { el.setSelectionRange(0, el.value.length); } catch (e) { /* ignore */ }
    }
    var copied = false;
    try {
      if (document.execCommand && document.execCommand('copy')) copied = true;
    } catch (e) { /* ignore */ }
    if (copied) { toast(t('copied_ok')); return; }
    if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(String(text || '')).then(function () { toast(t('copied_ok')); }, function () { toast(t('copy_manual')); });
      return;
    }
    toast(t('copy_manual'));
  }
  function triggerDownload(filename, content, mime) {
    if (isAndroidWebView()) return false;
    try {
      var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      return true;
    } catch (e) { return false; }
  }
  function triggerPrint(scope) {
    var wv = isAndroidWebView();
    var noPrintFn = (typeof window.print !== 'function');
    if (!noPrintFn) {
      try { window.print(); } catch (e) { noPrintFn = true; }
    }
    if (wv || noPrintFn) {
      state.printWebViewWarn = true;
      if (scope === 'kit') render();
    }
  }
  function kitPayload() {
    return window.IPC_EMBEDDED_KIT || { order: [], docs: {}, csvs: {} };
  }
  function resolveKitDocId(href, baseId) {
    var raw = String(href || '').split('#')[0].split('?')[0].trim();
    if (!raw) return null;
    if (raw.indexOf('ipc-training-kit.html') >= 0) return '__APP__';
    if (raw.indexOf('ALL-PRINTABLE-SHEETS.html') >= 0) return ALL_SHEETS_ID;
    var kit = kitPayload();
    if (kit.docs[raw] || (kit.csvs && kit.csvs[raw])) return raw;
    var baseParts = String(baseId || 'field-kit/index.html').split('/');
    baseParts.pop();
    raw.split('/').forEach(function (seg) {
      if (!seg || seg === '.') return;
      if (seg === '..') baseParts.pop();
      else baseParts.push(seg);
    });
    var norm = baseParts.join('/');
    if (kit.docs[norm] || (kit.csvs && kit.csvs[norm])) return norm;
    return null;
  }
  function openEmbeddedDoc(docId) {
    state.kitDoc = docId || 'field-kit/index.html';
    state.kitFallbackText = '';
    state.kitCleanView = false;
    state.printWebViewWarn = false;
    state.tab = 'kit';
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
  }

  function setDepth(newDepth) {
    state.depth = (newDepth === 'full') ? 'full' : 'core';
    state.qzPage = 1;
    state.qzExamIds = null;
    if (state.storageOk) {
      try { window.localStorage.setItem(KEY_DEPTH, state.depth); } catch (e) { /* ignore */ }
      mirrorToIdbAndDisk();
    }
    if (state.selectedModId && state.depth === 'core') {
      var m = K.MODULES.filter(function (x) { return x.id === state.selectedModId; })[0];
      if (m && m.tier === 'extended') state.selectedModId = null;
    }
    render();
  }

  function renderDepthBannerHtml() {
    var isFull = state.depth === 'full';
    return '<div class="depth-bar' + (isFull ? ' full-active' : '') + '" id="depthToggleBar">' +
      '<div style="flex:1 1 260px">' +
        '<div><strong>' + esc(t('depth_label')) + ':</strong> ' +
          '<span class="badge ' + (isFull ? 'ext' : 'facility') + '">' + esc(isFull ? t('depth_full') : t('depth_core')) + '</span>' +
        '</div>' +
        '<div class="muted" style="margin-top:.2rem">' + esc(isFull ? t('depth_full_desc') : t('depth_core_desc')) + '</div>' +
      '</div>' +
      '<div class="row">' +
        '<button type="button" class="sm' + (!isFull ? ' primary' : '') + '" id="btnDepthCore">' + esc(t('depth_core')) + '</button>' +
        '<button type="button" class="sm' + (isFull ? ' purple' : '') + '" id="btnDepthFull">' + esc(t('depth_full')) + '</button>' +
      '</div>' +
    '</div>';
  }

  function bindDepthBannerEvents() {
    var bCore = document.getElementById('btnDepthCore');
    var bFull = document.getElementById('btnDepthFull');
    if (bCore) bCore.onclick = function () { setDepth('core'); };
    if (bFull) bFull.onclick = function () { setDepth('full'); };
  }

  /* ---------- Header, Global N-Days Backup Banner & Tabs ---------- */
  function renderBackupAlertBar() {
    var bar = document.getElementById('backupAlertBar');
    if (!bar) return;
    if (!state.mode || !state.data || state.lockedEnvelope) {
      bar.className = '';
      bar.innerHTML = '';
      return;
    }
    var age = C.backupAgeStatus(state.data.meta.lastBackupAt, today());
    if (age.status === 'fresh') {
      bar.className = 'show fresh';
      bar.innerHTML = '<span>✔ ' + esc(t('bkp_alert_fresh', { when: fmtBackupWhen(state.data.meta.lastBackupAt) })) + '</span>' +
        '<button type="button" class="sm" id="btnBannerBackupNow">' + esc(t('bkp_now_btn')) + '</button>';
    } else {
      var txt = age.status === 'never'
        ? t('bkp_alert_never')
        : (age.status === 'overdue' ? t('bkp_alert_overdue', { n: age.daysAgo }) : t('bkp_alert_soon', { n: age.daysAgo }));
      bar.className = 'show';
      bar.innerHTML = '<span>⚠ ' + esc(txt) + '</span>' +
        '<button type="button" class="primary sm" id="btnBannerBackupNow">' + esc(t('bkp_now_btn')) + '</button>';
    }
    var btn = document.getElementById('btnBannerBackupNow');
    if (btn) {
      btn.onclick = function () {
        var now = new Date();
        var snap = JSON.parse(JSON.stringify(state.data));
        snap.meta.lastBackupAt = now.toISOString();
        snap.settings.quickChecklist.madeBackup = true;
        var bk = C.makeBackup(snap, state.mode, now.toISOString());
        var commitFresh = function () {
          state.data.meta.lastBackupAt = now.toISOString();
          state.data.settings.quickChecklist.madeBackup = true;
          saveCurrentData();
        };
        var emitBannerBk = function (obj, isEnc) {
          var jsonStr = JSON.stringify(obj, null, 2);
          var fname = C.backupFileName(now, state.mode, isEnc);
          if (triggerDownload(fname, jsonStr, 'application/json;charset=utf-8')) {
            commitFresh();
            toast(t('bk_done', { f: fname }));
            render();
          } else {
            state.backupFallbackText = jsonStr;
            state.tab = 'settings';
            toast(t('rep_download_fail'));
            render();
          }
        };
        if (state.sessionLockPass && C.hasWebCryptoSupport()) {
          C.encryptBackupWithPassphrase(bk, state.sessionLockPass, 50000).then(function (encEnv) {
            emitBannerBk(encEnv, true);
          }).catch(function () { toast(t('rep_download_fail')); });
        } else {
          emitBannerBk(bk, false);
        }
      };
    }
  }

  function renderLocaleFallbackBannerHtml() {
    if (!state.lang || state.lang === 'en') return '';
    return '<div class="msg info" id="langFallbackBanner">🌐 ' + esc(t('lang_fallback_note')) + '</div>';
  }

  function renderHeader() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t('_dir');
    var brand = document.getElementById('brand');
    if (brand) {
      var fl = (!state.lockedEnvelope && state.data && state.data.settings && state.data.settings.facilityLabel) || '';
      brand.textContent = t('app_name') + (fl ? ' · ' + fl : '');
    }
    var foot = document.getElementById('appFooter');
    if (foot) {
      foot.innerHTML = '<div><strong>⚠ ' + esc(t('med_disclaimer')) + '</strong></div>' +
        '<div style="margin-top:.25rem">' + esc(t('privacy_rule')) + ' · ' + esc(t('set_about_text', { v: C.APP_VERSION })) + '</div>';
    }
    var badge = document.getElementById('modeBadge');
    if (badge) {
      if (!state.mode) {
        badge.style.display = 'none';
      } else {
        badge.style.display = 'inline-block';
        badge.className = 'badge ' + (state.mode === 'practice' ? 'practice' : 'facility');
        badge.textContent = state.mode === 'practice' ? t('mode_practice') : t('mode_facility');
      }
    }
    renderBackupAlertBar();
    var nav = document.getElementById('tabs');
    if (!nav) return;
    if (!state.mode || state.lockedEnvelope) { nav.innerHTML = ''; return; }
    var tabs = [
      ['home', t('tab_home')],
      ['curriculum', t('tab_curriculum')],
      ['aids', t('tab_aids')],
      ['quiz', t('tab_quiz')],
      ['kit', t('tab_kit')],
      ['settings', t('tab_settings')]
    ];
    nav.innerHTML = tabs.map(function (pair) {
      var cur = state.tab === pair[0] ? ' aria-current="page"' : '';
      return '<button type="button" data-tab="' + pair[0] + '"' + cur + '>' + esc(pair[1]) + '</button>';
    }).join('');
    Array.prototype.forEach.call(nav.querySelectorAll('button[data-tab]'), function (btn) {
      btn.onclick = function () {
        state.kitCleanView = false;
        state.printWebViewWarn = false;
        state.tab = btn.getAttribute('data-tab');
        render();
      };
    });
  }

  /* ---------- Locked Workspace Screen ---------- */
  function renderLockedScreen() {
    var v = document.getElementById('view');
    v.innerHTML =
      '<div class="card" id="unlockCard" style="max-width:520px;margin:1.2rem auto;border:2px solid var(--navy)">' +
        '<h1>🔒 ' + esc(t('bk_lock_title')) + '</h1>' +
        '<p class="muted">' + esc(t('bk_lock_desc')) + '</p>' +
        '<label for="unlockPassIn">' + esc(t('bk_dec_pass_lbl')) + '</label>' +
        '<input type="password" id="unlockPassIn" autocomplete="off">' +
        (state.unlockErr ? '<div class="field-error" id="unlockErrMsg">' + esc(t(state.unlockErr)) + '</div>' : '') +
        '<div class="row" style="margin-top:.75rem">' +
          '<button type="button" class="primary" id="btnUnlockWorkspace">' + esc(t('bk_unlock_btn')) + '</button>' +
          '<button type="button" id="btnLockedSwitchMode">' + esc(state.mode === 'practice' ? t('switch_to_facility') : t('switch_to_practice')) + '</button>' +
        '</div>' +
      '</div>';
    var runUnlock = function () {
      var pass = document.getElementById('unlockPassIn').value;
      C.decryptLocalStore(state.lockedEnvelope, pass).then(function (decryptedData) {
        state.data = C.upgradeDataIfNeeded(decryptedData);
        state.sessionLockPass = pass;
        state.lockedEnvelope = null;
        state.unlockErr = '';
        if (STRINGS[state.data.settings.language]) state.lang = state.data.settings.language;
        state.curTrack = state.data.settings.activeTrack || 'all';
        state.qzTrack = state.data.settings.activeTrack || 'all';
        updateSaveIndicator(false);
        render();
      }, function (err) {
        state.unlockErr = (err && err.message) ? err.message : 'bk_err_bad_passphrase';
        renderLockedScreen();
      });
    };
    document.getElementById('btnUnlockWorkspace').onclick = runUnlock;
    document.getElementById('unlockPassIn').onkeydown = function (e) { if (e.key === 'Enter') runUnlock(); };
    document.getElementById('btnLockedSwitchMode').onclick = function () {
      setMode(state.mode === 'practice' ? 'facility' : 'practice', false);
    };
  }

  /* ---------- Welcome ---------- */
  function renderPortableBannerHtml() {
    if (!state.portableSnapshot || state.portableDismissed) return '';
    var p = state.portableSnapshot.parsed;
    var rev = p.ok ? p.summary.reviewed : '?';
    var ans = p.ok ? p.summary.answered : '?';
    return '<div class="msg ext" id="portableSnapshotBanner">' +
      '<div class="row" style="justify-content:space-between">' +
        '<span>📦 ' + esc(t('portable_banner', { rev: rev, ans: ans })) + '</span>' +
        '<div class="row">' +
          '<button type="button" class="purple sm" id="btnLoadPortableSnapshot">' + esc(t('portable_load_btn')) + '</button>' +
          '<button type="button" class="sm" id="btnDismissPortable">' + esc(t('btn_close')) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function autoSyncDepthForData(d) {
    if (!d || !d.progress) return;
    var hasExtMod = (d.progress.reviewedModules || []).some(function (id) { return +id.slice(1) > 12; });
    var hasExtQ = Object.keys(d.progress.quizAnswers || {}).some(function (qid) { return +qid.slice(1) > 30; });
    if (hasExtMod || hasExtQ) {
      state.depth = 'full';
      if (state.storageOk) {
        try { window.localStorage.setItem(KEY_DEPTH, 'full'); } catch (e) { /* ignore */ }
      }
    }
  }

  function bindPortableBannerEvents() {
    var bLoad = document.getElementById('btnLoadPortableSnapshot');
    var bDis = document.getElementById('btnDismissPortable');
    if (bDis) bDis.onclick = function () { state.portableDismissed = true; render(); };
    if (bLoad && state.portableSnapshot) {
      bLoad.onclick = function () {
        var p = state.portableSnapshot.parsed;
        if (p.ok) {
          var targetMode = p.backup.mode || 'facility';
          state.mode = targetMode;
          if (state.data && state.storageOk) {
            var safetySnap = C.makeBackup(state.data, targetMode, new Date().toISOString());
            if (state.sessionLockPass && C.hasWebCryptoSupport()) {
              C.encryptBackupWithPassphrase(safetySnap, state.sessionLockPass, 50000).then(function (encS) {
                try { window.localStorage.setItem(KEY_SAFETY, JSON.stringify(encS)); } catch (e) { /* ignore */ }
              }).catch(function () { /* ignore */ });
            } else if (!state.sessionLockPass) {
              try { window.localStorage.setItem(KEY_SAFETY, JSON.stringify(safetySnap)); } catch (e) { /* ignore */ }
            }
          }
          state.data = C.upgradeDataIfNeeded(p.backup.data);
          autoSyncDepthForData(state.data);
          if (STRINGS[state.data.settings.language]) state.lang = state.data.settings.language;
          state.curTrack = state.data.settings.activeTrack || 'all';
          state.qzTrack = state.data.settings.activeTrack || 'all';
          state.portableDismissed = true;
          saveCurrentData();
          toast(t('bk_restored'));
          render();
        } else if (p.encrypted) {
          if (!state.mode) { state.mode = p.envelope.mode || 'facility'; state.data = loadStoredData(state.mode); }
          state.restoreText = state.portableSnapshot.raw;
          state.pendingEncryptedEnv = p.envelope;
          state.restoreError = 'bk_needs_passphrase';
          state.portableDismissed = true;
          state.tab = 'settings';
          render();
        }
      };
    }
  }

  function renderWelcome() {
    var v = document.getElementById('view');
    var langOpts = Object.keys(STRINGS).map(function (code) {
      return '<option value="' + esc(code) + '"' + (code === state.lang ? ' selected' : '') + '>' + esc(STRINGS[code]._name || code) + '</option>';
    }).join('');
    v.innerHTML =
      renderPortableBannerHtml() +
      '<div class="card">' +
        '<h1>' + esc(t('welcome_title')) + '</h1>' +
        '<p>' + esc(t('welcome_text')) + '</p>' +
        '<p class="msg warn" id="welcomeMedDisclaimer">⚠ ' + esc(t('med_disclaimer')) + '</p>' +
        '<p class="msg info">' + esc(t('privacy_rule')) + '</p>' +
        renderLocaleFallbackBannerHtml() +
        '<label for="welcomeLang">' + esc(t('language')) + '</label>' +
        '<select id="welcomeLang">' + langOpts + '</select>' +
        '<div class="grid2" style="margin-top:1rem">' +
          '<div class="card" style="border:2px solid var(--navy)">' +
            '<h2>' + esc(t('welcome_practice')) + '</h2>' +
            '<p class="muted">' + esc(t('welcome_practice_sub')) + '</p>' +
            '<button type="button" class="primary wide" id="btnStartPractice">' + esc(t('welcome_practice')) + '</button>' +
          '</div>' +
          '<div class="card">' +
            '<h2>' + esc(t('welcome_facility')) + '</h2>' +
            '<p class="muted">' + esc(t('welcome_facility_sub')) + '</p>' +
            '<button type="button" class="wide" id="btnStartFacility">' + esc(t('welcome_facility')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top:.8rem">' +
          '<button type="button" id="btnWelcomeKit">' + esc(t('welcome_kit')) + '</button>' +
        '</div>' +
      '</div>';
    bindPortableBannerEvents();
    document.getElementById('welcomeLang').onchange = function (e) { state.lang = e.target.value; render(); };
    document.getElementById('btnStartPractice').onclick = function () { setMode('practice', true); };
    document.getElementById('btnStartFacility').onclick = function () { setMode('facility', true); };
    document.getElementById('btnWelcomeKit').onclick = function () {
      state.mode = 'practice';
      state.data = loadStoredData('practice');
      openEmbeddedDoc('field-kit/quick-start.html');
    };
  }

  /* ---------- Home ---------- */
  function renderHome() {
    var d = state.data;
    var qc = d.settings.quickChecklist;
    var steps = [
      { done: qc.reviewedModule, label: t('qs_step1'), act: 's1' },
      { done: qc.usedJobAid, label: t('qs_step2'), act: 's2' },
      { done: qc.passedQuickCheck, label: t('qs_step3'), act: 's3' },
      { done: qc.checkedDevice, label: t('qs_step4'), act: 's4' },
      { done: qc.madeBackup, label: t('qs_step5'), act: 's5' }
    ];
    var allDone = steps.every(function (s) { return s.done; });
    var depthMods = C.modulesForDepth(K.MODULES, state.depth);
    var sc = C.scoreQuiz(d.progress.quizAnswers, K.QUIZ_QUESTIONS, d.settings.activeTrack, d.settings.passThreshold, state.depth);
    var scoreLine = sc.answered > 0
      ? t('home_quiz_score', { c: sc.correct, a: sc.answered, p: sc.pctText })
      : t('home_quiz_none');
    var trackOpts = C.TRACK_IDS.map(function (tid) {
      return '<option value="' + esc(tid) + '"' + (d.settings.activeTrack === tid ? ' selected' : '') + '>' + esc(trackLabel(tid)) + '</option>';
    }).join('');
    var searchHits = state.homeSearchQuery ? C.searchKnowledge(state.homeSearchQuery, K.MODULES, K.ISOLATION_DB, K.LITERATURE_DB) : null;

    var html = renderPortableBannerHtml() + renderLocaleFallbackBannerHtml() + renderDepthBannerHtml();
    if (state.mode === 'practice') {
      html +=
        '<div class="card" style="border:2px solid #8a4b00">' +
          '<h2>' + esc(t('home_quick_title')) + '</h2>' +
          '<ol class="steps">' +
          steps.map(function (s) {
            return '<li class="' + (s.done ? 'done' : 'todo') + '"><span>' + esc(s.label) + '</span> ' +
              '<button type="button" class="sm btn-qs" data-step="' + s.act + '">' + esc(t('qs_go')) + '</button></li>';
          }).join('') +
          '</ol>' +
          (allDone ? '<p class="msg ok">' + esc(t('qs_all_done')) + '</p>' : '') +
          '<button type="button" id="btnSwitchModeHome">' + esc(t('switch_to_facility')) + '</button>' +
        '</div>';
    }

    html +=
      '<div class="grid2">' +
        '<div class="card">' +
          '<h2>' + esc(t('home_track_title')) + '</h2>' +
          '<select id="homeTrackSel">' + trackOpts + '</select>' +
          '<h3 style="margin-top:.8rem">' + esc(t('home_progress_title')) + '</h3>' +
          '<p><strong>' + esc(t('home_modules_done', { done: d.progress.reviewedModules.filter(function (id) { return depthMods.some(function (m) { return m.id === id; }); }).length, total: depthMods.length })) + '</strong></p>' +
          '<p id="homeQuizSummary"><strong>' + esc(scoreLine) + '</strong></p>' +
          '<div class="row"><button type="button" class="primary" id="btnHomeCur">' + esc(t('tab_curriculum')) + '</button>' +
          '<button type="button" id="btnHomeQuiz">' + esc(t('tab_quiz')) + '</button></div>' +
        '</div>' +
        '<div class="card">' +
          '<h2>' + esc(t('home_search_title')) + '</h2>' +
          '<div class="row">' +
            '<input type="search" id="homeSearchIn" placeholder="' + esc(t('home_search_ph')) + '" value="' + esc(state.homeSearchQuery) + '" style="flex:1 1 200px">' +
            '<button type="button" class="primary" id="btnHomeSearch">' + esc(t('home_search_btn')) + '</button>' +
          '</div>' +
          (searchHits ? renderHomeSearchResults(searchHits) : '') +
        '</div>' +
      '</div>' +
      '<div class="grid2">' +
        '<div class="card">' +
          '<h2>' + esc(t('home_kit_title')) + '</h2>' +
          '<p class="muted">' + esc(t('home_kit_desc')) + '</p>' +
          '<div class="row">' +
            '<button type="button" class="primary" id="btnHomeKit">' + esc(t('home_kit_btn')) + '</button>' +
            '<button type="button" id="btnHomeEvidence">' + esc(t('evidence_label')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<p><strong>' + esc(t('home_last_backup', { when: fmtBackupWhen(d.meta.lastBackupAt) })) + '</strong></p>' +
          '<p class="msg info">' + esc(t('privacy_rule')) + '</p>' +
          '<button type="button" id="btnHomeBackup">' + esc(t('tab_settings')) + '</button>' +
        '</div>' +
      '</div>';

    var v = document.getElementById('view');
    v.innerHTML = html;

    bindPortableBannerEvents();
    bindDepthBannerEvents();
    document.getElementById('homeTrackSel').onchange = function (e) {
      d.settings.activeTrack = e.target.value;
      state.curTrack = e.target.value;
      state.qzTrack = e.target.value;
      saveCurrentData();
      renderHome();
    };
    document.getElementById('btnHomeCur').onclick = function () { state.tab = 'curriculum'; render(); };
    document.getElementById('btnHomeQuiz').onclick = function () { state.tab = 'quiz'; render(); };
    document.getElementById('btnHomeKit').onclick = function () { openEmbeddedDoc('field-kit/index.html'); };
    document.getElementById('btnHomeEvidence').onclick = function () { openEmbeddedDoc('evidence/evidence-register.html'); };
    document.getElementById('btnHomeBackup').onclick = function () { state.tab = 'settings'; render(); };
    if (document.getElementById('btnSwitchModeHome')) {
      document.getElementById('btnSwitchModeHome').onclick = function () { setMode('facility', false); };
    }
    var runSearch = function () {
      state.homeSearchQuery = document.getElementById('homeSearchIn').value.trim();
      renderHome();
    };
    document.getElementById('btnHomeSearch').onclick = runSearch;
    document.getElementById('homeSearchIn').onkeydown = function (e) { if (e.key === 'Enter') runSearch(); };

    Array.prototype.forEach.call(v.querySelectorAll('.btn-qs'), function (btn) {
      btn.onclick = function () {
        var st = btn.getAttribute('data-step');
        if (st === 's1') { state.tab = 'curriculum'; state.curSub = 'mods'; state.selectedModId = 'm2'; }
        else if (st === 's2') { state.tab = 'aids'; state.aidSub = 'iso'; }
        else if (st === 's3') { state.tab = 'quiz'; }
        else if (st === 's4' || st === 's5') { state.tab = 'settings'; }
        render();
      };
    });
    Array.prototype.forEach.call(v.querySelectorAll('.btn-jump-mod'), function (btn) {
      btn.onclick = function () {
        var mid = btn.getAttribute('data-mod');
        var modObj = K.MODULES.filter(function (m) { return m.id === mid; })[0];
        if (modObj && modObj.tier === 'extended' && state.depth !== 'full') state.depth = 'full';
        state.tab = 'curriculum';
        state.curSub = 'mods';
        state.selectedModId = mid;
        render();
      };
    });
    Array.prototype.forEach.call(v.querySelectorAll('.btn-jump-iso'), function (btn) {
      btn.onclick = function () { state.tab = 'aids'; state.aidSub = 'iso'; state.isoQuery = btn.getAttribute('data-name'); render(); };
    });
    Array.prototype.forEach.call(v.querySelectorAll('.btn-jump-lit'), function (btn) {
      btn.onclick = function () { state.tab = 'curriculum'; state.curSub = 'lit'; state.curQuery = btn.getAttribute('data-q'); render(); };
    });
  }

  function renderHomeSearchResults(hits) {
    var out = '<p class="muted" style="margin-top:.5rem">' + esc(t('home_search_hits', { m: hits.modules.length, p: hits.pathogens.length, l: hits.literature.length })) + '</p>';
    hits.modules.slice(0, 4).forEach(function (m) {
      out += '<div style="margin:.25rem 0"><button type="button" class="sm btn-jump-mod" data-mod="' + esc(m.id) + '">M' + m.num + ': ' + esc(m.title) + '</button></div>';
    });
    hits.pathogens.slice(0, 4).forEach(function (p) {
      out += '<div style="margin:.25rem 0"><button type="button" class="sm btn-jump-iso" data-name="' + esc(p.name.split(' ')[0]) + '">' + esc(p.name) + ' (' + esc(p.tierLabel) + ')</button></div>';
    });
    hits.literature.slice(0, 3).forEach(function (l) {
      out += '<div style="margin:.25rem 0"><button type="button" class="sm teal btn-jump-lit" data-q="' + esc(l.title.slice(0, 24)) + '">📚 ' + esc(l.org) + ' (' + esc(l.year) + '): ' + esc(l.title.slice(0, 52)) + '…</button></div>';
    });
    return out;
  }

  /* ---------- Curriculum (12 Fast vs 30 Deep-Dive + Literature Compendium) ---------- */
  function renderCurriculum() {
    var d = state.data;
    var v = document.getElementById('view');

    if (state.curSub === 'mods' && state.selectedModId) {
      var mod = K.MODULES.filter(function (m) { return m.id === state.selectedModId; })[0];
      if (!mod) { state.selectedModId = null; renderCurriculum(); return; }
      var isRev = d.progress.reviewedModules.indexOf(mod.id) >= 0;
      var isBm = d.progress.bookmarks.indexOf(mod.id) >= 0;

      var secHtml = mod.sections.map(function (s) {
        return '<div class="card">' +
          '<h2 style="margin-top:0">' + esc(s.heading) + '</h2>' +
          (s.body ? '<p>' + esc(s.body) + '</p>' : '') +
          (s.bullets && s.bullets.length ? '<ul>' + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>';
      }).join('');

      var tblHtml = '';
      if (mod.table) {
        tblHtml = '<div class="card"><h3>' + esc(t('cur_table_title')) + '</h3><div class="table-wrap"><table><thead><tr>' +
          mod.table.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          mod.table.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div></div>';
      }

      var isFull = state.depth === 'full';
      var readMins = (isFull && mod.extReadMin) ? mod.extReadMin : mod.readMin;
      var extHtml = '';
      if (isFull) {
        if (mod.extendedSections && mod.extendedSections.length) {
          extHtml += '<div class="card ext-card" id="modExtendedSections">' +
            '<div class="row" style="justify-content:space-between"><span class="badge ext">' + esc(t('cur_ext_sec')) + '</span></div>' +
            mod.extendedSections.map(function (es) {
              return '<h2>' + esc(es.heading) + '</h2>' +
                (es.body ? '<p>' + esc(es.body) + '</p>' : '') +
                (es.bullets && es.bullets.length ? '<ul>' + es.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '');
            }).join('') +
            (mod.extendedTable
              ? '<h3>' + esc(t('cur_ext_tbl')) + '</h3><div class="table-wrap"><table><thead><tr>' +
                mod.extendedTable.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
                '</tr></thead><tbody>' +
                mod.extendedTable.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
                '</tbody></table></div>'
              : '') +
          '</div>';
        }
        if (mod.literatureNotes && mod.literatureNotes.length) {
          extHtml += '<div class="card lit-card" id="modLiteratureNotes">' +
            '<h3 style="margin-top:0;color:var(--teal)">📚 ' + esc(t('cur_lit_sec')) + '</h3>' +
            '<ul>' + mod.literatureNotes.map(function (ln) { return '<li>' + esc(ln) + '</li>'; }).join('') + '</ul>' +
          '</div>';
        }
        if (mod.sopChecklist && mod.sopChecklist.length) {
          extHtml += '<div class="card ext-card" id="modSopChecklist">' +
            '<h3 style="margin-top:0;color:var(--purple)">' + esc(t('cur_sop_title')) + '</h3>' +
            '<ul>' + mod.sopChecklist.map(function (item) { return '<li>☑ ' + esc(item) + '</li>'; }).join('') + '</ul>' +
          '</div>';
        }
      } else if ((mod.extendedSections && mod.extendedSections.length) || (mod.sopChecklist && mod.sopChecklist.length)) {
        extHtml += '<div class="card ext-card"><div class="row" style="justify-content:space-between">' +
          '<strong>' + esc(t('cur_switch_full')) + '</strong>' +
          '<button type="button" class="purple sm" id="btnSwitchToFullMod">' + esc(t('depth_full')) + '</button>' +
        '</div></div>';
      }

      var pitHtml = '<div class="card"><h3>' + esc(t('cur_pitfalls')) + '</h3>' +
        (mod.pitfalls || []).map(function (p) { return '<div class="pitfall">' + esc(p) + '</div>'; }).join('') + '</div>';

      var evHtml = '<div class="row" style="margin:.4rem 0"><span class="muted">' + esc(t('evidence_label')) + ':</span> ' +
        mod.evidence.map(function (eid) { return '<span class="badge ev">' + esc(eid) + '</span>'; }).join(' ') +
        ' <button type="button" class="sm" id="btnModEvidence">' + esc(t('evidence_label')) + ' ↗</button>' +
        ' <button type="button" class="sm" id="btnModPracticeQuiz">' + esc(t('tab_quiz')) + ' (M' + mod.num + ') →</button></div>';

      v.innerHTML =
        renderDepthBannerHtml() +
        '<div class="card">' +
          '<div class="row" style="justify-content:space-between">' +
            '<button type="button" id="btnModBack">← ' + esc(t('cur_back_list')) + '</button>' +
            '<span class="muted">' + esc(t('cur_min_read', { n: readMins })) + '</span>' +
          '</div>' +
          '<h1>Module ' + mod.num + ': ' + esc(mod.title) + '</h1>' +
          '<p>' + esc(mod.summary) + '</p>' +
          evHtml +
          '<div class="row" style="margin-top:.6rem">' +
            '<button type="button" class="' + (isRev ? '' : 'primary') + '" id="btnToggleRev">' +
              esc(isRev ? ('✔ ' + t('cur_reviewed_badge')) : t('cur_mark_reviewed')) + '</button>' +
            '<button type="button" id="btnToggleBm">' + esc(isBm ? ('★ ' + t('cur_bookmarked')) : ('☆ ' + t('cur_bookmark'))) + '</button>' +
          '</div>' +
        '</div>' +
        secHtml + tblHtml + extHtml + pitHtml;

      bindDepthBannerEvents();
      if (document.getElementById('btnSwitchToFullMod')) {
        document.getElementById('btnSwitchToFullMod').onclick = function () { setDepth('full'); };
      }
      document.getElementById('btnModBack').onclick = function () { state.selectedModId = null; renderCurriculum(); };
      document.getElementById('btnModEvidence').onclick = function () { openEmbeddedDoc('evidence/evidence-register.html'); };
      document.getElementById('btnModPracticeQuiz').onclick = function () {
        if (mod.tier === 'extended' && state.depth !== 'full') state.depth = 'full';
        state.qzMod = mod.id;
        state.qzTrack = 'all';
        state.qzPage = 1;
        state.qzExamIds = null;
        state.tab = 'quiz';
        render();
      };
      document.getElementById('btnToggleRev').onclick = function () {
        var idx = d.progress.reviewedModules.indexOf(mod.id);
        if (idx >= 0) d.progress.reviewedModules.splice(idx, 1);
        else {
          d.progress.reviewedModules.push(mod.id);
          d.settings.quickChecklist.reviewedModule = true;
        }
        saveCurrentData();
        renderCurriculum();
      };
      document.getElementById('btnToggleBm').onclick = function () {
        var idx = d.progress.bookmarks.indexOf(mod.id);
        if (idx >= 0) d.progress.bookmarks.splice(idx, 1);
        else d.progress.bookmarks.push(mod.id);
        saveCurrentData();
        renderCurriculum();
      };
      return;
    }

    var subBar =
      '<div class="row" style="margin:.4rem 0">' +
        '<button type="button" class="' + (state.curSub === 'mods' ? 'primary' : '') + '" id="btnCurSubMods">' + esc(t('cur_sub_mods')) + '</button>' +
        '<button type="button" class="' + (state.curSub === 'lit' ? 'teal' : '') + '" id="btnCurSubLit">📚 ' + esc(t('cur_sub_lit')) + ' (' + (K.LITERATURE_DB || []).length + ')</button>' +
      '</div>';

    if (state.curSub === 'lit') {
      var orgs = ['ALL', 'WHO', 'CDC / HICPAC', 'APIC', 'SHEA / IDSA / APIC', 'ASTM / AAMI / ISO / USP'];
      var qLit = state.curQuery.toLowerCase().trim();
      var litHits = (K.LITERATURE_DB || []).filter(function (item) {
        if (state.litOrg !== 'ALL' && item.org !== state.litOrg) return false;
        if (!qLit) return true;
        var hay = [item.org, item.code, item.year, item.title, item.keyTakeaways, item.evidence].join(' ').toLowerCase();
        return hay.indexOf(qLit) >= 0;
      });
      v.innerHTML =
        '<h1>' + esc(t('cur_sub_lit')) + '</h1>' +
        renderDepthBannerHtml() +
        subBar +
        '<div class="card">' +
          '<input type="search" id="curSearchIn" placeholder="' + esc(t('cur_search_ph')) + '" value="' + esc(state.curQuery) + '">' +
          '<div class="row" style="margin-top:.5rem">' +
            orgs.map(function (o) {
              return '<button type="button" class="sm btn-lit-org' + (state.litOrg === o ? ' teal' : '') + '" data-org="' + esc(o) + '">' + esc(o) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div id="litResults">' +
          (litHits.length === 0 ? '<p class="muted">' + esc(t('cur_none')) + '</p>' : litHits.map(function (item) {
            return '<div class="card lit-card">' +
              '<div class="row" style="justify-content:space-between">' +
                '<strong>' + esc(item.title) + '</strong>' +
                '<span class="badge lit">' + esc(item.org) + ' · ' + esc(item.year) + '</span>' +
              '</div>' +
              '<div class="muted" style="margin:.2rem 0"><code>' + esc(item.code) + '</code> · <span class="badge ev">' + esc(item.evidence) + '</span></div>' +
              '<p>' + esc(item.keyTakeaways) + '</p>' +
              (item.modules && item.modules.length
                ? '<div class="row">' + item.modules.map(function (mid) {
                    return '<button type="button" class="sm btn-lit-mod" data-mod="' + esc(mid) + '">Open ' + esc(mid.toUpperCase()) + '</button>';
                  }).join('') + '</div>'
                : '') +
            '</div>';
          }).join('')) +
        '</div>';
      bindDepthBannerEvents();
      document.getElementById('btnCurSubMods').onclick = function () { state.curSub = 'mods'; renderCurriculum(); };
      document.getElementById('btnCurSubLit').onclick = function () { state.curSub = 'lit'; renderCurriculum(); };
      document.getElementById('curSearchIn').oninput = function (e) { state.curQuery = e.target.value; preserveInputFocus(renderCurriculum); };
      Array.prototype.forEach.call(v.querySelectorAll('.btn-lit-org'), function (b) {
        b.onclick = function () { state.litOrg = b.getAttribute('data-org'); renderCurriculum(); };
      });
      Array.prototype.forEach.call(v.querySelectorAll('.btn-lit-mod'), function (b) {
        b.onclick = function () {
          var mid = b.getAttribute('data-mod');
          var modObj = K.MODULES.filter(function (m) { return m.id === mid; })[0];
          if (modObj && modObj.tier === 'extended') state.depth = 'full';
          state.curSub = 'mods';
          state.selectedModId = mid;
          renderCurriculum();
        };
      });
      return;
    }

    var trackOpts = C.TRACK_IDS.map(function (tid) {
      return '<option value="' + esc(tid) + '"' + (state.curTrack === tid ? ' selected' : '') + '>' + esc(trackLabel(tid)) + '</option>';
    }).join('');
    var qNorm = state.curQuery.toLowerCase().trim();
    var depthMods = C.modulesForDepth(K.MODULES, state.depth);
    var mods = depthMods.filter(function (m) {
      if (state.curTrack !== 'all' && m.tracks.indexOf(state.curTrack) < 0) return false;
      if (state.curBookmarkedOnly && d.progress.bookmarks.indexOf(m.id) < 0) return false;
      if (qNorm) {
        var extText = (m.extendedSections || []).map(function (s) { return s.heading + ' ' + s.body + ' ' + (s.bullets || []).join(' '); }).join(' ');
        var text = (m.title + ' ' + m.summary + ' ' + extText + ' ' + m.sections.map(function (s) { return s.heading + ' ' + s.body; }).join(' ')).toLowerCase();
        if (text.indexOf(qNorm) < 0) return false;
      }
      return true;
    });

    var cardsHtml = mods.length === 0
      ? '<p class="muted">' + esc(t('cur_none')) + '</p>'
      : mods.map(function (m) {
          var rev = d.progress.reviewedModules.indexOf(m.id) >= 0;
          var bm = d.progress.bookmarks.indexOf(m.id) >= 0;
          var mins = (state.depth === 'full' && m.extReadMin) ? m.extReadMin : m.readMin;
          return '<div class="card mod-card' + (m.tier === 'extended' ? ' ext-mod' : '') + (rev ? ' reviewed' : '') + '">' +
            '<div class="row" style="justify-content:space-between">' +
              '<strong>Module ' + m.num + ': ' + esc(m.title) + (m.tier === 'extended' ? ' <span class="badge ext">Extended</span>' : (state.depth === 'full' ? ' <span class="badge ext">+ Deep-Dive &amp; SOP</span>' : '')) + '</strong>' +
              '<span class="muted">' + esc(t('cur_min_read', { n: mins })) + '</span>' +
            '</div>' +
            '<p class="muted">' + esc(m.summary) + '</p>' +
            '<div class="row" style="justify-content:space-between;margin-top:.4rem">' +
              '<div class="row">' +
                (rev ? '<span class="badge facility">✔ ' + esc(t('cur_reviewed_badge')) + '</span>' : '') +
                (bm ? '<span class="badge practice">★ ' + esc(t('cur_bookmarked')) + '</span>' : '') +
                m.evidence.slice(0, 4).map(function (eid) { return '<span class="badge ev">' + esc(eid) + '</span>'; }).join('') +
              '</div>' +
              '<button type="button" class="primary sm btn-open-mod" data-id="' + esc(m.id) + '">' + esc(t('cur_open')) + '</button>' +
            '</div>' +
          '</div>';
        }).join('');

    var notesHtml = d.notes.map(function (n) {
      return '<li class="row" style="justify-content:space-between;padding:.45rem 0;border-bottom:1px solid #e5e9ef">' +
        '<span><strong dir="ltr">[' + esc(n.topicCode) + ']</strong> ' + esc(n.policySummary) + ' <span class="muted">(' + esc(n.updatedDate) + ')</span></span>' +
        '<button type="button" class="danger sm btn-del-note" data-id="' + esc(n.id) + '">' + esc(t('btn_delete')) + '</button></li>';
    }).join('');

    v.innerHTML =
      '<h1>' + esc(state.depth === 'full' ? t('cur_title_full') : t('cur_title')) + '</h1>' +
      renderDepthBannerHtml() +
      subBar +
      '<div class="card">' +
        '<div class="grid2">' +
          '<div><label for="curTrackSel">' + esc(t('cur_filter_track')) + '</label><select id="curTrackSel">' + trackOpts + '</select></div>' +
          '<div><label for="curSearchIn">' + esc(t('home_search_btn')) + '</label><input type="search" id="curSearchIn" placeholder="' + esc(t('cur_search_ph')) + '" value="' + esc(state.curQuery) + '"></div>' +
        '</div>' +
        '<label class="inline" style="margin-top:.4rem"><input type="checkbox" id="curBmChk"' + (state.curBookmarkedOnly ? ' checked' : '') + '> ' + esc(t('cur_show_bookmarked')) + '</label>' +
      '</div>' +
      cardsHtml +
      '<div class="card">' +
        '<h2>' + esc(t('cur_policy_notes')) + '</h2>' +
        '<p class="msg info">' + esc(t('privacy_rule')) + '</p>' +
        (d.notes.length ? '<ul style="list-style:none;padding:0;margin:0 0 .6rem">' + notesHtml + '</ul>' : '') +
        '<div class="grid2">' +
          '<div><label for="noteTopicIn">' + esc(t('cur_topic_code')) + '</label><input type="text" id="noteTopicIn" dir="ltr" maxlength="20" placeholder="HYPOCHLORITE"></div>' +
          '<div><label for="noteTextIn">' + esc(t('cur_note_text')) + '</label><input type="text" id="noteTextIn" maxlength="240" placeholder="e.g., Ward uses 5% bleach; check label"></div>' +
        '</div>' +
        '<div id="noteErr" class="field-error"></div>' +
        '<button type="button" class="sm" id="btnAddNote" style="margin-top:.5rem">' + esc(t('cur_add_note')) + '</button>' +
      '</div>';

    bindDepthBannerEvents();
    document.getElementById('btnCurSubMods').onclick = function () { state.curSub = 'mods'; renderCurriculum(); };
    document.getElementById('btnCurSubLit').onclick = function () { state.curSub = 'lit'; renderCurriculum(); };
    document.getElementById('curTrackSel').onchange = function (e) { state.curTrack = e.target.value; renderCurriculum(); };
    document.getElementById('curSearchIn').oninput = function (e) { state.curQuery = e.target.value; preserveInputFocus(renderCurriculum); };
    document.getElementById('curBmChk').onchange = function (e) { state.curBookmarkedOnly = e.target.checked; renderCurriculum(); };
    Array.prototype.forEach.call(v.querySelectorAll('.btn-open-mod'), function (b) {
      b.onclick = function () { state.selectedModId = b.getAttribute('data-id'); renderCurriculum(); };
    });
    Array.prototype.forEach.call(v.querySelectorAll('.btn-del-note'), function (b) {
      b.onclick = function () {
        var nid = b.getAttribute('data-id');
        d.notes = d.notes.filter(function (n) { return n.id !== nid; });
        saveCurrentData();
        renderCurriculum();
      };
    });
    document.getElementById('btnAddNote').onclick = function () {
      var tc = document.getElementById('noteTopicIn').value.trim().toUpperCase();
      var ps = document.getElementById('noteTextIn').value.trim();
      var candidate = C.newId(d, 'n');
      var testObj = { id: candidate, topicCode: tc, policySummary: ps, updatedDate: today() };
      var copy = JSON.parse(JSON.stringify(d));
      copy.notes.push(testObj);
      if (C.validateData(copy).length > 0) {
        d.meta.nextId -= 1;
        document.getElementById('noteErr').textContent = t('err_note_fields');
        return;
      }
      d.notes.push(testObj);
      saveCurrentData();
      toast(t('cur_note_saved'));
      renderCurriculum();
    };
  }

  /* ---------- 12 Interactive Clinical & Engineering Job Aids ---------- */
  function renderJobAids() {
    var v = document.getElementById('view');
    var subs = [
      ['iso', t('aid_sub_iso')],
      ['ppe', t('aid_sub_ppe')],
      ['spaulding', t('aid_sub_spaulding')],
      ['bleach', t('aid_sub_bleach')],
      ['abhr', t('aid_sub_abhr')],
      ['air', t('aid_sub_air')],
      ['icra', t('aid_sub_icra')],
      ['pep', t('aid_sub_pep')],
      ['epi', t('aid_sub_epi')],
      ['bundles', t('aid_sub_bundles')],
      ['ipcaf', t('aid_sub_ipcaf')],
      ['waste', t('aid_sub_waste')]
    ];
    v.innerHTML =
      '<h1>' + esc(t('aids_title')) + '</h1>' +
      '<div class="msg warn" id="aidsMedDisclaimer">⚠ ' + esc(t('aids_disclaimer')) + '</div>' +
      renderLocaleFallbackBannerHtml() +
      '<div class="subnav">' +
      subs.map(function (p) {
        return '<button type="button" data-aidsub="' + p[0] + '"' + (state.aidSub === p[0] ? ' aria-current="page"' : '') + '>' + esc(p[1]) + '</button>';
      }).join('') +
      '</div><div id="aidBody"></div>';

    Array.prototype.forEach.call(v.querySelectorAll('button[data-aidsub]'), function (b) {
      b.onclick = function () {
        state.aidSub = b.getAttribute('data-aidsub');
        state.data.settings.quickChecklist.usedJobAid = true;
        saveCurrentData();
        renderJobAids();
      };
    });

    var body = document.getElementById('aidBody');
    if (state.aidSub === 'iso') renderAidIsolation(body);
    else if (state.aidSub === 'ppe') renderAidPPE(body);
    else if (state.aidSub === 'spaulding') renderAidSpaulding(body);
    else if (state.aidSub === 'bleach') renderAidBleach(body);
    else if (state.aidSub === 'abhr') renderAidAbhr(body);
    else if (state.aidSub === 'air') renderAidAir(body);
    else if (state.aidSub === 'icra') renderAidIcra(body);
    else if (state.aidSub === 'pep') renderAidPep(body);
    else if (state.aidSub === 'epi') renderAidEpi(body);
    else if (state.aidSub === 'bundles') renderAidBundles(body);
    else if (state.aidSub === 'ipcaf') renderAidIpcaf(body);
    else renderAidWaste(body);
  }

  function renderIsoCardsHtml(hits) {
    if (!hits.length) return '<p class="muted">' + esc(t('iso_none')) + '</p>';
    return hits.map(function (p) {
      var cls = p.tier === 'airborne' ? 'tier-airborne'
        : p.tier === 'droplet' ? 'tier-droplet'
        : p.tier === 'contact' ? 'tier-contact'
        : p.tier === 'ebp' ? 'tier-ebp'
        : 'tier-standard';
      return '<div class="card">' +
        '<div class="row" style="justify-content:space-between">' +
          '<strong>' + esc(p.name) + '</strong>' +
          '<span class="badge ' + cls + '">' + esc(p.tierLabel) + '</span>' +
        '</div>' +
        '<ul style="margin-top:.4rem">' +
          '<li><strong>' + esc(t('iso_placement')) + ':</strong> ' + esc(p.placement) + '</li>' +
          '<li><strong>' + esc(t('iso_ppe')) + ':</strong> ' + esc(p.ppe) + '</li>' +
          '<li><strong>' + esc(t('iso_hh')) + ':</strong> ' + esc(p.handHygiene) + '</li>' +
          '<li><strong>' + esc(t('iso_duration')) + ':</strong> ' + esc(p.duration) + '</li>' +
          '<li><strong>' + esc(t('iso_disinfect')) + ':</strong> ' + esc(p.disinfectant) + ' <span class="badge ev">' + esc(p.evidence) + '</span></li>' +
        '</ul></div>';
    }).join('');
  }

  /* Aid 1: Isolation Precautions (105+ CDC Appendix A + LTC EBP + Syndromes) */
  function renderAidIsolation(body) {
    var tiers = [
      ['all', t('iso_tier_all')],
      ['standard', t('iso_tier_standard')],
      ['ebp', t('iso_tier_ebp')],
      ['contact', t('iso_tier_contact')],
      ['droplet', t('iso_tier_droplet')],
      ['airborne', t('iso_tier_airborne')]
    ];
    var groups = [
      ['all', 'All Clinical Groups (' + (K.ISOLATION_DB || []).length + ')'],
      ['syndromic', 'Empiric Triage Syndromes'],
      ['mdro', 'MDROs & Resistant Fungi'],
      ['ltc_ebp', 'Long-Term Care EBP'],
      ['enteric', 'Enteric, Foodborne & Hepatitis'],
      ['respiratory', 'Respiratory & Airborne/Droplet'],
      ['viral_rash', 'Exanthems, Herpesviruses & Congenital'],
      ['zoonotic_bt', 'Zoonotic, Vector-Borne, VHF & Bioterrorism'],
      ['neuro_cns', 'CNS, Encephalitis & Prion Diseases'],
      ['blood_body', 'Bloodborne, Skin, Eye, Parasitic & Fungal']
    ];
    var hits = C.filterPrecautions(K.ISOLATION_DB, state.isoQuery, state.isoTier, state.isoGroup);

    body.innerHTML =
      '<div class="card">' +
        '<div class="grid2">' +
          '<div><input type="search" id="isoSearchIn" placeholder="' + esc(t('iso_search_ph')) + '" value="' + esc(state.isoQuery) + '"></div>' +
          '<div><select id="isoGroupSel">' + groups.map(function (g) {
            return '<option value="' + esc(g[0]) + '"' + (state.isoGroup === g[0] ? ' selected' : '') + '>' + esc(g[1]) + '</option>';
          }).join('') + '</select></div>' +
        '</div>' +
        '<div class="row" style="margin-top:.5rem">' +
          tiers.map(function (pair) {
            var active = state.isoTier === pair[0] ? ' primary' : '';
            return '<button type="button" class="sm btn-iso-tier' + active + '" data-tier="' + pair[0] + '">' + esc(pair[1]) + '</button>';
          }).join('') +
          '<span class="muted" id="isoCountBadge">(' + hits.length + ' / ' + (K.ISOLATION_DB || []).length + ')</span>' +
        '</div>' +
      '</div>' +
      '<div id="isoResults">' + renderIsoCardsHtml(hits) + '</div>';

    document.getElementById('isoSearchIn').oninput = function (e) {
      state.isoQuery = e.target.value;
      state.data.settings.quickChecklist.usedJobAid = true;
      saveCurrentData();
      var h2 = C.filterPrecautions(K.ISOLATION_DB, state.isoQuery, state.isoTier, state.isoGroup);
      document.getElementById('isoResults').innerHTML = renderIsoCardsHtml(h2);
      document.getElementById('isoCountBadge').textContent = '(' + h2.length + ' / ' + (K.ISOLATION_DB || []).length + ')';
    };
    document.getElementById('isoGroupSel').onchange = function (e) {
      state.isoGroup = e.target.value;
      renderAidIsolation(body);
    };
    Array.prototype.forEach.call(body.querySelectorAll('.btn-iso-tier'), function (b) {
      b.onclick = function () { state.isoTier = b.getAttribute('data-tier'); renderAidIsolation(body); };
    });
  }

  /* Aid 2: PPE & ASTM / NIOSH / PB70 / VHF Buddy Selector */
  function renderAidPPE(body) {
    var pi = state.ppeInput;
    var rec = C.recommendPPE(pi);
    body.innerHTML =
      '<div class="card">' +
        '<div class="grid2">' +
          '<div><label for="ppeTrans">' + esc(t('ppe_trans')) + '</label>' +
            '<select id="ppeTrans">' +
              '<option value="standard"' + (pi.transmission === 'standard' ? ' selected' : '') + '>' + esc(t('iso_tier_standard')) + '</option>' +
              '<option value="ebp"' + (pi.transmission === 'ebp' ? ' selected' : '') + '>' + esc(t('iso_tier_ebp')) + '</option>' +
              '<option value="contact"' + (pi.transmission === 'contact' ? ' selected' : '') + '>' + esc(t('iso_tier_contact')) + '</option>' +
              '<option value="droplet"' + (pi.transmission === 'droplet' ? ' selected' : '') + '>' + esc(t('iso_tier_droplet')) + '</option>' +
              '<option value="airborne"' + (pi.transmission === 'airborne' ? ' selected' : '') + '>' + esc(t('iso_tier_airborne')) + '</option>' +
              '<option value="airborne_contact"' + (pi.transmission === 'airborne_contact' ? ' selected' : '') + '>' + esc(t('iso_tier_airborne')) + ' + ' + esc(t('iso_tier_contact')) + '</option>' +
              '<option value="vhf"' + (pi.transmission === 'vhf' ? ' selected' : '') + '>' + esc(t('ppe_vhf')) + '</option>' +
            '</select></div>' +
          '<div><label for="ppeFluid">' + esc(t('ppe_fluid')) + '</label>' +
            '<select id="ppeFluid">' +
              '<option value="minimal"' + (pi.fluidRisk === 'minimal' ? ' selected' : '') + '>' + esc(t('ppe_fluid_min')) + '</option>' +
              '<option value="low"' + (pi.fluidRisk === 'low' ? ' selected' : '') + '>' + esc(t('ppe_fluid_low')) + '</option>' +
              '<option value="moderate"' + (pi.fluidRisk === 'moderate' ? ' selected' : '') + '>' + esc(t('ppe_fluid_mod')) + '</option>' +
              '<option value="high"' + (pi.fluidRisk === 'high' ? ' selected' : '') + '>' + esc(t('ppe_fluid_high')) + '</option>' +
            '</select></div>' +
        '</div>' +
        '<div class="row" style="margin-top:.4rem">' +
          '<label class="inline"><input type="checkbox" id="ppeSterile"' + (pi.sterile ? ' checked' : '') + '> ' + esc(t('ppe_sterile')) + '</label>' +
          '<label class="inline"><input type="checkbox" id="ppeChemo"' + (pi.chemo ? ' checked' : '') + '> ' + esc(t('ppe_chemo')) + '</label>' +
          '<label class="inline"><input type="checkbox" id="ppeAgp"' + (pi.agp ? ' checked' : '') + '> ' + esc(t('ppe_agp')) + '</label>' +
          '<label class="inline"><input type="checkbox" id="ppeVhf"' + (pi.vhf ? ' checked' : '') + '> ' + esc(t('ppe_vhf')) + '</label>' +
        '</div>' +
      '</div>' +
      '<div class="card" id="ppeOutput" style="border-left:6px solid var(--navy)">' +
        '<ul>' +
          '<li><strong>' + esc(t('ppe_gloves')) + ':</strong> ' + esc(rec.gloves) + '</li>' +
          '<li><strong>' + esc(t('ppe_gown')) + ':</strong> ' + esc(rec.gown) + '</li>' +
          '<li><strong>' + esc(t('ppe_mask')) + ':</strong> ' + esc(rec.maskOrResp) + '</li>' +
          '<li><strong>' + esc(t('ppe_eye')) + ':</strong> ' + esc(rec.eyeFace) + '</li>' +
        '</ul>' +
        '<p><strong>' + esc(t('ppe_don')) + ':</strong> ' + esc(rec.donOrder.join(' → ')) + '</p>' +
        '<p><strong>' + esc(t('ppe_doff')) + ':</strong> ' + esc(rec.doffOrder.join(' → ')) + '</p>' +
        '<div>' + rec.evidence.map(function (eid) { return '<span class="badge ev">' + esc(eid) + '</span>'; }).join(' ') + '</div>' +
      '</div>';

    var update = function () {
      pi.transmission = document.getElementById('ppeTrans').value;
      pi.fluidRisk = document.getElementById('ppeFluid').value;
      pi.sterile = document.getElementById('ppeSterile').checked;
      pi.chemo = document.getElementById('ppeChemo').checked;
      pi.agp = document.getElementById('ppeAgp').checked;
      pi.vhf = document.getElementById('ppeVhf').checked;
      state.data.settings.quickChecklist.usedJobAid = true;
      saveCurrentData();
      renderAidPPE(body);
    };
    ['ppeTrans', 'ppeFluid', 'ppeSterile', 'ppeChemo', 'ppeAgp', 'ppeVhf'].forEach(function (id) {
      document.getElementById(id).onchange = update;
    });
  }

  /* Aid 3: Spaulding Classification + 40+ Reusable Device Reprocessing Lookup */
  function renderAidSpaulding(body) {
    var devHits = C.filterDevices(K.DEVICE_DB, state.spQuery, state.spCat);
    body.innerHTML =
      '<div class="card"><p>' + esc(t('sp_intro')) + '</p></div>' +
      (K.SPAULDING_DB || []).map(function (item) {
        return '<div class="card">' +
          '<div class="row" style="justify-content:space-between"><strong>' + esc(item.title) + '</strong><span class="badge ev">' + esc(item.evidence) + '</span></div>' +
          '<ul>' +
            '<li><strong>' + esc(t('sp_risk')) + ':</strong> ' + esc(item.risk) + '</li>' +
            '<li><strong>' + esc(t('sp_examples')) + ':</strong> ' + esc(item.examples) + '</li>' +
            '<li><strong>' + esc(t('sp_method')) + ':</strong> ' + esc(item.method) + '</li>' +
            '<li><strong>' + esc(t('sp_params')) + ':</strong> ' + esc(item.params) + '</li>' +
          '</ul>' +
        '</div>';
      }).join('') +
      '<div class="card">' +
        '<h2>Interactive Reusable Device Reprocessing Lookup (' + (K.DEVICE_DB || []).length + ' Devices)</h2>' +
        '<div class="grid2">' +
          '<div><input type="search" id="spSearchIn" placeholder="Search duodenoscope, tonometer, dental handpiece, TEE, CJD…" value="' + esc(state.spQuery) + '"></div>' +
          '<div><select id="spCatSel">' +
            '<option value="all"' + (state.spCat === 'all' ? ' selected' : '') + '>All Spaulding Categories</option>' +
            '<option value="critical"' + (state.spCat === 'critical' ? ' selected' : '') + '>Critical (Sterilization)</option>' +
            '<option value="semicritical"' + (state.spCat === 'semicritical' ? ' selected' : '') + '>Semicritical (HLD minimum)</option>' +
            '<option value="noncritical"' + (state.spCat === 'noncritical' ? ' selected' : '') + '>Noncritical (LLD / ILD)</option>' +
            '<option value="special"' + (state.spCat === 'special' ? ' selected' : '') + '>Special Protocols (Prion / NICU / Dialysis / AER / HCU)</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="table-wrap" id="spDeviceResults"><table><thead><tr>' +
          '<th>Device</th><th>Category</th><th>Minimum Method</th><th>Critical Caveats &amp; QC</th><th>Ev</th>' +
        '</tr></thead><tbody>' +
          devHits.map(function (d) {
            return '<tr><td><strong>' + esc(d.device) + '</strong><br><span class="muted">' + esc(d.contact) + '</span></td>' +
              '<td>' + esc(d.minLevel) + '</td><td>' + esc(d.method) + '</td><td>' + esc(d.caveats) + '</td><td><span class="badge ev">' + esc(d.evidence) + '</span></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>';

    document.getElementById('spSearchIn').oninput = function (e) { state.spQuery = e.target.value; preserveInputFocus(function () { renderAidSpaulding(body); }); };
    document.getElementById('spCatSel').onchange = function (e) { state.spCat = e.target.value; renderAidSpaulding(body); };
  }

  /* Aid 4: Chlorine (Liquid, HTH Powder, NaDCC Tablets) + Hospital Biocide Matrix */
  function renderAidBleach(body) {
    var bi = state.bleachInput;
    if (!state.bleachRes) {
      state.bleachRes = C.calcChlorineDilution({ form: bi.form, stockPct: bi.stockPct, targetPpm: bi.targetPpm, totalMl: bi.totalMl });
    }
    var r = state.bleachRes;
    var outHtml = '';
    if (r && r.ok) {
      var msg = r.form === 'powder'
        ? t('bl_result_pow', { s: r.stockAmount, p: r.stockPct, w: r.waterMl, t: r.totalMl })
        : r.form === 'tablet'
        ? t('bl_result_tab', { s: r.stockAmount, p: r.stockPct, w: r.waterMl, t: r.totalMl })
        : t('bl_result_liq', { s: r.stockAmount, p: r.stockPct, w: r.waterMl, t: r.totalMl, ratio: r.partsWater + 1 });
      outHtml = '<div class="msg ok" id="bleachOut"><strong>' + esc(msg) + '</strong>' +
        (r.form === 'tablet' ? '<div class="muted" style="margin-top:.2rem">Note: Enter mg of AVAILABLE CHLORINE per tablet (e.g., a 1.67 g gross NaDCC tablet yields 1,000 mg active Cl; never enter gross salt weight).</div>' : '') +
      '</div>';
    } else if (r && !r.ok) {
      outHtml = '<div class="msg bad" id="bleachErr">' + esc(t(r.error)) + '</div>';
    }
    var stockLbl = bi.form === 'tablet'
      ? (t('bl_tablet') + ' — Active Cl (mg)')
      : t('bl_stock_pct');

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">' + esc(t('bl_title')) + '</h2>' +
        '<div class="grid2">' +
          '<div><label for="blForm">' + esc(t('bl_form')) + '</label>' +
            '<select id="blForm">' +
              '<option value="liquid"' + (bi.form === 'liquid' ? ' selected' : '') + '>' + esc(t('bl_liquid')) + '</option>' +
              '<option value="powder"' + (bi.form === 'powder' ? ' selected' : '') + '>' + esc(t('bl_powder')) + '</option>' +
              '<option value="tablet"' + (bi.form === 'tablet' ? ' selected' : '') + '>' + esc(t('bl_tablet')) + '</option>' +
            '</select></div>' +
          '<div><label for="blStock">' + esc(stockLbl) + '</label><input type="number" step="0.1" id="blStock" value="' + esc(bi.stockPct) + '"></div>' +
          '<div><label for="blTarget">' + esc(t('bl_target_ppm')) + '</label><input type="number" step="50" id="blTarget" value="' + esc(bi.targetPpm) + '"></div>' +
          '<div><label for="blVol">' + esc(t('bl_total_ml')) + '</label><input type="number" step="50" id="blVol" value="' + esc(bi.totalMl) + '"></div>' +
        '</div>' +
        '<div class="row" style="margin-top:.5rem">' +
          '<button type="button" class="sm btn-bl-pre" data-ppm="500">500 ppm (0.05%)</button>' +
          '<button type="button" class="sm btn-bl-pre" data-ppm="1000">1,000 ppm (0.1%)</button>' +
          '<button type="button" class="sm btn-bl-pre" data-ppm="2000">2,000 ppm (0.2% CTC)</button>' +
          '<button type="button" class="sm btn-bl-pre" data-ppm="5000">5,000 ppm (0.5% Spill/Spore)</button>' +
          '<button type="button" class="sm btn-bl-pre" data-ppm="20000">20,000 ppm (2% Stool/Corpse/Prion)</button>' +
          '<button type="button" class="primary" id="btnCalcBleach">' + esc(t('bl_calc_btn')) + '</button>' +
        '</div>' +
        outHtml +
        '<p class="msg warn">' + esc(t('bl_safety_warn')) + ' <span class="badge ev">E-23, E-24, E-58</span></p>' +
      '</div>' +
      ((K.DISINFECTANT_DB && K.DISINFECTANT_DB.length)
        ? '<div class="card"><h3>Hospital Disinfectant &amp; Sporicidal Spectrum Matrix</h3><div class="table-wrap"><table><thead><tr>' +
            '<th>Biocide Class</th><th>Concentration &amp; Contact</th><th>Antimicrobial Spectrum</th><th>Key Pros &amp; Critical Contraindications</th><th>Ev</th>' +
          '</tr></thead><tbody>' +
            K.DISINFECTANT_DB.map(function (x) {
              return '<tr><td><strong>' + esc(x.agent) + '</strong></td><td>' + esc(x.conc) + '<br><span class="muted">' + esc(x.contactTime) + '</span></td>' +
                '<td>' + esc(x.spectrum) + '</td><td><strong>+:</strong> ' + esc(x.pros) + '<br><strong>⚠:</strong> ' + esc(x.cons) + '</td><td><span class="badge ev">' + esc(x.evidence) + '</span></td></tr>';
            }).join('') +
          '</tbody></table></div></div>'
        : '');

    var calcNow = function () {
      bi.form = document.getElementById('blForm').value;
      bi.stockPct = document.getElementById('blStock').value;
      bi.targetPpm = document.getElementById('blTarget').value;
      bi.totalMl = document.getElementById('blVol').value;
      state.bleachRes = C.calcChlorineDilution({ form: bi.form, stockPct: bi.stockPct, targetPpm: bi.targetPpm, totalMl: bi.totalMl });
      state.data.settings.quickChecklist.usedJobAid = true;
      saveCurrentData();
      renderAidBleach(body);
    };
    document.getElementById('blForm').onchange = function () {
      bi.form = document.getElementById('blForm').value;
      if (bi.form === 'powder') bi.stockPct = '70';
      else if (bi.form === 'tablet') bi.stockPct = '1000';
      else bi.stockPct = '5';
      document.getElementById('blStock').value = bi.stockPct;
      calcNow();
    };
    document.getElementById('btnCalcBleach').onclick = calcNow;
    Array.prototype.forEach.call(body.querySelectorAll('.btn-bl-pre'), function (b) {
      b.onclick = function () {
        document.getElementById('blTarget').value = b.getAttribute('data-ppm');
        calcNow();
      };
    });
  }

  /* Aid 5: WHO Local ABHR Batch + Ward Consumption (L / 1,000 Patient-Days) */
  function renderAidAbhr(body) {
    var ai = state.abhrInput;
    var au = state.abhrUsageInput;
    if (!state.abhrRes) state.abhrRes = C.calcWhoAbhrBatch({ formulation: ai.formulation, batchLiters: ai.batchLiters });
    if (!state.abhrUsageRes) state.abhrUsageRes = C.calcAbhrConsumption({ litersUsed: au.litersUsed, patientDays: au.patientDays });
    var r = state.abhrRes;
    var ru = state.abhrUsageRes;
    var outHtml = (r && r.ok)
      ? '<div class="msg ok" id="abhrOut"><strong>' + esc(t('abhr_result', {
          liters: r.batchLiters,
          form: r.formulation === 'II' ? 'WHO Formulation II (' + r.finalConc + ')' : 'WHO Formulation I (' + r.finalConc + ')',
          alc: r.alcoholMl, h2o2: r.h2o2Ml, glyc: r.glycerolMl, water: r.waterMl, total: r.totalMl
        })) + '</strong></div>'
      : '<div class="msg bad" id="abhrErr">' + esc(t((r && r.error) || 'err_abhr_liters')) + '</div>';

    var usageHtml = (ru && ru.ok)
      ? '<div class="msg ' + (ru.meetsWhoMinimum20L ? 'ok' : 'warn') + '" id="abhrUsageOut">' +
          '<strong>Consumption: ' + esc(ru.litersPer1000PatientDays) + ' L per 1,000 patient-days</strong> ' +
          '(~' + esc(ru.estRubsPerPatientDay) + ' handrub actions per patient-day at 3 mL/rub) — ' +
          esc(ru.meetsWhoMinimum20L ? 'Meets WHO IPCAF >= 20 L / 1,000 patient-days benchmark.' : 'Below WHO IPCAF minimum benchmark (20 L / 1,000 patient-days).') +
        '</div>'
      : '<div class="msg bad">' + esc(t((ru && ru.error) || 'err_abhr_used')) + '</div>';

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">' + esc(t('abhr_title')) + '</h2>' +
        '<div class="grid2">' +
          '<div><label for="abhrForm">' + esc(t('abhr_form')) + '</label>' +
            '<select id="abhrForm">' +
              '<option value="I"' + (ai.formulation === 'I' ? ' selected' : '') + '>' + esc(t('abhr_form1')) + '</option>' +
              '<option value="II"' + (ai.formulation === 'II' ? ' selected' : '') + '>' + esc(t('abhr_form2')) + '</option>' +
            '</select></div>' +
          '<div><label for="abhrLiters">' + esc(t('abhr_liters')) + '</label><input type="number" step="0.5" min="0.5" max="500" id="abhrLiters" value="' + esc(ai.batchLiters) + '"></div>' +
        '</div>' +
        '<div class="row" style="margin-top:.5rem"><button type="button" class="primary" id="btnCalcAbhr">' + esc(t('abhr_calc_btn')) + '</button></div>' +
        outHtml +
        '<p class="msg warn">' + esc(t('abhr_quarantine')) + ' <span class="badge ev">E-05, E-06</span></p>' +
      '</div>' +
      '<div class="card">' +
        '<h3>Ward ABHR Consumption Indicator (WHO IPCAF CC6 Benchmark: &ge;20 L / 1,000 Patient-Days) <span class="badge ev">E-05, E-49</span></h3>' +
        '<div class="grid2">' +
          '<div><label for="abhrUsedL">ABHR Liters Consumed in Period</label><input type="number" step="0.5" id="abhrUsedL" value="' + esc(au.litersUsed) + '"></div>' +
          '<div><label for="abhrPtDays">Patient-Days in Period</label><input type="number" step="1" id="abhrPtDays" value="' + esc(au.patientDays) + '"></div>' +
        '</div>' +
        '<div class="row" style="margin-top:.5rem"><button type="button" class="sm primary" id="btnCalcAbhrUsage">Calculate L / 1,000 Patient-Days</button></div>' +
        usageHtml +
      '</div>';

    var calcAbhrNow = function () {
      ai.formulation = document.getElementById('abhrForm').value;
      ai.batchLiters = document.getElementById('abhrLiters').value;
      state.abhrRes = C.calcWhoAbhrBatch({ formulation: ai.formulation, batchLiters: ai.batchLiters });
      state.data.settings.quickChecklist.usedJobAid = true;
      saveCurrentData();
      renderAidAbhr(body);
    };
    document.getElementById('abhrForm').onchange = calcAbhrNow;
    document.getElementById('btnCalcAbhr').onclick = calcAbhrNow;
    document.getElementById('btnCalcAbhrUsage').onclick = function () {
      au.litersUsed = document.getElementById('abhrUsedL').value;
      au.patientDays = document.getElementById('abhrPtDays').value;
      state.abhrUsageRes = C.calcAbhrConsumption({ litersUsed: au.litersUsed, patientDays: au.patientDays });
      renderAidAbhr(body);
    };
  }

  /* Aid 6: Airborne Contaminant Clearance (ACH) & Healthcare HVAC */
  function renderAidAir(body) {
    var ar = state.airInput;
    if (!state.airRes) state.airRes = C.calcAirClearance(ar);
    var r = state.airRes;
    var outHtml = (r && r.ok)
      ? '<div class="msg ok" id="airOut">' +
          '<strong>Effective Air Changes: ' + esc(r.ach) + ' ACH</strong> · ' +
          '90% removal: <strong>' + esc(r.minutes90) + ' min</strong> · ' +
          '99% removal (CDC room turnover): <strong>' + esc(r.minutes99) + ' min</strong> · ' +
          '99.9% removal: <strong>' + esc(r.minutes999) + ' min</strong><br>' +
          '<span class="muted">Benchmarks: Existing AIIR (&ge;6 ACH): ' + (r.meetsAiirExisting ? '✔ Pass' : '✖ Below') +
          ' · New AIIR / HSCT PE (&ge;12 ACH): ' + (r.meetsAiirNewOrPe ? '✔ Pass' : '✖ Below') +
          ' · Operating Room (&ge;15 ACH): ' + (r.meetsOperatingRoom ? '✔ Pass' : '✖ Below') + '</span>' +
        '</div>'
      : '<div class="msg bad" id="airErr">' + esc(t((r && r.error) || 'err_air_ach')) + '</div>';

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">Airborne Contaminant Clearance Time (CDC Table B.1) &amp; HVAC Checker <span class="badge ev">E-11, E-46</span></h2>' +
        '<div class="grid3">' +
          '<div><label for="airMode">Input Mode</label><select id="airMode">' +
            '<option value="ach"' + (ar.mode === 'ach' ? ' selected' : '') + '>Direct ACH known</option>' +
            '<option value="flow"' + (ar.mode === 'flow' ? ' selected' : '') + '>Calculate ACH from Room Volume &amp; Airflow</option>' +
          '</select></div>' +
          (ar.mode === 'ach'
            ? '<div><label for="airAchIn">Air Changes per Hour (ACH)</label><input type="number" step="0.5" id="airAchIn" value="' + esc(ar.ach) + '"></div>'
            : '<div><label for="airVolIn">Room Volume (m&sup3;)</label><input type="number" step="1" id="airVolIn" value="' + esc(ar.roomVolM3) + '"></div>' +
              '<div><label for="airFlowIn">Exhaust / Clean Airflow (m&sup3;/h)</label><input type="number" step="10" id="airFlowIn" value="' + esc(ar.flowM3h) + '"></div>') +
        '</div>' +
        '<div class="row" style="margin-top:.5rem">' +
          '<button type="button" class="sm btn-air-pre" data-ach="6">6 ACH (Existing AIIR)</button>' +
          '<button type="button" class="sm btn-air-pre" data-ach="12">12 ACH (New AIIR / PE)</button>' +
          '<button type="button" class="sm btn-air-pre" data-ach="15">15 ACH (Operating Room)</button>' +
          '<button type="button" class="primary" id="btnCalcAir">Calculate Clearance Time</button>' +
        '</div>' +
        outHtml +
      '</div>';

    var calcAir = function () {
      ar.mode = document.getElementById('airMode').value;
      if (document.getElementById('airAchIn')) ar.ach = document.getElementById('airAchIn').value;
      if (document.getElementById('airVolIn')) ar.roomVolM3 = document.getElementById('airVolIn').value;
      if (document.getElementById('airFlowIn')) ar.flowM3h = document.getElementById('airFlowIn').value;
      state.airRes = C.calcAirClearance(ar);
      renderAidAir(body);
    };
    document.getElementById('airMode').onchange = function (e) { ar.mode = e.target.value; renderAidAir(body); };
    document.getElementById('btnCalcAir').onclick = calcAir;
    Array.prototype.forEach.call(body.querySelectorAll('.btn-air-pre'), function (b) {
      b.onclick = function () { ar.mode = 'ach'; ar.ach = b.getAttribute('data-ach'); state.airRes = C.calcAirClearance(ar); renderAidAir(body); };
    });
  }

  /* Aid 7: Construction & Renovation ICRA Matrix Permit Generator */
  function renderAidIcra(body) {
    var ic = state.icraInput;
    if (!state.icraRes) state.icraRes = C.calcIcraPrecautions(ic.act, ic.risk);
    var r = state.icraRes;
    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">Construction Infection Control Risk Assessment (ICRA) Matrix <span class="badge ev">E-46</span></h2>' +
        '<div class="grid2">' +
          '<div><label for="icraActSel">Construction Activity Type (Dust / Duration)</label><select id="icraActSel">' +
            '<option value="A"' + (ic.act === 'A' ? ' selected' : '') + '>Type A — Non-invasive inspection (visual, minor electrical/plumbing, &le;1 ceiling tile/50 sq ft)</option>' +
            '<option value="B"' + (ic.act === 'B' ? ' selected' : '') + '>Type B — Small scale, short duration, minimal dust (cutting access holes, cabling)</option>' +
            '<option value="C"' + (ic.act === 'C' ? ' selected' : '') + '>Type C — Moderate-to-high dust (sanding drywall, floor removal, single-shift demolition)</option>' +
            '<option value="D"' + (ic.act === 'D' ? ' selected' : '') + '>Type D — Major demolition / multi-shift construction / heavy structural/HVAC work</option>' +
          '</select></div>' +
          '<div><label for="icraRiskSel">Adjacent Patient Risk Group</label><select id="icraRiskSel">' +
            '<option value="low"' + (ic.risk === 'low' ? ' selected' : '') + '>Low Risk — Office / administrative / non-patient areas</option>' +
            '<option value="medium"' + (ic.risk === 'medium' ? ' selected' : '') + '>Medium Risk — Outpatient clinics, physical therapy, radiology, general admission</option>' +
            '<option value="high"' + (ic.risk === 'high' ? ' selected' : '') + '>High Risk — ED, Labor &amp; Delivery, Pediatrics, Post-op surgical, Pharmacy, Lab</option>' +
            '<option value="highest"' + (ic.risk === 'highest' ? ' selected' : '') + '>Highest Risk — ICUs, NICU, Operating Rooms, HSCT/Oncology, Burn Unit, CSSD Sterile, Cath Lab</option>' +
          '</select></div>' +
        '</div>' +
      '</div>' +
      (r && r.ok
        ? '<div class="card" id="icraOut" style="border-left:6px solid ' + (r.permitRequired ? 'var(--red)' : 'var(--green)') + '">' +
            '<div class="row" style="justify-content:space-between">' +
              '<strong>Required Barrier Level: ICRA Class ' + esc(r.precautionClass) + '</strong>' +
              '<span class="badge ' + (r.permitRequired ? 'tier-airborne' : 'tier-standard') + '">' +
                (r.permitRequired ? 'MANDATORY SIGNED IPC PERMIT PRIOR TO WORK' : 'Standard Dust Controls (No Formal Permit)') +
              '</span>' +
            '</div>' +
            '<ul>' + r.controls.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
          '</div>'
        : '');

    var upd = function () {
      ic.act = document.getElementById('icraActSel').value;
      ic.risk = document.getElementById('icraRiskSel').value;
      state.icraRes = C.calcIcraPrecautions(ic.act, ic.risk);
      renderAidIcra(body);
    };
    document.getElementById('icraActSel').onchange = upd;
    document.getElementById('icraRiskSel').onchange = upd;
  }

  /* Aid 8: Occupational Exposure & Post-Exposure Prophylaxis (PEP) */
  function renderAidPep(body) {
    var pi = state.pepInput;
    var r = C.evaluateExposurePep(pi);
    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">Occupational Exposure Reporting and Escalation <span class="badge ev">E-12, E-39</span></h2>' +
        '<div class="grid3">' +
          '<div><label for="pepPathogenSel">Exposure Pathogen</label><select id="pepPathogenSel">' +
            '<option value="hbv"' + (pi.pathogen === 'hbv' ? ' selected' : '') + '>Hepatitis B Virus (HBV — Percutaneous/Mucosal)</option>' +
            '<option value="hcv"' + (pi.pathogen === 'hcv' ? ' selected' : '') + '>Hepatitis C Virus (HCV — Percutaneous/Mucosal)</option>' +
            '<option value="hiv"' + (pi.pathogen === 'hiv' ? ' selected' : '') + '>HIV (Percutaneous / Mucous Membrane)</option>' +
            '<option value="meningococcal"' + (pi.pathogen === 'meningococcal' ? ' selected' : '') + '>Neisseria meningitidis (Unprotected Airway/Droplet)</option>' +
            '<option value="pertussis"' + (pi.pathogen === 'pertussis' ? ' selected' : '') + '>Bordetella pertussis (Unprotected Face-to-Face)</option>' +
            '<option value="measles_varicella"' + (pi.pathogen === 'measles_varicella' ? ' selected' : '') + '>Measles / Varicella (Susceptible Airborne Exposure)</option>' +
          '</select></div>' +
        '</div>' +
      '</div>' +
      '<div class="card" id="pepOut" style="border-left:6px solid var(--navy)">' +
        '<p><strong>Practice scenario:</strong> ' + esc(r.pathogen) + '</p>' +
        '<p><strong>Immediate First Aid:</strong> ' + esc(r.firstAid) + '</p>' +
        '<div class="msg info"><strong>Escalation:</strong> ' + esc(r.recommendation) + '</div>' +
      '</div>';

    var upd = function () {
      pi.pathogen = document.getElementById('pepPathogenSel').value;
      renderAidPep(body);
    };
    document.getElementById('pepPathogenSel').onchange = upd;
  }

  /* Aid 9: Surveillance Incidence Density, DUR, SIR, Outbreak 2x2 RR & Pooled HH */
  function numOrNaN(v) {
    var s = String(v === null || v === undefined ? '' : v).trim();
    return s === '' ? NaN : Number(s);
  }

  function renderAidEpi(body) {
    var ep = state.epiInput;
    var compute = function () {
      if (ep.metric === 'device_rate') {
        var ptVal = String(ep.patientDays === null || ep.patientDays === undefined ? '' : ep.patientDays).trim();
        return C.calcEpiMetrics({ metric: 'device_rate', infections: numOrNaN(ep.infections), deviceDays: numOrNaN(ep.deviceDays), patientDays: ptVal === '' ? 0 : Number(ptVal) });
      }
      if (ep.metric === 'sir') return C.calcEpiMetrics({ metric: 'sir', observed: numOrNaN(ep.observed), predicted: numOrNaN(ep.predicted) });
      if (ep.metric === 'outbreak_rr') return C.calcEpiMetrics({ metric: 'outbreak_rr', expCases: numOrNaN(ep.expCases), expTotal: numOrNaN(ep.expTotal), unexpCases: numOrNaN(ep.unexpCases), unexpTotal: numOrNaN(ep.unexpTotal) });
      return C.calcEpiMetrics({ metric: 'pooled_hh', sessions: [{ actions: numOrNaN(ep.hhAct1), opportunities: numOrNaN(ep.hhOpp1) }, { actions: numOrNaN(ep.hhAct2), opportunities: numOrNaN(ep.hhOpp2) }] });
    };
    state.epiRes = compute();
    var r = state.epiRes;
    var fieldsHtml = '';
    if (ep.metric === 'device_rate') {
      fieldsHtml = '<div class="grid3">' +
        '<div><label for="epiInf">HAI Count (e.g. CLABSI/CAUTI)</label><input type="number" id="epiInf" value="' + esc(ep.infections) + '"></div>' +
        '<div><label for="epiDev">Device-Days</label><input type="number" id="epiDev" value="' + esc(ep.deviceDays) + '"></div>' +
        '<div><label for="epiPt">Patient-Days (for DUR)</label><input type="number" id="epiPt" value="' + esc(ep.patientDays) + '"></div></div>';
    } else if (ep.metric === 'sir') {
      fieldsHtml = '<div class="grid2">' +
        '<div><label for="epiObs">Observed HAIs</label><input type="number" id="epiObs" value="' + esc(ep.observed) + '"></div>' +
        '<div><label for="epiPred">Predicted HAIs (Risk-Adjusted Baseline)</label><input type="number" step="0.1" id="epiPred" value="' + esc(ep.predicted) + '"></div></div>';
    } else if (ep.metric === 'outbreak_rr') {
      fieldsHtml = '<div class="grid2">' +
        '<div><label for="epiExpC">Exposed Cases (a)</label><input type="number" id="epiExpC" value="' + esc(ep.expCases) + '"></div>' +
        '<div><label for="epiExpT">Total Exposed (a + b)</label><input type="number" id="epiExpT" value="' + esc(ep.expTotal) + '"></div>' +
        '<div><label for="epiUnC">Unexposed Cases (c)</label><input type="number" id="epiUnC" value="' + esc(ep.unexpCases) + '"></div>' +
        '<div><label for="epiUnT">Total Unexposed (c + d)</label><input type="number" id="epiUnT" value="' + esc(ep.unexpTotal) + '"></div></div>';
    } else {
      fieldsHtml = '<div class="grid2">' +
        '<div><label for="epiHhA1">Ward/Session 1 HH Actions</label><input type="number" id="epiHhA1" value="' + esc(ep.hhAct1) + '"></div>' +
        '<div><label for="epiHhO1">Ward/Session 1 Opportunities</label><input type="number" id="epiHhO1" value="' + esc(ep.hhOpp1) + '"></div>' +
        '<div><label for="epiHhA2">Ward/Session 2 HH Actions</label><input type="number" id="epiHhA2" value="' + esc(ep.hhAct2) + '"></div>' +
        '<div><label for="epiHhO2">Ward/Session 2 Opportunities</label><input type="number" id="epiHhO2" value="' + esc(ep.hhOpp2) + '"></div></div>';
    }

    var resHtml = '';
    if (r && r.ok) {
      if (r.metric === 'device_rate') {
        resHtml = '<div class="msg ok" id="epiOut"><strong>Incidence Density: ' + esc(r.ratePer1000) + ' per 1,000 device-days</strong>' +
          (r.dur !== null ? ' · <strong>Device Utilization Ratio (DUR): ' + esc(r.dur) + '</strong>' : '') +
          (r.smallSample ? ' <span class="muted">(Caution: &lt;50 device-days; rate unstable)</span>' : '') + '</div>';
      } else if (r.metric === 'sir') {
        resHtml = '<div class="msg ' + (r.sir <= 1 ? 'ok' : 'warn') + '" id="epiOut"><strong>SIR = ' + esc(r.sir) + '</strong> — ' + esc(r.interpretation) +
          (r.unstablePredicted ? ' <span class="muted">(Note: NHSN does not calculate formal SIR when predicted &lt;1.0)</span>' : '') + '</div>';
      } else if (r.metric === 'outbreak_rr') {
        resHtml = '<div class="msg info" id="epiOut"><strong>Attack Rate (Exposed): ' + esc(r.attackRateExposedPct) + '%</strong> vs <strong>Attack Rate (Unexposed): ' + esc(r.attackRateUnexposedPct) + '%</strong> · ' +
          '<strong>Relative Risk (RR): ' + esc(r.relativeRisk !== null ? r.relativeRisk : 'Undefined (0 unexposed cases)') + '</strong></div>';
      } else {
        resHtml = '<div class="msg ok" id="epiOut"><strong>Pooled Hand Hygiene Adherence: ' + esc(r.pooledPct) + '%</strong> (' + esc(r.totalActions) + ' / ' + esc(r.totalOpportunities) + ' opportunities; never average unweighted ward percentages!)' +
          (r.smallSampleUnder200 ? ' <span class="muted">(WHO recommends &ge;200 opportunities per unit/period)</span>' : '') + '</div>';
      }
    } else if (r && !r.ok) {
      resHtml = '<div class="msg bad" id="epiOut">' + esc(t(r.error)) + '</div>';
    }

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">Epidemiology, Surveillance (DUR / SIR), Outbreak RR &amp; Pooled Hand Hygiene Calculator <span class="badge ev">E-05, E-39, E-50</span></h2>' +
        '<label for="epiMetricSel">Select Epidemiological Metric</label>' +
        '<select id="epiMetricSel">' +
          '<option value="device_rate"' + (ep.metric === 'device_rate' ? ' selected' : '') + '>1. Device-Associated HAI Rate (per 1,000 device-days) &amp; DUR</option>' +
          '<option value="sir"' + (ep.metric === 'sir' ? ' selected' : '') + '>2. Standardized Infection Ratio (SIR = Observed / Predicted)</option>' +
          '<option value="outbreak_rr"' + (ep.metric === 'outbreak_rr' ? ' selected' : '') + '>3. Outbreak 2&times;2 Cohort Attack Rates &amp; Relative Risk (RR)</option>' +
          '<option value="pooled_hh"' + (ep.metric === 'pooled_hh' ? ' selected' : '') + '>4. WHO Pooled Hand Hygiene Adherence (Weighted Numerator / Denominator)</option>' +
        '</select>' +
        fieldsHtml +
        '<div class="row" style="margin-top:.5rem"><button type="button" class="primary" id="btnCalcEpi">Calculate Metric</button></div>' +
        resHtml +
      '</div>';

    document.getElementById('epiMetricSel').onchange = function (e) { ep.metric = e.target.value; renderAidEpi(body); };
    document.getElementById('btnCalcEpi').onclick = function () {
      if (document.getElementById('epiInf')) { ep.infections = document.getElementById('epiInf').value; ep.deviceDays = document.getElementById('epiDev').value; ep.patientDays = document.getElementById('epiPt').value; }
      if (document.getElementById('epiObs')) { ep.observed = document.getElementById('epiObs').value; ep.predicted = document.getElementById('epiPred').value; }
      if (document.getElementById('epiExpC')) { ep.expCases = document.getElementById('epiExpC').value; ep.expTotal = document.getElementById('epiExpT').value; ep.unexpCases = document.getElementById('epiUnC').value; ep.unexpTotal = document.getElementById('epiUnT').value; }
      if (document.getElementById('epiHhA1')) { ep.hhAct1 = document.getElementById('epiHhA1').value; ep.hhOpp1 = document.getElementById('epiHhO1').value; ep.hhAct2 = document.getElementById('epiHhA2').value; ep.hhOpp2 = document.getElementById('epiHhO2').value; }
      renderAidEpi(body);
    };
  }

  /* Aid 10: Interactive All-or-None Care Bundles Audit Scorer */
  function renderAidBundles(body) {
    var list = K.BUNDLES_DB || [];
    var cur = list.filter(function (b) { return b.id === state.bundleType; })[0] || list[0];
    if (!cur) { body.innerHTML = ''; return; }
    var chks = state.bundleChecks[cur.id] || {};
    var comp = 0;
    cur.elements.forEach(function (_, idx) { if (chks[idx]) comp += 1; });
    var sc = C.scoreBundleAudit(cur.elements.length, comp);

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">All-or-None Invasive Device &amp; Surgical Care Bundle Scorer <span class="badge ev">' + esc(cur.evidence) + '</span></h2>' +
        '<label for="bundleTypeSel">Select Care Bundle</label>' +
        '<select id="bundleTypeSel">' + list.map(function (b) {
          return '<option value="' + esc(b.id) + '"' + (b.id === cur.id ? ' selected' : '') + '>' + esc(b.title) + '</option>';
        }).join('') + '</select>' +
        '<p class="muted" style="margin:.4rem 0">' + esc(cur.target || '') + '</p>' +
        cur.elements.map(function (elTxt, idx) {
          return '<label class="quiz-opt' + (chks[idx] ? ' selected' : '') + '">' +
            '<input type="checkbox" class="bundle-chk" data-idx="' + idx + '"' + (chks[idx] ? ' checked' : '') + '> ' +
            '<span>' + esc(elTxt) + '</span></label>';
        }).join('') +
        '<div class="msg ' + (sc.allOrNonePass ? 'ok' : 'warn') + '" id="bundleOut">' +
          '<strong>All-or-None Bundle Result: ' + (sc.allOrNonePass ? 'PASS (100% — All ' + sc.totalElements + ' elements met)' : 'FAIL — Missing ' + (sc.totalElements - sc.compliantElements) + ' element(s) (' + sc.compliantElements + '/' + sc.totalElements + ' = ' + sc.elementPct + '%)') + '</strong>' +
        '</div>' +
      '</div>';

    document.getElementById('bundleTypeSel').onchange = function (e) { state.bundleType = e.target.value; renderAidBundles(body); };
    Array.prototype.forEach.call(body.querySelectorAll('.bundle-chk'), function (cb) {
      cb.onchange = function () {
        if (!state.bundleChecks[cur.id]) state.bundleChecks[cur.id] = {};
        state.bundleChecks[cur.id][+cb.getAttribute('data-idx')] = cb.checked;
        renderAidBundles(body);
      };
    });
  }

  /* Aid 11: Interactive WHO IPCAF 800-Point Scorer */
  function renderAidIpcaf(body) {
    var labels = [
      'CC1: IPC Programme (0–100)',
      'CC2: IPC Guidelines (0–100)',
      'CC3: IPC Education & Training (0–100)',
      'CC4: HAI Surveillance (0–100)',
      'CC5: Multimodal Strategies (0–100)',
      'CC6: Monitoring/Audit & Feedback (0–100)',
      'CC7: Workload, Staffing & Bed Occupancy (0–100)',
      'CC8: Built Environment, WASH & Equipment (0–100)'
    ];
    if (!state.ipcafRes) state.ipcafRes = C.scoreIpcafMini(state.ipcafInputs.map(numOrNaN));
    var r = state.ipcafRes;

    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">WHO IPCAF Facility Maturity Scorer (0–800 Points) <span class="badge ev">E-01, E-49</span></h2>' +
        '<div class="grid2">' +
          labels.map(function (lbl, i) {
            return '<div><label for="ipcafCc' + (i + 1) + '">' + esc(lbl) + '</label>' +
              '<input type="number" min="0" max="100" step="2.5" id="ipcafCc' + (i + 1) + '" value="' + esc(state.ipcafInputs[i]) + '"></div>';
          }).join('') +
        '</div>' +
        '<div class="row" style="margin-top:.5rem"><button type="button" class="primary" id="btnCalcIpcaf">Score WHO IPCAF Level</button></div>' +
        (r && r.ok
          ? '<div class="msg ' + (r.totalScore > 600 ? 'ok' : r.totalScore > 400 ? 'info' : 'warn') + '" id="ipcafOut">' +
              '<strong>Total IPCAF Score: ' + esc(r.totalScore) + ' / 800 — WHO Maturity Level: ' + esc(r.maturityLevel) + '</strong><br>' +
              'Priority Action Gaps (Lowest 3 Core Components): ' +
              esc(r.weakestComponents.map(function (w) { return 'CC' + w.cc + ' (' + w.score + '/100)'; }).join(', ')) +
            '</div>'
          : '<div class="msg bad" id="ipcafOut">' + esc(t((r && r.error) || 'err_ipcaf_scores')) + '</div>') +
      '</div>';

    document.getElementById('btnCalcIpcaf').onclick = function () {
      for (var i = 0; i < 8; i++) state.ipcafInputs[i] = document.getElementById('ipcafCc' + (i + 1)).value;
      state.ipcafRes = C.scoreIpcafMini(state.ipcafInputs.map(numOrNaN));
      renderAidIpcaf(body);
    };
  }

  /* Aid 12: Healthcare Waste Segregation & UN 3373 / UN 2814 Lookup */
  function renderAidWaste(body) {
    var hits = C.filterWasteItems(K.WASTE_DB, state.wasteQuery, state.wasteStream);
    body.innerHTML =
      '<div class="card">' +
        '<h2 style="margin-top:0">Healthcare Waste Segregation &amp; UN 3373 / UN 2814 Specimen Transport Lookup <span class="badge ev">E-36, E-47</span></h2>' +
        '<div class="grid2">' +
          '<div><input type="search" id="wasteSearchIn" placeholder="Search syringe, placenta, chemo, C. auris, Ebola, UN 3373, UN 2814…" value="' + esc(state.wasteQuery) + '"></div>' +
          '<div><select id="wasteStreamSel">' +
            '<option value="all"' + (state.wasteStream === 'all' ? ' selected' : '') + '>All Waste &amp; Transport Streams (' + (K.WASTE_DB || []).length + ')</option>' +
            '<option value="sharps"' + (state.wasteStream === 'sharps' ? ' selected' : '') + '>Sharps Waste (3/4 Fill Limit)</option>' +
            '<option value="infectious"' + (state.wasteStream === 'infectious' ? ' selected' : '') + '>Infectious Clinical Waste</option>' +
            '<option value="pathological"' + (state.wasteStream === 'pathological' ? ' selected' : '') + '>Pathological / Anatomical Waste</option>' +
            '<option value="pharmaceutical_cyto"' + (state.wasteStream === 'pharmaceutical_cyto' ? ' selected' : '') + '>Cytotoxic, Pharmaceutical &amp; Chemical</option>' +
            '<option value="specimen_transport"' + (state.wasteStream === 'specimen_transport' ? ' selected' : '') + '>UN 3373 / UN 2814 Triple Packaging</option>' +
            '<option value="general"' + (state.wasteStream === 'general' ? ' selected' : '') + '>General Non-Hazardous Waste</option>' +
          '</select></div>' +
        '</div>' +
        '<div id="wasteResults" style="margin-top:.5rem">' +
          hits.map(function (w) {
            return '<div class="card"><div class="row" style="justify-content:space-between"><strong>' + esc(w.item) + '</strong><span class="badge ev">' + esc(w.streamLabel) + ' · ' + esc(w.evidence) + '</span></div>' +
              '<p><strong>Container:</strong> ' + esc(w.container) + '<br><strong>Handling &amp; Disposal Rule:</strong> ' + esc(w.rule) + '</p></div>';
          }).join('') +
        '</div>' +
      '</div>';

    document.getElementById('wasteSearchIn').oninput = function (e) { state.wasteQuery = e.target.value; preserveInputFocus(function () { renderAidWaste(body); }); };
    document.getElementById('wasteStreamSel').onchange = function (e) { state.wasteStream = e.target.value; renderAidWaste(body); };
  }

  /* ---------- Paginated 1,050+ Competency Quizzes & 25-Q Practice Exam ---------- */
  function renderQuizzes() {
    var d = state.data;
    var v = document.getElementById('view');
    var trackOpts = C.TRACK_IDS.map(function (tid) {
      return '<option value="' + esc(tid) + '"' + (state.qzTrack === tid ? ' selected' : '') + '>' + esc(trackLabel(tid)) + '</option>';
    }).join('');
    var depthMods = C.modulesForDepth(K.MODULES, state.depth);
    var modOpts = '<option value="all">' + esc(t('qz_all_mods')) + '</option>' +
      depthMods.map(function (m) {
        return '<option value="' + esc(m.id) + '"' + (state.qzMod === m.id ? ' selected' : '') + '>M' + m.num + ': ' + esc(m.title) + '</option>';
      }).join('');

    var filtered = C.questionsForTrack(K.QUIZ_QUESTIONS, state.qzTrack, state.depth, state.qzMod, state.qzQuery, state.qzStatus, d.progress.quizAnswers);
    var activeList = filtered;
    if (state.qzExamIds && state.qzExamIds.length) {
      var idMap = {};
      state.qzExamIds.forEach(function (id, idx) { idMap[id] = idx + 1; });
      activeList = K.QUIZ_QUESTIONS.filter(function (q) { return !!idMap[q.id]; })
        .sort(function (a, b) { return idMap[a.id] - idMap[b.id]; });
    }

    var sc = C.scoreQuiz(d.progress.quizAnswers, activeList, 'all', d.settings.passThreshold, 'full');
    var banner = sc.answered > 0
      ? '<div class="msg ' + (sc.passed ? 'ok' : 'warn') + '" id="qzScoreBanner"><strong>' +
          esc(t('qz_score_banner', { c: sc.correct, a: sc.answered, p: sc.pctText, t: d.settings.passThreshold })) +
          '</strong> — ' + esc(sc.passed ? t('qz_passed') : t('qz_keep_going')) + '</div>'
      : '<div class="msg info" id="qzScoreBanner">' + esc(t('qz_no_answers')) + '</div>';

    var totalItems = activeList.length;
    var totalPages = Math.max(1, Math.ceil(totalItems / state.qzPageSize));
    if (state.qzPage > totalPages) state.qzPage = totalPages;
    if (state.qzPage < 1) state.qzPage = 1;
    var startIdx = (state.qzPage - 1) * state.qzPageSize;
    var pageItems = activeList.slice(startIdx, startIdx + state.qzPageSize);

    var pageInfoStr = totalItems > 0 ? t('qz_page_info', { start: startIdx + 1, end: startIdx + pageItems.length, total: totalItems, p: state.qzPage, pages: totalPages }) : '';
    var pagerHtml = totalItems > 0
      ? '<div class="pager-bar" id="qzPagerTop" data-total-scoped="' + totalItems + '">' +
          '<span>' + esc(pageInfoStr) + '</span>' +
          '<div class="row">' +
            '<button type="button" class="sm" id="qzPrevPage"' + (state.qzPage <= 1 ? ' disabled' : '') + '>' + esc(t('qz_prev')) + '</button>' +
            '<button type="button" class="sm" id="qzNextPage"' + (state.qzPage >= totalPages ? ' disabled' : '') + '>' + esc(t('qz_next')) + '</button>' +
          '</div>' +
        '</div>'
      : '<div id="qzPagerTop" data-total-scoped="0"></div>';
    var pagerBottomHtml = totalItems > 0
      ? '<div class="pager-bar" id="qzPagerBottom" style="margin-top:.8rem">' +
          '<span>' + esc(pageInfoStr) + '</span>' +
          '<div class="row">' +
            '<button type="button" class="sm" id="qzPrevPageBottom"' + (state.qzPage <= 1 ? ' disabled' : '') + '>' + esc(t('qz_prev')) + '</button>' +
            '<button type="button" class="sm" id="qzNextPageBottom"' + (state.qzPage >= totalPages ? ' disabled' : '') + '>' + esc(t('qz_next')) + '</button>' +
          '</div>' +
        '</div>'
      : '';

    var qHtml = pageItems.map(function (q, idx) {
      var qNum = startIdx + idx + 1;
      var rec = d.progress.quizAnswers[q.id];
      var chosen = (state.qzDraftChoice[q.id] !== undefined) ? state.qzDraftChoice[q.id] : (rec ? rec.choice : null);
      var optsHtml = q.opts.map(function (optText, oi) {
        var isSel = chosen === oi;
        return '<label class="quiz-opt' + (isSel ? ' selected' : '') + '">' +
          '<input type="radio" name="q_' + esc(q.id) + '" value="' + oi + '"' + (isSel ? ' checked' : '') + '> ' +
          '<span>' + esc(optText) + '</span></label>';
      }).join('');
      var fbHtml = '';
      if (rec) {
        fbHtml = '<div class="msg ' + (rec.correct ? 'ok' : 'bad') + '">' +
          '<strong>' + esc(rec.correct ? t('qz_correct') : t('qz_wrong')) + '</strong> ' +
          esc(t('qz_rationale')) + ': ' + esc(q.expl) + ' <span class="badge ev">' + esc(q.ev) + '</span></div>';
      }
      return '<div class="card" data-qid="' + esc(q.id) + '">' +
        '<div class="row" style="justify-content:space-between"><strong>#' + qNum + ' [' + esc(q.id) + ' · ' + esc(q.mod.toUpperCase()) + ']' + (q.bank === 'extended' ? ' <span class="badge ext">Extended</span>' : '') + '</strong><span class="badge ev">' + esc(q.ev) + '</span></div>' +
        '<p style="font-weight:600;margin:.4rem 0">' + esc(q.q) + '</p>' +
        optsHtml +
        '<div class="row" style="margin-top:.45rem"><button type="button" class="primary sm btn-check-q" data-qid="' + esc(q.id) + '">' + esc(t('qz_check')) + '</button></div>' +
        '<div class="field-error" id="qerr_' + esc(q.id) + '"></div>' +
        fbHtml +
      '</div>';
    }).join('');

    v.innerHTML =
      '<h1>' + esc(t('qz_title')) + '</h1>' +
      renderLocaleFallbackBannerHtml() +
      renderDepthBannerHtml() +
      '<div class="msg info" id="quizPracticeDisclaimer">' + esc(t('score_practice_note')) + '</div>' +
      '<div class="card">' +
        '<div class="grid2">' +
          '<div><label for="qzTrackSel">' + esc(t('qz_filter_track')) + '</label><select id="qzTrackSel">' + trackOpts + '</select></div>' +
          '<div><label for="qzModSel">' + esc(t('qz_filter_mod')) + '</label><select id="qzModSel">' + modOpts + '</select></div>' +
          '<div><label for="qzSearchIn">' + esc(t('home_search_btn')) + '</label><input type="search" id="qzSearchIn" placeholder="' + esc(t('qz_search_ph')) + '" value="' + esc(state.qzQuery) + '"></div>' +
          '<div><label for="qzStatusSel">' + esc(t('qz_status_lbl')) + '</label><select id="qzStatusSel">' +
            '<option value="all"' + (state.qzStatus === 'all' ? ' selected' : '') + '>' + esc(t('qz_st_all')) + '</option>' +
            '<option value="unanswered"' + (state.qzStatus === 'unanswered' ? ' selected' : '') + '>' + esc(t('qz_st_unans')) + '</option>' +
            '<option value="incorrect"' + (state.qzStatus === 'incorrect' ? ' selected' : '') + '>' + esc(t('qz_st_wrong')) + '</option>' +
            '<option value="correct"' + (state.qzStatus === 'correct' ? ' selected' : '') + '>' + esc(t('qz_st_right')) + '</option>' +
          '</select></div>' +
        '</div>' +
        banner +
        '<div class="row">' +
          '<button type="button" class="purple sm" id="btnDrawExam">' + esc(t('qz_exam_btn')) + '</button>' +
          (state.qzExamIds ? '<button type="button" class="sm" id="btnExitExam">' + esc(t('qz_exam_all_btn')) + '</button>' : '') +
          '<button type="button" class="sm" id="btnPrintQuiz">' + esc(t('qz_print_summary')) + '</button>' +
          '<button type="button" class="sm" id="btnCsvQuiz">' + esc(t('qz_csv_summary')) + '</button>' +
          '<button type="button" class="danger sm" id="btnResetQuiz">' + esc(t('qz_reset')) + '</button>' +
        '</div>' +
        (state.csvFallbackText
          ? '<div style="margin-top:.6rem"><p class="msg warn">' + esc(t('rep_download_fail')) + '</p>' +
            '<div style="margin:.35rem 0"><button type="button" class="sm" id="btnCopyQuizCsv">' + esc(t('btn_copy')) + '</button></div>' +
            '<textarea id="quizCsvFallback" readonly dir="ltr">' + esc(state.csvFallbackText) + '</textarea></div>'
          : '') +
      '</div>' +
      pagerHtml +
      qHtml +
      pagerBottomHtml;

    bindDepthBannerEvents();
    document.getElementById('qzTrackSel').onchange = function (e) { state.qzTrack = e.target.value; state.qzPage = 1; state.qzExamIds = null; renderQuizzes(); };
    document.getElementById('qzModSel').onchange = function (e) { state.qzMod = e.target.value; state.qzPage = 1; state.qzExamIds = null; renderQuizzes(); };
    document.getElementById('qzSearchIn').oninput = function (e) { state.qzQuery = e.target.value; state.qzPage = 1; state.qzExamIds = null; preserveInputFocus(renderQuizzes); };
    document.getElementById('qzStatusSel').onchange = function (e) { state.qzStatus = e.target.value; state.qzPage = 1; state.qzExamIds = null; renderQuizzes(); };
    var goPrev = function () { if (state.qzPage > 1) { state.qzPage -= 1; renderQuizzes(); try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } } };
    var goNext = function () { if (state.qzPage < totalPages) { state.qzPage += 1; renderQuizzes(); try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } } };
    if (document.getElementById('qzPrevPage')) document.getElementById('qzPrevPage').onclick = goPrev;
    if (document.getElementById('qzNextPage')) document.getElementById('qzNextPage').onclick = goNext;
    if (document.getElementById('qzPrevPageBottom')) document.getElementById('qzPrevPageBottom').onclick = goPrev;
    if (document.getElementById('qzNextPageBottom')) document.getElementById('qzNextPageBottom').onclick = goNext;
    document.getElementById('btnDrawExam').onclick = function () {
      state.qzExamSeed += 1;
      var pool = filtered.length ? filtered : K.QUIZ_QUESTIONS;
      state.qzExamIds = C.sampleQuestions(pool, 25, Date.now() + state.qzExamSeed).map(function (q) { return q.id; });
      state.qzPage = 1;
      renderQuizzes();
    };
    if (document.getElementById('btnExitExam')) {
      document.getElementById('btnExitExam').onclick = function () { state.qzExamIds = null; state.qzPage = 1; renderQuizzes(); };
    }
    Array.prototype.forEach.call(v.querySelectorAll('input[type="radio"]'), function (inp) {
      inp.onchange = function () {
        var qid = inp.name.slice(2);
        state.qzDraftChoice[qid] = +inp.value;
        var card = inp.closest ? inp.closest('.card') : inp.parentNode.parentNode;
        if (card) {
          Array.prototype.forEach.call(card.querySelectorAll('.quiz-opt'), function (lbl) { lbl.classList.remove('selected'); });
          if (inp.parentNode && inp.parentNode.classList) inp.parentNode.classList.add('selected');
        }
      };
    });
    Array.prototype.forEach.call(v.querySelectorAll('.btn-check-q'), function (b) {
      b.onclick = function () {
        var qid = b.getAttribute('data-qid');
        var qObj = K.QUIZ_QUESTIONS.filter(function (x) { return x.id === qid; })[0];
        var ch = state.qzDraftChoice[qid];
        if (ch === undefined && d.progress.quizAnswers[qid]) ch = d.progress.quizAnswers[qid].choice;
        if (ch === undefined || ch === null) {
          document.getElementById('qerr_' + qid).textContent = t('qz_need_choice');
          return;
        }
        d.progress.quizAnswers[qid] = { choice: ch, correct: ch === qObj.ans };
        if (Object.keys(d.progress.quizAnswers).length >= 3) d.settings.quickChecklist.passedQuickCheck = true;
        saveCurrentData();
        renderQuizzes();
      };
    });
    document.getElementById('btnResetQuiz').onclick = function () {
      confirmModal(t('qz_reset_confirm'), function () {
        d.progress.quizAnswers = {};
        state.qzDraftChoice = {};
        saveCurrentData();
        renderQuizzes();
      });
    };
    document.getElementById('btnCsvQuiz').onclick = function () {
      var csv = '\uFEFF' + C.trainingSummaryCSV(d, K.QUIZ_QUESTIONS);
      var fname = 'ipc-training-progress_' + today() + '.csv';
      if (triggerDownload(fname, csv, 'text/csv;charset=utf-8')) {
        state.csvFallbackText = '';
        toast(t('rep_downloaded', { f: fname }));
      } else {
        state.csvFallbackText = csv;
        toast(t('rep_download_fail'));
      }
      renderQuizzes();
    };
    if (document.getElementById('btnCopyQuizCsv')) {
      document.getElementById('btnCopyQuizCsv').onclick = function () { copyTextValue(state.csvFallbackText, 'quizCsvFallback'); };
    }
    document.getElementById('btnPrintQuiz').onclick = function () {
      var allSc = C.scoreQuiz(d.progress.quizAnswers, K.QUIZ_QUESTIONS, d.settings.activeTrack, d.settings.passThreshold, state.depth);
      var pa = document.getElementById('printArea');
      pa.className = '';
      pa.innerHTML =
        '<h1>' + esc(t('qz_summary_title')) + '</h1>' +
        '<p><strong>' + esc(t('home_track_title')) + ':</strong> ' + esc(trackLabel(d.settings.activeTrack)) +
        (d.settings.facilityLabel ? ' · <strong>Facility:</strong> ' + esc(d.settings.facilityLabel) : '') +
        ' · <strong>Date:</strong> ' + esc(today()) + '</p>' +
        '<p><strong>' + esc(t('home_modules_done', { done: d.progress.reviewedModules.filter(function (id) { return depthMods.some(function (m) { return m.id === id; }); }).length, total: depthMods.length })) + '</strong></p>' +
        '<p><strong>' + esc(allSc.answered > 0 ? t('qz_score_banner', { c: allSc.correct, a: allSc.answered, p: allSc.pctText, t: d.settings.passThreshold }) : t('home_quiz_none')) + '</strong></p>' +
        '<p class="muted"><strong>' + esc(t('score_practice_note')) + '</strong></p>' +
        '<p class="muted">' + esc(t('med_disclaimer')) + '</p>' +
        '<p class="muted">' + esc(t('privacy_rule')) + '</p>' +
        '<p style="margin-top:2rem">' + esc(t('qz_sign_line')) + '</p>';
      triggerPrint('quiz');
    };
  }

  /* ---------- Embedded Field Kit, Evidence Register & Audit Guides Viewer ---------- */
  function getKitDocView(docId) {
    var kit = kitPayload();
    if (docId === ALL_SHEETS_ID) {
      var cssParts = ['@page { size: auto; margin: 11mm; }'];
      var bodyParts = [];
      var sheetCount = 0;
      (kit.order || []).forEach(function (id) {
        var d = kit.docs[id];
        if (!d || !d.inAllSheets) return;
        cssParts.push(String(d.scopedCss || '').replace(/@page\s*\{[^}]*\}/g, ''));
        var cls = (sheetCount > 0 ? 'fk-pack-sep ' : '') + 'fk-doc ' + d.scopeClass;
        bodyParts.push('<section id="sheet-' + esc(d.slug) + '" class="' + cls + '">' + d.bodyHtml + '</section>');
        sheetCount += 1;
      });
      if (!sheetCount) return null;
      return { id: ALL_SHEETS_ID, title: 'All 9 Printable Sheets Combined', downloadName: 'ALL-PRINTABLE-SHEETS.html', css: cssParts.join('\n'), html: bodyParts.join('\n') };
    }
    var doc = kit.docs && kit.docs[docId];
    if (!doc) return null;
    var fname = (doc.id.split('/').pop() || 'sheet.html').replace(/\.md$/i, '.html');
    return { id: doc.id, title: doc.title, downloadName: fname, css: doc.scopedCss || '', html: '<div class="fk-doc ' + doc.scopeClass + '">' + doc.bodyHtml + '</div>' };
  }

  function buildStandaloneDocHtml(view) {
    var safeCss = String(view.css || '').replace(/<\/style/gi, '<\\/style');
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">\n' +
      '<title>' + esc(view.title) + '</title>\n<style>\n' + safeCss + '\n.nav-bar { display: none !important; }\n</style>\n</head>\n<body>\n' + view.html + '\n</body>\n</html>\n';
  }

  function renderKitViewer() {
    var kit = kitPayload();
    var targetId = state.kitDoc || 'field-kit/index.html';
    var view = getKitDocView(targetId) || getKitDocView('field-kit/index.html');
    var v = document.getElementById('view');
    if (!view) {
      v.innerHTML = '<div class="msg warn">' + esc(t('kit_not_found')) + '</div>';
      return;
    }
    var opts = [];
    (kit.order || []).forEach(function (id) {
      var d = kit.docs[id];
      if (!d) return;
      opts.push('<option value="' + esc(id) + '"' + (id === view.id ? ' selected' : '') + '>' + esc(d.label) + '</option>');
      if (id === 'field-kit/index.html') {
        opts.push('<option value="' + esc(ALL_SHEETS_ID) + '"' + (view.id === ALL_SHEETS_ID ? ' selected' : '') + '>All 9 printable sheets (combined pack)</option>');
      }
    });
    syncCleanPrintMode();
    var standaloneBtn = '';
    try {
      if (!isAndroidWebView() && window.location && window.location.protocol === 'file:' && /\.html$/i.test(view.id)) {
        standaloneBtn = '<a class="btn sm" id="btnKitStandalone" href="' + esc(view.id) + '">' + esc(t('kit_open_file')) + '</a>';
      }
    } catch (e) { /* ignore */ }

    v.innerHTML =
      (state.kitCleanView
        ? '<div class="clean-exit-bar no-print"><span>' + esc(t('clean_view_tip')) + '</span><button type="button" class="sm" id="btnExitCleanView">' + esc(t('btn_exit_clean')) + '</button></div>'
        : '') +
      '<div class="card no-print clean-hide">' +
        '<h1 style="margin-top:0;font-size:1.15rem">' + esc(t('kit_title')) + '</h1>' +
        '<p class="muted">' + esc(t('kit_embedded_note')) + '</p>' +
        (isAndroidWebView() ? '<p class="msg warn" id="kitWvBanner">' + esc(t('wv_banner')) + '</p>' : '') +
        '<label for="kitDocSelect">' + esc(t('kit_choose')) + '</label>' +
        '<select id="kitDocSelect">' + opts.join('') + '</select>' +
        '<div class="row" style="margin-top:.6rem">' +
          '<button type="button" class="primary sm" id="btnKitPrint">' + esc(t('kit_print')) + '</button>' +
          '<button type="button" class="sm" id="btnKitCleanView">' + esc(t('btn_clean_view')) + '</button>' +
          '<button type="button" class="sm" id="btnKitDownload">' + esc(t('kit_download')) + '</button>' +
          '<button type="button" class="sm" id="btnKitShowHtml">' + esc(t('kit_show_html')) + '</button>' +
          standaloneBtn +
        '</div>' +
        (state.printWebViewWarn ? '<p class="msg warn" id="kitPrintWarn">' + esc(t('wv_print_warn')) + '</p>' : '') +
        (state.kitFallbackText
          ? '<div style="margin-top:.6rem"><p class="msg warn">' + esc(t('rep_download_fail')) + '</p>' +
            '<div style="margin:.35rem 0"><button type="button" class="sm" id="btnKitCopy">' + esc(t('btn_copy')) + '</button></div>' +
            '<textarea id="kitFallbackOut" readonly dir="ltr" autocomplete="off" spellcheck="false">' + esc(state.kitFallbackText) + '</textarea></div>'
          : '') +
      '</div>' +
      '<div class="kit-preview-wrap"><div id="kitDocRender"></div></div>';

    var styleEl = document.getElementById('kitDocStyle');
    if (styleEl) styleEl.textContent = view.css;
    var host = document.getElementById('kitDocRender');
    host.innerHTML = view.html;
    var pa = document.getElementById('printArea');
    if (pa) { pa.className = 'fk-print-mode'; pa.innerHTML = view.html; }

    document.getElementById('kitDocSelect').onchange = function (e) { openEmbeddedDoc(e.target.value); };
    document.getElementById('btnKitPrint').onclick = function () { triggerPrint('kit'); };
    document.getElementById('btnKitCleanView').onclick = function () { state.kitCleanView = true; state.printWebViewWarn = false; render(); };
    if (document.getElementById('btnExitCleanView')) {
      document.getElementById('btnExitCleanView').onclick = function () { state.kitCleanView = false; render(); };
    }
    document.getElementById('btnKitShowHtml').onclick = function () { state.kitFallbackText = buildStandaloneDocHtml(view); render(); };
    if (document.getElementById('btnKitCopy')) {
      document.getElementById('btnKitCopy').onclick = function () { copyTextValue(state.kitFallbackText, 'kitFallbackOut'); };
    }
    document.getElementById('btnKitDownload').onclick = function () {
      var htmlOut = buildStandaloneDocHtml(view);
      if (triggerDownload(view.downloadName, htmlOut, 'text/html;charset=utf-8')) {
        state.kitFallbackText = '';
        toast(t('kit_download_ok', { f: view.downloadName }));
      } else {
        state.kitFallbackText = htmlOut;
        toast(t('rep_download_fail'));
      }
      render();
    };
    host.onclick = function (e) {
      var el = e.target;
      while (el && el !== host && el.tagName !== 'A') el = el.parentNode;
      if (!el || el.tagName !== 'A') return;
      var href = el.getAttribute('href') || '';
      if (href.charAt(0) === '#') {
        e.preventDefault();
        var tEl = document.getElementById(href.slice(1));
        if (tEl && typeof tEl.scrollIntoView === 'function') tEl.scrollIntoView();
        return;
      }
      e.preventDefault();
      var res = resolveKitDocId(href, view.id);
      if (res === '__APP__') { state.tab = 'home'; render(); return; }
      if (res && kit.csvs && kit.csvs[res]) {
        var cname = res.split('/').pop() || 'evidence-register.csv';
        if (triggerDownload(cname, kit.csvs[res], 'text/csv;charset=utf-8')) {
          state.kitFallbackText = '';
          toast(t('rep_downloaded', { f: cname }));
        } else {
          state.kitFallbackText = kit.csvs[res];
          toast(t('rep_download_fail'));
          render();
        }
        return;
      }
      if (res) openEmbeddedDoc(res);
      else toast(t('kit_not_found'));
    };
  }

  /* ---------- Backup, Web Crypto AES-256-GCM, Portable Storage, DHIS2 & Settings ---------- */
  function runDeviceSelfCheck() {
    var wv = isAndroidWebView();
    var hasIdb = typeof indexedDB !== 'undefined' && !!indexedDB;
    var hasWc = C.hasWebCryptoSupport();
    var hasFs = typeof window.showSaveFilePicker === 'function';
    var lines = [];
    lines.push(t('dc_storage') + ': ' + (probeStorage() ? t('dc_pass') : t('dc_fail')));
    lines.push(t('dc_idb') + ': ' + (hasIdb ? t('dc_pass') : t('dc_fail')));
    lines.push(t('dc_webcrypto') + ': ' + (hasWc ? t('dc_pass') : t('dc_fail')));
    lines.push(t('dc_fsapi') + ': ' + (hasFs ? t('dc_pass') : t('dc_fail')));
    lines.push(t('dc_download') + ': ' + ((!wv && typeof Blob === 'function') ? t('dc_try') : t('dc_fail')));
    lines.push(t('dc_fileread') + ': ' + (typeof FileReader === 'function' ? t('dc_pass') : t('dc_fail')));
    lines.push(t('dc_print') + ': ' + ((!wv && typeof window.print === 'function') ? t('dc_try') : t('dc_fail')));
    lines.push(t('dc_screen') + ': ' + window.innerWidth + 'px');
    lines.push(t('dc_browser') + ': ' + navigator.userAgent.slice(0, 75));
    if (wv) lines.push(t('dc_wv_note'));
    lines.push(t('dc_copy'));
    state.deviceCheckReport = lines.join('\n');
    state.data.settings.quickChecklist.checkedDevice = true;
    saveCurrentData();
    render();
  }

  function renderSettingsAndBackup() {
    var d = state.data;
    if (!d.settings.dhis2) d.settings.dhis2 = C.defaultDhis2Settings();
    var dh = d.settings.dhis2;
    var dhPeriodVal = dh.period || C.defaultDhis2Period(today());
    var v = document.getElementById('view');
    var langOpts = Object.keys(STRINGS).map(function (code) {
      return '<option value="' + esc(code) + '"' + (code === state.lang ? ' selected' : '') + '>' + esc(STRINGS[code]._name || code) + '</option>';
    }).join('');
    var trackOpts = C.TRACK_IDS.map(function (tid) {
      return '<option value="' + esc(tid) + '"' + (d.settings.activeTrack === tid ? ' selected' : '') + '>' + esc(trackLabel(tid)) + '</option>';
    }).join('');

    var restorePreview = '';
    if (state.pendingEncryptedEnv) {
      restorePreview =
        '<div class="msg ext" id="decryptPromptWrap">' +
          '<strong>🔐 ' + esc(t('bk_needs_passphrase')) + '</strong>' +
          '<label for="decPassIn">' + esc(t('bk_dec_pass_lbl')) + '</label>' +
          '<div class="row">' +
            '<input type="password" id="decPassIn" autocomplete="off" style="flex:1 1 200px">' +
            '<button type="button" class="purple" id="btnDecryptBackup">' + esc(t('bk_dec_btn')) + '</button>' +
          '</div>' +
          (state.restoreError && state.restoreError !== 'bk_needs_passphrase'
            ? '<div class="field-error" id="restoreErrMsg">' + esc(t('bk_invalid')) + ' ' + esc(t(state.restoreError)) + '</div>'
            : '') +
        '</div>';
    } else if (state.restoreError) {
      restorePreview = '<div class="msg bad" id="restoreErrMsg"><strong>' + esc(t('bk_invalid')) + '</strong> ' + esc(t(state.restoreError)) +
        (state.restoreDetails.length ? '<div class="muted">' + esc(t('bk_details')) + ': ' + esc(state.restoreDetails.join('; ')) + '</div>' : '') + '</div>';
    } else if (state.pendingRestore) {
      var pr = state.pendingRestore;
      var sm = pr.summary;
      var modeMismatch = pr.backup.mode !== state.mode;
      restorePreview = '<div class="msg ok" id="restoreOkMsg"><strong>' + esc(t('bk_valid')) + (pr.wasEncrypted ? ' (AES-256-GCM)' : '') + '</strong><br>' +
        esc(t('bk_summary', { created: sm.createdAt, mode: t('mode_word_' + sm.mode), track: trackLabel(sm.track), rev: sm.reviewed, ans: sm.answered, ok: sm.correct, notes: sm.notes })) + '</div>' +
        (modeMismatch
          ? '<p class="msg warn">' + esc(t('bk_mode_mismatch', { bmode: t('mode_word_' + pr.backup.mode) })) + '</p>'
          : '<button type="button" class="primary" id="btnApplyRestore">' + esc(t('bk_replace')) + '</button>');
    }
    var hasUndo = false;
    try { hasUndo = !!(state.storageOk && window.localStorage.getItem(KEY_SAFETY)); } catch (e) { hasUndo = false; }

    v.innerHTML =
      '<h1>' + esc(t('bk_title')) + ' &amp; ' + esc(t('set_title')) + '</h1>' +
      /* Card 1: Backup, AES-256-GCM Encryption, Portable HTML & Restore */
      '<div class="card" id="backupCard">' +
        '<h2>' + esc(t('bk_title')) + '</h2>' +
        '<p><strong>' + esc(t('bk_last', { when: fmtBackupWhen(d.meta.lastBackupAt) })) + '</strong></p>' +
        '<p class="muted">' + esc(t('bk_where')) + '</p>' +
        '<p class="msg info" id="bkScopeNote">' + esc(t('bk_scope_note')) + '</p>' +
        '<div class="row">' +
          '<button type="button" class="primary" id="btnDownloadBackup">' + esc(t('bk_download')) + '</button>' +
          '<button type="button" id="btnShowBackupText">' + esc(t('bk_show_text')) + '</button>' +
          (hasUndo ? '<button type="button" id="btnUndoRestore">' + esc(t('bk_undo')) + '</button>' : '') +
        '</div>' +
        '<div class="card ext-card" style="margin-top:.75rem">' +
          '<h3 style="margin-top:0">🔐 ' + esc(t('bk_enc_title')) + ' <span class="badge ev">E-75</span></h3>' +
          '<label for="encPassIn">' + esc(t('bk_enc_pass_lbl')) + '</label>' +
          '<div class="row">' +
            '<input type="password" id="encPassIn" autocomplete="new-password" placeholder="Min. 8 characters" style="flex:1 1 200px">' +
            '<button type="button" class="purple" id="btnDownloadEncBackup">' + esc(t('bk_enc_btn')) + '</button>' +
            '<button type="button" class="sm" id="btnShowEncBackupText">' + esc(t('bk_show_text')) + ' (AES)</button>' +
          '</div>' +
          '<div class="field-error" id="encErrMsg"></div>' +
        '</div>' +
        (state.backupFallbackText
          ? '<div style="margin-top:.6rem"><p class="muted">' + esc(t('bk_text_help')) + '</p>' +
            '<div style="margin:.35rem 0"><button type="button" id="btnCopyBackup">' + esc(t('btn_copy')) + '</button></div>' +
            '<textarea id="backupTextOut" readonly dir="ltr">' + esc(state.backupFallbackText) + '</textarea></div>'
          : '') +
        /* Portable HTML Snapshot & Direct Disk Auto-Sync */
        '<div class="card lit-card" style="margin-top:.75rem">' +
          '<h3 style="margin-top:0">📦 ' + esc(t('bk_portable_title')) + '</h3>' +
          '<p class="muted">' + esc(t('bk_portable_desc')) + '</p>' +
          '<div class="row">' +
            '<button type="button" class="teal" id="btnSavePortableHtml">' + esc(t('bk_portable_btn')) + '</button>' +
            (typeof window.showSaveFilePicker === 'function'
              ? '<button type="button" class="sm" id="btnLinkLocalFile">' + esc(t('bk_fs_link_btn')) + '</button>'
              : '') +
          '</div>' +
          (state.fsFileName ? '<p class="msg ok">' + esc(t('bk_fs_linked', { name: state.fsFileName })) + '</p>' : '') +
        '</div>' +
        /* Restore Section with Prominent Untrusted-Backup & Overwrite Warning + 1-Click Safety Copy */
        '<hr style="border:0;border-top:1px solid var(--line);margin:.9rem 0">' +
        '<h3>' + esc(t('bk_restore_title')) + '</h3>' +
        '<div class="msg warn" id="untrustedBackupWarn">' +
          '<p style="margin:0 0 .45rem 0">⚠ ' + esc(t('bk_untrusted_warn')) + '</p>' +
          '<button type="button" class="sm" id="btnSaveSafetyNow">' + esc(t('bk_save_safety_now')) + '</button>' +
        '</div>' +
        '<label for="restoreFile">' + esc(t('bk_choose_file')) + '</label>' +
        '<input type="file" id="restoreFile" accept=".json,application/json">' +
        '<label for="backupTextIn">' + esc(t('bk_paste')) + '</label>' +
        '<textarea id="backupTextIn" dir="ltr" placeholder="{ ... }">' + esc(state.restoreText) + '</textarea>' +
        '<div class="row" style="margin-top:.4rem"><button type="button" id="btnCheckBackup">' + esc(t('bk_check')) + '</button></div>' +
        restorePreview +
      '</div>' +

      /* Card 2: DHIS2 & National HMIS Aggregate Reporting Bridge */
      '<div class="card" id="dhis2Card">' +
        '<h2>🌐 ' + esc(t('dhis2_title')) + ' <span class="badge ev">E-74</span></h2>' +
        '<p class="muted">' + esc(t('dhis2_desc')) + '</p>' +
        '<div class="grid3">' +
          '<div><label for="dhis2OrgUnit">' + esc(t('dhis2_ou_lbl')) + '</label><input type="text" id="dhis2OrgUnit" dir="ltr" maxlength="64" value="' + esc(dh.orgUnit) + '"></div>' +
          '<div><label for="dhis2DataSet">' + esc(t('dhis2_ds_lbl')) + '</label><input type="text" id="dhis2DataSet" dir="ltr" maxlength="64" value="' + esc(dh.dataSet) + '"></div>' +
          '<div><label for="dhis2Period">' + esc(t('dhis2_per_lbl')) + '</label><input type="text" id="dhis2Period" dir="ltr" maxlength="10" value="' + esc(dhPeriodVal) + '"></div>' +
        '</div>' +
        '<div class="field-error" id="dhis2ErrMsg"></div>' +
        '<div class="row" style="margin-top:.55rem">' +
          '<button type="button" class="primary sm" id="btnExportDhis2Json">' + esc(t('dhis2_dl_json')) + '</button>' +
          '<button type="button" class="teal sm" id="btnExportDhis2Csv">' + esc(t('dhis2_dl_csv')) + '</button>' +
          '<button type="button" class="sm" id="btnShowDhis2Preview">' + esc(t('dhis2_show_btn')) + '</button>' +
        '</div>' +
        (state.dhis2PreviewText
          ? '<div style="margin-top:.6rem"><button type="button" class="sm" id="btnCopyDhis2Preview">' + esc(t('btn_copy')) + '</button>' +
            '<textarea id="dhis2PreviewOut" readonly dir="ltr" style="margin-top:.35rem">' + esc(state.dhis2PreviewText) + '</textarea></div>'
          : '') +
      '</div>' +

      /* Card 3: Optional App-Level Browser Storage Passphrase Lock */
      '<div class="card">' +
        '<h2>🔒 ' + esc(t('bk_lock_title')) + '</h2>' +
        '<p class="muted">' + esc(t('bk_lock_desc')) + '</p>' +
        (state.sessionLockPass
          ? '<p class="msg ok">AES-256-GCM browser storage lock is ACTIVE for this workspace.</p>' +
            '<button type="button" class="danger sm" id="btnClearStorageLock">' + esc(t('bk_lock_clear_btn')) + '</button>'
          : '<div class="row">' +
              '<input type="password" id="lockPassIn" autocomplete="new-password" placeholder="Min. 8 characters" style="flex:1 1 200px">' +
              '<button type="button" class="sm primary" id="btnSetStorageLock">' + esc(t('bk_lock_set_btn')) + '</button>' +
            '</div><div class="field-error" id="lockErrMsg"></div>') +
      '</div>' +

      /* Card 4: Settings */
      '<div class="card">' +
        '<h2>' + esc(t('set_title')) + '</h2>' +
        '<div class="grid2">' +
          '<div><label for="setLang">' + esc(t('language')) + '</label><select id="setLang">' + langOpts + '</select></div>' +
          '<div><label for="setTrack">' + esc(t('set_track')) + '</label><select id="setTrack">' + trackOpts + '</select></div>' +
          '<div><label for="setFacility">' + esc(t('set_facility')) + '</label><input type="text" id="setFacility" maxlength="60" value="' + esc(d.settings.facilityLabel) + '"></div>' +
          '<div><label for="setThreshold">' + esc(t('set_threshold')) + '</label><input type="number" min="50" max="100" id="setThreshold" value="' + esc(d.settings.passThreshold) + '"></div>' +
        '</div>' +
        '<div id="setErr" class="field-error"></div>' +
        '<button type="button" class="primary" id="btnSaveSettings" style="margin-top:.6rem">' + esc(t('set_save')) + '</button>' +
      '</div>' +

      /* Card 5: Device Self-Check */
      '<div class="card">' +
        '<h2>' + esc(t('set_device')) + '</h2>' +
        '<p class="muted">' + esc(t('set_device_help')) + '</p>' +
        '<button type="button" id="btnCheckDevice">' + esc(t('set_device')) + '</button>' +
        (state.deviceCheckReport
          ? '<div style="margin-top:.5rem"><button type="button" class="sm" id="btnCopyDevice">' + esc(t('btn_copy')) + '</button>' +
            '<textarea id="deviceCheckOut" readonly dir="ltr" style="margin-top:.35rem">' + esc(state.deviceCheckReport) + '</textarea></div>'
          : '') +
      '</div>' +

      /* Card 6: Mode Switch & Erase */
      '<div class="card">' +
        '<h2>' + esc(t('set_mode')) + '</h2>' +
        '<p>' + esc(t('set_mode_now', { mode: t('mode_word_' + state.mode) })) + '</p>' +
        '<div class="row">' +
          '<button type="button" id="btnSwitchMode">' + esc(state.mode === 'practice' ? t('switch_to_facility') : t('switch_to_practice')) + '</button>' +
          (state.mode === 'practice'
            ? '<button type="button" class="danger" id="btnResetPractice">' + esc(t('set_reset_practice')) + '</button>'
            : '<button type="button" class="danger" id="btnEraseFacility">' + esc(t('set_erase')) + '</button>') +
        '</div>' +
      '</div>' +

      /* Card 7: Privacy & Licensing */
      '<div class="card">' +
        '<h2>' + esc(t('set_privacy')) + '</h2>' +
        '<p class="msg warn">⚠ ' + esc(t('med_disclaimer')) + '</p>' +
        '<ul><li>' + esc(t('privacy_1')) + '</li><li>' + esc(t('privacy_2')) + '</li><li>' + esc(t('privacy_3')) + '</li><li>' + esc(t('privacy_4')) + '</li></ul>' +
        '<h3>' + esc(t('set_about')) + '</h3>' +
        '<p class="muted">' + esc(t('set_about_text', { v: C.APP_VERSION })) + '</p>' +
      '</div>';

    /* Event bindings — Plain & Encrypted Backups */
    document.getElementById('btnDownloadBackup').onclick = function () {
      var now = new Date();
      var snap = JSON.parse(JSON.stringify(d));
      snap.meta.lastBackupAt = now.toISOString();
      snap.settings.quickChecklist.madeBackup = true;
      var bk = C.makeBackup(snap, state.mode, now.toISOString());
      var jsonStr = JSON.stringify(bk, null, 2);
      var fname = C.backupFileName(now, state.mode, false);
      if (triggerDownload(fname, jsonStr, 'application/json;charset=utf-8')) {
        d.meta.lastBackupAt = now.toISOString();
        d.settings.quickChecklist.madeBackup = true;
        saveCurrentData();
        state.backupFallbackText = '';
        toast(t('bk_done', { f: fname }));
      } else {
        state.backupFallbackText = jsonStr;
        toast(t('rep_download_fail'));
      }
      render();
    };
    document.getElementById('btnShowBackupText').onclick = function () {
      var nowIso = new Date().toISOString();
      var bk = C.makeBackup(d, state.mode, nowIso);
      state.backupFallbackText = JSON.stringify(bk, null, 2);
      render();
    };

    var runEncBackup = function (showTextOnly) {
      var pass = document.getElementById('encPassIn').value;
      var now = new Date();
      var snap = JSON.parse(JSON.stringify(d));
      snap.meta.lastBackupAt = now.toISOString();
      snap.settings.quickChecklist.madeBackup = true;
      var bk = C.makeBackup(snap, state.mode, now.toISOString());
      C.encryptBackupWithPassphrase(bk, pass).then(function (env) {
        var jsonStr = JSON.stringify(env, null, 2);
        var fname = C.backupFileName(now, state.mode, true);
        if (!showTextOnly && triggerDownload(fname, jsonStr, 'application/json;charset=utf-8')) {
          d.meta.lastBackupAt = now.toISOString();
          d.settings.quickChecklist.madeBackup = true;
          saveCurrentData();
          state.backupFallbackText = '';
          toast(t('bk_done', { f: fname }));
        } else {
          state.backupFallbackText = jsonStr;
          if (!showTextOnly) toast(t('rep_download_fail'));
        }
        render();
      }, function (err) {
        var el = document.getElementById('encErrMsg');
        if (el) el.textContent = t((err && err.message) || 'err_passphrase_len');
      });
    };
    document.getElementById('btnDownloadEncBackup').onclick = function () { runEncBackup(false); };
    document.getElementById('btnShowEncBackupText').onclick = function () { runEncBackup(true); };

    if (document.getElementById('btnCopyBackup')) {
      document.getElementById('btnCopyBackup').onclick = function () { copyTextValue(state.backupFallbackText, 'backupTextOut'); };
    }

    /* Portable HTML Snapshot & Chromium Local Disk Auto-Sync */
    document.getElementById('btnSavePortableHtml').onclick = function () {
      var now = new Date();
      var snap = JSON.parse(JSON.stringify(d));
      snap.meta.lastBackupAt = now.toISOString();
      snap.settings.quickChecklist.madeBackup = true;
      var finishPortable = function (payloadObj, isEnc) {
        var htmlSnap = buildPortableHtmlCopy(payloadObj);
        var fname = 'ipc-training-kit_PORTABLE_' + (isEnc ? 'ENCRYPTED_' : '') + today() + '.html';
        if (htmlSnap && triggerDownload(fname, htmlSnap, 'text/html;charset=utf-8')) {
          d.meta.lastBackupAt = now.toISOString();
          d.settings.quickChecklist.madeBackup = true;
          saveCurrentData();
          toast(t('bk_done', { f: fname }));
        } else {
          toast(t('rep_download_fail'));
        }
        render();
      };
      var bk = C.makeBackup(snap, state.mode, now.toISOString());
      if (state.sessionLockPass && C.hasWebCryptoSupport()) {
        C.encryptBackupWithPassphrase(bk, state.sessionLockPass, 50000).then(function (encEnv) {
          finishPortable(encEnv, true);
        }).catch(function () { toast(t('rep_download_fail')); });
      } else {
        finishPortable(bk, false);
      }
    };
    if (document.getElementById('btnLinkLocalFile')) {
      document.getElementById('btnLinkLocalFile').onclick = function () {
        var workspace = state.data;
        var lockPass = state.sessionLockPass;
        window.showSaveFilePicker({
          suggestedName: 'ipc-training-autosync.json',
          types: [{ description: 'JSON Backup', accept: { 'application/json': ['.json'] } }]
        }).then(function (handle) {
          if (state.data !== workspace || state.sessionLockPass !== lockPass) return;
          state.fsFileHandle = handle;
          state.fsFileName = handle.name || 'ipc-training-autosync.json';
          mirrorToIdbAndDisk();
          render();
        }).catch(function () { /* user cancelled */ });
      };
    }

    /* 1-Click Safety Copy before Restore */
    document.getElementById('btnSaveSafetyNow').onclick = function () {
      var now = new Date();
      var bk = C.makeBackup(d, state.mode, now.toISOString());
      var emitSafety = function (obj, isEnc) {
        var jsonStr = JSON.stringify(obj, null, 2);
        var fname = 'SAFETY_COPY_' + C.backupFileName(now, state.mode, isEnc);
        if (triggerDownload(fname, jsonStr, 'application/json;charset=utf-8')) {
          toast(t('bk_done', { f: fname }));
        } else {
          state.backupFallbackText = jsonStr;
          toast(t('rep_download_fail'));
          renderSettingsAndBackup();
        }
      };
      if (state.sessionLockPass && C.hasWebCryptoSupport()) {
        C.encryptBackupWithPassphrase(bk, state.sessionLockPass, 50000).then(function (encEnv) {
          emitSafety(encEnv, true);
        }).catch(function () { toast(t('rep_download_fail')); });
      } else {
        emitSafety(bk, false);
      }
    };

    /* Restore & Decryption */
    var checkText = function (raw, fileTooLarge) {
      state.restoreText = raw;
      var parsed = fileTooLarge ? { ok: false, errors: ['bk_err_too_large'] } : C.parseBackup(raw);
      if (parsed.encrypted) {
        state.pendingRestore = null;
        state.pendingEncryptedEnv = parsed.envelope;
        state.restoreError = 'bk_needs_passphrase';
        state.restoreDetails = [];
      } else if (!parsed.ok) {
        state.pendingRestore = null;
        state.pendingEncryptedEnv = null;
        state.restoreError = parsed.errors[0];
        state.restoreDetails = parsed.details || [];
      } else {
        state.pendingEncryptedEnv = null;
        state.restoreError = null;
        state.restoreDetails = [];
        state.pendingRestore = parsed;
      }
      renderSettingsAndBackup();
    };
    document.getElementById('restoreFile').onchange = function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > C.MAX_BACKUP_BYTES) {
        checkText('', true);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () { checkText(String(reader.result || '')); };
      reader.readAsText(file, 'utf-8');
    };
    document.getElementById('btnCheckBackup').onclick = function () {
      checkText(document.getElementById('backupTextIn').value);
    };
    if (document.getElementById('btnDecryptBackup')) {
      document.getElementById('btnDecryptBackup').onclick = function () {
        var pass = document.getElementById('decPassIn').value;
        C.decryptBackupWithPassphrase(state.pendingEncryptedEnv, pass).then(function (parsed) {
          state.pendingEncryptedEnv = null;
          state.restoreError = null;
          state.restoreDetails = [];
          state.pendingRestore = parsed;
          renderSettingsAndBackup();
        }, function (err) {
          state.restoreError = (err && err.message) || 'bk_err_bad_passphrase';
          renderSettingsAndBackup();
        });
      };
    }
    if (document.getElementById('btnApplyRestore')) {
      document.getElementById('btnApplyRestore').onclick = function () {
        var pr = state.pendingRestore;
        if (!pr || pr.backup.mode !== state.mode) return;
        confirmModal(t('bk_replace_confirm', { mode: t('mode_word_' + state.mode) }), function () {
          var finishRestore = function () {
            state.data = C.upgradeDataIfNeeded(pr.backup.data);
            autoSyncDepthForData(state.data);
            if (STRINGS[state.data.settings.language]) state.lang = state.data.settings.language;
            state.curTrack = state.data.settings.activeTrack;
            state.qzTrack = state.data.settings.activeTrack;
            state.pendingRestore = null;
            state.restoreText = '';
            saveCurrentData();
            toast(t('bk_restored'));
            render();
          };
          var safetyBk = C.makeBackup(d, state.mode, new Date().toISOString());
          if (state.sessionLockPass && C.hasWebCryptoSupport()) {
            C.encryptBackupWithPassphrase(safetyBk, state.sessionLockPass, 50000).then(function (encSafety) {
              try {
                window.localStorage.setItem(KEY_SAFETY, JSON.stringify(encSafety));
              } catch (e) {
                toast(t('bk_safety_fail'));
                return;
              }
              finishRestore();
            }, function () { toast(t('bk_safety_fail')); });
            return;
          }
          try {
            window.localStorage.setItem(KEY_SAFETY, JSON.stringify(safetyBk));
          } catch (e) {
            toast(t('bk_safety_fail'));
            return;
          }
          finishRestore();
        });
      };
    }
    if (document.getElementById('btnUndoRestore')) {
      document.getElementById('btnUndoRestore').onclick = function () {
        try {
          var raw = window.localStorage.getItem(KEY_SAFETY);
          var parsed = C.parseBackup(raw);
          if (parsed.ok) {
            state.data = C.upgradeDataIfNeeded(parsed.backup.data);
            window.localStorage.removeItem(KEY_SAFETY);
            saveCurrentData();
            toast(t('bk_undone'));
            render();
          } else if (parsed.encrypted && state.sessionLockPass && C.hasWebCryptoSupport()) {
            C.decryptBackupWithPassphrase(parsed.envelope, state.sessionLockPass).then(function (dec) {
              if (dec && dec.ok) {
                state.data = C.upgradeDataIfNeeded(dec.backup.data);
                window.localStorage.removeItem(KEY_SAFETY);
                saveCurrentData();
                toast(t('bk_undone'));
                render();
              }
            });
          }
        } catch (e) { /* ignore */ }
      };
    }

    /* DHIS2 Reporting Bridge Actions */
    var getDhis2Res = function () {
      var ou = document.getElementById('dhis2OrgUnit').value.trim();
      var ds = document.getElementById('dhis2DataSet').value.trim();
      var per = document.getElementById('dhis2Period').value.trim();
      var res = C.buildDhis2Payload(d, K.QUIZ_QUESTIONS, { orgUnit: ou, dataSet: ds, period: per, completeDate: today() });
      if (!res.ok) {
        document.getElementById('dhis2ErrMsg').textContent = t(res.error);
        return null;
      }
      d.settings.dhis2 = { orgUnit: ou, dataSet: ds, period: per };
      saveCurrentData();
      return res;
    };
    document.getElementById('btnExportDhis2Json').onclick = function () {
      var res = getDhis2Res();
      if (!res) return;
      var txt = JSON.stringify(res.json, null, 2);
      var fname = 'ipc-dhis2-datavalueset_' + res.json.period + '.json';
      if (triggerDownload(fname, txt, 'application/json;charset=utf-8')) {
        state.dhis2PreviewText = '';
        toast(t('rep_downloaded', { f: fname }));
      } else {
        state.dhis2PreviewText = txt;
        toast(t('rep_download_fail'));
      }
      renderSettingsAndBackup();
    };
    document.getElementById('btnExportDhis2Csv').onclick = function () {
      var res = getDhis2Res();
      if (!res) return;
      var txt = res.csv;
      var fname = 'ipc-dhis2-import_' + res.json.period + '.csv';
      if (triggerDownload(fname, txt, 'text/csv;charset=utf-8')) {
        state.dhis2PreviewText = '';
        toast(t('rep_downloaded', { f: fname }));
      } else {
        state.dhis2PreviewText = txt;
        toast(t('rep_download_fail'));
      }
      renderSettingsAndBackup();
    };
    document.getElementById('btnShowDhis2Preview').onclick = function () {
      var res = getDhis2Res();
      if (!res) return;
      state.dhis2PreviewText = '/* DHIS2 JSON (dataValueSets) */\n' + JSON.stringify(res.json, null, 2) + '\n\n/* DHIS2 Flat Import CSV */\n' + res.csv;
      renderSettingsAndBackup();
    };
    if (document.getElementById('btnCopyDhis2Preview')) {
      document.getElementById('btnCopyDhis2Preview').onclick = function () { copyTextValue(state.dhis2PreviewText, 'dhis2PreviewOut'); };
    }

    /* Optional App-Level Storage Passphrase Lock */
    if (document.getElementById('btnSetStorageLock')) {
      document.getElementById('btnSetStorageLock').onclick = function () {
        var pass = document.getElementById('lockPassIn').value;
        if (!pass || pass.length < 8) {
          document.getElementById('lockErrMsg').textContent = t('err_passphrase_len');
          return;
        }
        if (!C.hasWebCryptoSupport()) {
          document.getElementById('lockErrMsg').textContent = t('err_no_webcrypto');
          return;
        }
        detachLinkedFile();
        state.sessionLockPass = pass;
        saveCurrentData();
        toast(t('set_saved'));
        renderSettingsAndBackup();
      };
    }
    if (document.getElementById('btnClearStorageLock')) {
      document.getElementById('btnClearStorageLock').onclick = function () {
        detachLinkedFile();
        state.sessionLockPass = null;
        if (state.storageOk) {
          try { window.localStorage.removeItem(lockKey(state.mode)); } catch (e) { /* ignore */ }
        }
        saveCurrentData();
        toast(t('set_saved'));
        renderSettingsAndBackup();
      };
    }

    /* General Settings */
    document.getElementById('btnSaveSettings').onclick = function () {
      var lang = document.getElementById('setLang').value;
      var trk = document.getElementById('setTrack').value;
      var fl = document.getElementById('setFacility').value.trim();
      var thr = Number(document.getElementById('setThreshold').value);
      var copy = C.upgradeDataIfNeeded(JSON.parse(JSON.stringify(d)));
      copy.settings.language = lang;
      copy.settings.activeTrack = trk;
      copy.settings.facilityLabel = fl;
      copy.settings.passThreshold = thr;
      if (C.validateData(copy).length > 0) {
        document.getElementById('setErr').textContent = t('set_bad_input');
        return;
      }
      state.lang = lang;
      d.settings.language = lang;
      d.settings.activeTrack = trk;
      d.settings.facilityLabel = fl;
      d.settings.passThreshold = thr;
      state.curTrack = trk;
      state.qzTrack = trk;
      saveCurrentData();
      toast(t('set_saved'));
      render();
    };
    document.getElementById('btnCheckDevice').onclick = runDeviceSelfCheck;
    if (document.getElementById('btnCopyDevice')) {
      document.getElementById('btnCopyDevice').onclick = function () { copyTextValue(state.deviceCheckReport, 'deviceCheckOut'); };
    }
    document.getElementById('btnSwitchMode').onclick = function () { setMode(state.mode === 'practice' ? 'facility' : 'practice', false); };
    if (document.getElementById('btnResetPractice')) {
      document.getElementById('btnResetPractice').onclick = function () {
        confirmModal(t('set_reset_practice_confirm'), function () {
          setMode('practice', true);
          toast(t('set_reset_done'));
        });
      };
    }
    if (document.getElementById('btnEraseFacility')) {
      document.getElementById('btnEraseFacility').onclick = function () {
        confirmModal(t('set_erase_confirm'), function () {
          setMode('facility', true);
          toast(t('set_erased'));
        }, t('set_erase_word'));
      };
    }
  }

  /* ---------- Top-Level Render & Init ---------- */
  function render() {
    if (state.tab !== 'kit') state.kitCleanView = false;
    syncCleanPrintMode();
    renderHeader();
    var v = document.getElementById('view');
    if (!state.mode) {
      updateSaveIndicator(false);
      renderWelcome();
      return;
    }
    if (state.lockedEnvelope) {
      updateSaveIndicator(false);
      renderLockedScreen();
      return;
    }
    if (state.tab === 'home') renderHome();
    else if (state.tab === 'curriculum') renderCurriculum();
    else if (state.tab === 'aids') renderJobAids();
    else if (state.tab === 'quiz') renderQuizzes();
    else if (state.tab === 'kit') renderKitViewer();
    else renderSettingsAndBackup();

    if (!state.storageOk) {
      var warn = document.createElement('div');
      warn.className = 'msg bad';
      warn.textContent = t('memory_only');
      v.insertBefore(warn, v.firstChild);
    }
    if (state.corruptNotice) {
      var cw = document.createElement('div');
      cw.className = 'msg warn';
      cw.textContent = t('corrupt_kept');
      v.insertBefore(cw, v.firstChild);
      state.corruptNotice = false;
    }
  }

  function init() {
    state.storageOk = probeStorage();
    state.portableSnapshot = detectEmbeddedPortableSnapshot();

    try {
      if (navigator && navigator.storage && typeof navigator.storage.persist === 'function') {
        navigator.storage.persist().catch(function () { /* ignore */ });
      }
    } catch (e) { /* ignore */ }

    var savedMode = null;
    if (state.storageOk) {
      var savedDepth = null;
      try { savedDepth = window.localStorage.getItem(KEY_DEPTH); } catch (e) { /* ignore */ }
      if (savedDepth === 'core' || savedDepth === 'full') state.depth = savedDepth;
      try { savedMode = window.localStorage.getItem(KEY_MODE); } catch (e) { /* ignore */ }
      if (savedMode === 'practice' || savedMode === 'facility') {
        state.mode = savedMode;
        state.data = loadStoredData(savedMode);
        if (!state.lockedEnvelope && state.data && state.data.settings && state.data.settings.language && STRINGS[state.data.settings.language]) {
          state.lang = state.data.settings.language;
        }
        state.curTrack = state.data.settings.activeTrack || 'all';
        state.qzTrack = state.data.settings.activeTrack || 'all';
        updateSaveIndicator(false);
      }
      window.addEventListener('storage', function (e) {
        if (!state.mode || state.lockedEnvelope) return;
        if (e.key === saveKey(state.mode) && e.newValue) {
          try {
            var p = C.upgradeDataIfNeeded(JSON.parse(e.newValue));
            if (C.validateData(p).length === 0) {
              state.data = p;
              toast(t('other_window'));
              render();
            }
          } catch (err) { /* ignore */ }
        }
      });
    }

    render();

    /* Automatic IndexedDB recovery if localStorage was wiped under file:// */
    if (state.storageOk && !savedMode) {
      idbGet(IDB_MIRROR_KEY).then(function (mirror) {
        if (!mirror || !mirror.mode || state.mode) return;
        if (mirror.depth === 'core' || mirror.depth === 'full') {
          state.depth = mirror.depth;
          try { window.localStorage.setItem(KEY_DEPTH, mirror.depth); } catch (e) { /* ignore */ }
        }
        if (mirror.practice) { try { window.localStorage.setItem(KEY_PRACTICE, mirror.practice); } catch (e) { /* ignore */ } }
        if (mirror.facility) { try { window.localStorage.setItem(KEY_FACILITY, mirror.facility); } catch (e) { /* ignore */ } }
        if (mirror.lockPractice) { try { window.localStorage.setItem(KEY_LOCK_PRACTICE, mirror.lockPractice); } catch (e) { /* ignore */ } }
        if (mirror.lockFacility) { try { window.localStorage.setItem(KEY_LOCK_FACILITY, mirror.lockFacility); } catch (e) { /* ignore */ } }
        try { window.localStorage.setItem(KEY_MODE, mirror.mode); } catch (e) { /* ignore */ }
        state.mode = mirror.mode;
        state.data = loadStoredData(mirror.mode);
        if (!state.lockedEnvelope && state.data && state.data.settings && state.data.settings.language && STRINGS[state.data.settings.language]) {
          state.lang = state.data.settings.language;
        }
        state.curTrack = state.data.settings.activeTrack || 'all';
        state.qzTrack = state.data.settings.activeTrack || 'all';
        updateSaveIndicator(false);
        toast(t('idb_recovered'));
        render();
      }).catch(function () { /* no IDB mirror yet */ });
    }
  }

  init();
})();
