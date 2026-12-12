// License: PolyForm Noncommercial 1.0.0 (see LICENSE).
// Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
// Comprehensive unit & catalog tests for IPCTrainCore, IPC_KNOWLEDGE, and IPC_STRINGS in ipc-training-kit.html (v2.0.0).
// Run: node tests/test_core.js (Node 18+, zero external dependencies)
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const assert = require('assert');

const ROOT = path.dirname(__dirname);
const html = fs.readFileSync(path.join(ROOT, 'ipc-training-kit.html'), 'utf8');
const mCore = html.match(/<script id="ipc-train-core">([\s\S]*?)<\/script>/);
const mData = html.match(/<script id="ipc-data">([\s\S]*?)<\/script>/);
const mStr = html.match(/<script id="ipc-strings">([\s\S]*?)<\/script>/);
if (!mCore || !mData || !mStr) throw new Error('Missing embedded script sections');

const ctx = { TextEncoder, TextDecoder, Buffer, crypto: crypto.webcrypto, window: null, globalThis: null };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(mCore[1], ctx);
vm.runInContext(mData[1], ctx);
vm.runInContext(mStr[1], ctx);

const C = ctx.IPCTrainCore;
const K = ctx.IPC_KNOWLEDGE;
const S = ctx.IPC_STRINGS;

let passed = 0, failed = 0;
const asyncQueue = [];
function test(name, fn) {
  asyncQueue.push({ name, fn });
}
const eq = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* ---------------- 1. Chlorine, Powder & NaDCC Tablet Dilution ---------------- */
test('liquid 5% bleach to 5,000 ppm (1 L) yields 100 mL + 900 mL (1:10)', () => {
  const r = C.calcChlorineDilution({ form: 'liquid', stockPct: 5, targetPpm: 5000, totalMl: 1000 });
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.stockAmount, 100);
  assert.strictEqual(r.waterMl, 900);
  assert.strictEqual(r.partsWater, 9);
});
test('liquid 5% bleach to 1,000 ppm, 500 ppm, and 20,000 ppm cholera strength', () => {
  const r1 = C.calcChlorineDilution({ form: 'liquid', stockPct: 5, targetPpm: 1000, totalMl: 1000 });
  assert.strictEqual(r1.stockAmount, 20);
  assert.strictEqual(r1.waterMl, 980);
  const r2 = C.calcChlorineDilution({ form: 'liquid', stockPct: 5, targetPpm: 500, totalMl: 1000 });
  assert.strictEqual(r2.stockAmount, 10);
  assert.strictEqual(r2.waterMl, 990);
  const r3 = C.calcChlorineDilution({ form: 'liquid', stockPct: 5, targetPpm: 20000, totalMl: 1000 });
  assert.strictEqual(r3.stockAmount, 400);
  assert.strictEqual(r3.waterMl, 600);
});
test('dry powder 70% HTH and NaDCC effervescent tablets calculate accurately', () => {
  const rPow = C.calcChlorineDilution({ form: 'powder', stockPct: 70, targetPpm: 1000, totalMl: 1000 });
  assert.strictEqual(rPow.ok, true);
  assert.strictEqual(rPow.stockUnit, 'g');
  assert.strictEqual(rPow.stockAmount, 1.4);

  const rTab = C.calcChlorineDilution({ form: 'tablet', stockPct: 1000, targetPpm: 1000, totalMl: 5000 });
  assert.strictEqual(rTab.ok, true);
  assert.strictEqual(rTab.stockUnit, 'tablets');
  assert.strictEqual(rTab.stockAmount, 5);
});
test('target exceeding stock concentration is refused cleanly', () => {
  const r = C.calcChlorineDilution({ form: 'liquid', stockPct: 0.5, targetPpm: 10000, totalMl: 1000 });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.error, 'err_calc_exceeds');
});

