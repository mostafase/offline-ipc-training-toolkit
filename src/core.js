/* ==========================================================================
   IPC TRAINING CORE v2.0.0 — Pure calculation, lookup, encryption, DHIS2,
   formula-injection guard, and schema validation engine.
   Zero DOM dependencies so Node 18+ unit tests run this exact code directly.
   SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
   License: PolyForm Noncommercial 1.0.0 (see LICENSE).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase)
   ========================================================================== */
(function (root) {
  'use strict';

  var APP_VERSION = '2.0.0';
  var SCHEMA_VERSION = 2;
  var BACKUP_FORMAT = 'ipc-training-kit-backup';
  var ENCRYPTED_BACKUP_FORMAT = 'ipc-training-kit-encrypted-backup';
  var LOCKED_STORE_FORMAT = 'ipc-training-kit-locked-store';
  var PBKDF2_ITERATIONS = 210000;
  var MAX_BACKUP_BYTES = 8 * 1024 * 1024;
  var TRACK_IDS = ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'];
  var LANG_RE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$/;
  var BAD_TEXT_RE = /[\u0000-\u001f\u007f<>]/;
  var MODULE_ID_RE = /^m([1-9]|[12]\d|30)$/;
  var QUIZ_ID_RE = /^q([1-9]\d{0,3})$/;
  var BOOKMARK_ID_RE = /^(m([1-9]|[12]\d|30)|iso-[a-z0-9-]+|dev-\d{2,3}|lit-\d{2,3})$/;
  var DHIS2_CODE_RE = /^[A-Za-z0-9_-]{0,64}$/;
  var DHIS2_PERIOD_RE = /^\d{4}(0[1-9]|1[0-2]|Q[1-4])$/;

  function isInt(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8, 10);
    if (y < 1) return null;
    var dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return dt;
  }
  function isValidDate(s) { return parseDate(s) !== null; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function round1(x) { return Math.round(x * 10) / 10; }
  function round2(x) { return Math.round(x * 100) / 100; }

  /* ---------- UTF-8 & CRC32 ---------- */
  var CRC_TABLE = (function () {
    var t = [], c, n, k;
    for (n = 0; n < 256; n++) {
      c = n;
      for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function utf8(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
    var out = [], i, c, c2, cp;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xd800 && c < 0xdc00 && i + 1 < str.length) {
        c2 = str.charCodeAt(++i);
        cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return new Uint8Array(out);
  }

  function utf8Decode(bytes) {
    var u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (typeof TextDecoder !== 'undefined') return new TextDecoder('utf-8', { fatal: true }).decode(u8);
    var out = '', i = 0, c, c2, c3, c4, cp;
    while (i < u8.length) {
      c = u8[i++];
      if (c < 0x80) out += String.fromCharCode(c);
      else if ((c & 0xe0) === 0xc0) {
        c2 = u8[i++] & 0x3f;
        out += String.fromCharCode(((c & 0x1f) << 6) | c2);
      } else if ((c & 0xf0) === 0xe0) {
        c2 = u8[i++] & 0x3f; c3 = u8[i++] & 0x3f;
        out += String.fromCharCode(((c & 0x0f) << 12) | (c2 << 6) | c3);
      } else {
        c2 = u8[i++] & 0x3f; c3 = u8[i++] & 0x3f; c4 = u8[i++] & 0x3f;
        cp = (((c & 0x07) << 18) | (c2 << 12) | (c3 << 6) | c4) - 0x10000;
        out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
      }
    }
    return out;
  }

  function crc32(str) {
    var bytes = utf8(str), crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    var hex = ((crc ^ 0xFFFFFFFF) >>> 0).toString(16);
    while (hex.length < 8) hex = '0' + hex;
    return hex;
  }

  function bytesToB64(bytes) {
    var u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (typeof btoa === 'function') {
      var bin = '';
      for (var i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
      return btoa(bin);
    }
    if (typeof Buffer !== 'undefined') return Buffer.from(u8).toString('base64');
    throw new Error('No base64 encoder');
  }

  function b64ToBytes(b64) {
    var clean = String(b64 || '').trim();
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean) || clean.length % 4 !== 0) throw new Error('Invalid base64');
    if (typeof atob === 'function') {
      var bin = atob(clean);
      var out = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(clean, 'base64'));
    throw new Error('No base64 decoder');
  }

  function fmtPct(num, den) {
    if (!(den > 0)) return null;
    if (num === 0) return '0%';
    if (num === den) return '100%';
    var raw = (100 * num) / den;
    var r = Math.round(raw);
    if (r === 100) return '>99%';
    if (r === 0) return '<1%';
    return r + '%';
  }

  /* ==========================================================================
     JOB AID 1: Chlorine / Bleach / Powder / NaDCC Tablet Dilution [E-23, E-24]
     ========================================================================== */
  function calcChlorineDilution(opts) {
    var o = opts || {};
    var form = (o.form === 'powder' || o.form === 'tablet') ? o.form : 'liquid';
    var targetPpm = Number(o.targetPpm);
    var totalMl = Number(o.totalMl);
    if (!isFinite(targetPpm) || targetPpm < 50 || targetPpm > 25000) return { ok: false, error: 'err_calc_target' };
    if (!isFinite(totalMl) || totalMl < 50 || totalMl > 200000) return { ok: false, error: 'err_calc_vol' };
    var targetPct = targetPpm / 10000;

    if (form === 'tablet') {
      var mgActivePerTab = Number(o.tabletMgActive || o.stockPct);
      if (!isFinite(mgActivePerTab) || mgActivePerTab < 50 || mgActivePerTab > 10000) return { ok: false, error: 'err_calc_tablet' };
      // Needed active Cl in mg = (targetPpm mg/L) * (totalMl / 1000 L)
      var neededMg = (targetPpm * totalMl) / 1000;
      var rawTabs = neededMg / mgActivePerTab;
      if (rawTabs < 0.25) return { ok: false, error: 'err_calc_vol' };
      var tablets = Math.round(rawTabs * 2) / 2; // whole or half-scored NaDCC tablets
      return {
        ok: true, form: 'tablet', stockPct: mgActivePerTab, targetPpm: targetPpm,
        targetPct: round2(targetPct), totalMl: totalMl,
        stockAmount: tablets, stockUnit: 'tablets', waterMl: totalMl, partsWater: null
      };
    }

    var stockPct = Number(o.stockPct);
    if (!isFinite(stockPct) || stockPct <= 0 || stockPct > 90) return { ok: false, error: 'err_calc_stock' };
    var stockPpm = stockPct * 10000;
    if (targetPpm > stockPpm) return { ok: false, error: 'err_calc_exceeds' };

    if (form === 'powder') {
      var grams = round1((totalMl * targetPpm) / stockPpm);
      if (grams <= 0) return { ok: false, error: 'err_calc_vol' };
      return {
        ok: true, form: 'powder', stockPct: stockPct, targetPpm: targetPpm,
        targetPct: round2(targetPct), totalMl: totalMl,
        stockAmount: grams, stockUnit: 'g', waterMl: totalMl, partsWater: null
      };
    }

    var stockMl = round1((totalMl * targetPpm) / stockPpm);
    if (stockMl <= 0) return { ok: false, error: 'err_calc_vol' };
    var waterMl = round1(totalMl - stockMl);
    var partsWater = round1((stockPct / targetPct) - 1);
    return {
      ok: true, form: 'liquid', stockPct: stockPct, targetPpm: targetPpm,
      targetPct: round2(targetPct), totalMl: totalMl,
      stockAmount: stockMl, stockUnit: 'mL', waterMl: waterMl, partsWater: partsWater
    };
  }

  /* ==========================================================================
     JOB AID 2: WHO Local ABHR Batch & Consumption Calculator [E-05, E-06]
     ========================================================================== */
  function calcWhoAbhrBatch(opts) {
    var o = opts || {};
    var form = o.formulation === 'II' ? 'II' : 'I';
    var liters = Number(o.batchLiters);
    if (!isFinite(liters) || liters < 0.5 || liters > 500) return { ok: false, error: 'err_abhr_liters' };
    var totalMl = round1(liters * 1000);
    var alcPerL = form === 'II' ? 751.5 : 833.3;
    var alcName = form === 'II' ? 'Isopropyl alcohol 99.8%' : 'Ethanol 96%';
    var finalConc = form === 'II' ? '75% v/v isopropanol' : '80% v/v ethanol';
    var alcoholMl = round1(liters * alcPerL);
    var h2o2Ml = round1(liters * 41.7);
    var glycerolMl = round1(liters * 14.5);
    var waterMl = round1(totalMl - alcoholMl - h2o2Ml - glycerolMl);
    return {
      ok: true,
      formulation: form,
      batchLiters: liters,
      totalMl: totalMl,
      alcoholName: alcName,
      finalConc: finalConc,
      alcoholMl: alcoholMl,
      h2o2Ml: h2o2Ml,
      glycerolMl: glycerolMl,
      waterMl: waterMl,
      quarantineHours: 72
    };
  }

  function calcAbhrConsumption(opts) {
    var o = opts || {};
    var litersUsed = Number(o.litersUsed);
    var patientDays = Number(o.patientDays);
    if (!isFinite(litersUsed) || litersUsed < 0 || litersUsed > 100000) return { ok: false, error: 'err_abhr_used' };
    if (!isFinite(patientDays) || patientDays < 1 || patientDays > 10000000) return { ok: false, error: 'err_pt_days' };
    var rawLPer1000 = (litersUsed / patientDays) * 1000;
    var lPer1000 = round1(rawLPer1000);
    var estRubsPerPtDay = round1((litersUsed * 1000 / 3) / patientDays);
    var meetsWhoTarget = rawLPer1000 >= 20;
    return {
      ok: true,
      litersUsed: litersUsed,
      patientDays: patientDays,
      litersPer1000PatientDays: lPer1000,
      estRubsPerPatientDay: estRubsPerPtDay,
      meetsWhoMinimum20L: meetsWhoTarget
    };
  }

  /* ==========================================================================
     JOB AID 3: PPE & ASTM / NIOSH / AAMI PB70 Selector [E-15..E-21, E-45]
     ========================================================================== */
  function recommendPPE(opts) {
    var o = opts || {};
    var transmission = o.transmission || 'standard';
    var fluidRisk = o.fluidRisk || 'low';
    var sterile = !!o.sterile;
    var chemo = !!o.chemo;
    var agp = !!o.agp;
    var vhf = transmission === 'vhf' || !!o.vhf;

    if (vhf) {
      return {
        gloves: 'DOUBLE extended-cuff nitrile gloves (ASTM D6319; inner under cuff, outer over cuff; disinfect between every doffing step)',
        gown: 'ANSI/AAMI PB70 Level 4 fluid-impermeable gown or coverall passing ASTM F1670 & F1671 (zero Phi-X174 phage penetration) + waterproof apron if vomiting/diarrhea + waterproof boot covers',
        maskOrResp: 'PAPR with full hood OR fit-tested NIOSH N95/FFP2 respirator + full-coverage hood (zero exposed skin)',
        eyeFace: 'Full face shield (over N95 + hood) OR PAPR integrated shield',
        donOrder: ['Trained Observer reads checklist aloud', 'Remove jewelry/personal items; change into scrubs & washable footwear', 'Hand hygiene', 'Inner nitrile gloves', 'Boot covers & PB70 Level 4 gown/coverall (thumb hooks)', 'N95 respirator (seal check) + hood + waterproof apron', 'Full face shield + Outer extended-cuff gloves', 'Observer verifies zero exposed skin & range of motion'],
        doffOrder: ['Enter unidirectional doffing zone; Trained Observer guides EVERY step aloud', 'Inspect PPE for visible blood/tears -> Disinfect outer gloves', 'Remove apron -> Disinfect outer gloves -> Remove boot covers -> Disinfect outer gloves', 'Remove outer gloves -> Inspect & disinfect inner gloves', 'Remove face shield -> Disinfect inner gloves -> Remove hood without touching skin -> Disinfect inner gloves', 'Peel gown/coverall inside-out -> Disinfect inner gloves', 'Remove inner gloves -> Perform bare-hand ABHR -> Don clean gloves -> Remove N95/PAPR by rear straps -> Final glove removal & hand hygiene'],
        evidence: ['E-15', 'E-20', 'E-45']
      };
    }

    var res = {
      gloves: 'ASTM D6319 (nitrile) or ASTM D3578 (latex) exam gloves (AQL <= 2.5)',
      gown: 'Not routinely required unless skin/clothing contamination anticipated',
      maskOrResp: 'Not required for routine care without droplet/splash/airborne risk',
      eyeFace: 'Not required unless splash or spray risk',
      donOrder: ['Hand hygiene', 'Gown (if needed)', 'Mask or Respirator (if needed)', 'Eye protection (if needed)', 'Gloves (over gown cuffs)'],
      doffOrder: ['Gloves', 'Eye protection', 'Gown (turn inside out)', 'Mask / Respirator (N95 outside airborne room)', 'Immediate hand hygiene'],
      evidence: ['E-15', 'E-18']
    };

    if (chemo) {
      res.gloves = 'Chemotherapy-tested gloves per ASTM D6978 (0.01 ug/cm2/min at 35 C for 240 min; double-glove & change q30m per USP <800> SOP)';
      res.gown = 'Disposable lint-free polyethylene-coated or laminate hazardous-drug impermeable gown (closed back, knitted/elastic cuffs; single-use per USP <800>)';
      res.evidence.push('E-19', 'E-70');
    } else if (sterile) {
      res.gloves = 'Sterile surgical gloves per ASTM D3577 (FDA water-leak AQL <= 1.5)';
    }

    if (!chemo) {
      if (fluidRisk === 'high' || sterile) {
        res.gown = 'ANSI/AAMI PB70 Level 4 surgical/isolation gown (zero Phi-X174 viral / synthetic blood penetration via ASTM F1671 / F1670)';
        res.evidence.push('E-20');
      } else if (fluidRisk === 'moderate') {
        res.gown = 'ANSI/AAMI PB70 Level 3 gown (AATCC 42 <= 1.0 g & AATCC 127 >= 50 cm H2O)';
        res.evidence.push('E-20');
      } else if (transmission === 'ebp') {
        res.gown = 'ANSI/AAMI PB70 Level 1/2 isolation gown during the 8 high-contact nursing-home resident care activities (no room restriction)';
        res.evidence.push('E-20', 'E-51');
      } else if (transmission === 'contact' || transmission === 'airborne_contact' || fluidRisk === 'low') {
        res.gown = 'ANSI/AAMI PB70 Level 2 gown (low fluid risk) or Level 1 for minimal-risk contact (ASTM F3352)';
        res.evidence.push('E-20');
      }
    }

    if (transmission === 'airborne' || transmission === 'airborne_contact' || agp) {
      if (fluidRisk === 'high' || fluidRisk === 'moderate' || sterile) {
        res.maskOrResp = 'FDA-cleared Surgical N95 respirator (NIOSH 42 CFR Part 84 >=95% at 0.3 um + ASTM F1862 fluid barrier); fit test required';
        res.evidence.push('E-16', 'E-17');
      } else {
        res.maskOrResp = 'Fit-tested NIOSH N95 (or higher) respirator (42 CFR Part 84 >=95% NaCl at 85 L/min); user seal check before entry';
        res.evidence.push('E-17');
      }
      res.eyeFace = 'Goggles or face shield recommended for splash/AGP protection (mandatory with AGPs, Mpox, or SARS-CoV-2)';
      res.evidence.push('E-21');
    } else if (transmission === 'droplet' || fluidRisk === 'moderate' || fluidRisk === 'high' || sterile) {
      if (fluidRisk === 'high') {
        res.maskOrResp = 'ASTM F2100 Level 3 medical face mask (BFE/PFE >=98%, 160 mmHg fluid resistance)';
      } else if (fluidRisk === 'moderate' || sterile) {
        res.maskOrResp = 'ASTM F2100 Level 2/3 surgical face mask (BFE/PFE >=98%, 120–160 mmHg fluid resistance)';
      } else {
        res.maskOrResp = 'ASTM F2100 Level 1 (or higher) medical face mask (BFE/PFE >=95%, 80 mmHg fluid resistance)';
      }
      res.evidence.push('E-16');
      if (fluidRisk !== 'minimal' && (fluidRisk === 'moderate' || fluidRisk === 'high')) {
        res.eyeFace = 'Protective goggles or full face shield (eyeglasses alone are NOT adequate)';
        res.evidence.push('E-21');
      }
    } else if (fluidRisk === 'low') {
      res.eyeFace = 'Add goggles/face shield + ASTM F2100 Level 1/2 mask if splashing or spraying is possible';
      res.evidence.push('E-16', 'E-21');
    }

    res.evidence = res.evidence.filter(function (v, i, a) { return a.indexOf(v) === i; });
    return res;
  }

  /* ==========================================================================
     JOB AID 4: Airborne Contaminant Clearance (ACH) & HVAC Calculator [E-11, E-46]
     ========================================================================== */
  function calcAirClearance(opts) {
    var o = opts || {};
    var rawAch = Number(o.ach);
    if (o.mode === 'flow') {
      var volM3 = Number(o.roomVolM3);
      var flowM3h = Number(o.flowM3h);
      if (!isFinite(volM3) || volM3 < 5 || volM3 > 5000) return { ok: false, error: 'err_air_vol' };
      if (!isFinite(flowM3h) || flowM3h < 10 || flowM3h > 100000) return { ok: false, error: 'err_air_flow' };
      rawAch = flowM3h / volM3;
    }
    if (!isFinite(rawAch) || rawAch < 0.5 || rawAch > 100) return { ok: false, error: 'err_air_ach' };
    var ach = round1(rawAch);
    // CDC Table B.1 exact formula: t1 = -(ln(1 - E/100) / ACH) * 60 (post-source-removal assuming perfect mixing)
    var min90 = Math.round((-Math.log(1 - 0.90) / rawAch) * 60);
    var min99 = Math.round((-Math.log(1 - 0.99) / rawAch) * 60);
    var min999 = Math.round((-Math.log(1 - 0.999) / rawAch) * 60);
    return {
      ok: true,
      ach: ach,
      minutes90: Math.max(1, min90),
      minutes99: Math.max(1, min99),
      minutes999: Math.max(1, min999),
      meetsAiirExisting: rawAch >= 6,
      meetsAiirNewOrPe: rawAch >= 12,
      meetsOperatingRoom: rawAch >= 15,
      meetsOperatingRoomAshrae170: rawAch >= 20
    };
  }

  /* ==========================================================================
     JOB AID 5: Construction ICRA Matrix Calculator (Type A-D x Risk) [E-46]
     ========================================================================== */
  var ICRA_MATRIX = {
    low:     { A: 'I',  B: 'II',  C: 'II',     D: 'III/IV' },
    medium:  { A: 'I',  B: 'II',  C: 'III',    D: 'IV' },
    high:    { A: 'I',  B: 'II',  C: 'III/IV', D: 'IV' },
    highest: { A: 'II', B: 'III/IV', C: 'IV',  D: 'IV' }
  };

  function calcIcraPrecautions(activityType, riskGroup) {
    var act = String(activityType || 'A').toUpperCase();
    var rg = String(riskGroup || 'low').toLowerCase();
    if (!ICRA_MATRIX[rg] || !ICRA_MATRIX[rg][act]) return { ok: false, error: 'err_icra_input' };
    var cls = ICRA_MATRIX[rg][act];
    var permitRequired = (cls.indexOf('III') >= 0 || cls.indexOf('IV') >= 0);
    var controls = [];
    if (cls === 'I') {
      controls = [
        'Execute work by methods that minimize dust generation.',
        'Immediately replace any ceiling tile displaced for visual inspection (max 1 tile per 50 sq ft).',
        'Clean work area immediately upon completion.'
      ];
    } else if (cls === 'II') {
      controls = [
        'Provide active means to prevent airborne dust dispersion (water misting surfaces while cutting).',
        'Seal unused doors with duct tape; block off and seal air vents in work zone.',
        'Place dust mat (sticky walk-off mat) at entrance and exit of work area.',
        'Wipe work surfaces with EPA-registered disinfectant; transport debris in tightly covered containers.'
      ];
    } else if (cls === 'III' || cls === 'III/IV' || cls === 'IV') {
      controls = [
        'MANDATORY formal signed IPC Permit BEFORE construction begins.',
        'Erect floor-to-slab impermeable dust barrier (plastic or drywall sealed airtight) before starting work.',
        'Maintain NEGATIVE air pressure (>=2.5 Pa) inside work zone using portable HEPA-filtered exhaust units (99.97% at 0.3 um) exhausted outdoors or certified before recirculation.',
        'Isolate/cap HVAC return and supply ducts inside construction zone.',
        'Vacuum work area with HEPA-filtered vacuums; wet-mop + disinfect before removing barriers ONLY after IPC inspection.'
      ];
    }
    if (cls === 'IV' || cls === 'III/IV') {
      controls.push(
        'Construct dedicated ANTEROOM: all personnel wear disposable coveralls/shoe covers inside work zone and remove them in the anteroom (or HEPA-vacuum clean) every time they exit.',
        'Seal all holes, pipes, conduits, and punctures appropriately; monitor and log negative pressure daily (aligning with ASHE ICRA 2.0 Class IV/V controls in highest-risk areas).'
      );
    }
    return {
      ok: true,
      activityType: act,
      riskGroup: rg,
      precautionClass: cls,
      permitRequired: permitRequired,
      negativeAirHepaRequired: permitRequired,
      anteroomRequired: cls.indexOf('IV') >= 0,
      controls: controls,
      evidence: ['E-46']
    };
  }

  /* ==========================================================================
     JOB AID 6: Occupational Exposure & Post-Exposure Prophylaxis (PEP) [E-39]
     ========================================================================== */
  function evaluateExposurePep(opts) {
    var pathogen = (opts || {}).pathogen;
    var scenarios = {
      hbv: 'Hepatitis B',
      hcv: 'Hepatitis C',
      hiv: 'HIV',
      meningococcal: 'Meningococcal disease',
      pertussis: 'Pertussis',
      measles_varicella: 'Measles or varicella'
    };
    var name = Object.prototype.hasOwnProperty.call(scenarios, pathogen)
      ? scenarios[pathogen] : 'Unspecified exposure';
    var bloodborne = pathogen === 'hbv' || pathogen === 'hcv' || pathogen === 'hiv';
    return {
      ok: true,
      pathogen: name,
      firstAid: bloodborne
        ? 'Wash needlesticks and cuts with soap and water. Flush nose or mouth splashes with water and irrigate eyes with clean water or saline.'
        : 'Follow the facility’s immediate exposure procedure.',
      recommendation: 'For a real exposure, contact occupational health or the designated urgent evaluation service immediately. Follow the local protocol for assessment, prophylaxis, testing and work restrictions.'
    };
  }

  /* ==========================================================================
     JOB AID 7: HAI Surveillance, DUR, SIR, Outbreak RR & Pooled HH [E-05, E-39, E-50]
     ========================================================================== */
  function calcEpiMetrics(opts) {
    var o = opts || {};
    var metric = o.metric || 'device_rate';

    if (metric === 'device_rate') {
      var hais = Number(o.infections);
      var devDays = Number(o.deviceDays);
      var ptDays = (o.patientDays === undefined || o.patientDays === null || o.patientDays === '') ? 0 : Number(o.patientDays);
      if (!isInt(hais) || hais < 0 || !isInt(devDays) || devDays < 1) return { ok: false, error: 'err_epi_counts' };
      if (!isInt(ptDays) || ptDays < 0 || (ptDays > 0 && ptDays < devDays)) return { ok: false, error: 'err_epi_counts' };
      var rate = round2((hais / devDays) * 1000);
      var dur = ptDays > 0 ? round2(devDays / ptDays) : null;
      return { ok: true, metric: 'device_rate', ratePer1000: rate, dur: dur, smallSample: devDays < 50 };
    }

    if (metric === 'sir') {
      var obs = Number(o.observed);
      var pred = Number(o.predicted);
      if (!isInt(obs) || obs < 0 || !isFinite(pred) || pred <= 0) return { ok: false, error: 'err_epi_sir' };
      var sir = round2(obs / pred);
      var interp = sir > 1 ? 'More HAIs observed than predicted (' + Math.round((sir - 1) * 100) + '% excess)'
        : sir < 1 ? 'Fewer HAIs observed than predicted (' + Math.round((1 - sir) * 100) + '% reduction)'
        : 'Observed HAIs equal predicted baseline';
      return { ok: true, metric: 'sir', sir: sir, interpretation: interp, unstablePredicted: pred < 1.0 };
    }

    if (metric === 'outbreak_rr') {
      var expCases = Number(o.expCases), expTotal = Number(o.expTotal);
      var unexpCases = Number(o.unexpCases), unexpTotal = Number(o.unexpTotal);
      if (!isInt(expCases) || !isInt(expTotal) || expCases < 0 || expTotal < 1 || expCases > expTotal) return { ok: false, error: 'err_epi_2x2' };
      if (!isInt(unexpCases) || !isInt(unexpTotal) || unexpCases < 0 || unexpTotal < 1 || unexpCases > unexpTotal) return { ok: false, error: 'err_epi_2x2' };
      var arExp = round1((expCases / expTotal) * 100);
      var arUnexp = round1((unexpCases / unexpTotal) * 100);
      var rr = unexpCases > 0 ? round2((expCases / expTotal) / (unexpCases / unexpTotal)) : null;
      return { ok: true, metric: 'outbreak_rr', attackRateExposedPct: arExp, attackRateUnexposedPct: arUnexp, relativeRisk: rr };
    }

    if (metric === 'pooled_hh') {
      var sessions = Array.isArray(o.sessions) ? o.sessions : [];
      var sumAct = 0, sumOpp = 0;
      for (var i = 0; i < sessions.length; i++) {
        var a = Number(sessions[i].actions), op = Number(sessions[i].opportunities);
        if (!isInt(a) || !isInt(op) || a < 0 || op < 0 || a > op) return { ok: false, error: 'err_epi_hh' };
        sumAct += a; sumOpp += op;
      }
      if (sumOpp < 1) return { ok: false, error: 'err_epi_hh' };
      return {
        ok: true, metric: 'pooled_hh',
        totalActions: sumAct, totalOpportunities: sumOpp,
        pooledPct: round1((sumAct / sumOpp) * 100),
        pctText: fmtPct(sumAct, sumOpp),
        smallSampleUnder200: sumOpp < 200
      };
    }

    return { ok: false, error: 'err_epi_unknown' };
  }

  /* ==========================================================================
     JOB AID 8: WHO IPCAF 800-Point Facility Self-Assessment Scorer [E-49]
     ========================================================================== */
  function scoreIpcafMini(scores) {
    if (!Array.isArray(scores) || scores.length !== 8) return { ok: false, error: 'err_ipcaf_scores' };
    var total = 0;
    var items = [];
    for (var i = 0; i < 8; i++) {
      var v = Number(scores[i]);
      if (!isFinite(v) || v < 0 || v > 100) return { ok: false, error: 'err_ipcaf_scores' };
      var r = round1(v);
      total += r;
      items.push({ cc: i + 1, score: r });
    }
    total = round1(total);
    var level = total <= 200 ? 'Inadequate' : total <= 400 ? 'Basic' : total <= 600 ? 'Intermediate' : 'Advanced';
    var weakest = items.slice().sort(function (a, b) { return a.score - b.score; }).slice(0, 3);
    return {
      ok: true,
      totalScore: total,
      maxScore: 800,
      maturityLevel: level,
      weakestComponents: weakest
    };
  }

  /* ==========================================================================
     JOB AID 9: All-or-None Invasive Device Bundle Scorer [E-31..E-34]
     ========================================================================== */
  function scoreBundleAudit(totalElements, compliantElements) {
    var tot = Number(totalElements), comp = Number(compliantElements);
    if (!isInt(tot) || tot < 1 || !isInt(comp) || comp < 0 || comp > tot) return { ok: false, error: 'err_bundle' };
    return {
      ok: true,
      totalElements: tot,
      compliantElements: comp,
      allOrNonePass: comp === tot,
      elementPct: round1((comp / tot) * 100)
    };
  }

  /* ==========================================================================
     Search, Depth & Filtering Helpers (Isolation, Spaulding, Waste, Quiz)
     ========================================================================== */
  function normText(s) { return String(s || '').toLowerCase().trim(); }

  function modulesForDepth(modules, depth) {
    var list = modules || [];
    if (depth === 'full') return list;
    return list.filter(function (m) { return m.tier !== 'extended'; });
  }

  function filterPrecautions(db, query, tierFilter, groupFilter) {
    var q = normText(query);
    var tf = normText(tierFilter);
    var gf = normText(groupFilter);
    return (db || []).filter(function (item) {
      if (tf && tf !== 'all' && item.tier !== tf) return false;
      if (gf && gf !== 'all' && item.group && item.group !== gf) return false;
      if (!q) return true;
      var hay = [item.name, item.aliases, item.tierLabel, item.ppe, item.placement, item.duration, item.disinfectant, item.handHygiene, item.group || ''].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function filterDevices(devicesDb, query, catFilter) {
    var q = normText(query);
    var cf = normText(catFilter);
    return (devicesDb || []).filter(function (d) {
      if (cf && cf !== 'all' && d.cat !== cf) return false;
      if (!q) return true;
      var hay = [d.device, d.cat, d.contact, d.minLevel, d.method, d.caveats].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function filterWasteItems(wasteDb, query, streamFilter) {
    var q = normText(query);
    var sf = normText(streamFilter);
    return (wasteDb || []).filter(function (w) {
      if (sf && sf !== 'all' && w.stream !== sf) return false;
      if (!q) return true;
      var hay = [w.item, w.streamLabel, w.container, w.rule].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function searchKnowledge(query, modules, isolationDb, literatureDb) {
    var q = normText(query);
    if (!q) return { modules: [], pathogens: [], literature: [] };
    var modHits = [];
    (modules || []).forEach(function (m) {
      var extStr = (m.extendedSections || []).map(function (s) { return s.heading + ' ' + s.body + ' ' + (s.bullets || []).join(' '); }).join(' ');
      var litStr = (m.literatureNotes || []).join(' ');
      var sopStr = (m.sopChecklist || []).join(' ');
      var hay = [m.title, m.summary, extStr, litStr, sopStr, (m.pitfalls || []).join(' ')].concat(
        m.sections.map(function (s) { return s.heading + ' ' + s.body + ' ' + (s.bullets || []).join(' '); })
      ).join(' ').toLowerCase();
      if (hay.indexOf(q) >= 0) modHits.push(m);
    });
    var pathHits = filterPrecautions(isolationDb, q, 'all', 'all');
    var litHits = (literatureDb || []).filter(function (l) {
      var hay = [l.org, l.title, l.year, l.keyTakeaways, l.code].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    return { modules: modHits, pathogens: pathHits, literature: litHits };
  }

  function questionsForTrack(questions, track, depth, modFilter, query, statusFilter, quizAnswers) {
    var list = questions || [];
    if (depth === 'core') {
      list = list.filter(function (q) { return q.bank !== 'extended'; });
    }
    if (track && track !== 'all') {
      list = list.filter(function (q) {
        return !q.tracks || q.tracks.indexOf('all') >= 0 || q.tracks.indexOf(track) >= 0;
      });
    }
    if (modFilter && modFilter !== 'all') {
      list = list.filter(function (q) { return q.mod === modFilter; });
    }
    if (statusFilter && statusFilter !== 'all') {
      var qa = quizAnswers || {};
      list = list.filter(function (q) {
        var rec = qa[q.id];
        if (statusFilter === 'unanswered') return !rec;
        if (statusFilter === 'incorrect') return !!(rec && rec.correct === false);
        if (statusFilter === 'correct') return !!(rec && rec.correct === true);
        return true;
      });
    }
    var qn = normText(query);
    if (qn) {
      list = list.filter(function (q) {
        var hay = (q.id + ' ' + q.q + ' ' + q.opts.join(' ') + ' ' + q.expl + ' ' + q.ev).toLowerCase();
        return hay.indexOf(qn) >= 0;
      });
    }
    return list;
  }

  /* Deterministic PRNG (Mulberry32) for reproducible practice exam sampling */
  function sampleQuestions(questions, count, seedInt) {
    var arr = (questions || []).slice();
    var n = Math.min(arr.length, Math.max(1, Number(count) || 25));
    var s = (Number(seedInt) || 123456789) >>> 0;
    function rand() {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr.slice(0, n);
  }

  function scoreQuiz(quizAnswers, questions, track, passThreshold, depth) {
    var scope = questionsForTrack(questions, track, depth);
    var answered = 0, correct = 0;
    scope.forEach(function (q) {
      var ans = quizAnswers && quizAnswers[q.id];
      if (ans && typeof ans.correct === 'boolean') {
        answered += 1;
        if (ans.correct) correct += 1;
      }
    });
    var pctText = answered > 0 ? fmtPct(correct, answered) : null;
    var pctNum = answered > 0 ? (100 * correct) / answered : 0;
    var thr = (typeof passThreshold === 'number' && passThreshold >= 50 && passThreshold <= 100) ? passThreshold : 80;
    return {
      answered: answered,
      correct: correct,
      totalInScope: scope.length,
      pctText: pctText,
      passed: answered > 0 && pctNum >= thr
    };
  }

  /* ==========================================================================
     Backup Aging Banner Status ("Last backup was N days ago")
     ========================================================================== */
  function backupAgeStatus(lastBackupIso, todayStr) {
    if (!lastBackupIso || typeof lastBackupIso !== 'string') {
      return { status: 'never', daysAgo: null };
    }
    var bDate = parseDate(lastBackupIso.slice(0, 10));
    var tDate = parseDate(todayStr) || parseDate(isoDate(new Date()));
    if (!bDate || !tDate) return { status: 'never', daysAgo: null };
    var days = Math.max(0, Math.round((tDate - bDate) / 86400000));
    if (days >= 7) return { status: 'overdue', daysAgo: days };
    if (days >= 3) return { status: 'due_soon', daysAgo: days };
    return { status: 'fresh', daysAgo: days };
  }

  /* ==========================================================================
     Dataset & Validation (Zero-PHI Allowlist; supports Schema v1 & v2)
     ========================================================================== */
  function defaultDhis2Settings() {
    return {
      orgUnit: 'FACILITY_OU_UID',
      dataSet: 'IPC_TRN_DATASET',
      period: ''
    };
  }

  function emptyData() {
    return {
      schema: SCHEMA_VERSION,
      settings: {
        facilityLabel: '',
        activeTrack: 'all',
        language: 'en',
        passThreshold: 80,
        quickChecklist: {
          reviewedModule: false,
          usedJobAid: false,
          passedQuickCheck: false,
          checkedDevice: false,
          madeBackup: false
        },
        dhis2: defaultDhis2Settings()
      },
      progress: {
        reviewedModules: [],
        quizAnswers: {},
        bookmarks: []
      },
      notes: [],
      meta: {
        nextId: 1,
        lastBackupAt: null,
        sessionsLogged: 0
      }
    };
  }

  function demoData(todayStr) {
    var d = emptyData();
    d.settings.facilityLabel = 'PRACTICE-CLINIC';
    d.settings.activeTrack = 'clinical';
    d.settings.dhis2.period = String(todayStr || '2026-11-26').slice(0, 7).replace('-', '');
    d.progress.reviewedModules = ['m2'];
    d.progress.bookmarks = ['m2', 'm5', 'iso-cdiff'];
    d.notes = [
      { id: 'n1', topicCode: 'HYPOCHLORITE', policySummary: 'Practice example: ward uses 5% liquid bleach; mix 1:50 (1,000 ppm) fresh every 24 h.', updatedDate: todayStr },
      { id: 'n2', topicCode: 'N95-FITTEST', policySummary: 'Practice example: airborne isolation requires annual fit-tested N95; check seal before entry.', updatedDate: todayStr }
    ];
    d.meta.nextId = 3;
    d.meta.sessionsLogged = 1;
    return d;
  }

  function upgradeDataIfNeeded(d) {
    if (!d || typeof d !== 'object' || Array.isArray(d)) return d;
    if (d.schema === 1 && d.settings && typeof d.settings === 'object' && !Array.isArray(d.settings)) {
      var upgraded = clone(d);
      upgraded.schema = SCHEMA_VERSION;
      if (!Object.prototype.hasOwnProperty.call(upgraded.settings, 'dhis2')) {
        upgraded.settings.dhis2 = defaultDhis2Settings();
      }
      return upgraded;
    }
    return d;
  }

  function keysExactly(obj, allowed, path, errs) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      errs.push(path + ': not an object');
      return false;
    }
    Object.keys(obj).forEach(function (k) {
      if (allowed.indexOf(k) < 0) errs.push(path + ': unexpected field "' + k.slice(0, 30) + '"');
    });
    allowed.forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) errs.push(path + ': missing field "' + k + '"');
    });
    return true;
  }

  function validateData(d) {
    var errs = [];
    if (!keysExactly(d, ['schema', 'settings', 'progress', 'notes', 'meta'], 'data', errs)) return errs;
    if (d.schema !== 1 && d.schema !== SCHEMA_VERSION) errs.push('schema');

    var s = d.settings;
    var sAllowed = d.schema === 1
      ? ['facilityLabel', 'activeTrack', 'language', 'passThreshold', 'quickChecklist']
      : ['facilityLabel', 'activeTrack', 'language', 'passThreshold', 'quickChecklist', 'dhis2'];
    if (keysExactly(s, sAllowed, 'settings', errs)) {
      if (typeof s.facilityLabel !== 'string' || s.facilityLabel.length > 60 || BAD_TEXT_RE.test(s.facilityLabel)) errs.push('settings.facilityLabel');
      if (TRACK_IDS.indexOf(s.activeTrack) < 0) errs.push('settings.activeTrack');
      if (typeof s.language !== 'string' || !LANG_RE.test(s.language)) errs.push('settings.language');
      if (!isInt(s.passThreshold) || s.passThreshold < 50 || s.passThreshold > 100) errs.push('settings.passThreshold');
      var qc = s.quickChecklist;
      if (keysExactly(qc, ['reviewedModule', 'usedJobAid', 'passedQuickCheck', 'checkedDevice', 'madeBackup'], 'settings.quickChecklist', errs)) {
        ['reviewedModule', 'usedJobAid', 'passedQuickCheck', 'checkedDevice', 'madeBackup'].forEach(function (k) {
          if (typeof qc[k] !== 'boolean') errs.push('settings.quickChecklist.' + k);
        });
      }
      if (d.schema === SCHEMA_VERSION) {
        var dh = s.dhis2;
        if (keysExactly(dh, ['orgUnit', 'dataSet', 'period'], 'settings.dhis2', errs)) {
          if (typeof dh.orgUnit !== 'string' || !DHIS2_CODE_RE.test(dh.orgUnit)) errs.push('settings.dhis2.orgUnit');
          if (typeof dh.dataSet !== 'string' || !DHIS2_CODE_RE.test(dh.dataSet)) errs.push('settings.dhis2.dataSet');
          if (typeof dh.period !== 'string' || (dh.period !== '' && !DHIS2_PERIOD_RE.test(dh.period))) errs.push('settings.dhis2.period');
        }
      }
    }

    var pr = d.progress;
    if (keysExactly(pr, ['reviewedModules', 'quizAnswers', 'bookmarks'], 'progress', errs)) {
      if (!Array.isArray(pr.reviewedModules) || pr.reviewedModules.length > 60) errs.push('progress.reviewedModules');
      else {
        var seenM = Object.create(null);
        for (var i = 0; i < pr.reviewedModules.length; i++) {
          var mid = pr.reviewedModules[i];
          if (typeof mid !== 'string' || !MODULE_ID_RE.test(mid) || seenM[mid]) { errs.push('progress.reviewedModules.item'); break; }
          seenM[mid] = true;
        }
      }
      if (!pr.quizAnswers || typeof pr.quizAnswers !== 'object' || Array.isArray(pr.quizAnswers) || Object.keys(pr.quizAnswers).length > 5000) {
        errs.push('progress.quizAnswers');
      } else {
        Object.keys(pr.quizAnswers).forEach(function (qid) {
          if (!QUIZ_ID_RE.test(qid)) { errs.push('progress.quizAnswers.key'); return; }
          var ans = pr.quizAnswers[qid];
          if (keysExactly(ans, ['choice', 'correct'], 'progress.quizAnswers.' + qid, errs)) {
            if (!isInt(ans.choice) || ans.choice < 0 || ans.choice > 5) errs.push('progress.quizAnswers.' + qid + '.choice');
            if (typeof ans.correct !== 'boolean') errs.push('progress.quizAnswers.' + qid + '.correct');
          }
        });
      }
      if (!Array.isArray(pr.bookmarks) || pr.bookmarks.length > 250) errs.push('progress.bookmarks');
      else {
        var seenB = Object.create(null);
        for (var j = 0; j < pr.bookmarks.length; j++) {
          var bm = pr.bookmarks[j];
          if (typeof bm !== 'string' || !BOOKMARK_ID_RE.test(bm) || seenB[bm]) { errs.push('progress.bookmarks.item'); break; }
          seenB[bm] = true;
        }
      }
    }

    if (!Array.isArray(d.notes) || d.notes.length > 100) errs.push('notes');
    else {
      for (var k = 0; k < d.notes.length; k++) {
        var n = d.notes[k];
        if (!keysExactly(n, ['id', 'topicCode', 'policySummary', 'updatedDate'], 'notes[' + k + ']', errs)) break;
        if (typeof n.id !== 'string' || !/^n\d{1,6}$/.test(n.id)) errs.push('notes[' + k + '].id');
        if (typeof n.topicCode !== 'string' || !/^[A-Z0-9-]{2,20}$/.test(n.topicCode)) errs.push('notes[' + k + '].topicCode');
        if (typeof n.policySummary !== 'string' || !n.policySummary.trim() || n.policySummary.length > 240 || BAD_TEXT_RE.test(n.policySummary)) errs.push('notes[' + k + '].policySummary');
        if (!isValidDate(n.updatedDate)) errs.push('notes[' + k + '].updatedDate');
      }
    }

    var mt = d.meta;
    if (keysExactly(mt, ['nextId', 'lastBackupAt', 'sessionsLogged'], 'meta', errs)) {
      if (!isInt(mt.nextId) || mt.nextId < 1 || mt.nextId > 10000000) errs.push('meta.nextId');
      if (mt.lastBackupAt !== null && (typeof mt.lastBackupAt !== 'string' || !isValidDate(mt.lastBackupAt.slice(0, 10)))) errs.push('meta.lastBackupAt');
      if (!isInt(mt.sessionsLogged) || mt.sessionsLogged < 0 || mt.sessionsLogged > 100000) errs.push('meta.sessionsLogged');
    }
    return errs;
  }

  function makeBackup(data, mode, createdIso) {
    var copy = clone(data);
    return {
      format: BACKUP_FORMAT,
      formatVersion: 1,
      appVersion: APP_VERSION,
      createdAt: createdIso || new Date().toISOString(),
      mode: mode === 'practice' ? 'practice' : 'facility',
      checksum: crc32(JSON.stringify(copy)),
      data: copy
    };
  }

  function backupFileName(nowDate, mode, encrypted) {
    var d = nowDate || new Date();
    var tag = mode === 'practice' ? 'PRACTICE_' : '';
    var encTag = encrypted ? 'ENCRYPTED_' : '';
    return 'ipc-training-backup_' + encTag + tag + isoDate(d) + '_' + pad2(d.getHours()) + pad2(d.getMinutes()) + '_v2.json';
  }

  function isEncryptedEnvelope(obj) {
    return !!(obj && typeof obj === 'object' && !Array.isArray(obj) && obj.format === ENCRYPTED_BACKUP_FORMAT);
  }

  function validateEncryptedEnvelope(obj) {
    var errs = [];
    if (!keysExactly(obj, ['format', 'formatVersion', 'appVersion', 'createdAt', 'mode', 'kdf', 'iterations', 'cipher', 'saltB64', 'ivB64', 'ciphertextB64'], 'encryptedBackup', errs)) {
      return errs;
    }
    if (obj.format !== ENCRYPTED_BACKUP_FORMAT) errs.push('format');
    if (obj.formatVersion !== 1) errs.push('formatVersion');
    if (typeof obj.appVersion !== 'string' || !obj.appVersion) errs.push('appVersion');
    if (obj.mode !== 'practice' && obj.mode !== 'facility') errs.push('mode');
    if (typeof obj.createdAt !== 'string' || !isValidDate(obj.createdAt.slice(0, 10))) errs.push('createdAt');
    if (obj.kdf !== 'PBKDF2-HMAC-SHA256') errs.push('kdf');
    if (!isInt(obj.iterations) || obj.iterations < 10000 || obj.iterations > 2000000) errs.push('iterations');
    if (obj.cipher !== 'AES-256-GCM') errs.push('cipher');
    try { if (b64ToBytes(obj.saltB64).length !== 16) errs.push('saltB64'); } catch (e) { errs.push('saltB64'); }
    try { if (b64ToBytes(obj.ivB64).length !== 12) errs.push('ivB64'); } catch (e) { errs.push('ivB64'); }
    try { if (b64ToBytes(obj.ciphertextB64).length < 20) errs.push('ciphertextB64'); } catch (e) { errs.push('ciphertextB64'); }
    return errs;
  }

  function parseBackup(rawText) {
    if (!rawText || !String(rawText).trim()) return { ok: false, errors: ['bk_err_empty'], details: ['empty'] };
    if (utf8(String(rawText)).length > MAX_BACKUP_BYTES) return { ok: false, errors: ['bk_err_too_large'], details: ['too_large'] };
    var obj;
    try { obj = JSON.parse(rawText); } catch (e) { return { ok: false, errors: ['bk_err_not_json'], details: ['not_json'] }; }
    if (isEncryptedEnvelope(obj)) {
      var envErrs = validateEncryptedEnvelope(obj);
      if (envErrs.length) return { ok: false, errors: ['bk_err_not_backup'], details: envErrs };
      return {
        ok: false,
        encrypted: true,
        envelope: obj,
        errors: ['bk_needs_passphrase'],
        details: ['encrypted_aes_256_gcm']
      };
    }
    var topErrs = [];
    if (!keysExactly(obj, ['format', 'formatVersion', 'appVersion', 'createdAt', 'mode', 'checksum', 'data'], 'backup', topErrs)) {
      return { ok: false, errors: ['bk_err_not_backup'], details: topErrs };
    }
    if (obj.format !== BACKUP_FORMAT) return { ok: false, errors: ['bk_err_not_backup'], details: ['format_mismatch'] };
    if (!isInt(obj.formatVersion) || obj.formatVersion > 1) return { ok: false, errors: ['bk_err_newer_version'], details: ['newer_version'] };
    if (obj.formatVersion < 1) return { ok: false, errors: ['bk_err_not_backup'], details: ['old_version'] };
    if (obj.mode !== 'practice' && obj.mode !== 'facility') return { ok: false, errors: ['bk_err_bad_mode'], details: ['bad_mode'] };
    if (typeof obj.createdAt !== 'string' || !isValidDate(obj.createdAt.slice(0, 10))) return { ok: false, errors: ['bk_err_bad_date'], details: ['bad_date'] };
    if (typeof obj.appVersion !== 'string' || !obj.appVersion) return { ok: false, errors: ['bk_err_no_data'], details: ['appVersion'] };
    if (crc32(JSON.stringify(obj.data)) !== obj.checksum) return { ok: false, errors: ['bk_err_checksum'], details: ['checksum'] };
    var dataErrs = validateData(obj.data);
    if (dataErrs.length) return { ok: false, errors: ['bk_err_no_data'], details: dataErrs };
    var normalizedData = upgradeDataIfNeeded(obj.data);
    var outBackup = clone(obj);
    outBackup.data = normalizedData;
    return {
      ok: true,
      encrypted: false,
      backup: outBackup,
      summary: {
        mode: obj.mode,
        createdAt: obj.createdAt.slice(0, 16).replace('T', ' '),
        track: normalizedData.settings.activeTrack,
        reviewed: normalizedData.progress.reviewedModules.length,
        answered: Object.keys(normalizedData.progress.quizAnswers).length,
        correct: Object.keys(normalizedData.progress.quizAnswers).filter(function (k) { return normalizedData.progress.quizAnswers[k].correct; }).length,
        notes: normalizedData.notes.length
      }
    };
  }

  /* ==========================================================================
     Web Crypto Passphrase Encryption (PBKDF2-HMAC-SHA256 + AES-256-GCM)
     Empirically tested under file:// in headless Firefox (Linux) and Node 18+ WebCrypto.
     ========================================================================== */
  function getWebCrypto() {
    if (typeof crypto !== 'undefined' && crypto && crypto.subtle && typeof crypto.getRandomValues === 'function') return crypto;
    if (root && root.crypto && root.crypto.subtle && typeof root.crypto.getRandomValues === 'function') return root.crypto;
    return null;
  }

  function hasWebCryptoSupport() {
    return getWebCrypto() !== null;
  }

  function deriveAesGcmKey(wc, passphrase, saltBytes, iterations) {
    var passBytes = utf8(String(passphrase));
    return wc.subtle.importKey('raw', passBytes, 'PBKDF2', false, ['deriveKey']).then(function (keyMat) {
      return wc.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations: iterations, hash: 'SHA-256' },
        keyMat,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    });
  }

  function encryptBackupWithPassphrase(backupObj, passphrase, customIterations) {
    var wc = getWebCrypto();
    if (!wc) return Promise.reject(new Error('err_no_webcrypto'));
    var pass = String(passphrase || '');
    if (pass.length < 8 || pass.length > 200) return Promise.reject(new Error('err_passphrase_len'));
    var iters = (isInt(customIterations) && customIterations >= 10000) ? customIterations : PBKDF2_ITERATIONS;
    var salt = wc.getRandomValues(new Uint8Array(16));
    var iv = wc.getRandomValues(new Uint8Array(12));
    var plainBytes = utf8(JSON.stringify(backupObj));
    var aad = utf8(ENCRYPTED_BACKUP_FORMAT + '|v1|' + backupObj.mode);
    return deriveAesGcmKey(wc, pass, salt, iters).then(function (key) {
      return wc.subtle.encrypt({ name: 'AES-GCM', iv: iv, additionalData: aad }, key, plainBytes);
    }).then(function (cipherBuf) {
      return {
        format: ENCRYPTED_BACKUP_FORMAT,
        formatVersion: 1,
        appVersion: APP_VERSION,
        createdAt: backupObj.createdAt || new Date().toISOString(),
        mode: backupObj.mode,
        kdf: 'PBKDF2-HMAC-SHA256',
        iterations: iters,
        cipher: 'AES-256-GCM',
        saltB64: bytesToB64(salt),
        ivB64: bytesToB64(iv),
        ciphertextB64: bytesToB64(new Uint8Array(cipherBuf))
      };
    });
  }

  function decryptBackupWithPassphrase(rawOrObj, passphrase) {
    var wc = getWebCrypto();
    if (!wc) return Promise.reject(new Error('err_no_webcrypto'));
    var env, salt, iv, ct;
    try {
      env = typeof rawOrObj === 'string' ? JSON.parse(rawOrObj) : rawOrObj;
    } catch (e) {
      return Promise.reject(new Error('bk_err_not_json'));
    }
    var envErrs = validateEncryptedEnvelope(env);
    if (envErrs.length) return Promise.reject(new Error('bk_err_not_backup'));
    try {
      salt = b64ToBytes(env.saltB64);
      iv = b64ToBytes(env.ivB64);
      ct = b64ToBytes(env.ciphertextB64);
    } catch (e2) {
      return Promise.reject(new Error('bk_err_not_backup'));
    }
    var aad = utf8(ENCRYPTED_BACKUP_FORMAT + '|v1|' + env.mode);
    return deriveAesGcmKey(wc, String(passphrase || ''), salt, env.iterations).then(function (key) {
      return wc.subtle.decrypt({ name: 'AES-GCM', iv: iv, additionalData: aad }, key, ct);
    }).then(function (plainBuf) {
      var plainText = utf8Decode(new Uint8Array(plainBuf));
      var parsed = parseBackup(plainText);
      if (!parsed.ok) throw new Error(parsed.errors[0] || 'bk_err_no_data');
      parsed.wasEncrypted = true;
      return parsed;
    }, function () {
      throw new Error('bk_err_bad_passphrase');
    });
  }

  /* Optional App-Level Browser Storage Encryption (AES-256-GCM at rest) */
  function encryptLocalStore(dataObj, mode, passphrase, customIterations) {
    var bk = makeBackup(dataObj, mode, new Date().toISOString());
    return encryptBackupWithPassphrase(bk, passphrase, customIterations).then(function (env) {
      env.storeFormat = LOCKED_STORE_FORMAT;
      return env;
    });
  }

  function decryptLocalStore(lockedEnv, passphrase) {
    var copy = clone(lockedEnv);
    delete copy.storeFormat;
    return decryptBackupWithPassphrase(copy, passphrase).then(function (parsed) {
      return parsed.backup.data;
    });
  }

  /* ==========================================================================
     Hardened Formula-Injection Guard & CSV / DHIS2 Reporting Bridge
     ========================================================================== */
  function csvSafeCell(val) {
    if (typeof val === 'number' && isFinite(val)) return String(val);
    var s = String(val === null || val === undefined ? '' : val);
    // Guard leading =, +, -, @, |, tab, CR, LF — even after leading whitespace/control chars
    if (/^[\s\u0000-\u001f]*[=+\-@|]/.test(s) || /^[\t\r\n]/.test(s)) {
      s = "'" + s;
    }
    if (/[",\r\n]/.test(s)) {
      s = '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function toCSV(rows) {
    return rows.map(function (r) { return r.map(csvSafeCell).join(','); }).join('\r\n') + '\r\n';
  }

  function trainingSummaryCSV(data, questions) {
    var sc = scoreQuiz(data.progress.quizAnswers, questions, data.settings.activeTrack, data.settings.passThreshold, 'full');
    var acc = sc.answered > 0 ? ((100 * sc.correct) / sc.answered).toFixed(1) : '';
    return toCSV([
      ['track', 'sessions', 'modules_reviewed', 'questions_answered', 'questions_correct', 'accuracy_percent'],
      [data.settings.activeTrack, (data.meta.sessionsLogged || 0), data.progress.reviewedModules.length, sc.answered, sc.correct, acc]
    ]);
  }

  /* DHIS2 DataValueSet JSON & CSV Export (Zero-PHI Aggregate Indicators) */
  function defaultDhis2Period(todayStr) {
    var d = String(todayStr || isoDate(new Date()));
    if (/^\d{4}-\d{2}/.test(d)) return d.slice(0, 4) + d.slice(5, 7);
    return '202611';
  }

  function buildDhis2Payload(data, questions, opts) {
    var o = opts || {};
    var dhCfg = (data.settings && data.settings.dhis2) || defaultDhis2Settings();
    var orgUnit = String(o.orgUnit || dhCfg.orgUnit || 'FACILITY_OU_UID').trim();
    var dataSet = String(o.dataSet || dhCfg.dataSet || 'IPC_TRN_DATASET').trim();
    var completeDate = String(o.completeDate || isoDate(new Date())).slice(0, 10);
    var period = String(o.period || dhCfg.period || defaultDhis2Period(completeDate)).trim();
    var defaultCoc = String(o.categoryOptionCombo || '').trim();

    if (!DHIS2_CODE_RE.test(orgUnit) || !orgUnit) return { ok: false, error: 'err_dhis2_orgunit' };
    if (!DHIS2_CODE_RE.test(dataSet) || !dataSet) return { ok: false, error: 'err_dhis2_dataset' };
    if (!DHIS2_PERIOD_RE.test(period)) return { ok: false, error: 'err_dhis2_period' };
    if (!isValidDate(completeDate)) return { ok: false, error: 'err_dhis2_date' };

    var sc = scoreQuiz(data.progress.quizAnswers, questions, data.settings.activeTrack, data.settings.passThreshold, 'full');
    var sessions = (data.meta.sessionsLogged || 0);
    var modsRev = data.progress.reviewedModules.length;
    var accStr = sc.answered > 0 ? ((100 * sc.correct) / sc.answered).toFixed(1) : '0.0';
    var passVal = sc.passed ? '1' : '0';
    var commentTag = 'track:' + data.settings.activeTrack;

    var elements = [
      { dataElement: 'IPC_TRN_SESSIONS', value: String(sessions) },
      { dataElement: 'IPC_TRN_MODULES_REV', value: String(modsRev) },
      { dataElement: 'IPC_TRN_QUIZ_ANS', value: String(sc.answered) },
      { dataElement: 'IPC_TRN_QUIZ_CORR', value: String(sc.correct) },
      { dataElement: 'IPC_TRN_QUIZ_PCT', value: accStr },
      { dataElement: 'IPC_TRN_PASS_FLAG', value: passVal }
    ];

    var jsonPayload = {
      dataSet: dataSet,
      completeDate: completeDate,
      period: period,
      orgUnit: orgUnit,
      dataValues: elements.map(function (el) {
        var dv = {
          dataElement: el.dataElement,
          value: el.value,
          comment: commentTag
        };
        if (defaultCoc) dv.categoryOptionCombo = defaultCoc;
        return dv;
      })
    };
    if (defaultCoc) jsonPayload.attributeOptionCombo = defaultCoc;

    // Official DHIS2 Flat CSV Import columns:
    // dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup
    var csvRows = [
      ['dataelement', 'period', 'orgunit', 'categoryoptioncombo', 'attributeoptioncombo', 'value', 'storedby', 'lastupdated', 'comment', 'followup']
    ];
    elements.forEach(function (el) {
      csvRows.push([el.dataElement, period, orgUnit, defaultCoc, defaultCoc, el.value, 'ipc_toolkit_offline', completeDate, commentTag, 'false']);
    });

    return {
      ok: true,
      json: jsonPayload,
      csv: toCSV(csvRows)
    };
  }

  function newId(data, prefix) {
    var id = (prefix || 'n') + data.meta.nextId;
    data.meta.nextId += 1;
    return id;
  }

  root.IPCTrainCore = {
    APP_VERSION: APP_VERSION,
    MAX_BACKUP_BYTES: MAX_BACKUP_BYTES,
    SCHEMA_VERSION: SCHEMA_VERSION,
    BACKUP_FORMAT: BACKUP_FORMAT,
    ENCRYPTED_BACKUP_FORMAT: ENCRYPTED_BACKUP_FORMAT,
    LOCKED_STORE_FORMAT: LOCKED_STORE_FORMAT,
    PBKDF2_ITERATIONS: PBKDF2_ITERATIONS,
    TRACK_IDS: TRACK_IDS,
    isoDate: isoDate,
    parseDate: parseDate,
    isValidDate: isValidDate,
    crc32: crc32,
    bytesToB64: bytesToB64,
    b64ToBytes: b64ToBytes,
    fmtPct: fmtPct,
    calcChlorineDilution: calcChlorineDilution,
    calcWhoAbhrBatch: calcWhoAbhrBatch,
    calcAbhrConsumption: calcAbhrConsumption,
    recommendPPE: recommendPPE,
    calcAirClearance: calcAirClearance,
    calcIcraPrecautions: calcIcraPrecautions,
    evaluateExposurePep: evaluateExposurePep,
    calcEpiMetrics: calcEpiMetrics,
    scoreIpcafMini: scoreIpcafMini,
    scoreBundleAudit: scoreBundleAudit,
    modulesForDepth: modulesForDepth,
    filterPrecautions: filterPrecautions,
    filterDevices: filterDevices,
    filterWasteItems: filterWasteItems,
    searchKnowledge: searchKnowledge,
    questionsForTrack: questionsForTrack,
    sampleQuestions: sampleQuestions,
    scoreQuiz: scoreQuiz,
    backupAgeStatus: backupAgeStatus,
    defaultDhis2Settings: defaultDhis2Settings,
    emptyData: emptyData,
    demoData: demoData,
    upgradeDataIfNeeded: upgradeDataIfNeeded,
    validateData: validateData,
    makeBackup: makeBackup,
    backupFileName: backupFileName,
    isEncryptedEnvelope: isEncryptedEnvelope,
    validateEncryptedEnvelope: validateEncryptedEnvelope,
    parseBackup: parseBackup,
    hasWebCryptoSupport: hasWebCryptoSupport,
    encryptBackupWithPassphrase: encryptBackupWithPassphrase,
    decryptBackupWithPassphrase: decryptBackupWithPassphrase,
    encryptLocalStore: encryptLocalStore,
    decryptLocalStore: decryptLocalStore,
    csvSafeCell: csvSafeCell,
    toCSV: toCSV,
    trainingSummaryCSV: trainingSummaryCSV,
    defaultDhis2Period: defaultDhis2Period,
    buildDhis2Payload: buildDhis2Payload,
    newId: newId
  };
})(typeof window !== 'undefined' ? window : globalThis);
