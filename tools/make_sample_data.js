#!/usr/bin/env node
/**
 * Generate synthetic (fictional) sample-data/ and tests/fixtures/ files using
 * the pure IPCTrainCore embedded inside ipc-training-kit.html (v2.0.0).
 *
 * License: PolyForm Noncommercial 1.0.0 (see LICENSE).
 * Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.dirname(__dirname);
const html = fs.readFileSync(path.join(ROOT, 'ipc-training-kit.html'), 'utf8');
const mCore = html.match(/<script id="ipc-train-core">([\s\S]*?)<\/script>/);
const mData = html.match(/<script id="ipc-data">([\s\S]*?)<\/script>/);
if (!mCore || !mData) throw new Error('Could not extract ipc-train-core or ipc-data');

const ctx = { TextEncoder, TextDecoder, Buffer, crypto: crypto.webcrypto, window: null, globalThis: null };
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(mCore[1], ctx);
vm.runInContext(mData[1], ctx);

const C = ctx.IPCTrainCore;
const K = ctx.IPC_KNOWLEDGE;

async function main() {
  // 1) sample-data/practice-training-backup.json
  const sample = C.demoData('2026-11-20');
  sample.progress.reviewedModules = ['m1', 'm2', 'm4', 'm19'];
  sample.progress.quizAnswers = {
    q1: { choice: 1, correct: true },
    q2: { choice: 1, correct: true },
    q14: { choice: 1, correct: true },
    q55: { choice: 1, correct: true },
    q15: { choice: 0, correct: false }
  };
  sample.settings.quickChecklist.reviewedModule = true;
  sample.settings.quickChecklist.usedJobAid = true;
  sample.settings.quickChecklist.passedQuickCheck = true;
  sample.settings.dhis2 = { orgUnit: 'FACILITY_OU_01', dataSet: 'IPC_TRN_DATASET', period: '202611' };
  sample.meta.lastBackupAt = '2026-11-20T09:00:00.000Z';

  const bk = C.makeBackup(sample, 'practice', '2026-11-20T09:00:00.000Z');
  fs.writeFileSync(path.join(ROOT, 'sample-data', 'practice-training-backup.json'), JSON.stringify(bk, null, 2) + '\n', 'utf8');

  // 2) sample-data/sample-encrypted-backup.json (passphrase: "ipc-demo-passphrase")
  const encEnv = await C.encryptBackupWithPassphrase(bk, 'ipc-demo-passphrase', 50000);
  fs.writeFileSync(path.join(ROOT, 'sample-data', 'sample-encrypted-backup.json'), JSON.stringify(encEnv, null, 2) + '\n', 'utf8');

  // 3) sample-data/sample-training-summary.csv & sample DHIS2 exports
  const csvA = '\uFEFF' + C.trainingSummaryCSV(sample, K.QUIZ_QUESTIONS);
  fs.writeFileSync(path.join(ROOT, 'sample-data', 'sample-training-summary.csv'), csvA, 'utf8');

  const dhis2Out = C.buildDhis2Payload(sample, K.QUIZ_QUESTIONS, { completeDate: '2026-11-20' });
  fs.writeFileSync(path.join(ROOT, 'sample-data', 'sample-dhis2-datavalueset.json'), JSON.stringify(dhis2Out.json, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(ROOT, 'sample-data', 'sample-dhis2-import.csv'), dhis2Out.csv, 'utf8');

  // 4) tests/fixtures/second-training-summary.csv
  const sampleB = C.emptyData();
  sampleB.settings.activeTrack = 'evs';
  sampleB.meta.sessionsLogged = 3;
  sampleB.progress.reviewedModules = ['m3', 'm5', 'm12'];
  // Pick 5 questions in the evs track (or 'all') and record 5 correct answers
  const evsQs = C.questionsForTrack(K.QUIZ_QUESTIONS, 'evs', 'full').slice(0, 5);
  evsQs.forEach((q) => {
    sampleB.progress.quizAnswers[q.id] = { choice: q.ans, correct: true };
  });
  const csvB = '\uFEFF' + C.trainingSummaryCSV(sampleB, K.QUIZ_QUESTIONS);
  fs.writeFileSync(path.join(ROOT, 'tests', 'fixtures', 'second-training-summary.csv'), csvB, 'utf8');

  // 5) tests/fixtures/unicode-training-backup.json
  const uni = C.emptyData();
  uni.settings.facilityLabel = 'مركز تدريب الأمل · 示范医院';
  uni.settings.activeTrack = 'ipc_lead';
  uni.settings.language = 'ar';
  uni.progress.reviewedModules = ['m1', 'm2', 'm26', 'm30'];
  uni.notes = [
    { id: 'n1', topicCode: 'CHLORINE-AR', policySummary: 'تحضير الكلور يومياً 1000 جزء بالمليون · 每日配制含氯消毒液', updatedDate: '2026-11-20' }
  ];
  uni.meta.nextId = 2;
  uni.meta.lastBackupAt = '2026-11-20T10:30:00.000Z';
  const uniBk = C.makeBackup(uni, 'facility', '2026-11-20T10:30:00.000Z');
  fs.writeFileSync(path.join(ROOT, 'tests', 'fixtures', 'unicode-training-backup.json'), JSON.stringify(uniBk, null, 2) + '\n', 'utf8');

  console.log('Generated sample-data/ (incl. encrypted & DHIS2 samples) and tests/fixtures/ successfully.');
}

main().catch((err) => { console.error(err); process.exit(1); });