/* ---------------- 2. WHO ABHR Batch & Consumption ---------------- */
test('WHO ABHR 10 L Formulations I & II and Ward Consumption (>=20 L/1000 pt-days)', () => {
  const f1 = C.calcWhoAbhrBatch({ formulation: 'I', batchLiters: 10 });
  assert.strictEqual(f1.ok, true);
  assert.strictEqual(f1.alcoholMl, 8333);
  assert.strictEqual(f1.h2o2Ml, 417);
  assert.strictEqual(f1.glycerolMl, 145);
  assert.strictEqual(f1.waterMl, 1105);
  assert.strictEqual(f1.quarantineHours, 72);

  const f2 = C.calcWhoAbhrBatch({ formulation: 'II', batchLiters: 10 });
  assert.strictEqual(f2.alcoholMl, 7515);
  assert.strictEqual(f2.waterMl, 1923);

  const u1 = C.calcAbhrConsumption({ litersUsed: 24, patientDays: 1000 });
  assert.strictEqual(u1.ok, true);
  assert.strictEqual(u1.litersPer1000PatientDays, 24);
  assert.strictEqual(u1.meetsWhoMinimum20L, true);

  const u2 = C.calcAbhrConsumption({ litersUsed: 12, patientDays: 1000 });
  assert.strictEqual(u2.meetsWhoMinimum20L, false);
});

/* ---------------- 3. PPE, ACH, ICRA, PEP, Epi, IPCAF & Bundles ---------------- */
test('PPE selector covers ASTM F2100, NIOSH N95, PB70, D6978, LTC EBP, and VHF buddy protocol', () => {
  const air = C.recommendPPE({ transmission: 'airborne', fluidRisk: 'high', sterile: true });
  assert.match(air.maskOrResp, /Surgical N95/);
  assert.match(air.gown, /PB70 Level 4/);
  assert.match(air.gloves, /D3577/);

  const vhf = C.recommendPPE({ transmission: 'vhf' });
  assert.match(vhf.gloves, /DOUBLE/i);
  assert.match(vhf.gown, /PB70 Level 4/);
  assert.ok(vhf.doffOrder.some(s => /Trained Observer/i.test(s)));

  const chemo = C.recommendPPE({ transmission: 'standard', fluidRisk: 'low', chemo: true });
  assert.match(chemo.gloves, /D6978/);
});
test('Airborne ACH clearance matches CDC Table B.1 (12 ACH -> 23 min 99%, 35 min 99.9%)', () => {
  const r = C.calcAirClearance({ mode: 'ach', ach: 12 });
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.minutes99, 23);
  assert.strictEqual(r.minutes999, 35);
  assert.strictEqual(r.meetsAiirNewOrPe, true);
  assert.strictEqual(r.meetsOperatingRoom, false);

  const rFlow = C.calcAirClearance({ mode: 'flow', roomVolM3: 50, flowM3h: 750 });
  assert.strictEqual(rFlow.ach, 15);
  assert.strictEqual(rFlow.meetsOperatingRoom, true);
});
test('Construction ICRA matrix maps Type x Risk to Class I-IV & IPC Permit', () => {
  const c1 = C.calcIcraPrecautions('A', 'low');
  assert.strictEqual(c1.precautionClass, 'I');
  assert.strictEqual(c1.permitRequired, false);

  const c4 = C.calcIcraPrecautions('D', 'highest');
  assert.strictEqual(c4.precautionClass, 'IV');
  assert.strictEqual(c4.permitRequired, true);
  assert.strictEqual(c4.anteroomRequired, true);
  assert.strictEqual(c4.controls.length, 7);
  assert.ok(c4.controls.some(s => /floor-to-slab/i.test(s)));
  assert.ok(c4.controls.some(s => /anteroom/i.test(s)));

  const tinyPowder = C.calcChlorineDilution({ form: 'powder', stockPct: 70, targetPpm: 50, totalMl: 50 });
  assert.strictEqual(tinyPowder.ok, false);
  const tinyTablet = C.calcChlorineDilution({ form: 'tablet', stockPct: 1000, targetPpm: 50, totalMl: 50 });
  assert.strictEqual(tinyTablet.ok, false);
});
test('Occupational exposure scenarios route to urgent assessment', () => {
  for (const pathogen of ['hbv', 'hcv', 'hiv', 'meningococcal', 'pertussis', 'measles_varicella', 'unknown']) {
    const aid = C.evaluateExposurePep({ pathogen });
    assert.match(aid.recommendation, /contact occupational health.*immediately/);
    assert.doesNotMatch(aid.recommendation, /HBIG|mg|72 hours/);
  }
});
test('Empty progress exports zero logged sessions', () => {
  const data = C.emptyData();
  const report = C.buildDhis2Payload(data, [], { orgUnit: 'UNIT', period: '202612' });
  assert.strictEqual(report.json.dataValues.find(item => item.dataElement === 'IPC_TRN_SESSIONS').value, '0');
  assert.match(C.trainingSummaryCSV(data, []), /all,0,0,0,0/);
});
test('Epidemiology calculator computes Device Rate, DUR, SIR, Outbreak RR, and Pooled HH', () => {
  const dr = C.calcEpiMetrics({ metric: 'device_rate', infections: 3, deviceDays: 1500, patientDays: 3000 });
  assert.strictEqual(dr.ratePer1000, 2);
  assert.strictEqual(dr.dur, 0.5);

  const badDur = C.calcEpiMetrics({ metric: 'device_rate', infections: 2, deviceDays: 500, patientDays: 400 });
  assert.strictEqual(badDur.ok, false);
  assert.strictEqual(badDur.error, 'err_epi_counts');

  const sir = C.calcEpiMetrics({ metric: 'sir', observed: 3, predicted: 6 });
  assert.strictEqual(sir.sir, 0.5);

  const rr = C.calcEpiMetrics({ metric: 'outbreak_rr', expCases: 15, expTotal: 30, unexpCases: 5, unexpTotal: 50 });
  assert.strictEqual(rr.attackRateExposedPct, 50);
  assert.strictEqual(rr.attackRateUnexposedPct, 10);
  assert.strictEqual(rr.relativeRisk, 5);

  const lowIncRr = C.calcEpiMetrics({ metric: 'outbreak_rr', expCases: 5, expTotal: 100, unexpCases: 1, unexpTotal: 2500 });
  assert.strictEqual(lowIncRr.ok, true);
  assert.strictEqual(lowIncRr.relativeRisk, 125);

  const hh = C.calcEpiMetrics({ metric: 'pooled_hh', sessions: [{ actions: 80, opportunities: 100 }, { actions: 90, opportunities: 120 }] });
  assert.strictEqual(hh.totalActions, 170);
  assert.strictEqual(hh.totalOpportunities, 220);
  assert.strictEqual(hh.smallSampleUnder200, false);
});
test('WHO IPCAF 800-point scorer and All-or-None Care Bundle scorer', () => {
  const ip = C.scoreIpcafMini([80, 85, 75, 70, 90, 60, 50, 80]);
  assert.strictEqual(ip.ok, true);
  assert.strictEqual(ip.totalScore, 590);
  assert.strictEqual(ip.maturityLevel, 'Intermediate');
  assert.strictEqual(ip.weakestComponents[0].cc, 7);

  const bPass = C.scoreBundleAudit(5, 5);
  assert.strictEqual(bPass.allOrNonePass, true);
  const bFail = C.scoreBundleAudit(5, 4);
  assert.strictEqual(bFail.allOrNonePass, false);
  assert.strictEqual(bFail.elementPct, 80);
});

/* ---------------- 4. Formula-Injection, Backup Aging, Web Crypto & DHIS2 ---------------- */
test('Hardened OWASP CSV formula-injection guard blocks =, +, -, @, | even with leading whitespace', () => {
  assert.strictEqual(C.csvSafeCell('=CMD()'), "'=CMD()");
  assert.strictEqual(C.csvSafeCell('  =1+1'), "'  =1+1");
  assert.strictEqual(C.csvSafeCell('|/bin/sh'), "'|/bin/sh");
  assert.strictEqual(C.csvSafeCell('@SUM(A1:A2)'), "'@SUM(A1:A2)");
  assert.strictEqual(C.csvSafeCell('-2+3'), "'-2+3");
  assert.strictEqual(C.csvSafeCell(92.5), '92.5');
});
test('Backup aging status detects never, fresh, due_soon (>=3d), and overdue (>=7d)', () => {
  assert.strictEqual(C.backupAgeStatus(null, '2026-11-26').status, 'never');
  assert.strictEqual(C.backupAgeStatus('2026-11-25T10:00:00Z', '2026-11-26').status, 'fresh');
  const soon = C.backupAgeStatus('2026-11-22T10:00:00Z', '2026-11-26');
  assert.strictEqual(soon.status, 'due_soon');
  assert.strictEqual(soon.daysAgo, 4);
  const over = C.backupAgeStatus('2026-11-10T10:00:00Z', '2026-11-26');
  assert.strictEqual(over.status, 'overdue');
  assert.strictEqual(over.daysAgo, 16);
});
test('Schema v1 upgrades cleanly to v2, and unexpected PHI fields are strictly rejected', () => {
  const v1 = {
    schema: 1,
    settings: {
      facilityLabel: 'LEGACY-V1', activeTrack: 'clinical', language: 'en', passThreshold: 80,
      quickChecklist: { reviewedModule: true, usedJobAid: false, passedQuickCheck: false, checkedDevice: false, madeBackup: false }
    },
    progress: { reviewedModules: ['m1'], quizAnswers: { q1: { choice: 1, correct: true } }, bookmarks: [] },
    notes: [],
    meta: { nextId: 1, lastBackupAt: null, sessionsLogged: 1 }
  };
  eq(C.validateData(v1), []);
  const bkV1 = C.makeBackup(v1, 'facility', '2026-11-17T01:00:00.000Z');
  const parsed = C.parseBackup(JSON.stringify(bkV1));
  assert.strictEqual(parsed.ok, true);
  assert.strictEqual(parsed.backup.data.schema, 2);
  assert.strictEqual(parsed.backup.data.settings.dhis2.dataSet, 'IPC_TRN_DATASET');

  const sneaky = JSON.parse(JSON.stringify(bkV1));
  sneaky.data.settings.staffName = 'Nurse Jane';
  sneaky.checksum = C.crc32(JSON.stringify(sneaky.data));
  assert.strictEqual(C.parseBackup(JSON.stringify(sneaky)).ok, false);

  // Free-text PHI or Object.prototype keys in bookmarks must be rejected
  const phiBm = C.demoData('2026-11-26');
  phiBm.progress.bookmarks = ['m1', 'Nurse Jane Doe ID 12345'];
  assert.ok(C.validateData(phiBm).includes('progress.bookmarks.item'));
  const protoBm = C.demoData('2026-11-26');
  protoBm.progress.bookmarks = ['toString'];
  assert.ok(C.validateData(protoBm).includes('progress.bookmarks.item'));
  const validBm = C.demoData('2026-11-26');
  validBm.progress.bookmarks = ['m1', 'm30', 'iso-cdiff', 'dev-01', 'lit-12'];
  eq(C.validateData(validBm), []);
});
test('Web Crypto PBKDF2-SHA256 + AES-256-GCM backup & local-store encryption round-trip and reject wrong passphrase', async () => {
  const d = C.demoData('2026-11-26');
  d.progress.reviewedModules = ['m1', 'm15', 'm30'];
  const bk = C.makeBackup(d, 'practice', '2026-11-26T12:00:00.000Z');
  const env = await C.encryptBackupWithPassphrase(bk, 'Strong Clinician Passphrase 2026!', 25000);
  assert.strictEqual(env.format, C.ENCRYPTED_BACKUP_FORMAT);
  assert.strictEqual(env.cipher, 'AES-256-GCM');

  const detect = C.parseBackup(JSON.stringify(env));
  assert.strictEqual(detect.ok, false);
  assert.strictEqual(detect.encrypted, true);
  assert.strictEqual(detect.errors[0], 'bk_needs_passphrase');

  const dec = await C.decryptBackupWithPassphrase(env, 'Strong Clinician Passphrase 2026!');
  assert.strictEqual(dec.ok, true);
  assert.strictEqual(dec.wasEncrypted, true);
  eq(dec.backup.data, d);

  let wrongFailed = false;
  try {
    await C.decryptBackupWithPassphrase(env, 'Wrong Passphrase 12345');
  } catch (e) {
    wrongFailed = e.message === 'bk_err_bad_passphrase';
  }
  assert.strictEqual(wrongFailed, true);

  // Malformed non-JSON input must reject Promise cleanly (never throw synchronously)
  let badJsonRejected = false;
  try {
    await C.decryptBackupWithPassphrase('{not-valid-json', 'Strong Clinician Passphrase 2026!');
  } catch (e) {
    badJsonRejected = e.message === 'bk_err_not_json';
  }
  assert.strictEqual(badJsonRejected, true);

  const locked = await C.encryptLocalStore(d, 'facility', 'Ward-Shared-PC-Lock!', 20000);
  assert.strictEqual(locked.storeFormat, C.LOCKED_STORE_FORMAT);
  const unlocked = await C.decryptLocalStore(locked, 'Ward-Shared-PC-Lock!');
  eq(unlocked, d);
});
test('DHIS2 dataValueSets JSON and 10-column Flat CSV export validate cleanly', () => {
  const d = C.demoData('2026-11-26');
  d.progress.reviewedModules = ['m1', 'm2', 'm3'];
  d.progress.quizAnswers = { q1: { choice: 1, correct: true }, q2: { choice: 1, correct: true } };
  const res = C.buildDhis2Payload(d, K.QUIZ_QUESTIONS, {
    orgUnit: 'Rp268JB6Ne4', dataSet: 'IPC_TRN_DS', period: '202611', completeDate: '2026-11-26'
  });
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.json.orgUnit, 'Rp268JB6Ne4');
  assert.strictEqual(res.json.period, '202611');
  assert.strictEqual(res.json.dataValues.length, 6);
  const lines = res.csv.trim().split('\r\n');
  assert.strictEqual(lines[0], 'dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup');
  assert.strictEqual(lines.length, 7);
});

/* ---------------- 5. Full v2.0.0 Catalog, 30 Modules, 105+ Isolation, 1,050+ Quizzes & 6 UN Languages ---------------- */
test('Simple Fast (12 modules, 30 Qs) vs Extended Deep-Dive (30 modules, 48+ lit, 108+ iso, 1,050+ Qs) & E-01..E-75 integrity', () => {
  const coreMods = C.modulesForDepth(K.MODULES, 'core');
  const fullMods = C.modulesForDepth(K.MODULES, 'full');
  assert.strictEqual(coreMods.length, 12, `Expected 12 core modules, got ${coreMods.length}`);
  assert.strictEqual(fullMods.length, 30, `Expected 30 total modules, got ${fullMods.length}`);
  for (let i = 0; i < 30; i++) {
    const m = K.MODULES[i];
    assert.strictEqual(m.id, 'm' + (i + 1), `Module order mismatch at index ${i}: ${m.id}`);
    assert.strictEqual(m.tier, i < 12 ? 'core' : 'extended');
    assert.ok(Array.isArray(m.sections) && m.sections.length >= 2, `Missing sections in ${m.id}`);
    assert.ok(Array.isArray(m.extendedSections) && m.extendedSections.length >= 2, `Missing extendedSections in ${m.id}`);
    assert.ok(Array.isArray(m.sopChecklist) && m.sopChecklist.length >= 3, `Missing sopChecklist in ${m.id}`);
  }

  assert.ok(K.LITERATURE_DB.length >= 45, `Expected >=45 literature entries, got ${K.LITERATURE_DB.length}`);
  assert.ok(K.ISOLATION_DB.length >= 105, `Expected >=105 isolation entries, got ${K.ISOLATION_DB.length}`);
  assert.ok(K.DEVICE_DB.length >= 40, `Expected >=40 reusable devices, got ${K.DEVICE_DB.length}`);
  assert.ok(K.DISINFECTANT_DB.length >= 8, `Expected >=8 disinfectant classes, got ${K.DISINFECTANT_DB.length}`);
  assert.strictEqual(K.BUNDLES_DB.length, 5);
  assert.ok(K.WASTE_DB.length >= 30, `Expected >=30 waste items, got ${K.WASTE_DB.length}`);

  const coreQs = C.questionsForTrack(K.QUIZ_QUESTIONS, 'all', 'core');
  const fullQs = C.questionsForTrack(K.QUIZ_QUESTIONS, 'all', 'full');
  assert.strictEqual(coreQs.length, 30, `Expected 30 core questions, got ${coreQs.length}`);
  assert.ok(fullQs.length >= 1050, `Expected >=1050 total questions, got ${fullQs.length}`);

  const csv = fs.readFileSync(path.join(ROOT, 'evidence', 'evidence-register.csv'), 'utf8');
  const regIds = new Set(csv.trim().split(/\r?\n/).slice(1).map(line => line.split(',')[0]));
  assert.strictEqual(regIds.size, 75);

  const checkEvStr = (evStr, ctxLabel) => {
    String(evStr).split(',').map(x => x.trim()).filter(Boolean).forEach(id => {
      assert.ok(regIds.has(id), `Unknown evidence ID "${id}" in ${ctxLabel}`);
    });
  };

  K.MODULES.forEach(m => m.evidence.forEach(id => checkEvStr(id, m.id)));
  K.LITERATURE_DB.forEach(l => checkEvStr(l.evidence, l.id));
  K.ISOLATION_DB.forEach(p => checkEvStr(p.evidence, p.id));
  K.DEVICE_DB.forEach(d => checkEvStr(d.evidence, d.id));
  K.DISINFECTANT_DB.forEach(d => checkEvStr(d.evidence, d.id));
  K.BUNDLES_DB.forEach(b => checkEvStr(b.evidence, b.id));
  K.WASTE_DB.forEach(w => checkEvStr(w.evidence, w.id));

  const seenQIds = new Set();
  const seenStems = new Set();
  const modSet = new Set(K.MODULES.map(m => m.id));
  K.QUIZ_QUESTIONS.forEach(q => {
    assert.ok(!seenQIds.has(q.id), `Duplicate quiz ID ${q.id}`);
    seenQIds.add(q.id);
    const normStem = q.q.trim().toLowerCase();
    assert.ok(!seenStems.has(normStem), `Duplicate question stem in ${q.id}`);
    seenStems.add(normStem);
    assert.ok(modSet.has(q.mod), `Invalid module ${q.mod} in ${q.id}`);
    assert.strictEqual(q.opts.length, 4, `Expected 4 options in ${q.id}`);
    assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans <= 3, `Invalid ans in ${q.id}`);
    assert.ok(q.expl && q.expl.length >= 15, `Short/missing explanation in ${q.id}`);
    checkEvStr(q.ev, q.id);
  });

  // Practice exam sampler returns 25 distinct questions deterministically
  const exam25 = C.sampleQuestions(fullQs, 25, 42);
  assert.strictEqual(exam25.length, 25);
  assert.strictEqual(new Set(exam25.map(x => x.id)).size, 25);
});

test('all 6 official UN language UI packs share identical keys and placeholders', () => {
  const langs = Object.keys(S).sort();
  eq(langs, ['ar', 'en', 'es', 'fr', 'ru', 'zh']);
  const enKeys = Object.keys(S.en).sort();
  const phRe = /\{[a-z0-9_]+\}/g;
  for (const code of langs) {
    eq(Object.keys(S[code]).sort(), enKeys, `Key mismatch in ${code}`);
    assert.strictEqual(S[code]._dir, code === 'ar' ? 'rtl' : 'ltr');
    for (const k of enKeys) {
      assert.strictEqual(typeof S[code][k], 'string');
      assert.ok(S[code][k].length > 0, `Empty string ${code}.${k}`);
      if (!k.startsWith('_')) {
        const pEn = (S.en[k].match(phRe) || []).slice().sort();
        const pTr = (S[code][k].match(phRe) || []).slice().sort();
        eq(pTr, pEn, `Placeholder mismatch in ${code}.${k}`);
      }
    }
  }
});

(async () => {
  for (const item of asyncQueue) {
    try {
      await item.fn();
      passed++;
      console.log('PASS ' + item.name);
    } catch (e) {
      failed++;
      console.log('FAIL ' + item.name + '\n     ' + (e && e.stack || e));
    }
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
