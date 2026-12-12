/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   Offline IPC Training & Knowledge Toolkit — v2.0.0 Extended Specialty Modules
   Modules 16 to 30 (m16..m30) — Synthesized Original Clinical Guidance
   Evidence base: Public WHO, CDC/HICPAC, APIC, SHEA/IDSA/APIC, and
   public FDA/NIOSH/ASTM/AAMI/ISO/USP regulatory summaries (E-01..E-75).
   ========================================================================== */

MODULES.push(
  {
    id: 'm16', num: 16, tier: 'extended',
    title: 'Antimicrobial Stewardship (CDC 7 Core Elements, WHO AWaRe Book & Diagnostic Stewardship)',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-54', 'E-55', 'E-35', 'E-61', 'E-62', 'E-40'],
    summary: 'Structuring hospital Antimicrobial Stewardship Programs (ASPs) around the CDC 7 Core Elements, applying WHO AWaRe (Access, Watch, Reserve) targets, executing prospective audit and IV-to-PO interventions, and preventing unnecessary prescribing through diagnostic stewardship.',
    sections: [
      {
        heading: '1. CDC 7 Core Elements of Hospital Antibiotic Stewardship Programs (2019 Update)',
        body: 'Antimicrobial resistance (AMR) and healthcare-associated Clostridioides difficile thrive when broad-spectrum antimicrobials are prescribed without structured oversight. IPC and Antimicrobial Stewardship Programs (ASPs) operate as interdependent pillars across seven CDC Core Elements: [E-35, E-55]',
        bullets: [
          '1. Hospital Leadership Commitment: Dedicate protected human, financial, and information-technology resources so stewardship leads have scheduled time for daily clinical review. [E-55]',
          '2. Accountability: Appoint a single clinician leader or physician-pharmacist co-leaders formally responsible for program outcomes and executive reporting. [E-55]',
          '3. Pharmacy Expertise (Upgraded in 2019 from "Drug Expertise"): Empower a clinical pharmacist—ideally infectious-diseases trained—to co-lead daily formulary, dosing, and audit operations. [E-55]',
          '4. Action: Implement high-priority interventions led by Prospective Audit and Feedback (PAF) and/or Preauthorization, supported by facility-specific treatment guidelines. [E-55]',
          '5. Tracking, 6. Reporting & 7. Education: Monitor Days of Therapy (DOT), Standardized Antimicrobial Administration Ratios (SAAR), guideline adherence, and C. difficile trends, then share unit-level feedback with prescribers and nurses via case-based coaching rather than passive lectures alone. [E-35, E-55]'
        ]
      },
      {
        heading: '2. WHO AWaRe Classification (2022 Book) & 2030 Global Access Targets',
        body: 'The WHO AWaRe Antibiotic Book organizes systemic antibiotics into three stewardship tiers paired with syndrome-specific guidance, emphasizing that many mild respiratory and self-limiting conditions require zero antibiotics: [E-54]',
        bullets: [
          'ACCESS Group (Target >=60% country-level under WHO GPW13; raised to >=70% global human antibiotic use by 2030 at the 2024 UNGA AMR Declaration): Narrow-spectrum first- and second-choice agents with high clinical efficacy against common pathogens and lower resistance selection (e.g., amoxicillin, amoxicillin-clavulanate, cefazolin, cloxacillin, nitrofurantoin, trimethoprim-sulfamethoxazole, gentamicin, metronidazole). Must remain affordable and reliably stocked everywhere. [E-54]',
          'WATCH Group (Priority Stewardship Targets): Broader-spectrum classes carrying substantially higher resistance and C. difficile selection risk (e.g., fluoroquinolones such as ciprofloxacin/levofloxacin, 3rd-generation cephalosporins such as ceftriaxone/cefotaxime, macrolides, piperacillin-tazobactam, carbapenems, and vancomycin). Prioritize Watch agents for PAF, time-outs, and de-escalation. [E-54]',
          'RESERVE Group ("Last-Resort" Salvage Agents): Protected strictly for confirmed or high-probability life-threatening multidrug-resistant infections (e.g., colistin, polymyxin B, linezolid, daptomycin, ceftazidime-avibactam, meropenem-vaborbactam, cefiderocol, tigecycline), requiring ID/ASP preauthorization and close toxicity/susceptibility monitoring. [E-54]'
        ]
      },
      {
        heading: '3. High-Yield Bedside Actions: PAF, De-Escalation, IV-to-PO Switch & Shortest Effective Duration',
        body: 'Daily pharmacy and clinical rounds translate stewardship frameworks into safer patient care without compromising sepsis survival: [E-35, E-55]',
        bullets: [
          'Prospective Audit and Feedback (PAF) vs. Preauthorization: Preauthorization restricts Reserve/selected Watch agents before the first dose is dispensed (preventing unnecessary initiation), whereas PAF reviews ongoing broad-spectrum therapy at 48–72 hours once microbiology cultures, imaging, and clinical trajectory clarify the diagnosis. [E-55]',
          'Pharmacy-Driven IV-to-PO Conversion: Transition hemodynamically stable patients with functional enteral absorption from intravenous to highly bioavailable oral equivalents (e.g., fluoroquinolones, linezolid, metronidazole, fluconazole/voriconazole, doxycycline, TMP-SMX), immediately eliminating intravascular catheter dwell days and CLABSI risk. [E-31, E-55]',
          'Dose Optimization & Duration Caps: Apply extended-infusion beta-lactams, weight/renal-adjusted vancomycin AUC monitoring, immediate cessation of surgical prophylaxis upon skin closure in the OR, and evidence-based short courses (e.g., 5 days for uncomplicated community-acquired pneumonia or cellulitis showing clinical response). [E-33, E-54, E-55]'
        ]
      },
      {
        heading: '4. Diagnostic Stewardship: Stopping Asymptomatic Bacteriuria & Fever "Pan-Culturing"',
        body: 'Inappropriate specimen collection generates false-positive colonization results that trigger reflex broad-spectrum Watch/Reserve prescribing and mask true infection sources: [E-61, E-62]',
        bullets: [
          'Urine Culture Stewardship (CAUTI & ASB Prevention): Never screen for or treat asymptomatic bacteriuria (ASB) except in pregnant patients or prior to invasive urologic procedures expected to cause mucosal bleeding. Foul-smelling or cloudy urine alone without dysuria, flank pain, or sepsis is NOT an indication for culturing or antibiotics. [E-61]',
          'Eliminate ICU "Pan-Culturing" of Fever: In catheterized ICU patients with new fever, evaluate pulmonary, vascular line, abdominal, and surgical sources clinically rather than automatically ordering reflex urine, sputum, and catheter-tip cultures when localized urinary symptoms are absent. Never culture removed Foley catheter tips or superficial chronic wound swabs lacking purulence/cellulitis. [E-61]',
          'C. difficile Pre-Analytic Gatekeeping & Zero-PHI Audits: Configure laboratory rejection rules so stool C. difficile testing runs ONLY on patients with >=3 unformed stools within 24 hours and no laxative exposure in the prior 48 hours. Record stewardship audit tallies strictly without patient names or MRNs in offline tools. [E-40, E-62]'
        ]
      }
    ],
    table: {
      headers: ['WHO AWaRe / Stewardship Pillar', 'Representative Agents or Workflow', 'Benchmark / Operational Rule'],
      rows: [
        ['Access Antibiotics [E-54]', 'Amoxicillin, cefazolin, nitrofurantoin, gentamicin, metronidazole', '>=60% national consumption (GPW13) / >=70% global target by 2030 (UNGA)'],
        ['Watch Antibiotics [E-54]', 'Ceftriaxone, fluoroquinolones, piperacillin-tazobactam, carbapenems, vancomycin', 'High AMR & C. diff risk; target for 48–72 h PAF and de-escalation'],
        ['Reserve Antibiotics [E-54]', 'Colistin, linezolid, ceftazidime-avibactam, meropenem-vaborbactam, cefiderocol', 'Last-resort MDR salvage; require ID/ASP preauthorization'],
        ['Urine Diagnostic Stewardship [E-61]', 'Hard-stop clinical indication prompts; conditional urinalysis-to-culture reflex', 'Do NOT treat asymptomatic bacteriuria (except pregnancy / mucosal urology)'],
        ['C. difficile Stool Gatekeeping [E-62]', 'Reject formed stools & patients given laxatives within 48 hours', 'Test only >=3 unexplained unformed stools in 24 h; zero test-of-cure']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 16A. Measuring Consumption: Days of Therapy (DOT), DDD & NHSN SAAR Math',
        body: 'Stewardship teams track antimicrobial exposure using standardized denominators to evaluate interventions objectively across wards and over time: [E-50, E-55]',
        bullets: [
          'Days of Therapy (DOT per 1,000 Days Present — CDC/NHSN Preferred Hospital Metric): Any calendar day on which a patient receives at least one dose of a specific antibiotic counts as 1 DOT for that agent. If a patient receives IV ceftriaxone plus IV metronidazole on Tuesday, that equals 2 total antibiotic DOTs (1 + 1), unaffected by pediatric weight dosing or renal dose reductions. [E-55]',
          'Defined Daily Dose (DDD per 100 Bed-Days — WHO ATC/DDD Metric): Divides total grams dispensed/administered by the adult reference maintenance dose (e.g., 2 g for ceftriaxone). Useful when pharmacy dispensing totals exist without patient-level eMAR records, though DDD underestimates pediatric and renal-impairment usage. [E-54, E-55]',
          'Standardized Antimicrobial Administration Ratio (SAAR): Calculated as Observed Antimicrobial Days divided by Predicted Antimicrobial Days (risk-adjusted by unit type, facility bed size, and teaching status). A SAAR of 1.0 matches predicted peer use; SAAR > 1.0 indicates higher-than-predicted prescribing warranting targeted PAF; SAAR < 1.0 indicates lower-than-predicted use. [E-50, E-55]'
        ]
      },
      {
        heading: 'Extended 16B. Cumulative Antibiogram Construction & Rapid Blood Culture Handshakes',
        body: 'Microbiology laboratories amplify stewardship impact when susceptibility data and rapid molecular diagnostics reach bedside teams immediately: [E-35, E-52, E-55]',
        bullets: [
          'Annual Cumulative Antibiograms: Compile at least annually using ONLY the first diagnostic isolate per patient per species per analysis period (excluding surveillance/screening swabs) and report percent susceptible only for species with >=30 isolates to avoid misleading small-denominator swings. Stratify ICU vs. non-ICU or urine vs. non-urine isolates where resistance diverges. [E-05, E-55]',
          'Rapid Diagnostic + Pharmacist "Handshake" Stewardship: Rapid multiplex blood culture PCR or MALDI-TOF identification (detecting mecA, vanA/B, CTX-M, KPC, NDM) changes clinical outcomes ONLY when paired with real-time ASP pharmacist/clinician notification to escalate therapy for ESBL/CP-CRE immediately or narrow vancomycin/piperacillin-tazobactam to cefazolin/oxacillin for MSSA within hours. [E-53, E-55]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Metric / Intervention', 'Formula or Trigger Criterion', 'Clinical Advantages & Caveats'],
      rows: [
        ['Days of Therapy (DOT) Rate [E-55]', '(Agent-days administered / Days present) x 1,000', 'Accurate in pediatrics & renal failure; requires electronic/chart MAR'],
        ['WHO Defined Daily Dose (DDD) [E-54]', '(Total grams used / WHO adult DDD) / 100 bed-days', 'Works from aggregate pharmacy stock; skewed by renal/pediatric dosing'],
        ['NHSN SAAR [E-50, E-55]', 'Observed Antimicrobial Days / Predicted Days', 'SAAR > 1.0 flags excess broad-spectrum Watch/Reserve consumption'],
        ['Surgical Prophylaxis Cutoff [E-33]', 'Administer <=60 min pre-incision (<=120 min vancomycin/FQ); STOP at closure', 'Extending post-op prophylaxis fails to cut SSI and drives AKI & C. diff'],
        ['IV-to-PO Bioavailable Switch [E-55]', 'Afebrile/improving >=24 h + intact GI tract + >80–90% PO bioavailability', 'Cuts line-days (CLABSI), nursing prep time, and drug cost simultaneously']
      ]
    },
    literatureNotes: [
      'WHO AWaRe Antibiotic Book (2022) & UNGA 2024: Prioritize Access antibiotics (>=60% GPW13 / >=70% global target by 2030), restrict Watch agents, and protect Reserve salvage drugs [E-54].',
      'CDC Hospital Antibiotic Stewardship Core Elements (2019): Anchor ASPs on Leadership, Accountability, Pharmacy Expertise, Action (PAF/preauthorization), Tracking (DOT/SAAR), Reporting, and Education [E-55].',
      'SHEA/IDSA/APIC CAUTI & C. difficile Compendia (2023): Enforce urine and stool diagnostic stewardship to stop treating asymptomatic bacteriuria and C. diff colonization [E-61, E-62].',
      'APIC / SHEA Joint Stewardship Statement: Integrate IPC surveillance and ASP interventions to jointly curb MDROs and healthcare-onset C. difficile [E-35].'
    ],
    sopChecklist: [
      'Appoint formal Physician and Pharmacist ASP co-leaders with executive support and quarterly reporting to the IPC Committee. [E-35, E-55]',
      'Classify the hospital formulary by WHO AWaRe tiers and audit quarterly Access-to-Watch consumption ratios alongside unit DOT/1,000 days present. [E-54, E-55]',
      'Embed EHR/requisition clinical indications for all antibiotics and enforce automatic stops on post-closure surgical prophylaxis. [E-33, E-55]',
      'Implement pre-analytic lab criteria rejecting formed stool C. difficile tests and requiring documented urinary symptoms before culturing catheterized urine. [E-61, E-62]'
    ],
    pitfalls: [
      'Pitfall: Sending "routine" urine cultures for cloudy or malodorous urine in asymptomatic catheterized patients, driving unnecessary Watch antibiotics and C. difficile colitis. [E-61, E-62]',
      'Pitfall: Continuing IV surgical antibiotic prophylaxis for 24–72 hours after skin closure while surgical drains remain in place. [E-33, E-55]',
      'Pitfall: Releasing rapid blood culture molecular resistance markers to the chart passively without real-time pharmacist/ASP clinical action. [E-55]'
    ]
  },
  {
    id: 'm17', num: 17, tier: 'extended',
    title: 'Multidrug-Resistant Organisms (MRSA, VRE, ESBL, CRE, CRAB, CRPsA) & Decolonization',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-52', 'E-53', 'E-62', 'E-12', 'E-34', 'E-38'],
    summary: 'Evidence-based containment of Gram-positive and carbapenem-resistant Gram-negative MDROs using the WHO 8 Core CRE/CRAB/CRPsA recommendations, CP-CRE vs. non-CP-CRE active screening, sink-drain biofilm engineering, and ICU CHG plus nasal decolonization.',
    sections: [
      {
        heading: '1. Clinical Priority MDROs & Environmental Reservoirs',
        body: 'Multidrug-resistant organisms colonize far more hospitalized patients silently (the "submerged iceberg") than clinical cultures alone detect, spreading via healthcare personnel hands, shared mobile equipment, and dry or wet environmental niches: [E-12, E-34, E-52]',
        bullets: [
          'MRSA & VRE (Gram-Positive Cocci): Methicillin-resistant Staphylococcus aureus (mecA/mecC PBP2a, colonizing anterior nares, throat, groin, wounds, and vascular devices) and vancomycin-resistant Enterococcus faecium/faecalis (vanA/vanB, heavily contaminating bedrails, call bells, commodes, and blood pressure cuffs via fecal shedding). [E-12, E-62]',
          'ESBL-Producing Enterobacterales & CRE: Extended-spectrum beta-lactamases (e.g., CTX-M) hydrolyze penicillins and 3rd-generation cephalosporins; Carbapenem-Resistant Enterobacterales (Klebsiella pneumoniae, E. coli, Enterobacter cloacae complex) add carbapenem resistance with invasive bloodstream mortality frequently exceeding 30%–50%. [E-52, E-53]',
          'CRAB & CRPsA (Non-Fermenting Gram-Negative Bacilli): Carbapenem-resistant Acinetobacter baumannii (CRAB) survives desiccation for weeks on dry ICU bedframes, ventilator touchscreens, and supply carts, whereas carbapenem-resistant Pseudomonas aeruginosa (CRPsA) thrives inside moist sink P-traps, aerators, and respiratory equipment. [E-38, E-52]'
        ]
      },
      {
        heading: '2. WHO 2017 Eight Core Recommendations for CRE, CRAB & CRPsA Prevention and Control',
        body: 'WHO global guidelines establish eight synergistic recommendations to halt carbapenem-resistant Enterobacterales, A. baumannii, and P. aeruginosa transmission in acute-care hospitals: [E-52]',
        bullets: [
          '(1) Multimodal IPC Strategies & (2) Hand Hygiene Compliance: Combine at least three multimodal elements (supplies, education, monitoring/feedback, reminders, safety culture) with rigorous WHO 5 Moments adherence. [E-01, E-05, E-52]',
          '(3) Active Surveillance Cultures: Screen high-risk admissions and exposed ward/ICU contacts for asymptomatic CRE colonization (rectal/perirectal swabs or stool), guided by local epidemiology and recent healthcare exposure. [E-52, E-53]',
          '(4) Contact Precautions & (5) Single-Room Isolation / Same-Organism Cohorting: Require gown and gloves upon room entry; place colonized or infected patients in single rooms whenever available, or cohort ONLY patients carrying the exact same organism/mechanism with dedicated nursing staff and dedicated noncritical equipment. [E-12, E-52]',
          '(6) Environmental Cleaning, (7) Targeted Environmental Cultures & (8) Audit/Feedback: Enforce daily and terminal high-touch cleaning (using e.g. 1,000 ppm sodium hypochlorite during outbreaks), collect environmental cultures (such as sink drains) ONLY when epidemiologically indicated during ongoing transmission—not routinely—and feed compliance/colonization trends back to leadership and frontline staff. [E-22, E-52]'
        ]
      },
      {
        heading: '3. CP-CRE (KPC, NDM, VIM, OXA-48) vs. Non-CP-CRE & CDC Admission/Ring Screening',
        body: 'Distinguishing carbapenemase-producing CRE (CP-CRE) from non-carbapenemase CRE is an urgent IPC priority because plasmid-encoded carbapenemases jump horizontally across bacterial species and patients: [E-52, E-53]',
        bullets: [
          'CP-CRE vs. Non-CP-CRE Biology: Non-CP-CRE typically arise from chromosomal outer-membrane porin loss combined with AmpC or ESBL hyperproduction (clonal spread), whereas CP-CRE harbor mobile transposon/plasmid genes—most commonly KPC (Class A), metallo-beta-lactamases NDM, VIM, and IMP (Class B, rapidly surging globally and intrinsically resistant to avibactam/relebactam/vaborbactam), and OXA-48-like enzymes (Class D). [E-52, E-53]',
          'Pre-Emptive Isolation & International Healthcare Screening (<6 Months): Place patients on pre-emptive Contact Precautions and collect rectal/perirectal CP-CRE screening swabs immediately on admission if they were hospitalized overnight or underwent invasive medical procedures (e.g., surgery, chronic hemodialysis) outside the country—or in known high-prevalence LTACH/ventilator facilities—within the prior 6 months. [E-53]',
          'Rapid Lab Alerts, Ring Screening & Inter-Facility Transfer Handoff: Even a single unrecognized CP-CRE case in a non-endemic unit triggers Contact Precautions, retrospective/prospective contact tracing ("ring" or unit-wide point-prevalence rectal screening repeated weekly until transmission stops), permanent EHR readmission flagging, and mandatory written/verbal MDRO communication during inter-facility transfers. [E-53]'
        ]
      },
      {
        heading: '4. ICU MRSA Decolonization (CHG + Nasal) & Gram-Negative Sink/Drain Reservoir Control',
        body: 'Reducing skin/mucosal bioburden in high-risk patients and re-engineering hospital wastewater splash zones cut invasive MDRO bloodstream infections dramatically: [E-38, E-61, E-62]',
        bullets: [
          'ICU Universal or Targeted Decolonization (2023 SHEA/IDSA/APIC MRSA Compendium): Implement daily chlorhexidine gluconate (CHG) bathing (2% no-rinse CHG cloths or 4% liquid CHG, strictly for patients >2 months of age) paired with 5 days of twice-daily intranasal 2% mupirocin ointment (or nasal iodophor antiseptic where mupirocin resistance is elevated) to prevent ICU MRSA acquisition and all-cause CLABSI. Also apply preoperative S. aureus nasal + CHG decolonization before cardiac and orthopedic implant surgeries. [E-33, E-61, E-62]',
          'Hospital Sink, Drain & Premise Wastewater Control: P-traps harbor dense multi-species CRE, CRPsA, and Stenotrophomonas biofilms that launch contaminated droplets up to 1–2 meters whenever tap water hits the drain strainer directly. Offset faucets so water hits the basin wall rather than the drain opening, install splash guards, keep all IV medication prep and sterile supplies >=1 meter (3 ft) away from sinks, and NEVER discard leftover antibiotics, enteral feeds, or patient body fluids down clinical handwashing sinks. [E-08, E-38, E-52]'
        ]
      }
    ],
    table: {
      headers: ['MDRO / Mechanism', 'Primary Reservoir & Spread', 'Priority IPC & Screening Action'],
      rows: [
        ['MRSA (mecA / mecC) [E-12, E-62]', 'Anterior nares, skin, wounds, vascular hubs', 'Contact Precautions + ICU daily CHG bathing (>2 mo) & 5-day nasal mupirocin/iodophor'],
        ['VRE (vanA / vanB) [E-12, E-34]', 'GI tract; heavy dry-surface & commode shedding', 'Contact Precautions, dedicated thermometer/BP cuff, meticulous terminal cleaning'],
        ['CP-CRE (KPC, NDM, VIM, OXA-48) [E-52, E-53]', 'GI tract & wet sink drains; plasmid transfer', 'Urgent lab alert, single room Contact, rectal screening (<6 mo international care), ring surveys'],
        ['CRAB (Acinetobacter) [E-52]', 'Dry ICU dust, ventilator consoles, pillows/mattresses', 'Strict Contact, cohorting with dedicated staff, 1,000 ppm bleach terminal cleaning, intact mattress covers'],
        ['CRPsA (Pseudomonas) [E-38, E-52]', 'Sink P-traps, aerators, tap water, respiratory gear', 'Contact Precautions, offset drains/splash guards, sterile water ONLY in respiratory care']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 17A. Ambler Carbapenemase Classes & Laboratory Phenotypic/Genotypic Workflow',
        body: 'IPC leads must interpret microbiology carbapenemase reports accurately because enzyme family dictates both epidemiologic urgency and therapeutic options: [E-52, E-53, E-54]',
        bullets: [
          'Ambler Class A Serine Carbapenemases (e.g., KPC, IMI, SME): Hydrolyze penicillins, cephalosporins, aztreonam, and carbapenems; typically inhibited in vitro by novel diazabicyclooctane/boronate inhibitors (avibactam, vaborbactam, relebactam).',
          'Ambler Class B Metallo-Beta-Lactamases (e.g., NDM, VIM, IMP): Require active-site zinc ions; hydrolyze all beta-lactams EXCEPT monobactams (aztreonam, though co-carried ESBLs often require aztreonam + avibactam/ceftazidime-avibactam or cefiderocol) and are NOT inhibited by clavulanate, tazobactam, avibactam, or vaborbactam. NDM-producing CRE is expanding rapidly across healthcare networks.',
          'Ambler Class D Oxacillinases (e.g., OXA-48-like): Weakly hydrolyze carbapenems and may display subtle meropenem/imipenem MICs just near breakpoints, requiring targeted Carba NP, mCIM/eCIM, lateral-flow immunoassay, or multiplex PCR detection so silent ward spread is not missed. [E-53]'
        ]
      },
      {
        heading: 'Extended 17B. Safe Cohorting Rules & Criteria for Discontinuing MDRO Contact Precautions',
        body: 'Improper cohorting cross-infects patients with incompatible resistance genes, while premature de-isolation re-ignites ward outbreaks: [E-12, E-52, E-53]',
        bullets: [
          'Never Cross-Cohort Distinct Carbapenemases: NEVER place a patient carrying KPC-Klebsiella in the same shared room as a patient carrying NDM-Klebsiella or CRAB—mobile plasmids rapidly create dual-carbapenemase pan-resistant strains! Cohort ONLY identical organisms AND identical carbapenemase genotypes when single rooms are exhausted. [E-52, E-53]',
          'Discontinuation Thresholds: Keep patients with CP-CRE (and Candida auris or pan-resistant strains) on Contact Precautions for the entire hospitalization and flag readmissions indefinitely (clearance testing rarely attempted inside 6–12 months). For endemic MRSA or VRE in non-outbreak settings, institutional policy typically requires completion of antimicrobials active against the organism (>=48–72 hours off therapy), absence of draining wounds or copious secretions, and 1 to 3 consecutive negative surveillance cultures collected >=48–72 hours apart. [E-12, E-53, E-62]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Carbapenemase / MDRO Class', 'Ambler Class & Active Site', 'Epidemiologic Alert & Cohorting Rule'],
      rows: [
        ['KPC (Klebsiella pneumoniae carbapenemase)', 'Class A (Serine)', 'Immediate IPC alert; cohort ONLY with confirmed KPC of same species [E-52, E-53]'],
        ['NDM / VIM / IMP', 'Class B (Zinc Metallo-beta-lactamase)', 'High global/travel importation risk (<6 mo); never mix with KPC/OXA-48 [E-53]'],
        ['OXA-48-like', 'Class D (Serine oxacillinase)', 'May exhibit low-level carbapenem MICs; confirm via PCR/immunoassay [E-52, E-53]'],
        ['Non-CP-CRE (Porin + AmpC/ESBL)', 'Chromosomal / ESBL combo', 'Acute-care Contact Precautions; lower horizontal plasmid jump than CP-CRE [E-53]'],
        ['ICU CHG Bathing Contraindication', 'Antiseptic safety boundary', 'Approved for >2 months of age; caution in <28 wk preterm neonates & avoid meninges/eyes [E-61, E-65]']
      ]
    },
    literatureNotes: [
      'WHO CRE, CRAB & CRPsA Guidelines (2017): Enact all 8 core recommendations—multimodal IPC, hand hygiene, active CRE screening, Contact Precautions, single rooms/strict cohorting, cleaning, epidemiologically driven sink cultures only, and audit/feedback [E-52].',
      'CDC CRE Control Guidance (2025 update): Screen rectal/perirectal carriage and isolate pre-emptively on admission for patients hospitalized internationally within 6 months, and conduct ring screening around unrecognized CP-CRE [E-53].',
      'SHEA/IDSA/APIC MRSA Compendium (2023): Pair daily ICU CHG bathing with nasal mupirocin or nasal iodophor to suppress MRSA transmission and bloodstream infections [E-62].',
      'CDC Environmental Infection Control: Keep clean medication prep and vascular supplies outside the >=1 m sink splash zone and never dump nutritional/body fluids into handwashing sinks [E-38].'
    ],
    sopChecklist: [
      'Configure admission triage to flag overnight hospitalization, surgery, or dialysis outside the country within the past 6 months for pre-emptive Contact isolation and rectal CP-CRE screening. [E-53]',
      'Establish immediate phone/electronic critical-result notification from microbiology to IPC whenever KPC, NDM, VIM, IMP, or OXA-48 is detected. [E-53]',
      'Audit ICU skin decolonization compliance (daily 2% CHG cloth technique including neck, axillae, groin, and 6 inches of lines/tubes + 5-day nasal protocol). [E-61, E-62]',
      'Inspect ICU and ward handwashing sinks for splash guards, offset faucet streams, intact mattress vinyl covers (zero tape over cracked foam!), and dedicated single-patient stethoscopes/cuffs. [E-38, E-52]'
    ],
    pitfalls: [
      'Pitfall: Cohorting two "CRE-positive" patients together before confirming whether one carries KPC and the other carries NDM, creating a dual-carbapenemase superbug. [E-52, E-53]',
      'Pitfall: Collecting routine scheduled monthly sink-drain cultures across asymptomatic wards when there is no epidemiologic cluster or actionable remediation plan. [E-52]',
      'Pitfall: Pouring leftover IV fluids, tube feeds, or patient bathwater down clinical handwashing sinks, feeding Gram-negative P-trap biofilms that splash onto clean hands. [E-38, E-52]'
    ]
  },
  {
    id: 'm18', num: 18, tier: 'extended',
    title: 'Enteric Pathogens (C. difficile, Norovirus, Cholera CTCs) & Hospital Food/Enteral Safety',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-62', 'E-12', 'E-07', 'E-58', 'E-73', 'E-24'],
    summary: 'Fecal-oral containment and sporicidal/virucidal disinfection for C. difficile and Norovirus, the three verified chlorine tiers for Cholera Treatment Centers (2%, 0.2%, 0.05%), hospital kitchen thermal rules, ENFit closed enteral hang-times, and the WHO >=70 C powdered infant formula protocol.',
    sections: [
      {
        heading: '1. Clostridioides difficile: Diagnostic Stewardship, Soap & Water, and Sporicidal Cleaning',
        body: 'Dormant Clostridioides difficile endospores survive for months on bedrails, commodes, and rectal thermometers while resisting 60%–95% alcohols and standard quaternary ammonium disinfectants: [E-07, E-12, E-62]',
        bullets: [
          'Pre-Analytic Diagnostic Stewardship (2023 Compendium): Test ONLY patients with unexplained new-onset >=3 unformed (liquid/loose) stools within 24 hours who have NOT received laxatives or stool softeners in the preceding 48 hours. Never test formed stool and NEVER repeat testing as a "test of cure" (toxigenic shedding persists weeks after clinical recovery). [E-62]',
          'Isolation & Handwashing Rule: Initiate pre-emptive Contact Precautions (gown + gloves on entry) in a single room with a dedicated private toilet or dedicated commode as soon as C. difficile is suspected; maintain for the duration of illness (or until discharge during hyperendemic/outbreak periods). Staff MUST wash hands with soap and running water after care/glove removal to physically rinse spores off skin. [E-07, E-12, E-62]',
          'Sporicidal Disinfection (EPA List K / 5,000 ppm Chlorine): Perform daily high-touch and terminal cleaning using an EPA List K sporicidal agent (peracetic acid/hydrogen peroxide or sodium hypochlorite >=5,000 ppm / 0.5% freshly diluted 1:10 from 5% bleach) respecting full wet contact time. Use single-use disposable rectal thermometers only. [E-12, E-24, E-62]'
        ]
      },
      {
        heading: '2. Norovirus & Acute Viral Gastroenteritis Outbreak Containment',
        body: 'Norovirus is a rugged non-enveloped RNA calicivirus with an infectious dose under 20 viral particles, explosive projectile vomiting aerosols, and rapid ward-wide attack rates affecting both patients and healthcare staff: [E-07, E-12]',
        bullets: [
          'Contact Precautions Duration (>=48 Hours Post-Resolution) & Splash PPE: Place symptomatic patients in single rooms (or cohort symptomatic cases with dedicated staff during outbreaks) on Contact Precautions for a MINIMUM of 48 hours after complete resolution of vomiting and diarrhea. Add a medical facemask and eye protection whenever caring for actively vomiting patients or cleaning vomitus/fecal spills. [E-12, E-21]',
          'Hand Hygiene, Hypochlorite Cleaning & Staff Furlough: Prefer soap-and-water handwashing during outbreaks to physically remove non-enveloped virions; clean and disinfect bathrooms and high-touch surfaces thrice daily in outbreaks using 1,000–5,000 ppm sodium hypochlorite (or an EPA List G norovirus-registered disinfectant). Suspend open ward buffets/visitors and restrict symptomatic staff from work until >=48 hours symptom-free. [E-07, E-12, E-24, E-39]'
        ]
      },
      {
        heading: '3. Cholera Treatment Centers (CTCs): Three Verified Chlorine Concentration Tiers',
        body: 'Toxigenic Vibrio cholerae O1/O139 causes rapid lethal dehydration via liters of "rice-water" stool, demanding strict CTC spatial flow, safe oral/IV rehydration water, and three distinct daily-prepared chlorine concentrations stored in labeled, opaque, non-metallic containers: [E-24, E-58]',
        bullets: [
          'Tier 1 — 2% Active Chlorine (20,000 ppm): Used ONLY for direct disinfection of patient stool and vomit collection buckets (place ~100–250 mL of 2% chlorine inside buckets before positioning under cholera cot holes, and disinfect before emptying into dedicated excreta pits) and for hygienic preparation/plugging of cholera corpses. [E-58, E-66]',
          'Tier 2 — 0.2% Active Chlorine (2,000 ppm): Used to clean and disinfect cholera cots, waterproof mattresses, ward floors, latrine slabs, rubber boots at boot-washing stations (note: WHO/GTFCC deprecate standing chlorine footbaths because mud rapidly inactivates free chlorine!), and reusable aprons/utility gloves after removing organic soil (use gentler 0.05% chlorine for pre-laundry cotton linen soaking to avoid fabric degradation). [E-22, E-58]',
          'Tier 3 — 0.05% Active Chlorine (500 ppm — Strict Emergency Hand Fallback ONLY!): Soap and safe running water or >=60% alcohol-based handrub (ABHR) are ALWAYS the primary hand hygiene methods in cholera wards. Use 0.05% chlorinated water ONLY as a temporary emergency hand-rinsing fallback when BOTH soap + safe water AND ABHR are completely unavailable (0.05% chlorine deteriorates rapidly in sunlight/organic load and irritates skin). Routine antibiotic chemoprophylaxis for CTC staff is NOT indicated. [E-24, E-58]'
        ]
      },
      {
        heading: '4. Hospital Kitchen Thermal Safety, ENFit Enteral Feeds & WHO >=70 C Infant Formula Rule',
        body: 'Contaminated hospital diets, open tube-feeding bags, and improperly reconstituted powdered infant formula cause lethal nosocomial Salmonella, Listeria, Bacillus cereus, Klebsiella, and Cronobacter sakazakii outbreaks: [E-73]',
        bullets: [
          'Hospital Kitchen Cold/Hot Holding & Worker Health: Maintain cold foods at <=5 C (41 F) and hot foods at >=60 C (140 F) outside the 5 C–60 C bacterial danger zone; separate raw meats from ready-to-eat items; sanitize dishwashers thermally or chemically; and strictly exclude dietary staff with acute vomiting, diarrhea, jaundice, fever, or purulent hand lesions. [E-39, E-73]',
          'Enteral Tube Feeding (ENFit & Hang-Time Limits): Use ISO 80369-3 ENFit enteral-specific connectors (preventing fatal IV misconnections) with aseptic non-touch spike technique. Sterile, closed, ready-to-hang liquid enteral containers may hang up to 24–48 hours per manufacturer IFU, whereas open decanted liquids, blenderized feeds, or reconstituted powdered enteral feeds MUST be discarded after <=4 hours at room temperature. [E-73]',
          'Powdered Infant Formula (PIF) & Cronobacter sakazakii (>=70 C Rule): Commercial powdered infant formula is NOT a sterile product and can harbor Cronobacter sakazakii, causing fatal neonatal meningitis and necrotizing enterocolitis. Feed preterm, low-birthweight, and immunocompromised infants commercial STERILE ready-to-feed liquid formula whenever available. When PIF must be used, boil safe water and reconstitute the powder while the water is STILL >=70 C (158 F) (e.g., within <=30 min of boiling, never letting it cool below 70 C before mixing!), cool rapidly under cold running water/ice bath to body temperature, feed within 2 hours, discard any leftover feed from the bottle immediately, or refrigerate freshly prepared sealed feeds at <=5 C for <=24 hours. [E-73]'
        ]
      }
    ],
    table: {
      headers: ['Enteric / Nutrition Context', 'Critical Concentration, Temp or Time Limit', 'Mandatory Operational Safeguard'],
      rows: [
        ['C. difficile Testing & Cleaning [E-62]', '>=3 unformed stools/24 h (no laxatives); 5,000 ppm / List K', 'Soap & water handwashing; dedicated toilet/commode; zero test-of-cure'],
        ['Norovirus Outbreak [E-12]', 'Contact >=48 h post-symptom; 1,000–5,000 ppm bleach', 'Add mask + eye shield for active vomiting; exclude ill HCP >=48 h post-recovery'],
        ['Cholera CTC Chlorine Tiers [E-58]', '2% stool/corpses | 0.2% cots/floors/PPE | 0.05% fallback', 'Prepare daily in opaque plastic tubs; 0.05% ONLY if soap/water & ABHR absent'],
        ['Hospital Kitchen & Enteral Hang-Time [E-73]', 'Cold <=5 C, Hot >=60 C | Closed 24–48 h vs Open <=4 h', 'ENFit aseptic spike; never top-off ("marry") old enteral formula bags'],
        ['Powdered Infant Formula (PIF) [E-73]', 'Reconstitute with water >=70 C (158 F) to kill Cronobacter', 'Prefer sterile liquid formula in NICU; cool rapidly & discard leftovers <=2 h']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 18A. Multi-Step C. difficile Laboratory Algorithms (NAAT vs. Free Toxin EIA)',
        body: 'Up to 10%–15% of hospitalized adults receiving antibiotics carry toxigenic C. difficile asymptomatically; standalone nucleic acid amplification testing (NAAT/PCR) detects the toxin gene without proving active toxin production in vivo: [E-62]',
        bullets: [
          'Two-Step / Algorithmic Testing: Pairing glutamate dehydrogenase (GDH) or NAAT screening with a confirmatory free Toxin A/B enzyme immunoassay (EIA) distinguishes true toxin-positive colitis (GDH+/Toxin+ or NAAT+/Toxin+) from likely colonization with an alternate cause of diarrhea (NAAT+/Toxin- when laxatives or tube-feed osmolality were missed). [E-62]',
          'Clinical Correlation & Environmental Verification: If standalone NAAT is used, strict pre-analytic nursing/EHR hard-stops (>=3 unformed stools/24 h, zero laxatives, no C. diff test in prior 7 days) are mandatory. Pair terminal sporicidal room cleaning with UV-reflective fluorescent gel markers on toilet flush handles, bedrails, and call buttons to verify 100% physical wiping before re-occupancy. [E-22, E-62]'
        ]
      },
      {
        heading: 'Extended 18B. Cholera Chlorine Batch Math (5% Liquid Bleach vs. 70% HTH Granules) & CTC Zoning',
        body: 'Field IPC leads must verify chlorine stock strength carefully because mixing 2% vs. 0.2% vs. 0.05% incorrectly either burns skin/corrodes equipment or fails to kill V. cholerae in organic stool: [E-24, E-58]',
        bullets: [
          'From 5% Liquid Sodium Hypochlorite (50,000 ppm stock): For 10 L of 2% (20,000 ppm) stool/corpse solution -> mix 4 L of 5% bleach + 6 L cool water (2:5 total). For 10 L of 0.2% (2,000 ppm) floor/cot solution -> mix 400 mL of 5% bleach + 9,600 mL water (1:25). For 10 L of 0.05% (500 ppm) emergency solution -> mix 100 mL of 5% bleach + 9,900 mL water (1:100). [E-24, E-58]',
          'From 70% Calcium Hypochlorite (HTH Dry Granules): Grams of 70% HTH per Liter = (% target / 70) x 1,000 -> ~30 g/L (~3 tablespoons/L) for 2%; ~3 g/L (~1 level teaspoon/10 L proportional) for 0.2% (30 g in 10 L); and ~0.7 g/L (7 g in 10 L) for 0.05%. Always dissolve HTH in plastic buckets with ventilation, wear heavy gloves/apron/goggles, let chalky sediment settle, decant clear supernatant, and NEVER seal tightly or mix with acids, detergents containing ammonia, or organic matter (explosive/toxic chlorine gas hazard!). [E-24, E-58]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Cholera CTC Chlorine Tier', 'Target ppm (% Cl)', 'Recipe per 10 Liters (from 5% Liquid Bleach)', 'Recipe per 10 Liters (from 70% HTH Powder)'],
      rows: [
        ['Stool/Vomit Buckets & Corpses [E-58]', '20,000 ppm (2.0%)', '4,000 mL bleach + 6,000 mL water', '~286–300 g HTH in 10 L cool water'],
        ['Cots, Floors, Latrines, Boots & PPE [E-58]', '2,000 ppm (0.2%)', '400 mL bleach + 9,600 mL water', '~29–30 g HTH in 10 L cool water'],
        ['Routine Hospital Surfaces (Non-CTC) [E-24]', '1,000 ppm (0.1%)', '200 mL bleach + 9,800 mL water', '~14.3–15 g HTH in 10 L cool water'],
        ['Emergency Hand Fallback ONLY [E-58]', '500 ppm (0.05%)', '100 mL bleach + 9,900 mL water', '~7 g HTH in 10 L cool water (remake every 24 h)']
      ]
    },
    literatureNotes: [
      'SHEA/IDSA/APIC C. difficile Compendium (2023): Restrict testing to >=3 unexplained unformed stools in 24 h without laxatives; use soap & water and sporicidal disinfection [E-62].',
      'CDC Isolation Precautions Appendix A: Maintain Norovirus Contact Precautions >=48 h after symptom resolution and wear mask/eye protection around active vomiting [E-12].',
      'WHO/GTFCC & CDC Cholera IPC Guidance: Enforce exact 2%, 0.2%, and 0.05% chlorine tiers; reserve 0.05% strictly as a last-resort hand rinse when soap+water and ABHR are absent [E-58].',
      'WHO Powdered Infant Formula Guideline (2007) & FDA/CDC: Use sterile liquid formula for high-risk neonates, or reconstitute PIF with water >=70 C to eradicate Cronobacter sakazakii [E-73].'
    ],
    sopChecklist: [
      'Audit laboratory stool logs monthly to confirm zero C. difficile testing on formed stools or patients receiving sennosides/polyethylene glycol/lactulose within 48 hours. [E-62]',
      'Stock EPA List K sporicidal wipes/solutions and disposable rectal thermometers on all acute wards, verified with fluorescent terminal-cleaning checks. [E-22, E-62]',
      'In Cholera Treatment Structures, post laminated waterproof recipe charts at the chlorine mixing station and replace all opaque 2%, 0.2%, and 0.05% containers every 24 hours. [E-24, E-58]',
      'Verify hospital kitchen cold/hot temperature logs (<=5 C / >=60 C), ENFit tube-feed labeling (date/time spiked, <=4 h open limit), and neonatal milk-room >=70 C water thermometers. [E-73]'
    ],
    pitfalls: [
      'Pitfall: Relying on alcohol-based handrub alone after caring for a C. difficile patient or using standard quaternary ammonium wipes on C. difficile commodes. [E-07, E-12]',
      'Pitfall: Mixing powdered infant formula with warm 40 C–50 C tap/boiled water instead of >=70 C water—40 C water fails to kill Cronobacter sakazakii and accelerates bacterial growth! [E-73]',
      'Pitfall: Using 0.05% chlorinated water buckets for routine handwashing in a cholera ward when soap + safe running water or ABHR are available. [E-58]'
    ]
  },
  {
    id: 'm19', num: 19, tier: 'extended',
    title: 'Emerging & High-Consequence Pathogens (Candida auris, Mpox, Filoviruses/VHF & Bioterrorism)',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 10, extReadMin: 22,
    evidence: ['E-44', 'E-45', 'E-67', 'E-20', 'E-12', 'E-47'],
    summary: 'High-consequence containment protocols for Candida auris (EPA List P & axilla/groin screening), Mpox (lesion crust/fresh-skin criteria & dry linen safety), Filoviruses Ebola/Marburg (PB70 Level 4 PPE & Trained Observer doffing), and bioterrorism/zoonotic threats (Smallpox, Plague, Anthrax, Diphtheria, Nipah).',
    sections: [
      {
        heading: '1. Candida auris: Contact Isolation, Axilla/Groin Screening & Quaternary Ammonium Failure',
        body: 'Candida auris is an urgent multidrug-resistant yeast (with pan-resistant strains refractory to azoles, amphotericin B, and echinocandins) that colonizes skin for months to years, survives weeks on dry plastics/steel, and causes high-lethality ICU candidemia: [E-44]',
        bullets: [
          'Isolation & Composite Axilla/Groin Screening: Place colonized or infected patients on Contact Precautions (gown + gloves on entry) in a single room for the ENTIRE duration of all inpatient stays, apply a permanent EHR readmission alert, and communicate status on inter-facility transfers. Screen close epidemiologic roommates/ward contacts and high-risk LTACH/ventilator admissions using a single composite bilateral AXILLA and GROIN swab. [E-44, E-53]',
          'MANDATORY DISINFECTANT RULE (Quaternary Ammonium FAILURE!): Standard hospital quaternary ammonium ("quat") disinfectants DO NOT reliably kill Candida auris! Clean and disinfect rooms and shared mobile equipment (glucometers, axillary thermometers, ultrasound probes, BP cuffs, gait belts) daily and terminally ONLY with an EPA List P disinfectant—or, if List P is unavailable, an EPA List K C. difficile sporicidal agent or freshly diluted 5,000 ppm (0.5%) sodium hypochlorite. [E-44]'
        ]
      },
      {
        heading: '2. Mpox (Monkeypox): Respiratory + Contact PPE, Intact Linen Handling & Scab Separation Rule',
        body: 'Mpox (Orthopoxvirus Clades I and II) transmits through direct contact with rash lesions, scabs, crusts, or body fluids, contaminated bedding/clothing fomites, and prolonged close respiratory secretions: [E-45]',
        bullets: [
          'Placement & Full PPE Ensemble: Isolate in a single-patient room with a dedicated bathroom (keep door closed; a negative-pressure AIIR is prioritized strictly for endotracheal intubation, extubation, or aerosol-generating procedures). Staff entering wear a fit-tested NIOSH N95 (or higher) respirator, eye protection (goggles/face shield), isolation gown, and disposable gloves. [E-45]',
          'Intact Dry Linen & Wet Cleaning Safeguards: NEVER shake, flap, or agitate soiled bedsheets/gowns and NEVER dry-sweep, dry-dust, or vacuum without HEPA filtration—aerosolized dried lesion crusts have infected healthcare and laundry staff! Roll soiled linen gently inward without shaking into leak-proof bags at bedside, and wet-clean surfaces with an EPA List Q / virucidal disinfectant. [E-22, E-38, E-45]',
          'Strict De-Isolation Endpoint: Maintain precautions until ALL lesions have crusted over, every scab/crust has naturally separated and fallen off, AND a fresh layer of intact healthy skin has formed underneath (typically 2–4 weeks). [E-45]'
        ]
      },
      {
        heading: '3. Filoviruses (Ebola & Marburg VHF): ANSI/AAMI PB70 Level 4 PPE & Trained Observer Doffing',
        body: 'Ebola, Marburg, and Lassa viral hemorrhagic fevers produce massive viral loads in blood, vomitus, and diarrhea where microscopic skin or mucous-membrane self-contamination during fatigued PPE removal can prove fatal: [E-20, E-45]',
        bullets: [
          'Zero-Skin-Exposure PB70 Level 4 Ensemble: Wear a fluid-impermeable gown or coverall passing ANSI/AAMI PB70 Level 4 / ASTM F1670 (synthetic blood) and ASTM F1671 (Phi-X174 viral bacteriophage penetration at 2 psi), PAPR with full hood OR fit-tested N95 + full face shield + head/neck hood, DOUBLE extended-cuff nitrile gloves (inner glove under sleeve cuff, outer glove overlapping cuff), waterproof boot covers, and a waterproof apron when caring for vomiting/diarrheic patients. [E-20, E-45]',
          'Mandatory Trained Observer ("Buddy System") Unidirectional Doffing: Every single donning and doffing sequence MUST be directed step-by-step aloud from a written checklist by a dedicated Trained Observer standing in a clean zone along a strict unidirectional Hot -> Warm -> Cold pathway. Disinfect gloved hands between EVERY single step and inspect inner gloves before touching head/neck gear. [E-45]',
          'VHF Chlorine, Lab & Category A Waste Security: Disinfect spills and surfaces with 0.5% (5,000 ppm) chlorine; log every staff entry for 21-day symptom/fever monitoring; and package specimens/waste under Category A UN 2814 (Packing Instruction P620) for dedicated autoclaving or incineration. [E-24, E-45, E-47]'
        ]
      },
      {
        heading: '4. Bioterrorism & High-Consequence Zoonoses (Smallpox, Plague, Anthrax, Diphtheria & Nipah)',
        body: 'Frontline clinicians and IPC leads must rapidly distinguish person-to-person airborne/droplet biothreats from non-contagious environmental spore exposures under CDC Appendix A (updated September 2024): [E-67]',
        bullets: [
          'Smallpox (Variola Virus): Centrifugal synchronous deep-seated vesicular/pustular rash -> immediate Airborne (negative-pressure AIIR) + Contact Precautions (fit-tested N95 + eye + gown + gloves) maintained until ALL scabs have crusted and separated (3–4 weeks), plus immediate public health ring vaccination. [E-67]',
          'Plague (Yersinia pestis — Pneumonic vs. Bubonic): PNEUMONIC plague (fever, rapidly progressive pneumonia, watery/bloody sputum) spreads person-to-person and requires immediate DROPLET Precautions until 48 hours of effective antimicrobial therapy with clinical improvement (plus post-exposure antimicrobial prophylaxis for unprotected close contacts <2 m). BUBONIC plague (painful regional lymphadenitis without cough or pulmonary infiltrates) requires Standard Precautions only. [E-67]',
          'Anthrax (Bacillus anthracis): Cutaneous and inhalation anthrax do NOT spread person-to-person via respiratory droplets -> routine inpatient care uses Standard Precautions (add Contact Precautions if uncontained cutaneous lesion drainage), with SOAP-AND-WATER handwashing required for spore exposure (suspicious white-powder aerosol incidents require N95/PAPR + soap-and-water patient decontamination shower before ward entry). [E-07, E-67]',
          'Diphtheria (Corynebacterium diphtheriae) & Nipah Virus: Pharyngeal diphtheria (adherent grey pseudomembrane) requires Droplet Precautions and cutaneous diphtheria requires Contact Precautions until OFF antimicrobial therapy AND 2 consecutive negative cultures collected >=24 hours apart. Nipah virus (febrile encephalitis/ARDS; added in CDC Sept 2024 update) requires AIIR/single-room Airborne + Contact + Eye Protection (N95 + goggles/face shield + gown + gloves). [E-67]'
        ]
      }
    ],
    table: {
      headers: ['High-Consequence Pathogen', 'Precaution Tier & PPE', 'Disinfectant & De-Isolation Rule'],
      rows: [
        ['Candida auris [E-44]', 'Contact (Gown + Gloves; single room)', 'EPA List P (or List K / 5,000 ppm bleach — QUATS FAIL!); entire stay + axilla/groin screen'],
        ['Mpox [E-45]', 'N95 + Eye shield + Gown + Gloves (AIIR for AGPs)', 'EPA List Q / virucidal (never shake linen!); until all scabs fall off & fresh skin forms'],
        ['Ebola / Marburg (VHF) [E-20, E-45]', 'PB70 Level 4 (ASTM F1671) + Double nitrile gloves + PAPR/N95 + Hood/Boots + Buddy Observer', '0.5% (5,000 ppm) chlorine; Category A UN 2814; virologic clearance per public health'],
        ['Pneumonic vs. Bubonic Plague [E-67]', 'Pneumonic = Droplet | Bubonic = Standard', 'Routine hospital disinfectant; Pneumonic isolated until 48 h of effective antibiotics'],
        ['Diphtheria (Pharyngeal / Cutaneous) [E-67]', 'Pharyngeal = Droplet | Cutaneous = Contact', 'Until OFF antibiotics AND 2 consecutive negative cultures >=24 hours apart'],
        ['Smallpox / Nipah Virus [E-67]', 'Airborne (AIIR) + Contact (+ Eye for Nipah)', 'Smallpox: until all scabs separate (3–4 wk); Nipah: duration of illness / public health clearance']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 19A. Nine-Step Unidirectional VHF Buddy-Observed Doffing Protocol',
        body: 'In filovirus care, PPE removal must follow a rehearsed, slow, choreographed sequence under bright lighting on a chemical-resistant mat while the Trained Observer reads every line aloud: [E-45]',
        bullets: [
          'Steps 1–4 (Outer Gross Layer Removal): (1) Stand still for full 360-degree Trained Observer visual inspection for blood/vomit splashes or tears -> (2) Disinfect outer gloved hands thoroughly (ABHR or 0.05%/0.5% wipe per facility VHF protocol) -> (3) Remove waterproof apron (if worn) and disinfect outer gloves -> (4) Sitting on a cleanable bench or balanced support, remove waterproof boot covers from dirty-to-clean zone, then disinfect and peel off OUTER gloves.',
          'Steps 5–9 (Head/Torso Layer & Final Exit): (5) Visually inspect INNER nitrile gloves for any pinhole, tear, or blood breach -> (6) Disinfect inner gloves and remove face shield / PAPR hood leaning slightly forward without touching face -> (7) Disinfect inner gloves and unzip/peel PB70 Level 4 gown or coverall inside-out away from scrubs -> (8) Disinfect inner gloves, remove inner gloves, immediately don a FRESH clean pair of gloves to remove the N95 respirator by its straps without touching skin -> (9) Disinfect and remove final gloves, perform thorough hand hygiene, inspect scrubs, and shower/change in the Cold Zone. [E-15, E-45]'
        ]
      },
      {
        heading: 'Extended 19B. Frontline "Identify, Isolate, Inform" Triage Triggers for Emergency Departments',
        body: 'Waiting hours in a crowded emergency reception room before travel and rash histories are asked exposes dozens of patients and staff. Frontline intake must pair fever/syndrome with 21-day epidemiologic exposure immediately: [E-13, E-45, E-67]',
        bullets: [
          'Identify (<2 Minutes at Door): Screen every acute febrile presentation for (a) international travel or VHF/MERS/Nipah/Avian H5N1 contact within 21 days, (b) vesicular/pustular rash (Mpox, Varicella, Smallpox), or (c) acute hemoptysis/fulminant pneumonia (Pneumonic Plague, TB).',
          'Isolate Immediately: Hand the patient a medical mask (if tolerated) and sheet to cover skin lesions, bypass waiting areas directly into a pre-designated isolation room/AIIR with private toilet, post an entry stop-sign, and restrict staff traffic to minimal trained personnel.',
          'Inform Internally & Externally: Page the facility IPC Lead, Infectious Diseases on-call, Laboratory Director (BEFORE sending any specimen tube so accidental open-bench Brucella/Plague/VHF exposure is prevented!), and local/national Public Health Authorities immediately. [E-45, E-47, E-67]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Bioterrorism / Zoonotic Agent', 'Clinical Presentation Clue', 'Staff Isolation, Hand Hygiene & Lab Caveat'],
      rows: [
        ['Bacillus anthracis (Inhalation / Cutaneous) [E-07, E-67]', 'Widened mediastinum (inhalation) or painless black eschar with massive edema', 'Standard Precautions (Contact if draining); SOAP & WATER for spores; no person-to-person spread'],
        ['Yersinia pestis (Pneumonic) [E-67]', 'Fulminant fever, cough, hemoptysis, patchy bronchopneumonia', 'Droplet Precautions x 48 h effective rx; urgent doxycycline/cipro PEP for exposed contacts'],
        ['Variola (Smallpox) vs. Varicella [E-12, E-67]', 'Smallpox: synchronous deep centrifugally dense lesions (palms/soles) vs Varicella crops', 'Both require AIIR Airborne + Contact; Smallpox lasts until ALL scabs separate (3–4 wk)'],
        ['Brucella spp. [E-47, E-67]', 'Undulant fever, sacroiliitis/epididymo-orchitis; unpasteurized dairy/livestock', 'Standard in ward (+ N95/eye for OB/ortho aerosols); EXTREME lab aerosol hazard—never sniff plates!'],
        ['Nipah Virus [E-67]', 'Fever, rapid encephalitis/coma + acute respiratory distress (fruit bat/pig/human link)', 'Airborne (AIIR) + Contact + Eye protection (Sept 2024 CDC Appendix A update)']
      ]
    },
    literatureNotes: [
      'CDC Candida auris IPC Guidance: Enforce Contact Precautions for the entire stay, composite axilla+groin screening, and EPA List P / sporicidal disinfection—quaternary ammonium wipes fail [E-44].',
      'CDC/WHO Mpox & VHF Guidance: Maintain Mpox N95+eye+gown+gloves until scabs separate and fresh skin forms without shaking linen; use PB70 Level 4 + Trained Observer buddy doffing for Ebola/Marburg [E-20, E-45].',
      'CDC Isolation Precautions Appendix A (updated Sept 2024): Apply exact empiric and pathogen-specific rules for Smallpox, Pneumonic Plague (48 h Droplet), Anthrax, Diphtheria (2 neg cultures >=24 h apart off rx), and Nipah [E-67].'
    ],
    sopChecklist: [
      'Audit EVS disinfectant carts on every ICU and step-down ward to verify an active EPA List P (or List K sporicidal) product is stocked and labeled for Candida auris rooms. [E-44]',
      'Embed a 21-day travel + vesicular rash + hemoptysis "Identify, Isolate, Inform" banner at emergency and outpatient reception desks. [E-13, E-45, E-67]',
      'Maintain a sealed Emergency VHF Readiness Kit (ANSI/AAMI PB70 Level 4 coveralls/gowns, extended-cuff nitrile gloves, face shields/PAPR, laminated Buddy Doffing checklist, 5% bleach/HTH, UN 2814 shippers) inspected quarterly. [E-20, E-45, E-47]',
      'Establish a mandatory clinical-to-microbiology phone alert whenever Brucella, Francisella, Burkholderia, Yersinia pestis, Coccidioides, or VHF is suspected BEFORE blood/tissue reaches the lab. [E-47, E-67]'
    ],
    pitfalls: [
      'Pitfall: Disinfecting a Candida auris patient’s glucometer, ultrasound probe, or bedrails with standard quaternary ammonium wipes—leaves viable yeast to seed an ICU outbreak! [E-44]',
      'Pitfall: Discontinuing Mpox isolation as soon as lesions dry/crust over, BEFORE all scabs have separated and fresh intact epidermis has grown underneath. [E-45]',
      'Pitfall: Stopping Diphtheria precautions while the patient is still taking antibiotics without waiting until therapy finishes AND 2 cultures >=24 hours apart are negative. [E-67]'
    ]
  },
  {
    id: 'm20', num: 20, tier: 'extended',
    title: 'Tuberculosis IPC (WHO FAST Hierarchy, Upper-Room GUV) & Airborne Respiratory Viruses',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 19,
    evidence: ['E-72', 'E-12', 'E-14', 'E-17', 'E-46', 'E-13'],
    summary: 'Preventing nosocomial Mycobacterium tuberculosis and epidemic airborne viral transmission via the WHO 2019 three-tier TB hierarchy (Administrative FAST triage, Environmental >=12 ACH & 254 nm Upper-Room Germicidal UV, and fit-tested N95 respiratory protection), sputum smear de-isolation criteria, and AGP air-clearance protocols.',
    sections: [
      {
        heading: '1. WHO 2019 Three-Tier TB IPC Hierarchy & the Administrative "FAST" Strategy',
        body: 'Droplet nuclei (<5 um) carrying Mycobacterium tuberculosis stay suspended on indoor air currents for hours. WHO 2019 Tuberculosis IPC Guidelines emphasize that respirators and AIIRs fail if unrecognized coughers sit undiagnosed in crowded wards—making Administrative Controls the foundational first line: [E-13, E-72]',
        bullets: [
          'Tier 1 — Administrative Controls & "FAST": Implement prompt cough triage at OPD/ED entry, hand surgical masks and tissues to coughing patients immediately (respiratory hygiene/cough etiquette), separate suspected cases spatially from general waiting queues—especially HIV/oncology clinics—and execute FAST: Find cases Actively (systematic cough screening), Separate safely, and Treat effectively based on rapid molecular diagnostics (e.g., Xpert MTB/RIF Ultra within hours rather than weeks). [E-13, E-72]',
          'Why FAST Dominates Hospital Risk: Patients with known TB already isolated on effective multidrug therapy rapidly experience a dramatic log-drop in viable bacillary cough output, whereas patients admitted for "heart failure" or "community pneumonia" with undiagnosed cavitary or MDR-TB silently infect roommates and staff. [E-72]'
        ]
      },
      {
        heading: '2. Environmental Controls: Mechanical/Natural Ventilation (>=12 ACH) & Upper-Room GUV (254 nm)',
        body: 'Environmental controls dilute, remove, or inactivate airborne droplet nuclei continuously across high-risk clinical zones: [E-14, E-46, E-72]',
        bullets: [
          'Mechanical Negative-Pressure AIIRs: Maintain negative pressure (>=2.5 Pa / 0.01 in w.g.) verified daily with visual/digital monitors while keeping doors self-closed; provide >=12 Air Changes per Hour (ACH) for newly constructed/renovated AIIRs (>=6 ACH minimum in existing older structures) and exhaust air directly outdoors >=25 ft away from air intakes/windows (or pass through certified 99.97% HEPA filtration if recirculation is unavoidable). [E-11, E-46, E-72]',
          'Natural & Mixed-Mode Ventilation in Resource-Limited Wards: Where mechanical HVAC is absent, maximize unobstructed cross-ventilation (high ceiling outlets, open opposing windows, wind-driven/hybrid exhaust fans) targeting WHO natural ventilation airflow benchmarks (e.g., >=60 L/s/patient in general wards and >=160 L/s/patient in airborne precaution wards) with directional airflow moving from clean staff zones across patients to the outdoors. [E-14, E-72]',
          'Upper-Room Germicidal Ultraviolet (GUV, 254 nm UV-C): Strongly recommended by WHO where adequate ventilation (>=12 ACH) cannot be sustained overnight, in cold climates, or in crowded triage/waiting rooms. Shielded louvered 254 nm UV-C fixtures mounted >=2.1 m above the floor irradiate the upper air zone ONLY while low-velocity ceiling fans or HVAC mix infectious lower-room air upward to be inactivated—strictly commissioned with radiometry so lower-room eye/skin UV irradiance remains below occupational safety limits. (Note: Upper-room GUV supplements ventilation; never shine unshielded bare UV-C lamps on occupied patients or staff!). [E-72]'
        ]
      },
      {
        heading: '3. Respiratory Protection (Fit-Tested N95/FFP2), HCP TB Screening & De-Isolation Criteria',
        body: 'Personal respiratory protection forms the final indispensable barrier during close care, sputum induction, and bronchoscopy, paired with evidence-based staff surveillance and strict de-isolation rules: [E-12, E-17, E-72]',
        bullets: [
          'Staff Fit-Tested N95 vs. Patient Surgical Mask: Healthcare personnel entering an active/suspected pulmonary or laryngeal TB room MUST wear a fit-tested NIOSH N95 (42 CFR Part 84) or FFP2/PAPR respirator (performing a positive/negative user seal check on every entry and removing the N95 by its straps ONLY AFTER exiting the AIIR and closing the door). Conversely, when a TB patient must leave the AIIR for essential radiology/surgery, place a SURGICAL FACEMASK (never a valved N95!) on the patient to trap exhaled droplets at the source. [E-15, E-16, E-17, E-72]',
          'CDC/NTCA 2019 Healthcare Personnel TB Screening Update: Conduct an individual TB risk assessment, symptom evaluation, and two-step TST or single IGRA blood test for all HCP upon hire, plus post-exposure testing after any unprotected exposure and annual TB symptom/risk education—routine annual serial skin/blood testing is NO LONGER recommended for unexposed HCP in low-risk facilities (reduces false-positive conversions). HCP with latent TB infection (LTBI) are strongly encouraged to complete short-course preventive rifamycin therapy. [E-72]',
          'Pulmonary TB De-Isolation Rule (ALL 3 Criteria Required): Discontinue Airborne Precautions ONLY when the patient (1) is receiving effective multidrug anti-TB therapy, (2) shows objective clinical improvement (reduced cough, defervescence), AND (3) has 3 consecutive negative acid-fast bacilli (AFB) sputum smears collected 8–24 hours apart, with at least ONE early-morning specimen. (MDR/XDR-TB requires extended negative sputum cultures and specialist IPC clearance). [E-12]'
        ]
      },
      {
        heading: '4. Epidemic Airborne Respiratory Viruses (SARS-CoV-2, MERS-CoV, Avian Influenza) & AGP Management',
        body: 'Novel coronaviruses (SARS-CoV-2, MERS-CoV) and zoonotic Avian Influenza (H5N1, H7N9) combine contact, droplet, and opportunistic/true airborne transmission, amplified sharply during Aerosol-Generating Procedures (AGPs): [E-12, E-14]',
        bullets: [
          'High-Risk Aerosol-Generating Procedures (AGPs): Endotracheal intubation and extubation, bronchoscopy, laryngoscopy, open tracheostomy/endotracheal suctioning, sputum induction, cardiopulmonary resuscitation (chest compressions/bag-mask ventilation before airway seal), non-invasive positive-pressure ventilation (BiPAP/CPAP), high-flow nasal cannula oxygen, and high-speed autopsy oscillating saws. [E-14, E-66]',
          'AGP Bundle Controls: Perform AGPs inside a negative-pressure AIIR (>=12 ACH) or portable-HEPA-scrubbed single room with the door closed; restrict room presence strictly to the most experienced airway operator and essential assistant; don fit-tested N95/PAPR + eye protection (goggles/face shield) + fluid-resistant gown + gloves; use closed in-line suction circuits and viral/bacterial HME/HEPA ventilator expiratory filters; and honor post-procedure air-clearance wait times before unprotected EVS entry. [E-12, E-14, E-46]'
        ]
      }
    ],
    table: {
      headers: ['TB / Airborne Control Layer', 'Target Engineering or Clinical Specification', 'Key Operational Verification'],
      rows: [
        ['1. Administrative ("FAST") [E-72]', 'Cough triage + patient mask + rapid Xpert MTB/RIF + effective rx', 'Separate coughing patients immediately at reception; track Turnaround Time'],
        ['2. AIIR Ventilation [E-11, E-46, E-72]', 'Negative pressure >=2.5 Pa; >=12 ACH new (>=6 existing)', 'Daily pressure differential check; door closed; direct outdoor/HEPA exhaust'],
        ['3. Upper-Room GUV [E-72]', 'Shielded 254 nm UV-C fixtures >=2.1 m height + vertical air mixing', 'Commission lower-room irradiance safety; clean dusty UV bulbs on schedule'],
        ['4. Respiratory PPE [E-17, E-72]', 'Staff: Fit-tested NIOSH N95/FFP2/PAPR | Patient transport: Surgical mask', 'Annual fit test + every-entry seal check; doff N95 AFTER leaving room'],
        ['5. TB De-Isolation [E-12]', 'Effective rx + clinical improvement + 3 neg AFB smears (8–24 h apart, >=1 AM)', 'Do NOT de-isolate after 1 negative smear or 24 h of antibiotics alone!']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 20A. CDC Air-Change Clearance Time Math (Table B.1) & Portable HEPA Sizing',
        body: 'After an infectious TB, Measles, Varicella, or AGP patient vacates a room, airborne droplet nuclei remain suspended until diluted exponentially by clean air changes (assuming perfect mixing: t = -ln(1 - removal_fraction) / ACH x 60): [E-46]',
        bullets: [
          'At 6 ACH (Older AIIR Baseline): Requires 46 minutes to remove 99% of airborne contaminants and 69 minutes to remove 99.9%.',
          'At 12 ACH (Standard Modern AIIR / Bronchoscopy): Requires 23 minutes for 99% removal and 35 minutes for 99.9% removal.',
          'At 15 ACH (Operating Room): Requires 18 minutes for 99% removal and 28 minutes for 99.9% removal. EVS staff may clean surfaces immediately ONLY if they wear a fit-tested N95 respirator; unmasked personnel/next patient must wait until the 99%–99.9% clearance window finishes. [E-12, E-46]',
          'Portable HEPA Air Cleaner Equivalent ACH: Clean Air Delivery Rate (CADR in cubic feet/min x 60) divided by room volume (cubic feet) adds supplemental equivalent ACH in rooms lacking built-in 12 ACH mechanical exhaust (though portable recirculation units alone do NOT create negative room pressure unless ducted outdoors!). [E-46, E-72]'
        ]
      },
      {
        heading: 'Extended 20B. Extrapulmonary TB Nuances, Draining Tuberculous Wounds & Neonatal Congenital TB',
        body: 'Not all forms of tuberculosis carry identical aerosol potential, yet premature assumptions that extrapulmonary TB is non-infectious frequently overlook concurrent pulmonary cavitary disease: [E-12, E-66]',
        bullets: [
          'Rule Out Concurrent Pulmonary TB First: Every patient diagnosed with extrapulmonary TB (pleural, lymph node, renal, meningeal, spinal Pott disease) MUST remain on Airborne Precautions until active pulmonary or laryngeal TB is excluded via chest radiography and sputum evaluation—particularly in HIV-coinfected patients who may have normal-appearing chest X-rays! [E-12, E-72]',
          'Draining Tuberculous Abscesses & Surgical Irrigation: Open draining tuberculous skin/soft-tissue abscesses require Airborne + Contact Precautions because wound aerosolization (especially high-pressure jet lavage or dressing disruption) generates inhalable droplet nuclei until drainage stops and 3 negative AFB smears or effective healing is confirmed. [E-12]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Room ACH Rate', 'Minutes for 99% Airborne Removal', 'Minutes for 99.9% Airborne Removal', 'Typical Clinical Setting'],
      rows: [
        ['2 ACH (Poorly ventilated general room)', '138 minutes (2.3 h)', '207 minutes (3.5 h)', 'Unmodified clinic exam room — high lingering Measles/TB risk! [E-46]'],
        ['6 ACH', '46 minutes', '69 minutes', 'Existing legacy AIIR minimum [E-46]'],
        ['12 ACH', '23 minutes', '35 minutes', 'New/renovated AIIR, PE, Bronchoscopy & Autopsy suite [E-46, E-72]'],
        ['15 ACH', '18 minutes', '28 minutes', 'Operating Room minimum (CDC) [E-46]'],
        ['20 ACH', '14 minutes', '21 minutes', 'High-turnover Operating Room (ASHRAE 170) [E-46]']
      ]
    },
    literatureNotes: [
      'WHO Tuberculosis IPC Guidelines (2019): Implement the 3-tier hierarchy led by Administrative FAST triage, >=12 ACH mechanical/natural ventilation + 254 nm Upper-Room GUV, and fit-tested particulate respirators [E-72].',
      'CDC/NTCA HCP TB Guidance (MMWR 2019): Perform hire baseline risk assessment + IGRA/TST and post-exposure testing, replacing routine annual serial TB testing in low-risk settings [E-72].',
      'CDC Isolation Precautions Appendix A: Require effective rx + clinical improvement + 3 negative AFB smears (8–24 h apart, >=1 early morning) before discontinuing pulmonary TB Airborne Precautions [E-12].',
      'WHO Acute Respiratory Infections IPC (2014): Control AGPs via AIIR/high ventilation (>=160 L/s/patient natural benchmark), minimal staff, and N95 + eye + gown + gloves [E-14].'
    ],
    sopChecklist: [
      'Station cough-triage nurses with surgical masks and tissues at OPD, ED, and HIV/ART clinic entrances to route chronic/febrile coughers directly to fast-track sputum Xpert testing. [E-13, E-72]',
      'Post CDC air-clearance wait-time signs (e.g., 23–35 min at 12 ACH) on AIIR and bronchoscopy doors and log negative pressure (>=2.5 Pa) daily when occupied. [E-46, E-72]',
      'Maintain an annual N95 qualitative/quantitative fit-testing roster (plus PAPR alternatives for bearded staff or failed fit tests) across clinical, bronchoscopy, lab, and EVS teams. [E-17, E-72]',
      'Establish a Preventive Maintenance SOP for Upper-Room 254 nm GUV fixtures (quarterly bulb wiping with 70% alcohol while powered OFF + annual UV-C output & lower-room safety radiometry). [E-72]'
    ],
    pitfalls: [
      'Pitfall: Placing a valved N95 respirator on a pulmonary TB patient during radiology transport—exhalation valves vent unfiltered infectious aerosols directly into hospital corridors! Put a surgical mask on the patient. [E-16, E-17]',
      'Pitfall: Discontinuing TB Airborne Precautions after 2 weeks of empiric therapy without confirming clinical response, drug susceptibility, AND 3 consecutive negative AFB smears 8–24 h apart. [E-12]',
      'Pitfall: Installing unshielded germicidal UV lamps on ward ceilings while patients/nurses occupy the room, causing acute painful UV photokeratitis ("welder’s flash") and skin erythema. [E-72]'
    ]
  },
  {
    id: 'm21', num: 21, tier: 'extended',
    title: 'Maternal, Peripartum (GBS, Cesarean Prophylaxis) & Neonatal ICU (NICU) IPC',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-64', 'E-65', 'E-63', 'E-73', 'E-62'],
    summary: 'Preventing maternal puerperal sepsis and early/late-onset neonatal infections through 36–37 week GBS screening and intrapartum Penicillin G, WHO pre-incision cesarean prophylaxis and vaginal antisepsis, preterm NICU skin/umbilical line safeguards, the absolute ban on phenolic incubator disinfectants, and expressed human milk safety.',
    sections: [
      {
        heading: '1. Antepartum Group B Streptococcus (GBS) Screening & Intrapartum Prophylaxis (CDC / ACOG)',
        body: 'Streptococcus agalactiae (Group B Strep) colonizes the maternal gastrointestinal and lower genital tracts transiently and remains a leading cause of invasive early-onset neonatal sepsis, pneumonia, and meningitis (<7 days of life): [E-64]',
        bullets: [
          'Universal 36 0/7 to 37 6/7 Week Vaginal-Rectal Screening: Collect a single combined lower-vaginal then rectal swab between 36 0/7 and 37 6/7 weeks gestation in every pregnancy (valid for a 5-week window through 41 weeks). Exceptions who skip screening and AUTOMATICALLY receive intrapartum prophylaxis: any GBS bacteriuria at any colony count during the current pregnancy, OR a previous infant with invasive GBS disease. [E-64]',
          'Intrapartum Antibiotic Prophylaxis (IAP — Optimal >=4 Hours Prior to Delivery): Administer IV Penicillin G (first-line narrow-spectrum Access agent; IV ampicillin acceptable alternative) starting >=4 hours before birth. For penicillin-allergic patients at low anaphylaxis risk, give IV cefazolin; if high anaphylaxis risk, give IV clindamycin ONLY if the GBS isolate has documented susceptibility (including negative inducible D-zone testing), otherwise administer IV vancomycin. [E-54, E-64]',
          'Planned Pre-Labor Cesarean Exception vs. Unknown GBS Risk Triggers: A GBS-positive patient undergoing a planned cesarean delivery BEFORE labor onset and BEFORE rupture of membranes does NOT require GBS prophylaxis (though she still receives routine pre-incision cesarean SSI prophylaxis!). If GBS status is unknown in labor, give IAP for <37 0/7 weeks gestation, membrane rupture >=18 hours, or intrapartum temperature >=38.0 C (100.4 F). [E-64]'
        ]
      },
      {
        heading: '2. WHO Maternal Peripartum IPC, Cesarean Bundle & Group A Strep Puerperal Sepsis',
        body: 'Chorioamnionitis, postpartum endometritis, and cesarean surgical site infections cause substantial preventable maternal mortality globally unless evidence-based obstetric bundles replace outdated rituals: [E-62, E-64]',
        bullets: [
          'Pre-Incision IV Antibiotic Timing (30–60 Minutes BEFORE Cesarean Skin Incision): Administer single-dose IV prophylaxis (typically cefazolin; add azithromycin in non-elective/laboring cesareans per institutional bundle) 30–60 minutes BEFORE skin incision—NEVER delay antibiotic administration until after umbilical cord clamping, which markedly increases maternal endometritis and wound infection! [E-33, E-64]',
          'Vaginal Antisepsis & Intrapartum Labour Hygiene: Cleanse the vagina immediately before cesarean delivery with povidone-iodine (or approved low-alcohol chlorhexidine obstetric solution) in addition to dual-agent alcohol-based abdominal skin prep. During labor, perform digital vaginal exams ONLY when clinically necessary (>=4-hour intervals in routine active labor), avoid routine perineal shaving (use clippers only if needed), and do NOT perform routine vaginal chlorhexidine irrigation during normal vaginal labor. [E-62, E-64]',
          'Invasive Postpartum Group A Streptococcus (S. pyogenes — Obstetric Emergency!): Sudden postpartum fever, severe uterine tenderness, tachycardia, or necrotizing wound pain demands immediate empiric IV beta-lactam + clindamycin (toxin suppression), Droplet (+ Contact if draining) isolation for 24 hours of effective therapy, urgent surgical source evaluation, and IMMEDIATE IPC notification—even ONE healthcare-associated postpartum GAS case triggers an outbreak/carrier investigation! [E-12, E-64]'
        ]
      },
      {
        heading: '3. NICU Skin Antisepsis, Umbilical Lines & the Zero-Phenolic Incubator Rule',
        body: 'Extremely preterm neonates (<28 weeks gestation or <1,000 g birthweight) possess a paper-thin, immature stratum corneum (~2–3 cell layers vs. 15–20 in term infants) with extreme transcutaneous chemical absorption and thermal fragility: [E-63, E-65]',
        bullets: [
          'Preterm Skin Antisepsis Caution (Chemical Burns & Thyroid Suppression): Avoid tincture of iodine and povidone-iodine on preterm neonates (transcutaneous iodine overload causes transient neonatal hypothyroidism!). Weigh chlorhexidine gluconate (CHG) carefully by gestational and chronologic age per NICU policy—alcoholic or pooled CHG causes severe full-thickness chemical skin burns in <28-week / <1,000 g preterms during the first 1–2 weeks of life (use minimal non-pooling volume and gently remove residual with sterile saline/water once dry if specified by NICU protocol). [E-63, E-65]',
          'Umbilical Catheter Dwell Limits (CDC): Insert umbilical arterial (UAC) and umbilical venous (UVC) catheters under maximal sterile barriers; do NOT apply topical antibiotic ointment/creams to umbilical insertion sites (promotes fungal infection and AMR); remove UACs as soon as possible and NO LATER than 5 days; remove UVCs as soon as possible and NO LATER than 14 days (if misplaced/malfunctioning, remove rather than exchanging over a guidewire). [E-63]',
          'ABSOLUTE BAN ON PHENOLIC DISINFECTANTS & Incubator Humidifier Rules: NEVER use phenolic disinfectants (e.g., ortho-phenylphenol, ortho-benzyl-para-chlorophenol) to clean bassinets, isolettes, radiant warmers, mattresses, or nursery surfaces—phenolic residues cause severe neonatal hyperbilirubinemia, neurotoxicity, and fatal kernicterus! Fill incubator humidity reservoirs ONLY with sterile distilled water (never tap water), drain/disinfect reservoirs on strict IFU schedules, and rotate preterm infants into freshly reprocessed incubators every 5–7 days per unit policy. [E-65]'
        ]
      },
      {
        heading: '4. Expressed Human Milk Safety, Breast-Pump Kit Hygiene & NICU S. aureus Prevention',
        body: 'Expressed breastmilk (EBM) protects preterm infants against necrotizing enterocolitis (NEC), yet acts as both a biological body fluid and a rich bacterial growth medium if mislabeled or contaminated by sink water: [E-65, E-73]',
        bullets: [
          'Two-Identifier Breastmilk Verification & Cold-Chain Storage: Verify two unique maternal-infant identifiers (e.g., electronic barcode scan or independent two-nurse check) at expression labeling, fortifier mixing in a dedicated clean milk room, thawing, and right before bedside administration to prevent bloodborne/viral (HIV, HTLV-I/II, CMV) misadministration. [E-65]',
          'NEVER Wash Breast-Pump Kits in Patient-Room Sinks: Fatal NICU outbreaks of Cronobacter sakazakii, Pseudomonas aeruginosa, and Serratia marcescens have repeatedly traced back to mothers or staff rinsing breast-pump flanges/valves in clinical handwashing sinks and laying them on bedside paper towels! Provide sterile single-use or autoclaved pump collection kits for every pumping session (or clean in a dedicated sanitized wash basin away from the sink, followed by sanitizing dishwasher/steam sterilization and thorough air-drying on a clean rack). [E-38, E-65, E-73]'
        ]
      }
    ],
    table: {
      headers: ['Maternal / NICU Domain', 'Verified Clinical Timing or Limit', 'Critical Safety / IPC Rule'],
      rows: [
        ['Antepartum GBS Screen [E-64]', '36 0/7 to 37 6/7 weeks vaginal-rectal swab', 'IV Penicillin G >=4 h pre-delivery if positive, GBS bacteriuria, or prior GBS infant'],
        ['Cesarean Antibiotic Prophylaxis [E-64]', '30–60 minutes BEFORE skin incision', 'Do NOT wait for cord clamping! Pair with pre-op vaginal povidone-iodine cleansing'],
        ['Umbilical Lines (UAC / UVC) [E-63]', 'UAC <= 5 days | UVC <= 14 days', 'Avoid iodine antiseptics on neonates; zero topical antibiotic ointment on cord site'],
        ['NICU Incubator Disinfection [E-65]', 'ZERO phenolic disinfectants EVER', 'Phenolics cause neonatal hyperbilirubinemia/kernicterus; use ONLY sterile water in humidifiers'],
        ['Breast-Pump Kits & Human Milk [E-65, E-73]', '2-identifier check; ZERO patient-sink washing', 'Use sterile/autoclaved pump kits per session; prepare fortifiers in clean milk room']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 21A. Managing Accidental Human Milk Misadministration & Donor Milk Pasteurization',
        body: 'When Infant A inadvertently receives expressed breastmilk belonging to Mother B, treat the incident immediately as a body-fluid mucous-membrane exposure using a compassionate, structured occupational/infectious-disease protocol: [E-39, E-65]',
        bullets: [
          'Immediate Clinical & Serologic Evaluation: Stop feeding immediately (aspirate nasogastric residual if infusion just occurred), notify the attending neonatologist and IPC, disclose transparently without sharing confidential maternal identities between families, and review/test the source mother urgently for HIV-1/2 Ag/Ab (+ HIV RNA if acute risk), HBsAg, anti-HCV, Syphilis, and HTLV-I/II where endemic. Consider CMV risk in extreme preterms (<32 wk / <1,500 g) and start time-sensitive neonatal HIV/HBV post-exposure prophylaxis if indicated. [E-39, E-65]',
          'Pasteurized Donor Human Milk: Banked donor milk undergoes Holder pasteurization (62.5 C for 30 minutes) plus post-pasteurization microbiological screening to eliminate HIV, CMV, and vegetative bacteria before dispensing to VLBW preterm infants. [E-65, E-73]'
        ]
      },
      {
        heading: 'Extended 21B. Preventing Invasive S. aureus (Both MSSA and MRSA!) Outbreaks in the NICU',
        body: 'Unlike adult ICUs focused heavily on MRSA, CDC NICU Staphylococcus aureus guidelines highlight that methicillin-susceptible S. aureus (MSSA) causes MORE total invasive neonatal bacteremias and deaths than MRSA due to higher colonization prevalence: [E-65]',
        bullets: [
          'Active Surveillance & Targeted Decolonization: During increased invasive S. aureus incidence or clusters, perform periodic active nasal/umbilical/inguinal surveillance swabs for MRSA (and MSSA when MSSA clusters occur), place MRSA-colonized infants on Contact Precautions/cohorting, and apply targeted intranasal mupirocin decolonization to colonized neonates per CDC NICU guidance while auditing central-line hub scrubbing and kangaroo-care hand hygiene. [E-31, E-65]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Perinatal Pathogen / Hazard', 'Transmission Route to Neonate', 'Prevention & Nursery Isolation Protocol'],
      rows: [
        ['Group B Streptococcus (Early-Onset) [E-64]', 'Vertical ascending / intrapartum birth canal', '36–37 wk swab + IV Penicillin G >=4 h before birth; Standard Precautions in NICU'],
        ['Group A Streptococcus (Puerperal) [E-12, E-64]', 'Droplet / healthcare carrier or endogenous', 'Maternal Droplet (+ Contact if draining) x 24 h rx; single case = IPC investigation!'],
        ['Neonatal HSV (Herpes Simplex) [E-12]', 'Intrapartum genital lesions or postnatal labial cold sore', 'Contact Precautions on mucocutaneous/disseminated HSV AND asymptomatic exposed infants of mothers with active lesions'],
        ['Cronobacter sakazakii [E-65, E-73]', 'Non-sterile powdered formula or sink-washed pump parts', 'Sterile liquid formula in NICU (or >=70 C water); ban sink washing of feeding/pump gear'],
        ['Phenolic Chemical Residue [E-65]', 'Transcutaneous absorption / inhalation in closed incubator', 'Strict formulary prohibition of all phenolic cleaners in maternity & neonatal units']
      ]
    },
    literatureNotes: [
      'CDC/ACOG GBS Prevention Guidelines (updated 2025): Screen all pregnancies at 36 0/7–37 6/7 weeks and administer intrapartum IV Penicillin G >=4 h prior to delivery when indicated [E-64].',
      'WHO Maternal Peripartum Infection Recommendations (2015/2021): Give IV cesarean prophylaxis 30–60 min BEFORE incision, cleanse vagina with povidone-iodine, avoid shaving, and minimize vaginal exams [E-64].',
      'CDC NICU CLABSI & S. aureus Guidelines (2020–2024) & Disinfection Guideline: Protect preterm skin from CHG chemical burns and iodine toxicity, ban phenolics on incubators, use sterile humidifier water, and keep breast-pump kits out of patient sinks [E-63, E-65].'
    ],
    sopChecklist: [
      'Audit cesarean anesthesia/OR records monthly to confirm >95% of prophylactic antibiotics infuse 30–60 minutes BEFORE skin incision paired with pre-op vaginal antisepsis. [E-62, E-64]',
      'Inspect EVS supply closets on Labor & Delivery, Postpartum, and NICU to guarantee zero phenolic disinfectants are stocked anywhere on maternal-child floors. [E-65]',
      'Enforce daily UAC (<=5 d) and UVC (<=14 d) necessity checklists and gestational-age-stratified NICU skin antisepsis cards on all line carts. [E-63, E-65]',
      'Audit expressed human milk barcode/two-person checks and confirm 100% of mothers receive sterile/autoclaved pump kits with zero patient-sink washing. [E-65, E-73]'
    ],
    pitfalls: [
      'Pitfall: Waiting until the obstetrician clamps the umbilical cord before hanging cefazolin during a cesarean section—doubles maternal endometritis and SSI risk! [E-64]',
      'Pitfall: Wiping a neonatal incubator or bassinet mattress with a phenolic disinfectant, risking severe hyperbilirubinemia and irreversible kernicterus. [E-65]',
      'Pitfall: Rinsing maternal breast-pump flanges in the NICU bedside handwashing sink and setting them on paper towels next to the faucet, seeding fatal Cronobacter or Pseudomonas sepsis. [E-65, E-73]'
    ]
  },
  {
    id: 'm22', num: 22, tier: 'extended',
    title: 'Pediatric Wards, Protective Environment (HSCT), Solid-Organ Transplant & Burn Units',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-68', 'E-71', 'E-11', 'E-12', 'E-46'],
    summary: 'Specialized IPC protocols for pediatric playrooms and viral exanthems (RSV, Parvovirus B19, Congenital Rubella, Pertussis, Varicella, CF Burkholderia), Allogeneic HSCT Protective Environments (>=12 ACH, >=2.5 Pa positive pressure, 99.97% HEPA), solid-organ transplant wards, and Burn Unit hydrotherapy/Pseudomonas control.',
    sections: [
      {
        heading: '1. Pediatric Ward Playrooms, Non-Porous Toy Rules & Sibling/Visitor Triage',
        body: 'Young children explore hospital environments orally, lack continence and cough etiquette, and experience high viral shedding loads, turning pediatric playrooms and shared nurseries into rapid outbreak amplifiers unless strictly managed: [E-68, E-71]',
        bullets: [
          'Playroom & Shared Toy Disinfection Rule: Strictly PROHIBIT shared stuffed animals, plush cloth toys, fur/felt items, cardboard puzzles, and hollow water-retaining bath/squirt toys (which harbor dense Pseudomonas biofilm internally). Stock shared playrooms ONLY with smooth, non-porous, washable hard-plastic toys that are cleaned and disinfected between EVERY child use—and restrict children on Transmission-Based Precautions from entering communal playrooms. [E-71]',
          'Sibling & Caregiver Screening + Crib/Scale Hygiene: Screen visiting siblings and parents at ward entry for acute cough, coryza, fever, rash, vomiting/diarrhea, or recent school Varicella/Measles exposure. Line infant weighing scales with clean disposable barriers and disinfect between every baby; keep diaper-changing stations strictly separate from clean medication and formula prep counters; and replace pediatric peripheral IV catheters ONLY when clinically indicated (inspecting hourly for phlebitis/infiltration). [E-13, E-63, E-71]'
        ]
      },
      {
        heading: '2. High-Yield Pediatric & Cystic Fibrosis Isolation Nuances (CDC Appendix A)',
        body: 'Several pediatric viral and bacterial infections exhibit counterintuitive contagious windows and prolonged shedding rules depending on host immunity and age: [E-12, E-68]',
        bullets: [
          'Parvovirus B19 (Erythema Infectiosum / Fifth Disease): Immunocompetent children with classic "slapped-cheek" rash are NO LONGER contagious once the rash appears (Standard Precautions). However, patients with sickle-cell/hemolytic anemia in TRANSIENT APLASTIC CRISIS shed massive viral titers BEFORE rash and require DROPLET Precautions for 7 days, while chronically immunodeficient patients with pure red-cell aplasia require Droplet Precautions for the ENTIRE hospitalization (pregnant non-immune HCP should be counseled regarding hydrops fetalis risk). [E-68]',
          'Congenital Rubella Syndrome vs. Postnatal Rubella: Postnatal rubella uses Droplet Precautions for 7 days post-rash, whereas infants born with CONGENITAL RUBELLA shed virus heavily in urine and nasopharyngeal secretions for months—requiring CONTACT Precautions until 1 YEAR of age (unless nasopharyngeal and urine viral cultures obtained after 3 months of age are repeatedly negative). Only rubella-immune, non-pregnant staff should care for either group. [E-12, E-68]',
          'RSV, Pertussis, Diapered Hepatitis A & Immunocompromised Zoster: RSV uses Contact Precautions (+ mask/eye protection per close respiratory care/policy); Pertussis uses Droplet until 5 full days of effective macrolide therapy (or 21 days from cough onset); Hepatitis A in diapered/incontinent patients uses Contact (<3 yr: entire stay; 3–14 yr: 2 wk; >14 yr: 1 wk post-onset); and EVEN LOCALIZED Herpes Zoster in an immunocompromised child/adult requires AIRBORNE + CONTACT Precautions until disseminated infection is ruled out and all lesions have crusted! [E-12, E-68]',
          'Cystic Fibrosis (CF) Cross-Infection Control: Place hospitalized CF patients—especially those colonized with Burkholderia cepacia complex, MDR Pseudomonas, or Mycobacterium abscessus—in single rooms on Contact Precautions, stagger outpatient CF clinic appointments (>1–2 m separation, patient surgical masking in corridors), and NEVER allow two CF patients to share a room or socialize together. [E-68]'
        ]
      },
      {
        heading: '3. Allogeneic HSCT Protective Environment (PE) & Solid-Organ Transplant Mold/Water Safety',
        body: 'Profoundly neutropenic allogeneic hematopoietic stem cell transplant (HSCT) and lung/liver/heart transplant recipients face lethal invasive pulmonary aspergillosis, mucormycosis, Legionella, and respiratory viral pneumonia from ubiquitous environmental spores: [E-11, E-46, E-71]',
        bullets: [
          'Protective Environment (PE) HVAC Specifications (CDC): House allogeneic HSCT recipients in a dedicated PE room maintaining POSITIVE air pressure (>= +2.5 Pa / 0.01 in w.g. relative to the corridor, monitored daily), >=12 Air Changes per Hour (ACH), incoming supply air filtered through 99.97% HEPA filters (capturing particles >=0.3 um), tightly sealed windows/ceilings/penetrations, self-closing doors, and directed clean-to-patient-to-exhaust airflow. [E-11, E-46]',
          'Dust, Plant & Construction Aspergillus Zero-Tolerance: Prohibit ALL fresh flowers, dried floral arrangements, and potted plants in PE, oncology, and transplant units (soil and decaying leaves carry millions of Aspergillus/Fusarium conidia); ban carpets and upholstered cloth furniture in PE rooms; perform daily wet/damp dusting (never dry dust; any vacuum MUST have certified HEPA exhaust); require ICRA Class IV sealed negative-air dust barriers for any nearby renovation; and fit neutropenic PE patients with an N95 respirator if essential diagnostic transport forces them through hospital corridors near construction. [E-11, E-46, E-71]',
          'Transplant Water & Dietary Precautions: Avoid patient exposure to tap-water aerosols or non-sterile ice when Legionella/NTM risk is present (install 0.2 um point-of-use water filters on PE showers/faucets as indicated), and exclude raw/undercooked meats, unpasteurized dairy, raw sprouts, and unwashed produce during profound immunosuppression. [E-46, E-71, E-73]'
        ]
      },
      {
        heading: '4. Major Burn Unit IPC: Loss of Skin Barrier, Hydrotherapy Sodium Hypochlorite & MDR Control',
        body: 'Extensive partial- and full-thickness thermal injuries obliterate the primary cutaneous host barrier, expose avascular protein-rich eschar, impair systemic neutrophil/T-cell immunity, and require prolonged central/arterial lines and mechanical ventilation: [E-71]',
        bullets: [
          'Single-Room Contact Isolation & Aseptic Wound Care: Admit major burn patients to dedicated single-patient, positive/neutral temperature-and-humidity-controlled burn rooms; enforce Contact Precautions (gown + gloves on entry; sterile gloves, mask, cap, and sterile drapes during major burn debridement and dressing changes); dedicate all bedside stethoscopes, blood pressure cuffs, and thermometry; and prohibit plants/flowers. [E-71]',
          'Hydrotherapy & Shower-Cart Disinfection (Pseudomonas & Acinetobacter Hotspot!): Immersion hydrotherapy ("Hubbard tanks") historically triggered catastrophic multi-patient outbreaks of pan-resistant Pseudomonas aeruginosa, CRAB, and MRSA via shared tank water, agitator jets, and drains. Modern burn IPC replaces immersion tanks whenever feasible with bedside wound irrigation or dedicated shower carts covered by single-use disposable plastic liners, followed between EVERY SINGLE patient by detergent cleaning and thorough SODIUM HYPOCHLORITE disinfection of the shower trolley, mattress, drain, hoses, and handheld sprayer! [E-24, E-71]'
        ]
      }
    ],
    table: {
      headers: ['Specialty Population / Syndrome', 'Isolation / Engineering Standard', 'Critical Clinical Caveat'],
      rows: [
        ['Pediatric Playrooms [E-71]', 'Non-porous wipeable plastic toys ONLY', 'Ban plush/stuffed toys & hollow water-retaining bath toys; disinfect between children'],
        ['Parvovirus B19 [E-68]', 'Droplet x 7 d (aplastic crisis) | Entire stay (immunodeficient)', 'Immunocompetent fifth disease is non-infectious once classic facial rash appears'],
        ['Congenital Rubella [E-68]', 'Contact Precautions until 1 year of age', 'Unless NP + urine cultures after 3 mo are repeatedly negative; immune non-pregnant staff only'],
        ['Allogeneic HSCT (PE) [E-11, E-46]', 'Positive pressure >=2.5 Pa, >=12 ACH, 99.97% HEPA supply', 'Zero fresh/dried flowers or carpets; ICRA Class IV dust barriers; N95 for transport near construction'],
        ['Major Burn Units [E-71]', 'Single room + Contact/aseptic dressings + zero plants', 'Avoid immersion Hubbard tanks; line shower carts & disinfect with sodium hypochlorite after EVERY patient']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 22A. Post-Exposure Isolation Windows on Pediatric & Transplant Wards (Varicella & Measles)',
        body: 'When an unrecognized Varicella (chickenpox/zoster) or Measles case exposes susceptible hospitalized patients, exposed contacts do NOT become contagious immediately—they become infectious late in the incubation period BEFORE their own rash erupts: [E-12, E-68]',
        bullets: [
          'Post-Varicella Exposure Isolation Window (Days 8 through 21 — or Day 28 after VariZIG!): Place susceptible exposed inpatients who cannot be discharged home on Airborne + Contact Precautions starting on DAY 8 after the first exposure and continuing through DAY 21 after the last exposure. If the exposed immunocompromised/pregnant/preterm patient received Varicella-Zoster Immune Globulin (VariZIG) or IVIG, prolong isolation through DAY 28 because passive antibody extends the incubation period! [E-12, E-68]',
          'Post-Measles Exposure Window (Days 5 through 21): Isolate susceptible exposed contacts on Airborne Precautions from DAY 5 after first exposure through DAY 21 after last exposure (regardless of post-exposure MMR vaccine or immune globulin administration). [E-12]'
        ]
      },
      {
        heading: 'Extended 22B. Burn Unit Central Venous Catheters & Invasive Mold (Fusarium / Mucor) Vigilance',
        body: 'Burn wounds heavily colonized with >10^5 CFU/g of Gram-negative rods or fungi rapidly seed adjacent intravascular catheters and devitalized tissue: [E-31, E-71]',
        bullets: [
          'Vascular Access Near Burned Tissue: Place central venous and arterial catheters as far from open burn eschar as anatomically feasible, use CHG dressings/antisepsis compatible with surrounding tissue integrity, inspect insertion sites at every dressing change, and remove unnecessary lines promptly. [E-31, E-71]',
          'Filamentous Fungal Burn Infections (Aspergillus, Mucorales, Fusarium): Suspect invasive burn wound mold whenever dark necrotic eschar ulceration or black discoloration progresses rapidly despite broad-spectrum antibacterials—confirm urgently via full-thickness tissue biopsy (histopathology + fungal culture, NOT superficial swabs!) for immediate surgical debridement and systemic antifungal therapy while checking burn unit HEPA/HVAC air filtration. [E-46, E-71]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Pediatric / Immunocompromised Condition', 'Precaution Tier', 'Exact Duration / Post-Exposure Rule (CDC Appendix A)'],
      rows: [
        ['Varicella Susceptible Contact [E-12, E-68]', 'Airborne + Contact', 'Day 8 after 1st exposure through Day 21 after last exposure (through Day 28 if VariZIG/IVIG given!)'],
        ['Measles Susceptible Contact [E-12]', 'Airborne (AIIR + N95)', 'Day 5 after 1st exposure through Day 21 after last exposure'],
        ['Localized Zoster (Immunocompromised Host) [E-68]', 'Airborne + Contact', 'Until disseminated disease is ruled out AND all lesions have crusted'],
        ['Cystic Fibrosis (Burkholderia cepacia) [E-68]', 'Contact (Single Room)', 'Entire hospitalization; NEVER cohort or share waiting space with another CF patient'],
        ['Hepatitis A (Diapered / Incontinent) [E-68]', 'Contact (+ Soap & Water)', '<3 yr: duration of stay | 3–14 yr: 2 wk post-onset | >14 yr: 1 wk post-onset']
      ]
    },
    literatureNotes: [
      'CDC Isolation Precautions Appendix A (updated Sept 2024): Follow age- and immunity-specific durations for Parvovirus B19, Congenital Rubella (1 yr), Pertussis (5 d), Varicella contacts (Day 8–21/28), and CF Burkholderia [E-12, E-68].',
      'CDC Protective Environment Guidance: Maintain >=2.5 Pa positive pressure, >=12 ACH, 99.97% HEPA supply filtration, zero plants/flowers, and ICRA Class IV dust protection for allogeneic HSCT units [E-11, E-46].',
      'CDC / SHEA / APIC Burn & Pediatric Guidance: Prohibit shared porous/plush toys in pediatrics and disinfect burn shower carts/hydrotherapy equipment with sodium hypochlorite between every patient [E-71].'
    ],
    sopChecklist: [
      'Audit pediatric playrooms weekly to remove any donated plush/cloth/cardboard or water-squirting toys and verify toy-disinfection "Clean" vs. "Used/Dirty" bins. [E-71]',
      'Verify daily positive-pressure manometer logs (>= +2.5 Pa) and door seal integrity across all Protective Environment (HSCT) rooms. [E-11, E-46]',
      'Inspect Burn Unit hydrotherapy/shower suites to verify single-use plastic trolley liners, scheduled showerhead/hose replacement, and sodium hypochlorite disinfection logs between every patient. [E-71]',
      'Flag immunocompromised localized zoster admissions in the EHR to trigger automatic Airborne + Contact Precautions rather than Standard Precautions. [E-68]'
    ],
    pitfalls: [
      'Pitfall: Placing an immunocompromised oncology patient with "just one dermatome of shingles" in a shared ward bay under Standard Precautions—visceral/cutaneous dissemination causes lethal ward-wide airborne chickenpox! [E-68]',
      'Pitfall: Allowing family visitors to bring fresh lilies, roses, or potted soil plants into an HSCT, acute leukemia, or burn room (high Aspergillus and Pseudomonas reservoir). [E-11, E-71]',
      'Pitfall: Discharging a VariZIG-treated Varicella-exposed inpatient from isolation on Day 21 instead of Day 28. [E-12, E-68]'
    ]
  },
  {
    id: 'm23', num: 23, tier: 'extended',
    title: 'Chronic Hemodialysis IPC, HBV Segregation & ANSI/AAMI/ISO Water/Endotoxin Standards',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-43', 'E-56', 'E-08', 'E-31'],
    summary: 'Preventing bloodborne viral transmission, vascular access bloodstream infections, and dialysate pyrogenic reactions in chronic hemodialysis units through dedicated Hepatitis B segregation, external transducer protector checks, station turnover rules, and ANSI/AAMI/ISO 13959 / 23500-3 water and ultrapure dialysate limits.',
    sections: [
      {
        heading: '1. Hemodialysis Vascular Access Hierarchy & Catheter Hub Asepsis',
        body: 'Chronic hemodialysis patients undergo high-flow extracorporeal blood circuit cannulation three times every week, making vascular access type the single strongest predictor of invasive Staphylococcus aureus and Gram-negative bacteremia: [E-31, E-43]',
        bullets: [
          'Vascular Access Risk Gradient (AVF < AVG << CVC): Native arteriovenous fistulas (AVFs) carry the lowest bloodstream infection rate, prosthetic AV grafts (AVGs) carry intermediate risk, and cuffed/non-cuffed central venous hemodialysis catheters (CVCs) carry 7- to 20-fold higher bacteremia mortality! Track unit CVC prevalence monthly and expedite permanent AVF maturation ("Fistula First / Catheter Last"). [E-31, E-43]',
          'Exit-Site & "Scrub-the-Hub" Bundle: Prepare AVF/AVG cannulation skin and CVC exit sites with >0.5% chlorhexidine-alcohol (or povidone-iodine/70% alcohol if CHG intolerant, allowing complete drying); have both staff and patient wear a surgical mask (or face shield) during CVC hub connection/disconnection; scrub catheter hubs vigorously with CHG-alcohol or 70% alcohol before every access; and apply CHG dressings or IFU-compatible povidone-iodine / polysporin triple ointment to the exit site. [E-31, E-43, E-61]'
        ]
      },
      {
        heading: '2. Hepatitis B (HBsAg+) Dedicated Segregation vs. HCV/HIV Workflow (CDC)',
        body: 'Hepatitis B virus (HBV) circulates at extremely high titers in blood (10^8–10^9 virions/mL) and remains infectious for >=7 days in dried microscopic blood droplets on dialysis consoles and clamps—requiring uniquely strict physical segregation: [E-43]',
        bullets: [
          'Admission & Monthly HBsAg Surveillance + Renal-Dose Vaccination: Test EVERY patient before admission to the dialysis unit for HBsAg, total anti-HBc, anti-HBs, and anti-HCV/ALT. Vaccinate all susceptible patients immediately using higher-antigen hemodialysis HepB vaccine regimens, recheck anti-HBs 1–2 months post-series (>=10 mIU/mL protective; check annually and give booster if <10 mIU/mL), and screen ALL HBsAg-susceptible (unprotected) patients MONTHLY for HBsAg to detect silent seroconversion early! [E-39, E-43]',
          'Mandatory 4-Part HBsAg-Positive Isolation Rule: Patients who are HBsAg-positive MUST be dialyzed in (1) a separate DEDICATED HBV ISOLATION ROOM, on (2) a DEDICATED DIALYSIS MACHINE, using (3) DEDICATED supplies/tourniquets/clamps/medications, cared for by (4) DEDICATED STAFF who DO NOT care for HBV-susceptible patients on the same shift! (Patients with unknown HBsAg status during emergency/transfer admission must be dialyzed outside the main susceptible floor with dedicated machine/staff precautions until HBsAg returns). [E-43]',
          'Why HCV and HIV Do NOT Require Dedicated Machines or Isolation Rooms: Hepatitis C (HCV) and HIV circulate at lower titers and are far less environmentally stable than HBV. Patients with HCV or HIV may be dialyzed at standard stations in the general unit WITHOUT dedicated machines or isolation rooms—PROVIDED station cleaning/disinfection between shifts, monthly/semiannual ALT & anti-HCV surveillance, and safe injection rules are strictly observed! [E-43]'
        ]
      },
      {
        heading: '3. Station Turnover Sequencing, External Transducer Protectors & Clean Medication Prep',
        body: 'Outbreaks of HCV, HBV, and Gram-negative bacteremia in dialysis centers almost always trace back to rushed chair turnovers, breached pressure sensors, or multi-station vial contamination: [E-08, E-43]',
        bullets: [
          'Complete Patient Departure BEFORE Station Disinfection: NEVER begin cleaning a dialysis machine, chair, table, or blood pressure cuff—and NEVER bring the next patient’s supplies to the station—until the previous patient has had hemostasis secured and has COMPLETELY LEFT the dialysis station! Disinfect all external surfaces with an EPA-registered hospital bloodborne/tuberculocidal disinfectant (using 1:100 bleach for routine blood-tinged surfaces or 1:10 / 5,000 ppm bleach after visible blood spills). [E-23, E-43]',
          'External Venous & Arterial Pressure Transducer Protectors: Disposable hydrophobic 0.2 um transducer protector filters prevent blood in the extracorporeal tubing from entering internal machine pressure ports. Inspect filters during and after every treatment: if blood or saline wets the filter, replace it immediately AND inspect the machine-side port—if ANY fluid breached the back side of the filter, take the dialysis machine OUT OF SERVICE immediately so qualified biomedical technicians can disassemble and disinfect the internal pressure-sensing pathway before another patient uses it! [E-43]',
          'Centralized Clean Medication Preparation: Prepare all parenteral medications (heparin, erythropoiesis-stimulating agents, IV iron, saline flushes) in a dedicated clean room/area physically separated from dialysis stations. NEVER use rolling medication carts from station to station, never return used syringes/vials from a patient station back to the clean prep counter, and discard single-dose vials immediately. [E-08, E-43]'
        ]
      },
      {
        heading: '4. ANSI/AAMI/ISO 13959 & 23500 Water, Dialysate & Ultrapure Endotoxin Standards',
        body: 'Whereas a healthy person drinks ~14 L of water weekly across an intact acidic gut mucosa, a hemodialysis patient’s bloodstream is separated from ~360–450 Liters/week of dialysate water only by a thin dialyzer membrane—allowing low-molecular-weight bacterial lipopolysaccharide (endotoxin) fragments to cross directly and cause shock/pyrogenic reactions: [E-43, E-56]',
        bullets: [
          'Dialysis Product Water (ANSI/AAMI/ISO 13959 / ISO 23500-3): Total viable microbial count MUST be <100 CFU/mL, with a mandatory preventive ACTION LEVEL of >=50 CFU/mL; bacterial endotoxin MUST be <0.25 EU/mL, with a mandatory ACTION LEVEL of >=0.125 EU/mL. (Note: Older legacy AAMI RD52/CMS baseline regulations cited <200 CFU/mL and <2.0 EU/mL, which modern ISO/AAMI standards tightened substantially). [E-56]',
          'Conventional Dialysate Fluid (ANSI/AAMI/ISO 11663 / ISO 23500-5): Total viable bacteria <100 CFU/mL (action level >=50 CFU/mL) and bacterial endotoxin <0.5 EU/mL (action level >=0.25 EU/mL). [E-56]',
          'Ultrapure Dialysis Fluid (Mandatory for High-Flux Dialysis & Online Hemodiafiltration Feed): Total viable bacteria MUST be <0.1 CFU/mL (<10 CFU per 100 mL membrane filtration) and bacterial endotoxin MUST be <0.03 EU/mL, achieved by passing product water and bicarbonate dialysate through validated ultrafilters maintained per strict change schedules. [E-56]'
        ]
      }
    ],
    table: {
      headers: ['Hemodialysis Fluid / Safety Domain', 'Maximum Allowable Limit', 'Preventive Action Level / Mandatory Rule'],
      rows: [
        ['Dialysis Water (ISO 13959 / 23500-3) [E-56]', '< 100 CFU/mL | < 0.25 EU/mL', 'Action Level: >= 50 CFU/mL | >= 0.125 EU/mL -> disinfect loop & retest'],
        ['Conventional Dialysate (ISO 23500-5) [E-56]', '< 100 CFU/mL | < 0.5 EU/mL', 'Action Level: >= 50 CFU/mL | >= 0.25 EU/mL'],
        ['Ultrapure Dialysis Fluid [E-56]', '< 0.1 CFU/mL | < 0.03 EU/mL', 'Required for online HDF / high-flux; maintain endotoxin-retentive ultrafilters'],
        ['HBsAg+ Patient Segregation [E-43]', 'Dedicated Room + Machine + Supplies + Staff', 'Screen susceptible patients MONTHLY for HBsAg; HCV/HIV do NOT need dedicated machines'],
        ['Transducer Protector Wetted/Breached [E-43]', 'Zero internal fluid contamination', 'Remove machine OUT OF SERVICE immediately for internal biomed disinfection']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 23A. Dialysis Water Treatment Train (Carbon Beds -> Reverse Osmosis -> Distribution Loop) & Culture Methods',
        body: 'IPC leads inspecting an outpatient or acute bedside hemodialysis water room must understand both chemical hemolysis hazards and microbiological biofilm cultivation: [E-43, E-56]',
        bullets: [
          'Granular Activated Carbon (GAC) Tanks & Chlorine/Chloramine Hemolysis Checks: Two carbon beds in series ("worker" and "polisher") strip municipal free chlorine and monochloramine BEFORE water reaches the Reverse Osmosis (RO) membrane (chloramines pass through RO membranes and cause life-threatening acute oxidative methemoglobinemia and massive intravascular hemolysis!). Test total chlorine/chloramines (<0.1 mg/L limit) after the primary carbon tank BEFORE starting the first patient shift every day and at least every 4 hours during operation. [E-43, E-56]',
          'Why Post-Carbon Water Grows Biofilm & How to Culture Correctly: Because carbon beds strip all municipal chlorine biocide, water downstream in the RO and PEX/stainless distribution loop has ZERO residual disinfectant! Prevent stagnation via continuous loop recirculation (>1.5–3 ft/s velocity), zero dead-legs, no storage tanks where avoidable, and scheduled hot-water (>80 C), ozone, or peracetic acid loop disinfection. Culture dialysis water using nutrient-poor media (Tryptone Glucose Extract Agar TGEA or Reasoner’s 2A R2A—NEVER blood or chocolate agar, which starve waterborne oligotrophs!) incubated at 17–23 C for 7 days, paired with Limulus Amebocyte Lysate (LAL) endotoxin assays. [E-56]'
        ]
      },
      {
        heading: 'Extended 23B. Bedside Portable RO Units in the ICU & Bicarbonate Concentrate Hazards',
        body: 'Acute inpatient hemodialysis performed at ICU bedsides carries hidden plumbing and concentrate risks distinct from chronic centers: [E-38, E-43, E-56]',
        bullets: [
          'Portable RO Machines & Wall Drain Air-Gaps: Portable RO carts require their own pre-shift carbon chlorine/chloramine testing, scheduled chemical disinfection, and strict waste-drain air-gaps so contaminated hospital sewage/sink P-trap water NEVER backsiphons into the dialysis machine! [E-38, E-56]',
          'Liquid Sodium Bicarbonate Concentrate Biofilm: Liquid bicarbonate solution has an alkaline pH and salt profile that rapidly supports halotolerant Gram-negative rods (Burkholderia, Pseudomonas, Ralstonia). Mix bicarbonate with RO water fresh daily, disinfect mixing jugs/loops daily, discard unused open liquid bicarbonate within 24 hours (prefer sealed dry-powder online cartridges), and never "top off" residual concentrate. [E-43, E-56]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Intradialytic Complication / Audit Finding', 'Likely Root Cause', 'Immediate Clinical & IPC Response'],
      rows: [
        ['Chills, fever, hypotension 30–60 min into run (negative blood cultures)', 'Pyrogenic reaction from dialysate endotoxin (>0.25–0.5 EU/mL)', 'Stop/evaluate dialysis, draw blood cultures + machine water/dialysate CFU & LAL endotoxin [E-43, E-56]'],
        ['Cluster of Burkholderia / Ralstonia / Stenotrophomonas bacteremia', 'Contaminated RO loop, portable ICU RO, bicarbonate loop, or saline/heparin vials', 'Quarantine suspect machines/vial lots, audit central medication room & loop disinfection logs [E-08, E-43, E-56]'],
        ['New HBsAg seroconversion in previously negative patient', 'Shared multidose vial/cart, breached transducer, uncleaned clamp, or staff cross-care', 'Isolate immediately in HBV room; notify public health; screen exposed shift cohort & audit station turnover [E-39, E-43]'],
        ['Dialysis water culture = 65 CFU/mL (or endotoxin = 0.16 EU/mL)', 'Exceeds ISO 13959 Action Level (>=50 CFU/mL / >=0.125 EU/mL)', 'Trigger immediate water-loop disinfection & root-cause review BEFORE breaching <100 / <0.25 max limit [E-56]']
      ]
    },
    literatureNotes: [
      'CDC Chronic Hemodialysis IPC Recommendations (MMWR 2001) & APIC Dialysis Guide: Mandate HBsAg monthly screening, 4-part HBV isolation (room, machine, supplies, shift staff), transducer breach removal, and patient exit before station disinfection [E-43].',
      'ANSI/AAMI/ISO 13959 & ISO 23500-3/5 Public Benchmarks: Maintain dialysis water <100 CFU/mL (action >=50) and <0.25 EU/mL endotoxin (action >=0.125), and ultrapure fluid <0.1 CFU/mL and <0.03 EU/mL [E-56].',
      'CDC Safe Injection Practices: Prepare all IV dialysis medications in a dedicated clean area away from treatment chairs without rolling carts between stations [E-08, E-43].'
    ],
    sopChecklist: [
      'Audit station turnover by direct observation to confirm 100% of patients physically vacate the chair BEFORE EVS/dialysis technicians start surface disinfection. [E-43]',
      'Verify monthly HBsAg lab rosters for all anti-HBs <10 mIU/mL patients and confirm HBV isolation nurses are never co-assigned to susceptible patients on that shift. [E-43]',
      'Review monthly RO water and dialysate microbiology logs to ensure TGEA/R2A 7-day cultures (<100 CFU/mL, action >=50) and LAL endotoxin (<0.25 EU/mL, action >=0.125) are met, alongside pre-shift carbon total-chlorine logs (<0.1 mg/L). [E-56]',
      'Check arterial/venous pressure transducer protectors every session and verify a written lockout tag procedure removes any back-wetted machine for biomed internal disinfection. [E-43]'
    ],
    pitfalls: [
      'Pitfall: Culturing hemodialysis RO water on standard clinical 5% sheep-blood agar at 37 C for 24 hours—false-negative results miss oligotrophic water biofilm bacteria that require TGEA/R2A media at 17–23 C for 7 days! [E-56]',
      'Pitfall: Assigning a single dialysis nurse to simultaneously cover one HBsAg-positive patient in the isolation room and two unvaccinated HBsAg-negative patients in the main bay. [E-43]',
      'Pitfall: Replacing only the external disposable transducer filter after blood soaked completely through to the machine port without taking the machine out of service for internal sensor disinfection. [E-43]'
    ]
  }
);

MODULES.push(
  {
    id: 'm24', num: 24, tier: 'extended',
    title: 'Dental Infection Prevention, Waterline Biofilm (<=500 CFU/mL) & Handpiece Sterilization',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    readMin: 9, extReadMin: 19,
    evidence: ['E-42', 'E-26', 'E-27', 'E-16', 'E-37'],
    summary: 'CDC dental infection prevention standards covering mandatory between-patient heat sterilization of all handpieces and motors, dental unit waterline biofilm control (<=500 CFU/mL), sterile irrigation for oral surgery, clinical contact surface barriers vs. intermediate disinfection, and dental sharps/amalgam safety.',
    sections: [
      {
        heading: '1. Heat Sterilization of All Dental Handpieces, Motors & Rotary Attachments (Zero Wiping!)',
        body: 'During intraoral cutting, polishing, and scaling, negative pressure suck-back ("retraction") when rotary turbines decelerate draws blood, saliva, and respiratory microbes deep inside internal air/water channels and turbine bearings—where external disinfectant wipes can NEVER reach: [E-26, E-27, E-42]',
        bullets: [
          'Between-Every-Patient Heat Sterilization Mandate: ALL high-speed handpieces, slow-speed handpieces, reusable air-driven and electric handpiece motors, contra-angles, nosecones, reusable prophylaxis angles, ultrasonic/piezo scaler tips, and reusable metal air/water syringe tips MUST be cleaned, lubricated per manufacturer IFU, pouched, and HEAT-STERILIZED (steam autoclave preferred) between EVERY SINGLE patient! [E-27, E-42]',
          'Prohibited Shortcuts & Unvalidated Devices: Surface wiping with alcohol/disinfectant cloths, glut/OPA soaking, or high-level disinfection (HLD) of dental handpieces is UNACCEPTABLE. Procure only FDA-cleared/regulatory-validated handpieces with explicit sterilization IFUs; replace heat-sensitive components (such as single-use plastic prophylaxis cups/angles or air/water syringe tips) with disposable single-use versions. [E-26, E-42]'
        ]
      },
      {
        heading: '2. Dental Unit Waterlines (DUWL) Biofilm Physics & the <=500 CFU/mL Standard',
        body: 'Long, narrow-bore (1–2 mm diameter) polyurethane/PVC dental unit waterlines create a high surface-to-volume ratio and stagnant laminar boundary layers where municipal water bacteria rapidly build dense slime biofilms exceeding 100,000–1,000,000 CFU/mL if untreated—causing severe pediatric Mycobacterium abscessus jaw osteomyelitis, Legionella pneumonia, and Pseudomonas infections: [E-42]',
        bullets: [
          'EPA Safe Drinking Water Benchmark (<=500 CFU/mL): Water delivered from dental handpieces, ultrasonic scalers, and air/water syringes during ROUTINE non-surgical dental procedures MUST contain <=500 CFU/mL of heterotrophic water bacteria. [E-42]',
          'Why Independent Water Bottles Alone Fail: Switching from municipal tap plumbing to an independent reservoir bottle does NOT prevent biofilm! Biofilm must be actively controlled by combining (1) continuous or intermittent EPA-registered chemical waterline treatments (tablets, cartridges, silver/iodine/peroxide/chlorine compounds per dental chair IFU), (2) periodic "shock" disinfection cycles, (3) anti-retraction valves + discharging water/air for 20–30 seconds after every patient, and (4) scheduled quantitative microbiological DUWL water testing (in-office paddles or reference lab heterotrophic plate counts). [E-42]'
        ]
      },
      {
        heading: '3. Oral Surgical Procedures (Sterile Saline/Water ONLY) & Surface Barriers vs. Disinfection',
        body: 'Operative invasiveness dictates both irrigation sterility and operatory turnaround workflow: [E-26, E-42]',
        bullets: [
          'Surgical Dental Procedures — Bypass DUWLs Completely!: Whenever performing an oral surgical procedure that incises, excises, or reflects mucoperiosteal tissue or exposes bone (e.g., surgical tooth/wisdom extractions, periodontal flap surgery, dental implant osteotomy, apicoectomy, soft/hard tissue biopsy), NEVER use water from the dental unit waterline (even if it tests <=500 CFU/mL)! Deliver ONLY STERILE SALINE or STERILE WATER via a sterile bulb syringe, sterile single-use bypass tubing, or steam-sterilized peristaltic surgical irrigation pump. [E-42]',
          'Clinical Contact Surfaces (FDA-Cleared Barriers vs. Intermediate Disinfection): Operatory light handles, chair switches, X-ray tubeheads/exposure buttons, curing lights, and air/water syringe handles have crevices hard to wipe rapidly. Either cover them with impervious single-use plastic surface barriers changed with clean hands between EVERY patient (cleaning/disinfecting underneath if visibly breached and at day’s end), OR clean and disinfect between patients using an EPA-registered hospital disinfectant with an intermediate-level (tuberculocidal / HIV + HBV) claim when visibly contaminated with blood. [E-22, E-26, E-42]'
        ]
      },
      {
        heading: '4. Dental Sharps, Intraoral Radiography, Impressions & Mercury Amalgam Waste',
        body: 'Safe operatory mechanics protect dental personnel, dental laboratory technicians, and the environment simultaneously: [E-16, E-37, E-42]',
        bullets: [
          'Parenteral Carpules, One-Handed Scoop & Saliva Ejector Backflow: Anesthetic carpules and needles are single-patient-only; when multiple injections are given to the SAME patient from one syringe, recap using a one-handed scoop technique or rigid mechanical sheath-holder (never two-handed!). Never allow patients to close their lips tightly around low-volume saliva ejectors—vacuum drop creates reverse backflow of previous fluid sitting in suction tubing! [E-08, E-42]',
          'Digital X-Ray Sensors & Dental Laboratory Impressions: Steam-sterilize heat-tolerant intraoral X-ray film/sensor positioning rings/rods; sheath heat-sensitive digital X-ray sensors in FDA-cleared impervious barriers followed by IFU-approved cleaning and intermediate-level disinfection between patients. Rinse blood/saliva off dental impressions, prostheses, casts, and bite appliances at chairside, disinfect with an EPA-registered tuberculocidal/hospital disinfectant compatible with alginate/silicone, and label the lab bag with the specific disinfectant applied. [E-26, E-42]',
          'Extracted Teeth & Amalgam Mercury Hazard: Extracted teeth WITHOUT amalgam may be disposed of in regulated infectious medical waste (or autoclaved if used for pre-clinical student teaching). Extracted teeth CONTAINING DENTAL AMALGAM must NEVER be autoclaved or placed in medical waste destined for incineration—heat vaporizes toxic neurotoxic elemental mercury! Store amalgam-restored teeth in designated hazardous amalgam-waste recycling containers and maintain chairside amalgam separators. [E-37, E-42]'
        ]
      }
    ],
    table: {
      headers: ['Dental IPC Element', 'Required Standard / Threshold', 'Operational Action & Verification'],
      rows: [
        ['Handpieces, Motors & Prophy Angles [E-42]', 'Heat sterilization between EVERY patient', 'Clean, lubricate per IFU, pouch & steam autoclave (wiping/HLD forbidden)'],
        ['Routine Dental Unit Waterlines [E-42]', '<= 500 CFU/mL heterotrophic bacteria', 'Chemical DUWL treatment + 20–30 s flush post-patient + periodic CFU monitoring'],
        ['Oral Surgical Irrigation [E-42]', '0 CFU/mL — Sterile saline or sterile water ONLY', 'Bypass DUWL completely; use sterile syringe or sterile surgical tubing'],
        ['Digital Intraoral X-Ray Sensors [E-42]', 'FDA-cleared barrier + clean/disinfect per IFU', 'Autoclave heat-tolerant aiming rings/holders between every patient'],
        ['Extracted Teeth with Amalgam [E-37, E-42]', 'Hazardous mercury recycling (ZERO heat/autoclave)', 'Never place amalgam teeth in steam sterilizers or incinerated biohazard bags']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 24A. Investigating DUWL Failures (>500 CFU/mL) & Boil-Water Advisory Protocols',
        body: 'Discovering >500 CFU/mL on routine waterline monitoring—or receiving a municipal boil-water alert—requires immediate structured escalation to prevent pediatric/immunocompromised NTM or Legionella outbreaks: [E-42]',
        bullets: [
          'Failed DUWL Test (>500 CFU/mL or TNTC "Too Numerous To Count"): Take the affected dental unit waterline out of clinical use (or switch immediately to an alternate sterile water source), check for expired treatment cartridges, clogged inline microfilters, or dead-leg spare lines, perform an IFU-validated chemical "shock" disinfection across ALL lines on that chair, and RETEST to confirm <=500 CFU/mL before resuming routine waterline use. [E-42]',
          'Municipal Boil-Water Advisories: While an advisory is in effect, NEVER deliver public tap water to patients through the dental unit, ultrasonic scaler, or cup filler, and do not use tap water for staff handwashing! Switch self-contained closed-bottle units exclusively to sterile/distilled/boiled-cooled water (if isolated completely from municipal plumbing), use >=60% ABHR for unsoiled hands (or bottled/boiled water + soap), and flush all municipal building faucets/waterlines for 1–5 minutes PLUS disinfect DUWLs per IFU once utilities lift the advisory. [E-07, E-42]'
        ]
      },
      {
        heading: 'Extended 24B. Rotary Aerosol Control (High-Volume Evacuation & Rubber Dams) & Tabletop Sterilizer QA',
        body: 'Ultrasonic scalers, air-water syringes, and high-speed air turbines generate dense blood-and-saliva spatter and aerosols across a 1–2 meter radius around the dental chair: [E-16, E-27, E-42]',
        bullets: [
          'Source Aerosol Reduction + ASTM F2100 PPE: Apply rubber dams whenever clinically feasible and pair rotary/ultrasonic instrumentation with High-Volume Evacuation (HVE, >=8–10 mm bore suction) rather than relying on low-volume saliva ejectors alone. Wear ASTM F2100 Level 2 or Level 3 fluid-resistant surgical masks (changing masks between patients or sooner if wet from mist!), side-shielded goggles or full-face shields, protective gowns, and ASTM exam/surgical gloves (switching to fit-tested N95 + AIIR referral for urgent care of patients with active airborne infections). [E-16, E-17, E-21, E-42]',
          'Outpatient Dental Autoclave Quality Assurance: Monitor every load physically (time, temperature, pressure printout) and chemically (internal + external CI in every pouch), run daily Bowie-Dick tests on prevacuum tabletop autoclaves, and verify spore lethality AT LEAST WEEKLY using Geobacillus stearothermophilus biological indicators (with matching positive control lot)—never overload trays or release damp pouches! [E-27, E-29, E-42]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Dental Scenario / Outbreak Clue', 'Root Cause Mechanism', 'Corrective Engineering & SOP Fix'],
      rows: [
        ['Cervical lymphadenitis / jaw osteomyelitis after pediatric pulpotomy', 'Mycobacterium abscessus biofilm (>10^5 CFU/mL) in untreated DUWL used during pulp exposure', 'Treat & monitor all DUWLs <=500 CFU/mL; use sterile water/saline for surgical/pulpal exposure per protocol [E-42]'],
        ['Tabletop gravity autoclave fails weekly G. stearothermophilus BI', 'Overpacked pouches laid flat, trapped air pocket, worn door gasket, or premature cycle abort', 'Quarantine/recall loads since last negative BI; service sterilizer; place pouches on edge in rack [E-27, E-42]'],
        ['Visible moisture inside paper-plastic pouches after drying cycle', 'Wet pack -> strikethrough microbial wicking breaks sterile barrier', 'Reject & fully reprocess in fresh pouches; check steam drain strainer & full dry time [E-27, E-29]'],
        ['Cross-patient bloodborne risk on cordless slow-speed prophy motor', 'Unlisted motor lacked autoclave IFU and was only surface-wiped between patients', 'Retire non-autoclavable motors immediately; use FDA-cleared heat-sterilizable motors + single-use prophy angles [E-42]']
      ]
    },
    literatureNotes: [
      'CDC Guidelines for Infection Control in Dental Health-Care Settings (2003) & 2016 Summary: Heat-sterilize all handpieces and motors between patients, maintain DUWLs <=500 CFU/mL, use sterile saline/water for oral surgery, and run weekly spore BI tests [E-42].',
      'CDC Disinfection & Sterilization Guideline (2008/2024): Classify oral surgical instruments as Critical and mucosal dental instruments as Semicritical/Critical requiring heat sterilization whenever heat-tolerant [E-26, E-27].',
      'WHO Safe Management of Healthcare Waste (Blue Book): Segregate heavy-metal mercury/amalgam dental waste from infectious and incinerated streams [E-37].'
    ],
    sopChecklist: [
      'Inventory all clinic high-speed, slow-speed, electric motor, and ultrasonic attachments to verify enough serialized sets exist to heat-sterilize between 100% of patients without rushing cycles. [E-27, E-42]',
      'Maintain a quarterly/monthly DUWL heterotrophic bacteria testing log for every operatory chair verifying <=500 CFU/mL, with documented shock remediation for any exceedance. [E-42]',
      'Stock sterile saline/sterile water bags and sterile irrigation tubing kits in every surgical/implant operatory. [E-42]',
      'Verify weekly Geobacillus stearothermophilus BI spore logs and confirm an amalgam recycling container is labeled in the dental soiled-utility area. [E-27, E-37, E-42]'
    ],
    pitfalls: [
      'Pitfall: Sterilizing only the detachable contra-angle head while wiping the reusable air or electric handpiece motor on the bracket table with a disinfectant wipe. [E-42]',
      'Pitfall: Assuming distilled water poured into a dental chair’s independent reservoir bottle stays sterile—untreated tubing biofilm contaminates fresh distilled water to >10,000 CFU/mL within seconds! [E-42]',
      'Pitfall: Irrigating a surgical third-molar osteotomy or dental implant socket using the standard chairside air/water syringe connected to the dental unit waterline. [E-42]'
    ]
  },
  {
    id: 'm25', num: 25, tier: 'extended',
    title: 'Ophthalmology (TASS & Adenovirus Tonometers) & Sterile Pharmacy Compounding (USP <797>/<800>)',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-59', 'E-70', 'E-19', 'E-26', 'E-08'],
    summary: 'Preventing epidemic keratoconjunctivitis (Adenovirus tonometer sodium hypochlorite soaking + thorough rinse), Toxic Anterior Segment Syndrome (TASS heat-stable endotoxin & detergent residue elimination), and hospital compounding disasters under USP <797> positive cleanrooms and USP <800> negative hazardous-drug rooms with ASTM D6978 double gloves.',
    sections: [
      {
        heading: '1. Epidemic Keratoconjunctivitis (Adenovirus) & Applanation Tonometer Disinfection',
        body: 'Non-enveloped Adenovirus serotypes 8, 19, and 37 survive desiccated on slit lamps, chin rests, multi-dose eye-dropper tips, and Goldmann applanation tonometer prisms for weeks, causing explosive clinic outbreaks of severe sight-impairing epidemic keratoconjunctivitis (EKC): [E-12, E-59]',
        bullets: [
          'WHY 70% Alcohol & 3% H2O2 Wipes Fail on Tonometers: Brief wiping with 70% isopropyl alcohol swabs or 3% hydrogen peroxide pads does NOT reliably inactivate adenovirus (especially serotype 8) on applanation tonometer prisms—and repeated alcohol exposure crazes, swells, and cracks acrylic polymethylmethacrylate (PMMA) prism tips! [E-59]',
          'Verified 5,000 ppm Sodium Hypochlorite Soak + Mandatory Water Rinse: Immediately after measuring intraocular pressure, wipe the reusable Goldmann prism clean with a damp tissue, immerse the tip for 5 to 10 minutes in freshly prepared 5,000 ppm (0.5%, 1:10 household bleach) sodium hypochlorite, RINSE THOROUGHLY under sterile water (or clean running tap water followed by drying per IFU), and air-dry completely before touching the next eye—residual un-rinsed bleach causes severe toxic corneal epithelial sloughing and chemical keratitis! Alternatively, use sterile single-use disposable tonometer tips/covers, particularly for any patient with acute red/watery eye ("pink eye" fast-track isolation room!). [E-12, E-59]'
        ]
      },
      {
        heading: '2. Toxic Anterior Segment Syndrome (TASS): Endotoxin Physics & Intraocular CSSD Rules',
        body: 'Toxic Anterior Segment Syndrome (TASS) is an acute, sight-threatening STERILE postoperative inflammatory reaction of the anterior chamber presenting 12–48 hours after cataract or anterior-segment surgery (diffuse limbus-to-limbus corneal endothelial edema, fibrinous reaction, sterile hypopyon, dilated irregular pupil, secondary glaucoma): [E-59]',
        bullets: [
          'Why Autoclaving Alone Fails to Prevent TASS: Even when steam sterilization at 132–134 C kills 100% of viable bacteria inside an ultrasonic bath or lumen, heat-stable Gram-negative lipopolysaccharide (ENDOTOXIN), denatured ophthalmic viscosurgical device (OVD / viscoelastic), oxidized brass/copper particles, boiler steam impurities, preservatives, and microscopic subtilisin ENZYMATIC DETERGENT residues survive autoclaving intact and destroy human corneal endothelium upon injection into the anterior chamber! [E-27, E-59]',
          'Four Mandatory Ophthalmic Instrument Reprocessing Safeguards (ASCRS / AAO / ASORN / CDC): (1) Immediate Point-of-Use Flush: Never allow viscoelastic or balanced salt solution to dry inside phacoemulsification handpieces or narrow irrigation/aspiration (I/A) cannulas—flush immediately in the OR with generous volumes of STERILE DISTILLED or DEIONIZED WATER (or single-use cannulas); (2) Avoid Routine Enzymatic Detergents: Do NOT soak intraocular instruments in enzymatic detergents unless explicitly mandated by the specific device IFU (and if used, measure exact dilution and flush exhaustively); (3) Dedicated Ophthalmic Cleaning Basins & Ultrasonics: NEVER wash delicate intraocular microsurgical instruments in general surgical or GI washer-disinfectors/ultrasonic baths—dedicate ophthalmic-only ultrasonic units emptied, cleaned, disinfected with 70% alcohol, rinsed, and dried at least daily; (4) Final Rinse with Sterile Distilled/Deionized Water through all lumens before drying with filtered medical air and steam sterilizing. [E-26, E-59]'
        ]
      },
      {
        heading: '3. Sterile Non-Hazardous Pharmacy Compounding (USP <797> & ISO Class 5 Engineering)',
        body: 'Intravenous admixtures, total parenteral nutrition (TPN), cardioplegia, intrathecal injections, and compounded ophthalmic solutions bypass host mucosal defenses completely; microbial contamination in compounding pharmacies causes catastrophic nationwide fungal/bacterial bloodstream and meningitis outbreaks: [E-08, E-70]',
        bullets: [
          'ISO Class 5 Primary Engineering Control (PEC) Inside Positive Cleanroom Cascade: Perform sterile non-hazardous compounding inside a certified ISO Class 5 (<=3,520 particles >=0.5 um/m3) unidirectional HEPA laminar airflow workbench (LAFW) or isolator located inside a POSITIVE-pressure ISO Class 7 buffer room (>=30 ACH), accessed through a positive-pressure ISO Class 7/8 anteroom divided by a strict line of demarcation (clean side > dirty side > corridor pressure cascade >= +5.0 Pa / >=0.02 in. w.g. per USP <797> cleanroom design). [E-46, E-70]',
          'Garbing, "First Air" Discipline & Bedside Immediate-Use Limits: Don low-lint head/hair/beard covers, surgical mask, and shoe covers BEFORE surgical hand scrub, followed by non-shedding sterile/cleanroom gown and STERILE powder-free gloves wiped repeatedly with sterile 70% isopropyl alcohol; pass media-fill and gloved fingertip (<=3 CFU pass; >3 CFU action) competency tests; never block unidirectional HEPA "First Air" sweeping across vial stoppers (scrubbed with sterile 70% IPA pads) and syringe tips; and strictly restrict emergency ward "Immediate-Use" IV prep away from sinks within strict <=1-hour / <=4-hour administration cutoffs per policy (zero batching!). [E-08, E-38, E-70]'
        ]
      },
      {
        heading: '4. Hazardous Drug Compounding & Administration (USP <800> Negative C-SEC & ASTM D6978 Double Gloves)',
        body: 'Antineoplastic/cytotoxic chemotherapy, teratogenic immunosuppressants, and hormonal/antiviral hazardous drugs (NIOSH Hazardous Drug List) pose dual risks: the drug must remain sterile for the immunocompromised patient while zero vapor or aerosol escapes to harm pharmacy, nursing, or EVS staff: [E-19, E-70]',
        bullets: [
          'Negative-Pressure Containment Secondary Room (C-SEC) + Externally Vented C-PEC: Unlike non-hazardous positive cleanrooms, sterile hazardous drugs MUST be compounded inside an ISO Class 5 Containment Primary Engineering Control (C-PEC: e.g., Class II Type B2 100% total-exhaust Biological Safety Cabinet or CACI) housed inside a NEGATIVE-pressure Containment Secondary Engineering Control room (C-SEC: -2.5 to -7.5 Pa / 0.01–0.03 in w.g. negative relative to adjacent spaces, >=12–30 ACH, 100% exhausted directly outdoors with zero recirculation!). [E-46, E-70]',
          'ASTM D6978 Double Chemotherapy Gloves, Coated Gowns & Closed-System Transfer Devices (CSTDs): Standard exam gloves allow rapid cytotoxic drug permeation! Staff compounding or administering hazardous drugs MUST wear TWO PAIRS (double gloves: inner under gown cuff, outer over cuff) of powder-free gloves tested specifically under ASTM D6978 (evaluated at 35 +/- 1 C skin temperature for 240 minutes against a strict 0.01 ug/cm2/min permeation threshold—10x stricter than ASTM F739), changed at least every 30 minutes (or immediately if torn/contaminated), paired with disposable low-lint polyethylene/laminate-coated chemotherapy gowns (never cloth lab coats!) and mechanically leak-proof CSTDs during IV administration. [E-19, E-70]'
        ]
      }
    ],
    table: {
      headers: ['Ophthalmic / Pharmacy Domain', 'Engineering or Chemical Standard', 'Critical Failure Mode to Prevent'],
      rows: [
        ['Adenovirus Tonometer Prism [E-59]', '5,000 ppm (0.5%) bleach soak x 5–10 min + thorough water rinse', '70% alcohol wipes FAIL against adenovirus & crack PMMA; un-rinsed bleach burns cornea!'],
        ['Intraocular TASS Prevention [E-59]', 'Immediate sterile distilled H2O flush; avoid routine enzymes; dedicated ultrasonic', 'Heat-stable bacterial endotoxin & dried OVD/enzyme residue survive autoclaving!'],
        ['USP <797> Non-Hazardous Sterile Prep [E-70]', 'ISO Class 5 PEC inside POSITIVE-pressure ISO 7 cleanroom (>=30 ACH)', 'Ward sink-side batch IV mixing causes Serratia/Klebsiella sepsis outbreaks'],
        ['USP <800> Hazardous Drug Compounding [E-70]', 'Externally vented ISO 5 C-PEC inside NEGATIVE-pressure C-SEC (-2.5 to -7.5 Pa)', 'Positive room pressure would blow cytotoxic aerosols into pharmacy corridors'],
        ['Chemotherapy / Hazardous Drug PPE [E-19, E-70]', 'DOUBLE ASTM D6978 gloves (change q30m) + coated chemo gown + CSTD', 'Standard vinyl/untested nitrile exam gloves permit silent transdermal drug absorption']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 25A. Distinguishing Sterile TASS vs. Acute Infectious Bacterial Endophthalmitis',
        body: 'When two or more cataract patients return with acute red cloudy eyes within days of surgery, ophthalmologists and IPC leads must differentiate sterile TASS from infectious endophthalmitis immediately while freezing suspect surgical/CSSD inputs: [E-39, E-59]',
        bullets: [
          'Timing & Clinical Clues: TASS typically presents abruptly 12 to 48 hours post-op with dramatic limbus-to-limbus corneal edema, minimal-to-moderate pain, fixed/irregular pupil, high IOP, fibrin/hypopyon restricted to the anterior chamber, and negative Gram stain/cultures (treated with intensive topical corticosteroids). Acute infectious endophthalmitis typically presents later (days 3 to 7 post-op) with worsening deep ocular pain, lid swelling, conjunctival chemosis, dense posterior VITRITIS on B-scan/fundoscopy, and positive aqueous/vitreous tap cultures requiring emergent intravitreal antibiotics +/- vitrectomy. [E-59]',
          'Outbreak Investigation Checklist: Quarantine lot numbers of balanced salt solution (BSS), viscoelastic, trypan blue, intraocular lenses, and intracameral antibiotics (compounded cefuroxime/moxifloxacin dilution errors also cause TASS!); inspect phaco/I-A cannula lumens via borescope; test final rinse water and ultrasonic water for Gram-negative CFU and endotoxin; and check autoclave clean-steam generator/boiler additives (volatile amines/hydrazine carryover causes TASS!). [E-39, E-59, E-70]'
        ]
      },
      {
        heading: 'Extended 25B. Intravitreal Injection Clinic Asepsis & Cytotoxic Spill Response',
        body: 'Millions of outpatient intravitreal anti-VEGF injections occur annually in ambulatory eye rooms, while oncology wards require rehearsed cytotoxic spill containment: [E-08, E-19, E-37, E-70]',
        bullets: [
          'Outpatient Intravitreal Injection Bundle: Instill 5% povidone-iodine ophthalmic solution onto the conjunctival surface/cul-de-sac before injection (the single highest-evidence endophthalmitis preventive step—topical antibiotic drops DO NOT replace povidone-iodine and increase resistance!), use a sterile eyelid speculum so lashes never touch the needle, wear surgical masks AND enforce a strict "no-talking / no-coughing" rule for injector, assistant, and patient (prevents oral viridans Streptococcus droplet endophthalmitis!), and never split single-dose ophthalmic or systemic vials at chairside outside a USP <797> ISO Class 5 pharmacy hood! [E-08, E-59, E-70]',
          'Cytotoxic / Hazardous Drug Spill Kit Protocol: Restrict access, post warning signs, don respirator (N95/elastomeric if powder/vapor), goggles/face shield, impervious chemotherapy gown, shoe covers, and DOUBLE ASTM D6978 gloves; contain liquids with absorbent spill pads (dampen dry powders gently—never sweep), clean from outside-in three times using alkaline/oxidative deactivation wipe + detergent and water rinse, and seal all spill debris inside purple/yellow labeled hazardous cytotoxic waste containers for high-temperature incineration. [E-19, E-37, E-70]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Feature', 'Toxic Anterior Segment Syndrome (TASS)', 'Acute Infectious Endophthalmitis'],
      rows: [
        ['Typical Onset Post-Cataract [E-59]', 'Early: 12 – 48 hours', 'Delayed: 3 – 7 days (unless hypervirulent Gram-neg / Bacillus)'],
        ['Anatomic Involvement [E-59]', 'Anterior segment ONLY (limbus-to-limbus corneal edema)', 'Anterior + posterior segment (dense vitritis + lid edema + pain)'],
        ['Vitreous Tap / Culture [E-59]', 'Sterile (endotoxin / enzyme / chemical residue mediated)', 'Bacterial or fungal growth (CoNS, Strep, S. aureus, Pseudomonas)'],
        ['Primary IPC / CSSD Trigger [E-59, E-70]', 'Enzymatic detergent residue, shared ultrasonic endotoxin, dried OVD, compounded drug error', 'Breached povidone-iodine prep, contaminated drops/syringe, maskless oral droplets, wet pack']
      ]
    },
    literatureNotes: [
      'CDC Disinfection of Healthcare Equipment & AAO Tonometer Report (2017): Soak applanation tonometer prisms 5–10 min in 5,000 ppm sodium hypochlorite followed by thorough water rinsing and drying; 70% alcohol wipes fail against adenovirus [E-59].',
      'ASCRS / AAO / ASORN OICS TASS Guidelines (2018): Flush intraocular lumens immediately with sterile distilled water, avoid routine enzymatic detergents and shared ultrasonic baths, and perform final sterile distilled water rinses [E-59].',
      'CDC/NIOSH Hazardous Drug Guidance & USP <797>/<800> Public Scope: Compound non-hazardous CSPs in ISO 5 PECs within positive cleanrooms and hazardous drugs in externally vented ISO 5 C-PECs within negative C-SEC rooms wearing double ASTM D6978 gloves [E-19, E-70].'
    ],
    sopChecklist: [
      'Replace 70% alcohol pads at ophthalmology slit lamps with either single-use disposable tonometer tips OR a timer-controlled 5,000 ppm bleach soak + sterile water rinse station remade every 24 hours. [E-24, E-59]',
      'Segregate cataract/anterior-segment microsurgical trays completely from general/orthopedic/GI CSSD sinks and ultrasonic cleaners, verifying daily sterile distilled final-rinse logs. [E-59]',
      'Audit pharmacy cleanroom daily differential pressure logs (positive >=+5.0 Pa cascade for USP <797> buffer rooms; negative -2.5 to -7.5 Pa for USP <800> hazardous C-SEC rooms) and sterile 70% IPA glove/vial wiping. [E-70]',
      'Verify oncology nursing and pharmacy carts stock ASTM D6978-certified chemotherapy gloves (not generic ASTM D6319 exam gloves lacking D6978 labeling), CSTDs, and intact cytotoxic spill kits. [E-19, E-70]'
    ],
    pitfalls: [
      'Pitfall: Placing a bleach-disinfected Goldmann tonometer prism back onto a patient’s eye without rinsing off all residual 5,000 ppm sodium hypochlorite, causing an immediate painful corneal chemical burn! [E-59]',
      'Pitfall: Running delicate cataract phaco handpieces and cannulas through the same enzymatic ultrasonic bath used for orthopedic or laparoscopic surgical instruments—autoclaving bakes Gram-negative endotoxin onto the lumens and triggers a TASS cluster. [E-59]',
      'Pitfall: Splitting a single-dose intravenous Avastin (bevacizumab) vial into multiple tuberculin syringes on an outpatient eye clinic counter for multiple patients over days instead of compounding under USP <797> ISO Class 5 pharmacy controls—a notorious cause of blinding Streptococcus/Pseudomonas endophthalmitis outbreaks! [E-08, E-70]'
    ]
  },
  {
    id: 'm26', num: 26, tier: 'extended',
    title: 'Long-Term Care Enhanced Barrier Precautions (EBP), Ambulatory Care & Humanitarian Field IPC',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 9, extReadMin: 19,
    evidence: ['E-51', 'E-02', 'E-13', 'E-36', 'E-37', 'E-41'],
    summary: 'Applying CDC Nursing Home Enhanced Barrier Precautions (gown + gloves during 8 high-contact care activities without room restriction), securing ambulatory/outpatient triage and device reprocessing accountability, and adapting WHO Minimum Requirements & WASH FIT to refugee camps and humanitarian field hospitals.',
    sections: [
      {
        heading: '1. CDC Nursing Home Enhanced Barrier Precautions (EBP): The 8 High-Contact Activities',
        body: 'Skilled nursing facilities and nursing homes serve as permanent residences where months-long Contact Isolation room confinement causes depression, functional decline, and pressure injuries—yet silent MDRO colonization often exceeds 50%. CDC Enhanced Barrier Precautions (EBP, updated April 2024 / CMS QSO-24-08-NH) target PPE precisely to the highest-transfer care moments WITHOUT restricting residents to their rooms: [E-51]',
        bullets: [
          'Mandatory Gown + Gloves During the 8 High-Contact Resident Care Activities: Staff don a clean isolation gown and disposable gloves (after hand hygiene) strictly before performing any of these 8 activities: (1) Dressing, (2) Bathing / showering, (3) Transferring (bed-to-chair, lift, ambulation support with extensive body contact), (4) Providing hygiene (brushing teeth, combing hair, shaving), (5) Changing linens, (6) Changing briefs or assisting with toileting, (7) Device care or use (accessing/flushing/dressing a central line, urinary catheter, feeding tube, or tracheostomy/ventilator), and (8) Wound care (any skin opening requiring a dressing). [E-51]',
          'Zero Room Restriction & Normal Communal Living: Residents on EBP are NOT restricted to their rooms, do NOT wear PPE in hallways, and participate freely in communal dining, physical therapy gyms, and social activities (provided wound dressings are intact and secretions/excretions are contained). Casual low-contact interactions—handing oral medications, taking a quick temperature/pulse, or chatting—do NOT require gown/gloves unless Standard Precautions apply. [E-51]'
        ]
      },
      {
        heading: '2. EBP Eligibility Criteria vs. When Full Contact Precautions Still Apply in LTCFs',
        body: 'Understanding who qualifies for EBP—and when to escalate immediately to full Contact Precautions with room restriction—is essential for nursing home IPC Preventionists: [E-12, E-51]',
        bullets: [
          'Two Broad EBP Indication Groups (Indefinite Duration During Stay): EBP applies to ALL nursing home residents with (A) infection OR colonization with a CDC-targeted MDRO (pan-resistant organisms, CRE, Candida auris, MRSA, ESBL-producing Enterobacterales, VRE, MDR Pseudomonas aeruginosa, or CRAB—whenever Contact Precautions do not otherwise apply), OR (B) ANY chronic wound (pressure ulcer, diabetic foot ulcer, unhealed surgical wound, venous stasis ulcer) OR ANY indwelling medical device (central venous catheter, indwelling urinary catheter, gastrostomy/nasogastric feeding tube, or tracheostomy/ventilator) REGARDLESS of whether the resident has ever tested positive for an MDRO! [E-51]',
          'When Full Contact Precautions (Gown + Gloves on ALL Room Entries + Room Restriction) MUST Be Used Instead: Escalate from EBP to full Contact Precautions whenever the resident has (1) acute infectious diarrhea (e.g., C. difficile, Norovirus), (2) draining wounds, secretions, or excretions that CANNOT be contained within dressings/briefs, (3) ectoparasites/specific conditions (e.g., Scabies until 24 h post-treatment), or (4) on units experiencing ongoing uncontrolled acute MDRO transmission per public health direction. (Reminder: EBP applies ONLY to nursing homes/LTCFs; acute-care hospitals continue to use Contact Precautions!). [E-12, E-51]'
        ]
      },
      {
        heading: '3. Ambulatory Care, Outpatient Procedure Suites & Office Reprocessing Governance',
        body: 'More invasive procedures now occur in freestanding ambulatory surgery centers, endoscopy suites, oncology infusion clinics, pain clinics, and physician offices than in inpatient wards—often with lean staffing and fragmented IPC oversight: [E-02, E-04, E-41]',
        bullets: [
          'Reception "Mask, Separate, Alert" Triage: Post visual cough/rash alerts with tissues, ASTM medical masks, and ABHR at the front door; escort febrile rash (Measles, Varicella, Mpox) or chronic/hemoptysis coughers (TB) immediately out of crowded waiting rooms into a designated closed-door exam room (or outdoor/car check-in workflow), and honor post-exit air-clearance wait times before seating the next patient. [E-13, E-46]',
          'Ambulatory Injection & Reprocessing Accountability: Designate at least one trained individual with dedicated hours for clinic IPC oversight; audit multi-patient pain/orthopedic/ cosmetic clinics relentlessly for Safe Injection compliance (never reuse syringes, never use single-dose vials for >1 patient, never pre-draw unlabeled syringes in the morning); and audit tabletop autoclaves and high-level disinfection of vaginal/rectal ultrasound probes, flexible nasopharyngoscopes, and cystoscopes against manufacturer IFUs and MEC/BI logs. [E-02, E-08, E-26, E-28, E-41]'
        ]
      },
      {
        heading: '4. Humanitarian Emergencies, Displaced/Refugee Camps & Field Hospital IPC Minimums',
        body: 'Armed conflict, floods, earthquakes, and displacement camps combine severe overcrowding, interrupted water/power grids, trauma wounds, and malnutrition—creating explosive risk for Measles, Cholera, Shigella, Hepatitis E, Tetanus, MDR war-wound infections, and VHF: [E-02, E-36, E-37]',
        bullets: [
          'WHO Minimum Requirements & Syndromic Gate Triage: Establish a covered outdoor screening point BEFORE the main OPD/tent entrance to separate (1) acute watery diarrhea -> Oral Rehydration Point (ORP) / Cholera Treatment Unit, (2) fever + rash -> Measles isolation tent (with urgent camp MMR vaccination campaign), and (3) unexplained hemorrhage/VHF or severe ARI -> high-isolation zone. Maintain >=1–2 meters between field cots with 1 patient per bed and maximize cross-ventilation. [E-02, E-13, E-14, E-58]',
          'Emergency WASH FIT, Local ABHR & Field Waste Pit Security: Ensure safe chlorinated water storage with 0.2–0.5 mg/L free residual chlorine at tap points (higher during diarrhea outbreaks), deploy WHO Formulation I/II locally produced ABHR (after 72-hour H2O2 spore quarantine) alongside foot-operated/Veronica handwashing stations at every tent entrance and latrine, use pressure-steam autoclaves (electric, fuel-heated, or solar) rather than boiling whenever possible for surgical kits, and construct fenced, locked waste zones with 3-bin segregation (3/4 fill limit), lined placenta/organic pits, sharps pits, and dual-chamber high-temperature incinerators located downwind and >=30 m away from groundwater sources. [E-06, E-27, E-36, E-37]'
        ]
      }
    ],
    table: {
      headers: ['Care Setting', 'Target Situation / Population', 'Core Precaution & Operational Standard'],
      rows: [
        ['Nursing Home (EBP) [E-51]', 'Targeted MDRO OR any chronic wound / indwelling line, Foley, PEG, trach', 'Gown + Gloves ONLY during 8 high-contact care activities; NO room restriction'],
        ['Nursing Home (Contact) [E-12, E-51]', 'Acute diarrhea (C. diff / Noro), uncontained wound drainage, Scabies', 'Gown + Gloves on ALL room entries + temporary room restriction'],
        ['Outpatient / Ambulatory Clinic [E-02, E-13]', 'Waiting room febrile rash / cough; office endocavitary probes / vials', 'Immediate reception mask & room separation; strict 1-patient single-dose vials & HLD logs'],
        ['Humanitarian Field Hospital [E-02, E-36, E-37]', 'IDP/refugee camp OPD, trauma & maternity tents', 'Pre-entry syndromic triage; 0.2–0.5 mg/L residual drinking-water Cl; WHO ABHR; fenced sharps/waste pits']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 26A. Operationalizing EBP Workflow Between Roommates Without Cross-Contamination',
        body: 'Because many long-term care rooms are semi-private (two residents sharing one room and bathroom), sloppy PPE habits during EBP care easily transfer CRE, C. auris, or MRSA from Resident A to Resident B: [E-44, E-51]',
        bullets: [
          'One Resident = One Gown & Glove Cycle: Mount clean discreet PPE caddies outside (or just inside) resident doorways and place covered foot-pedal trash bins INSIDE the room near the exit. Staff may wear the same gown across consecutive bundled tasks on the SAME resident (changing gloves + performing hand hygiene when moving from a soiled brief/wound to a clean feeding tube or face!), but MUST doff both gown and gloves and perform hand hygiene BEFORE touching roommate Resident B or Resident B’s bed/curtain/table! [E-05, E-15, E-51]',
          'Shared Bathroom & Therapy Gym Hygiene: Disinfect shared shower chairs, Hoyer mechanical lift slings (dedicate slings per resident or launder between residents!), rehab therapy mats, and commodes after EVERY resident use—using an EPA List P / sporicidal disinfectant whenever Candida auris or C. difficile is present in the facility. [E-44, E-51]'
        ]
      },
      {
        heading: 'Extended 26B. WASH FIT Incremental Improvement Cycles & Climate-Resilient IPC in Resource-Limited Facilities',
        body: 'WHO/UNICEF WASH FIT (2nd edition, 2022) empowers primary health centers, rural district hospitals, and field clinics to close infrastructure gaps systematically without waiting years for major capital rebuilds: [E-02, E-37]',
        bullets: [
          'Five-Step WASH FIT Cycle Across 7 Domains: (1) Assemble a multidisciplinary facility team (including cleaners, waste handlers, nurses, and community/gender disability representatives — GEDSI), (2) Conduct a visual walk-through scoring Water, Sanitation, Hand Hygiene, Waste, Cleaning, Energy/Environment, and Management indicators (Meets = 2, Partially meets = 1, Does not meet = 0), (3) Rank hazards by clinical infection risk and climate vulnerability (flood/drought backup tanks, solar lighting/autoclaves), (4) Execute immediate low-cost fixes first (e.g., color-coded waste bins, daily 0.1%/0.5% bleach station, bedside ABHR bottles), and (5) Re-audit every 6–12 months. [E-36, E-37]'
        ]
      }
    ],
    extendedTable: {
      headers: ['The 8 CDC Nursing Home EBP High-Contact Care Activities [E-51]', 'Why MDRO Transfer Risk Is High', 'Additional Device / Task Safeguard'],
      rows: [
        ['1. Dressing & 2. Bathing / Showering', 'Extensive torso/axilla/groin skin-to-uniform contact', 'Disinfect shared shower room/chair immediately after resident exits'],
        ['3. Transferring & 4. Providing Hygiene', 'Close physical lifting/hugging; oral/facial secretion contact', 'Use resident-dedicated mechanical lift sling; clean sink/counter after oral care'],
        ['5. Changing Linens & 6. Briefs / Toileting', 'Heavy shedding of skin scales (MRSA/C. auris) & enteric CRE/VRE', 'Roll soiled linen inward without shaking; change gloves + HH before clean care'],
        ['7. Indwelling Device Care/Use & 8. Wound Care', 'Direct portal of entry for invasive bacteremia, CAUTI, VAP, or osteomyelitis', 'Perform Moment 2 hand hygiene + fresh clean/sterile gloves right before aseptic hub/dressing work']
      ]
    },
    literatureNotes: [
      'CDC Enhanced Barrier Precautions in Nursing Homes (2022 / April 2024 update & CMS QSO-24-08-NH): Wear gown + gloves during the 8 high-contact care activities for targeted MDROs OR chronic wounds/indwelling devices without room restriction [E-51].',
      'WHO Minimum Requirements for IPC Programmes (2019): Establish baseline staffing, triage, clean water, hand hygiene, sterilization, and waste safeguards in every primary, secondary, and field facility [E-02].',
      'WHO/UNICEF WASH FIT (2nd ed., 2022) & WHO Blue Book (2014): Drive incremental facility improvements across 7 WASH/climate/GEDSI domains and enforce 3/4-full hazardous waste/sharps limits [E-36, E-37].'
    ],
    sopChecklist: [
      'In nursing homes, post visual EBP cue cards listing the 8 high-contact activities outside qualifying rooms (without posting confidential diagnosis names in public hallways) and stock point-of-use gown/glove caddies + exit trash receptacles. [E-40, E-51]',
      'In ambulatory clinics, designate a named IPC Lead, complete Sheet 9 pre-rollout policy verification, and audit waiting-room rash/cough triage plus single-dose vial compliance monthly. [E-08, E-13, E-41]',
      'In humanitarian or rural clinics, conduct a baseline 7-domain WASH FIT walk-through, test point-of-use drinking water free residual chlorine (0.2–0.5 mg/L daily), and lock sharps/infectious waste pits at 3/4 capacity. [E-36, E-37]'
    ],
    pitfalls: [
      'Pitfall: Confining a nursing home resident with a PEG feeding tube or chronic sacral pressure ulcer to their bedroom 24/7 under EBP—EBP NEVER restricts residents from communal dining or activities unless they have acute diarrhea or uncontained secretions! [E-51]',
      'Pitfall: Trying to apply Nursing Home Enhanced Barrier Precautions inside an acute-care hospital medical-surgical ward or ICU—acute-care hospitals must use standard Contact Precautions for targeted MDROs. [E-51]',
      'Pitfall: Wearing the same EBP gown and gloves from Bed A directly over to turn roommate Bed B in a semi-private skilled nursing room. [E-51]'
    ]
  },
  {
    id: 'm27', num: 27, tier: 'extended',
    title: 'Healthcare HVAC Engineering, ASHRAE 170, Construction ICRA & Legionella Water Management',
    tracks: ['all', 'evs', 'ipc_lead'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-46', 'E-11', 'E-38', 'E-26'],
    summary: 'Complete healthcare building engineering specifications for AIIR, Protective Environment, Operating Rooms, Bronchoscopy, and CSSD under CDC & ASHRAE 170, the 4x4 Construction Infection Control Risk Assessment (ICRA Classes I–IV) matrix, and ASHRAE 188 / CDC Water Management Programs for Legionella and cardiac heater-cooler M. chimaera.',
    sections: [
      {
        heading: '1. Healthcare HVAC & ANSI/ASHRAE/ASHE Standard 170 Pressure, ACH, Temp & Humidity Specs',
        body: 'Engineered pressure gradients (>=2.5 Pa / 0.01 inch water gauge), air change rates (ACH), laminar/directional diffuser geometry, temperature, relative humidity (RH), and MERV/HEPA filtration continuously govern airborne pathogen containment and surgical/sterile protection: [E-11, E-26, E-46]',
        bullets: [
          'Airborne Infection Isolation Room (AIIR): NEGATIVE pressure (>= -2.5 Pa relative to corridor/anteroom), >=12 total ACH in new/renovated facilities (>=6 ACH existing), >=2 outdoor ACH, 21–24 C (70–75 F), <=60% RH, self-closing door, and 100% direct exhaust outdoors (>=25 ft from air intakes/windows, or through certified 99.97% HEPA filtration if recirculation is unavoidable). [E-11, E-46]',
          'Protective Environment (PE — Allogeneic HSCT): POSITIVE pressure (>= +2.5 Pa), >=12 total ACH (>=2 outdoor ACH), incoming supply air filtered through 99.97% HEPA filters (>=0.3 um particles), well-sealed room envelope, and clean-to-patient-to-exhaust directional flow. [E-11, E-46]',
          'Operating Room (OR): POSITIVE pressure (>= +2.5 Pa), >=15 total ACH (>=3 outdoor ACH per CDC; >=20 total / >=4 outdoor ACH under current ASHRAE 170 editions), 20–24 C (68–75 F), 20%–60% RH (suppressing both electrostatic discharge/dryness and fungal condensation), MERV 14/16 (or ceiling HEPA canopy for orthopedic joint implants), ceiling unidirectional supply down across the table to low near-floor exhaust grilles, and closed doors. [E-46]',
          'Bronchoscopy / Sputum Induction / Autopsy & CSSD Zones: Bronchoscopy, sputum induction, and autopsy suites require NEGATIVE pressure (-2.5 Pa), >=12 ACH, and direct outdoor exhaust. In CSSD, the Soiled Decontamination room requires NEGATIVE pressure (-2.5 Pa), >=6–10 ACH, and cooler 16–20 C (60–68 F, 30%–60% RH) for staff wearing fluid-resistant PPE, whereas Clean Assembly/Packaging and Sterile Storage require POSITIVE pressure (+2.5 Pa), >=4–10 ACH, <=24 C, and <=60%–70% RH so sterile wraps remain dry and intact. [E-26, E-46]'
        ]
      },
      {
        heading: '2. Construction & Renovation ICRA 4x4 Matrix (Types A–D x Patient Risk -> Classes I–IV)',
        body: 'Cutting drywall, lifting ceiling tiles, demolishing walls, or shutting off domestic water pipes unleashes massive clouds of lethal Aspergillus fumigatus conidia and sloughs Legionella biofilm into hospital taps. A formal multidisciplinary Infection Control Risk Assessment (ICRA) MUST be signed BEFORE any project starts: [E-46]',
        bullets: [
          'Step 1 — Grade Construction Activity Type (A through D): Type A = Non-invasive inspection/visual check (removing max 1 ceiling tile per 50 sq ft for brief visual inspection with immediate replacement); Type B = Small-scale, short-duration activity generating minimal dust (cutting small access chases, pulling IT cables with immediate misting/containment); Type C = Work generating moderate-to-high dust or requiring >1 shift (sanding drywall, removing floor coverings/casework/ceiling grids, minor duct/cable demolition); Type D = Major multi-shift demolition, structural renovation, and new construction. [E-46]',
          'Step 2 — Grade Affected & Adjacent Patient Risk Group: Low Risk = Administrative offices (non-patient); Medium Risk = Outpatient clinics, radiology/nuclear med, physical therapy, cardiology/echocardiography; High Risk = Emergency Dept, Labor & Delivery, nurseries, pediatrics, general medical/surgical wards, post-anesthesia recovery, clinical labs; Highest Risk = Any immunocompromised/oncology/HSCT PE unit, burn unit, all ICUs/NICUs, Operating Rooms, cardiac cath/angiography, CSSD sterile processing, pharmacy cleanrooms, and dialysis. [E-46]',
          'Step 3 — Enforce ICRA Class I–IV Engineering Controls: Matrix intersection assigns Class I, II, III, or IV (and Class V exterior site controls in ASHE ICRA 2.0). Any Class III or Class IV project mandates a SIGNED IPC PERMIT posted at the worksite, floor-to-structural-deck rigid/impervious fire-rated dust barriers (not just dropped ceiling height!), continuous NEGATIVE air pressure (>=-2.5 Pa logged continuously) exhausted outdoors or via DOP-certified portable HEPA negative-air machines, sealed HVAC return ducts inside the work zone, worker anterooms (HEPA-vacuuming or removing coveralls/booties before stepping onto sticky walk-off mats), gasketed covered debris carts, and full EVS terminal cleaning + air-settling clearance BEFORE removing barriers! [E-22, E-46]'
        ]
      },
      {
        heading: '3. ASHRAE 188 / CDC Water Management Programs (WMP) for Legionella & Premise Plumbing',
        body: 'Complex hospital premise plumbing with long horizontal runs, variable ward occupancy, low-flow electronic sensor faucets, and warm mixing zones (25 C–42 C / 77 F–108 F ideal Legionella growth range) amplifies Legionella pneumophila, Pseudomonas aeruginosa, Burkholderia cepacia, and nontuberculous mycobacteria (NTM): [E-38, E-46]',
        bullets: [
          'Seven-Step Facility Water Management Program (ASHRAE 188 / CDC): (1) Charter a multidisciplinary WMP team (IPC, Facilities Engineering, EVS, Risk/Admin), (2) Map building water flow diagrams from municipal main entry through heaters, storage tanks, loops, cooling towers, and end-fixtures, (3) Identify stagnation/thermal/aerosol hazard points, (4) Establish measurable control limits, (5) Monitor temperatures & residual biocide routinely, (6) Define pre-scripted corrective actions when limits slip, and (7) Validate program effectiveness via clinical Legionella urine-antigen/respiratory culture surveillance and environmental Legionella culture verification (confirming zero healthcare-onset Legionnaires’ disease!). [E-46]',
          'Thermal, Hydraulic & Biocide Control Limits: Eliminate capped "dead-leg" pipe stubs during renovations; keep cold water circulating/delivered <20 C (<68 F where climatically achievable); store domestic hot water >=60 C (140 F) and circulate return loops >=51 C (124 F) (using point-of-use thermostatic anti-scald mixing valves located as close to taps as plumbing codes permit); maintain detectable disinfectant residual (e.g., >=0.2–0.5 mg/L free chlorine or monochloramine at distal outlets); and flush low-use/unoccupied patient rooms and eyewash stations weekly. [E-38, E-46]'
        ]
      },
      {
        heading: '4. High-Risk Water-Using Devices: Ice Machines, Cooling Towers & Cardiac Heater-Coolers (M. chimaera)',
        body: 'Specialized hospital machines holding warm or stagnant water create direct aerosol or ingestion pathways into vulnerable surgical and immunocompromised patients: [E-46]',
        bullets: [
          'Hospital Ice Machines & Decorative Fountains: PROHIBIT decorative indoor water fountains/waterwalls in patient-care buildings (notorious Legionella aerosolizers!). Use hands-free automatic optical/lever ice-dispensing machines rather than open chest scoop-bins; clean, descale, and sanitize internal ice chutes, water troughs, and condenser coils on strict manufacturer schedules; and avoid giving tap water or machine ice to profoundly neutropenic HSCT/transplant patients. [E-46, E-71]',
          'Open-Chest Cardiac Surgery Heater-Cooler Devices (Mycobacterium chimaera Alert!): Non-sterile water circulating inside cardiac bypass Heater-Cooler Device (HCD) tanks does not touch patient blood directly, YET internal tank biofilm of Mycobacterium chimaera becomes aerosolized by the HCD’s cooling fan exhaust, settling onto open sternotomies and prosthetic heart valves/vascular grafts to cause indolent, fatal disseminated endocarditis/osteomyelitis months to 5+ years post-surgery! Follow FDA/CDC/manufacturer rules strictly: position HCD exhaust vents away from the surgical table toward the OR wall exhaust (or place the HCD outside the OR / inside an approved containment housing), use ONLY sterile or 0.22 um filtered water, execute scheduled disinfection/tubing changes, and immediately remove any cloudy/foul-smelling HCD from service. [E-46]'
        ]
      }
    ],
    table: {
      headers: ['Hospital Space / System', 'Pressure & Minimum ACH', 'Temp, RH & Critical Filtration / Water Limit'],
      rows: [
        ['AIIR (Airborne Isolation) [E-11, E-46]', 'Negative (-2.5 Pa) | >=12 ACH new (>=6 old)', '21–24 C, <=60% RH; direct outdoor exhaust or 99.97% HEPA'],
        ['Protective Environment (PE) [E-11, E-46]', 'Positive (+2.5 Pa) | >=12 ACH (>=2 outdoor)', '99.97% HEPA supply (>=0.3 um); sealed room; zero plants/dust'],
        ['Operating Room (OR) [E-46]', 'Positive (+2.5 Pa) | >=15–20 ACH (>=3–4 out)', '20–24 C, 20%–60% RH; ceiling laminar supply -> low wall exhaust'],
        ['CSSD Dirty vs. Clean [E-26, E-46]', 'Dirty: Negative (>=6–10 ACH) | Clean: Positive', 'Dirty 16–20 C; Sterile storage <=24 C & <=60–70% RH (protect wraps)'],
        ['Domestic Water Loop (WMP) [E-38, E-46]', 'Hot stored >=60 C (return >=51 C) | Cold <20 C', 'Eliminate dead-legs; maintain Cl residual; weekly low-use flushing']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 27A. Complete 4x4 ICRA Lookup Matrix & Dual-Hazard (HSCT + Airborne TB/Varicella) Room Engineering',
        body: 'Two classic advanced IPC engineering challenges test both facility certification exams and real-world hospital safety: [E-11, E-46]',
        bullets: [
          'How to Read the 4x4 ICRA Matrix: Type A work is Class I for Low/Med/High risk and Class II for Highest risk. Type B work is Class II for Low/Med/High risk and Class III/IV for Highest risk. Type C work is Class II (Low), Class III (Medium), Class III/IV (High), and Class IV (Highest). Type D major demolition is Class III/IV (Low) and mandatory Class IV across ALL Medium, High, and Highest patient-risk zones! Never allow a contractor to pop open >1 ceiling tile near an ICU, OR, NICU, CSSD, or oncology ward without a containment cube or Class III/IV barrier. [E-46]',
          'Dual-Hazard Isolation (Severely Immunocompromised Allogeneic HSCT Patient Who Develops Active Pulmonary TB or Disseminated Varicella!): Putting this patient in a standard negative-pressure AIIR sucks corridor Aspergillus spores into the room and kills the patient; putting them in a standard positive-pressure PE room blows M. tuberculosis or Varicella out into the oncology corridor! Engineered CDC solution: place the patient inside a HEPA-supplied PE room equipped with an ANTEROOM—either keeping the anteroom at NEGATIVE pressure relative to both the corridor and patient room (acting as an airlock sink exhausting outdoors/HEPA) OR keeping the anteroom positive to both while running a dedicated outdoor/HEPA exhaust on the patient room—paired with staff fit-tested N95 respirators. NEVER flip reversible room pressure switches back and forth manually! [E-11, E-46]'
        ]
      },
      {
        heading: 'Extended 27B. Recommissioning Vacant Hospital Floors & Responding to Municipal Water Main Breaks',
        body: 'Shutting down a hospital wing for 3 weeks—or experiencing a street water-main depressurization—drops plumbing chlorine residuals to zero and dislodges thick iron/biofilm scale: [E-38, E-46]',
        bullets: [
          'Post-Outage & Recommissioning Protocol: Whenever building water pressure drops unexpectedly or a closed floor prepares to reopen, restrict tap water for drinking/ice/clinical use, remove and clean/replace faucet aerators and laminar-flow straighteners (aerators trap sediment and biofilm—prefer non-aerating laminar flow devices in high-risk clinical sinks, or clean regularly), perform systematic thermal (>=60–71 C with scald guards) or hyperchlorination flushing from main risers out to every distal tap, verify free chlorine residual and clarity, and collect confirmatory Legionella samples in high-risk transplant/ICU wings before admitting patients. [E-38, E-46]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Patient Risk Group (ICRA)', 'Type A (Visual Inspection)', 'Type B (Small / Low Dust)', 'Type C (Mod-High Dust)', 'Type D (Major Demolition)'],
      rows: [
        ['Low Risk (Offices)', 'Class I', 'Class II', 'Class II', 'Class III / IV [E-46]'],
        ['Medium Risk (OPD / Radiology / PT)', 'Class I', 'Class II', 'Class III', 'Class IV (Permit) [E-46]'],
        ['High Risk (ED / L&D / Peds / Surg)', 'Class I', 'Class II', 'Class III / IV (Permit)', 'Class IV (Permit) [E-46]'],
        ['Highest Risk (ICU / OR / HSCT / NICU / CSSD)', 'Class II', 'Class III / IV (Permit)', 'Class IV (Permit)', 'Class IV (Mandatory Permit) [E-46]']
      ]
    },
    literatureNotes: [
      'CDC Environmental Infection Control Guidelines (2003, updated 2019) & ANSI/ASHRAE/ASHE Standard 170: Maintain verified pressure (>=2.5 Pa), ACH, temp/RH, and HEPA filtration across OR, AIIR, PE, Bronchoscopy, and CSSD spaces [E-11, E-46].',
      'CDC / ASHE Construction ICRA Matrix: Require pre-project multidisciplinary ICRA permits and Class III/IV floor-to-deck negative-air HEPA barriers whenever dusty renovation intersects clinical risk zones [E-46].',
      'ASHRAE 188 & CDC Water Management Program Toolkit: Control Legionella, NTM, and cardiac heater-cooler M. chimaera through dead-leg removal, >=60 C / <20 C thermal control, biocide residuals, sterile respiratory water, and equipment logs [E-38, E-46].'
    ],
    sopChecklist: [
      'Enforce a facility-wide policy requiring Facilities Engineering to obtain a signed IPC ICRA Permit BEFORE issuing keys or work orders for any Class III/IV maintenance, cabling, plumbing, or construction job. [E-46]',
      'Audit daily continuous pressure monitors (>=2.5 Pa negative for AIIR/CSSD-Dirty/ICRA-IV; >=2.5 Pa positive for OR/PE/CSSD-Clean) and quarterly ACH/RH balancing reports. [E-11, E-26, E-46]',
      'Convene the ASHRAE 188 / CDC Water Management Team quarterly to review hot-water return temperatures (>=51 C), cold-water temps (<20 C), distal free-chlorine logs, weekly low-use tap flushing, and ice-machine sanitization logs. [E-38, E-46]',
      'Audit cardiothoracic ORs to confirm Heater-Cooler Device exhaust orientation, 0.22 um filtered/sterile water filling, and scheduled disinfection logs per manufacturer IFU. [E-46]'
    ],
    pitfalls: [
      'Pitfall: Taping plastic sheeting only up to a suspended acoustic drop-ceiling during Class IV hospital demolition—dust and Aspergillus spores pour freely over the open plenum above the tiles into adjacent ICU/oncology rooms! Barriers MUST seal to the true structural deck above. [E-46]',
      'Pitfall: Installing decorative lobby waterfalls or hands-in-bin ice chests on hospital floors, triggering healthcare-associated Legionnaires’ disease outbreaks. [E-46]',
      'Pitfall: Allowing Operating Room relative humidity to climb above 60% for days—condensation forms on ceiling diffusers and sterile instrument wraps, forcing surgical shutdowns and CSSD pack reprocessing! [E-26, E-46]'
    ]
  },
  {
    id: 'm28', num: 28, tier: 'extended',
    title: 'Clinical Laboratory Biosafety (WHO 4th Ed.), Point-of-Care Testing & UN 3373 / UN 2814 Transport',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 20,
    evidence: ['E-47', 'E-48', 'E-08', 'E-23'],
    summary: 'Preventing laboratory-acquired infections under the risk-based WHO Laboratory Biosafety Manual (4th ed.), operating Class II Biological Safety Cabinets and sealed centrifuges safely, eliminating capillary lancet/glucometer bloodborne outbreaks in Point-of-Care Testing, and packaging UN 3373 (P650) vs. UN 2814 (P620) specimens.',
    sections: [
      {
        heading: '1. WHO Laboratory Biosafety Manual (4th Ed., 2020) & Open-Bench "Plate Sniffing" Hazards',
        body: 'The 4th edition of the WHO Laboratory Biosafety Manual modernized global biosafety away from rigid facility labels alone toward local, evidence-based Risk Assessment matching actual aerosol likelihood and pathogen consequence across Core Requirements, Heightened Control Measures, and Maximum Containment: [E-47]',
        bullets: [
          'Core Biosafety Discipline: Enforce restricted laboratory access, dedicated lab coats (removed BEFORE leaving the lab for cafeterias/wards!), gloves + eye protection for splash hazards, zero mouth pipetting, zero eating/drinking/cosmetics/phone handling at benches, sharps minimization (plastic loops/tubes over glass Pasteur pipettes), and validated autoclave/chemical waste decontamination. [E-37, E-47]',
          'NEVER Open or "Sniff" Culture Plates on the Open Bench!: Sniffing agar plates to detect classic textbook odors (e.g., grape-like Pseudomonas or earthy/musty smells) or subculturing unidentified slow-growing small Gram-negative coccobacilli / white cottony molds on an open bench is the #1 cause of severe laboratory-acquired Brucella melitensis/abortus, Neisseria meningitidis, Francisella tularensis, Burkholderia pseudomallei, and dimorphic Coccidioides immitis/posadasii infections! Immediately move any suspect blood/CSF/tissue culture plate into a certified Class II Biological Safety Cabinet and tape mold plates safely. [E-47, E-67]'
        ]
      },
      {
        heading: '2. Biological Safety Cabinets (Class II) & Centrifuge Aerosol Containment',
        body: 'Vortexing, sonicating, homogenizing tissue, blowing out the last drop from a pipette, flaming wire loops, and high-speed centrifugation generate invisible 1–5 um infectious aerosols that bypass surgical masks and linger in lab air: [E-47]',
        bullets: [
          'Class II Biological Safety Cabinet (BSC) Airflow Rules: Unlike chemical fume hoods (which protect only the worker and pull dusty room air across open cultures) or horizontal clean benches (which blow infectious aerosols straight into the worker’s face!), Class II BSCs protect (1) Personnel via an inward front-grille air curtain, (2) the Specimen/Product via vertical HEPA-filtered laminar downflow, and (3) the Environment via HEPA-filtered exhaust (Type A2 recirculates ~70% HEPA air / exhausts ~30%; Type B2 exhausts 100% outdoors via hard ducting). NEVER block the front or rear air grilles with arms or absorbent pads, work >=10 cm inside the sash from clean-to-dirty, and NEVER place an open Bunsen burner flame inside a BSC (heat convection destroys the protective laminar air curtain and melts HEPA filter adhesive—use sterile disposable plastic loops or electric micro-incinerators!). [E-47]',
          'Centrifuge Sealed Safety Buckets & the 30-Minute Breakage Rule: Always balance tubes carefully and use O-ring-sealed centrifuge safety cups or sealed rotors—loading and opening those safety cups ONLY inside a BSC when processing AFB/TB, fungal, or high-risk specimens! If you hear or suspect a tube has cracked/broken inside a running centrifuge without sealed cups: switch OFF the centrifuge power immediately, DO NOT OPEN THE LID FOR AT LEAST 30 MINUTES so concentrated aerosols settle, warn benchmates, then open slowly wearing N95 + goggles + gown + utility/double gloves and disinfect bowls/rotors per non-corrosive IFU (avoid strong bleach on aluminum rotors!). [E-23, E-24, E-47]'
        ]
      },
      {
        heading: '3. Point-of-Care Testing (POCT): Single-Use Auto-Disabling Lancets & Glucometer Disinfection',
        body: 'Capillary blood glucose checks, bedside INR/lactate testing, and hemoglobinometers occur millions of times daily on hospital wards, assisted-living facilities, and outpatient health fairs—where invisible microscopic blood droplets have caused dozens of lethal Hepatitis B and Hepatitis C outbreaks: [E-08, E-48]',
        bullets: [
          'ABSOLUTE BAN on Multi-Patient Fingerstick Lancing Pens: NEVER use a spring-loaded reusable pen-style lancing device on more than one person—even if you insert a brand-new lancet needle, the plastic end-cap pressed against the skin retains microscopic blood that inoculates HBV into the next patient’s finger! Stock and use ONLY single-use, auto-disabling safety lancets whose blade/needle permanently retracts and locks after a single skin puncture. [E-09, E-48]',
          'Shared Blood Glucose Meter (Glucometer) Disinfection After EVERY Patient: Dedicate glucometers to individual patients whenever feasible. When a hospital-grade glucometer must be shared across patients, it MUST be cleaned and disinfected AFTER EVERY SINGLE PATIENT USE with an EPA-registered disinfectant effective against HBV, HCV, and HIV strictly following the meter manufacturer’s IFU (and using an IFU-compatible EPA List P or List K sporicidal wipe when caring for patients with Candida auris or C. difficile!). If a consumer retail glucometer’s IFU does not specify a validated multi-patient cleaning/disinfection procedure, it MUST NEVER be shared. Change gloves and perform hand hygiene between every fingerstick patient, and store unused test strips cleanly away from isolation bedsides. [E-05, E-44, E-48]'
        ]
      },
      {
        heading: '4. IATA / WHO Infectious Specimen Transport: Triple Packaging for UN 2814 (P620) vs. UN 3373 (P650)',
        body: 'Specimens traveling by road courier or air freight to reference laboratories must survive mechanical shocks, temperature swings, and cargo-hold depressurization (95 kPa pressure differential) without leaking onto handlers via the universal three-layer Triple Packaging System: [E-47]',
        bullets: [
          'The Three Mandatory Layers: (1) Leak-Proof Primary Receptacle (screw-cap specimen vial/tube) individually wrapped/cushioned in enough ABSORBENT MATERIAL to absorb the ENTIRE liquid volume inside if the tube shatters; (2) Watertight, Leak-Proof Secondary Packaging enclosing the cushioned primary tube(s) (with EITHER the primary receptacle OR the secondary packaging certified to withstand a 95 kPa internal pressure differential under P650/P620 air-transport rules); and (3) Rigid Outer Packaging of adequate strength (>=100 mm x 100 mm minimum external surface) bearing proper UN marks, orientation arrows, and shipper/consignee contacts. [E-47]',
          'Category A Infectious Substances — UN 2814 (Humans) / UN 2900 (Animals Only), Packing Instruction P620: Assigned to substances transported in a form capable of causing permanent disability or life-threatening/fatal disease in otherwise healthy humans (e.g., ALL Ebola, Marburg, Lassa, Crimean-Congo, or Variola clinical specimens AND propagated laboratory CULTURES of M. tuberculosis, Brucella, Yersinia pestis, Bacillus anthracis, Burkholderia pseudomallei, Francisella, Rabies, Coccidioides). Requires UN type-approved performance-tested packaging (9-meter drop test, puncture test, 95 kPa), an ITEMIZED LIST OF CONTENTS placed between the secondary and rigid outer box, Class 6.2 Infectious Substance diamond hazard label, Dangerous Goods Shipper’s Declaration, and 24-hour emergency contact! [E-47]',
          'Category B Biological Substances — UN 3373, Packing Instruction P650: Covers routine diagnostic/clinical patient specimens (blood, serum, urine, swabs, or diagnostic TB sputum that is NOT a propagated lab culture) not meeting Category A criteria. Requires P650 triple packaging (max 1 L per primary / 4 L per outer for liquids), the diamond-shaped "UN 3373" mark adjacent to "BIOLOGICAL SUBSTANCE, CATEGORY B", and emergency telephone contact (no Dangerous Goods Declaration required). [E-47]'
        ]
      }
    ],
    table: {
      headers: ['Biosafety / POCT / Transport Item', 'Verified Standard or Packing Instruction', 'Critical Safety Requirement'],
      rows: [
        ['Class II BSC Operation [E-47]', 'HEPA vertical laminar + front air curtain (certify annually)', 'Keep grilles unblocked; ZERO open Bunsen burners; never sniff open plates!'],
        ['Centrifuge Tube Breakage [E-47]', 'Sealed safety cups/rotors; >=30 min wait if unsealed break', 'Turn motor OFF, wait >=30 min for aerosols to settle before opening in N95/PPE'],
        ['Capillary Fingerstick Lancet [E-48]', 'Single-use auto-disabling safety lancet ONLY', 'NEVER share spring-loaded lancing pens across patients (high HBV outbreak risk)'],
        ['Shared POCT Glucometer [E-48]', 'Clean & disinfect after EVERY patient per IFU', 'Use HBV/HCV/HIV-effective wipe; forbid consumer meters lacking multi-patient IFU'],
        ['UN 2814 (Cat A) vs. UN 3373 (Cat B) [E-47]', 'Cat A = P620 (UN certified) | Cat B = P650', 'Both use Triple Packaging + 100% liquid absorbent; Cat A adds itemized list & Class 6.2']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 28A. Internal Hospital Specimen Transport, Pneumatic Tube Bans & Biological Spill Response',
        body: 'Biosafety starts the moment a phlebotomist or surgeon caps a specimen container on the ward: [E-23, E-47]',
        bullets: [
          'Ward-to-Lab Bags & Pneumatic Tube Restrictions: Place every ward specimen tube inside a leak-proof biohazard zip-bag with absorbent pad, inserting paper requisitions ONLY in the external dry pouch (never wrapped directly around blood tubes!). PROHIBIT sending suspected VHF/Category A specimens, CSF, irreplaceable tissue biopsies, formalin histopathology jars, or large fragile glass containers through pneumatic tube systems—hand-deliver in a latched, wipeable rigid secondary transport box! [E-47]',
          'Biological Spill Inside a BSC vs. Open Laboratory Floor: If a culture spills INSIDE a Class II BSC, KEEP THE BSC BLOWER RUNNING (contains aerosols!), cover the spill with paper towels while wearing double gloves, flood gently from margins inward with appropriate disinfectant (e.g., 5,000 ppm bleach or tuberculocidal agent; wipe stainless steel afterwards with water/70% alcohol to prevent pitting), wait >=10–20 min contact time, and wipe BSC walls/trough beneath the work grille. If a high-titer culture drops and shatters on the OPEN LAB FLOOR outside a BSC, hold breath, leave the room immediately, close the door, post a "DO NOT ENTER — BIOHAZARD SPILL" sign, wait >=30 MINUTES for aerosols to settle, notify the Biosafety Officer, and re-enter in N95 + eye shield + gown + shoe covers + utility/double gloves to clean! [E-23, E-24, E-47]'
        ]
      },
      {
        heading: 'Extended 28B. Bedside Portable Ultrasound Probes & Multi-Patient POCT Cart Governance',
        body: 'Rapid expansion of bedside clinician-performed Point-of-Care Ultrasound (POCUS), activated clotting time (ACT), and arterial blood gas analyzers requires Spaulding discipline outside radiology and central labs: [E-26, E-30, E-48]',
        bullets: [
          'Bedside Ultrasound Transducer Tiers: Surface ultrasound on intact clean skin (e.g., routine bladder scan or cardiac echo) is Noncritical (low-level disinfection between patients). However, ANY ultrasound transducer used for endocavitary imaging (transvaginal, transrectal, transesophageal) OR used to guide percutaneous needle vascular cannulation / nerve blocks / thoracentesis near non-intact skin requires a sterile single-use probe sheath + sterile single-packet ultrasound gel AND validated High-Level Disinfection (HLD, e.g., UV-C chamber, vaporized H2O2 trophons, or liquid HLD per probe IFU) between patients—condoms/sheaths develop microscopic pinholes in 1%–8% of procedures and NEVER replace HLD on semicritical probes! [E-26, E-30, E-61]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Specimen Example', 'Shipping Classification', 'Packing Instruction & Key Distinction [E-47]'],
      rows: [
        ['Suspected Ebola or Marburg whole blood tube', 'Category A — UN 2814', 'P620 certified triple pack + Class 6.2 diamond + itemized list + Dangerous Goods Decl.'],
        ['Propagated slant/broth culture of M. tuberculosis or Brucella', 'Category A — UN 2814', 'P620 (propagated cultures of TB/Brucella escalate to Cat A even though raw sputum is Cat B!)'],
        ['Diagnostic sputum from patient with suspected pulmonary TB', 'Category B — UN 3373', 'P650 triple pack + UN 3373 diamond ("BIOLOGICAL SUBSTANCE, CATEGORY B")'],
        ['Routine HIV or Hepatitis C viral-load plasma tube', 'Category B — UN 3373', 'P650 triple pack with absorbent sufficient for 100% of tube liquid'],
        ['Clean blood/urine for routine lipid panel (minimal pathogen likelihood)', 'Exempt Human Specimen', 'Leak-proof primary + leak-proof secondary + absorbent + rigid outer marked "Exempt Human Specimen"']
      ]
    },
    literatureNotes: [
      'WHO Laboratory Biosafety Manual (4th ed., 2020) & Transport Guidance: Apply risk-based containment, Class II BSC airflow discipline, sealed centrifuge buckets (30-min wait on breakage), and UN 2814 (P620) / UN 3373 (P650) Triple Packaging [E-47].',
      'CDC Injection Safety & APIC POCT Position Paper (2025): Mandate single-use auto-disabling lancets ONLY and between-every-patient glucometer cleaning and disinfection per IFU [E-08, E-48].',
      'CDC Disinfection & Sterilization Guideline: Perform HLD on endocavitary ultrasound probes between every patient even when sterile probe covers are used, and use sterile single-packet gel for percutaneous procedures [E-26, E-30].'
    ],
    sopChecklist: [
      'Walk every ward, outpatient clinic, dialysis bay, and ambulance bag to confiscate any multi-patient reusable spring-loaded fingerstick lancing pens and replace 100% with auto-disabling single-use lancets. [E-48]',
      'Verify every shared ward glucometer has an IFU-approved multi-patient HBV/HCV/HIV disinfectant wipe canister mounted directly on the glucometer caddy. [E-48]',
      'Check annual Class II BSC certification stickers, verify zero Bunsen burners sit inside BSCs, and post the "30-Minute Centrifuge Breakage Wait" & "Never Sniff Plates" safety cards in microbiology. [E-47]',
      'Stock certified UN 3373 (P650) and emergency UN 2814 (P620) triple-packaging shippers in the specimen send-out room with trained/certified Dangerous Goods packers on roster. [E-47]'
    ],
    pitfalls: [
      'Pitfall: Shipping a propagated laboratory slant culture of Mycobacterium tuberculosis or Brucella melitensis in a routine UN 3373 Category B box instead of a UN 2814 Category A (P620) certified shipper! [E-47]',
      'Pitfall: Turning OFF the Class II Biological Safety Cabinet fan immediately when a broth tube tips over inside the cabinet—shutting off the fan lets infectious aerosols drift out into the worker’s face! Keep the BSC running while disinfecting inside. [E-47]',
      'Pitfall: Wiping an endocavitary vaginal ultrasound probe with a low-level quaternary ammonium wipe because "it had a probe cover on it." [E-26, E-30]'
    ]
  },
  {
    id: 'm29', num: 29, tier: 'extended',
    title: 'Post-Mortem, Mortuary & Autopsy IPC + Creutzfeldt-Jakob Disease (CJD) Prion Protocols',
    tracks: ['all', 'clinical', 'cssd', 'evs', 'ipc_lead'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-66', 'E-57', 'E-58', 'E-46', 'E-26'],
    summary: 'Safe, culturally respectful post-mortem and mortuary handling from routine Standard Precautions to negative-pressure TB autopsies, zero-autopsy/double-bagged 0.5% chlorine VHF burials, 2% chlorine Cholera corpse care, and CJD prion neurosurgical/CSSD protocols (aldehyde fixation hazard, moist quarantine, incineration or 1N NaOH / 20,000 ppm NaOCl + extended autoclaving).',
    sections: [
      {
        heading: '1. Routine Post-Mortem Care & Mortuary Standard Precautions (Dignity Without Over-Bagging)',
        body: 'Once spontaneous breathing and coughing cease, most deceased hospital patients carry far LOWER respiratory transmission risk than living patients, though passive fluid purge from the mouth, nose, rectum, or catheter sites requires sensible barrier care: [E-66]',
        bullets: [
          'Routine Ward Last Offices & Body-Bag Criteria (WHO / CDC): Apply Standard Precautions (disposable gloves + fluid-resistant gown/apron; add surgical mask and eye protection ONLY if body fluid splashing may occur while positioning or removing lines). Impermeable body bags are NOT required for routine non-leaking deaths (e.g., MRSA, VRE, ESBL, routine pneumonia, HIV/HBV without uncontrollable bleeding)—use leak-proof body bags when excessive uncontainable fluid seepage exists or when specified for high-consequence pathogens. [E-66]',
          'Respectful Cultural/Religious Care & Hazard Communication: Support families’ cultural viewing and washing traditions safely for routine deaths (providing gloves and handwashing access where appropriate), keep mortuary refrigerators at 2 C–4 C, and communicate infectious autopsy/embalming hazards clearly to pathology and funeral personnel while respecting deceased patient privacy laws on external toe-tags. [E-40, E-66]'
        ]
      },
      {
        heading: '2. High-Risk Remains: Pulmonary TB Autopsies, Ebola/Marburg VHF Burials & Cholera Corpses',
        body: 'Three pathogen categories pose lethal post-mortem aerosol or contact hazards to pathologists, mortuary technicians, and bereaved families unless strict pathogen-specific protocols override routine handling: [E-46, E-58, E-66]',
        bullets: [
          'Active Tuberculosis & Airborne Pathogen Autopsies: Power oscillating bone saws cutting ribs/calvaria and high-pressure organ water hoses generate extreme M. tuberculosis droplet-nuclei clouds (historically infecting entire pathology teams from a single unsuspected autopsy!). Perform autopsies ONLY inside a NEGATIVE-PRESSURE autopsy suite (>=12 ACH new / >=6 ACH existing, exhausted directly outdoors), restrict entry to essential prosectors wearing PAPR or fit-tested N95 + full face shield +impervious gown + waterproof apron + cut-resistant synthetic mesh/double gloves, open organs under water/towels to suppress splatter, and use VACUUM-SHROUDED OSCILLATING SAWS (or manual hand saws/rib shears). [E-46, E-66]',
          'Viral Hemorrhagic Fevers — Ebola, Marburg & Lassa Remains (EXTREME LETHALITY!): Filovirus titers peak at death, making traditional family washing, touching, and embalming major super-spreading drivers. Enforce ZERO autopsy, ZERO embalming, ZERO hygienic washing or spraying of the corpse, and DO NOT REMOVE indwelling IV catheters, central lines, or endotracheal tubes (pulling lines causes lethal blood splashes and sharps sticks!). A dedicated trained burial team wearing full ANSI/AAMI PB70 Level 4 VHF PPE guided by a Trained Observer places the body at bedside directly into a first leak-proof body bag (>=150 um thick), wipes its sealed exterior with 0.5% (5,000 ppm) chlorine, places it into a SECOND leak-proof body bag, wipes the outer bag with 0.5% (5,000 ppm) chlorine, attaches biohazard markings, and facilitates dignified supervised burial/cremation (allowing safe distanced family prayer/viewing without physical contact). [E-20, E-45, E-66]',
          'Cholera Remains (Vibrio cholerae — 2% Chlorine Rule): Prepare corpses promptly using 2% (20,000 ppm) active chlorine solution to wash the body and plug oral/nasal/anal orifices with 2%-chlorine-soaked cotton to block infectious rice-water intestinal purge; prohibit embalming and ensure anyone handling the corpse never prepares funeral food! [E-58, E-66]'
        ]
      },
      {
        heading: '3. Creutzfeldt-Jakob Disease (CJD) Prion Biology, Tissue Infectivity Tiers & the Aldehyde Trap',
        body: 'Prions (misfolded protease-resistant host PrPSc proteins causing sporadic, familial, iatrogenic, and variant Creutzfeldt-Jakob Disease) contain ZERO DNA or RNA—rendering conventional chemical and thermal hospital sterilization completely ineffective on neurosurgical and posterior-eye instruments: [E-26, E-57]',
        bullets: [
          'Routine Nursing Care vs. High-Infectivity Tissues: Prions do NOT spread through air, intact skin contact, saliva, sweat, urine, or feces! Routine ward nursing care, feeding, bathing, and standard phlebotomy of CJD patients require ONLY STANDARD PRECAUTIONS (no isolation room needed!). Iatrogenic CJD risk concentrates overwhelmingly in HIGH-INFECTIVITY TISSUES: Brain, Spinal Cord, Cranial/Spinal Ganglia, Dura Mater, Pituitary Gland, and Posterior Eye (retina and optic nerve)—plus lymphoid tissues (tonsils, spleen, appendix, lymph nodes) specifically in variant CJD (vCJD). CSF, liver, kidney, lung, and anterior cornea carry lower infectivity, while blood/skin/urine carry minimal/no routine surgical reprocessing risk in sporadic CJD. [E-57]',
          'CRITICAL BIOCHEMICAL HAZARD — ALDEHYDES FIX PRIONS ONTO STEEL!: Prions survive boiling, dry heat, UV/gamma radiation, 70% alcohol, hydrogen peroxide, ethylene oxide gas, and standard 121 C / 132 C steam cycles. Worse still, ALDEHYDES—specifically GLUTARALDEHYDE, ORTHO-PHTHALALDEHYDE (OPA), and FORMALIN / FORMALDEHYDE—chemically cross-link prion proteins and permanently FIX infectious prions onto stainless-steel instruments, making subsequent decontamination virtually impossible! (In neuropathology labs, formalin-fixed CJD brain tissue remains fully infectious in paraffin blocks unless treated in 95%–96% formic acid for 1 hour before embedding!). [E-28, E-57]'
        ]
      },
      {
        heading: '4. Surgical & CSSD CJD Prion Protocol: Keep Moist, Quarantine, Incinerate or WHO/CDC Extended Cycle',
        body: 'Preventing catastrophic multi-patient neurosurgical lookback quarantines requires preoperative CJD risk screening before any brain, dural, spinal, or retinal surgery and ironclad CSSD segregation: [E-26, E-57]',
        bullets: [
          '1. Incineration of Single-Use / Contaminated Instruments (Safest Gold Standard!): Whenever operating on High-Infectivity Tissue in a patient with known or suspected CJD (rapidly progressive dementia, myoclonus, ataxia, CSF RT-QuIC/14-3-3 positivity, dura/pituitary graft recipient, or familial PRNP mutation), schedule at day’s end, use single-use impervious drapes and single-use disposable neurosurgical instruments/drills/burrs whenever feasible, and DESTROY THEM BY INCINERATION immediately post-procedure! [E-37, E-57]',
          '2. Keep Moist & Quarantine (If Diagnostic Confirmation Is Pending): If CJD is suspected during brain biopsy and expensive reusable instruments cannot yet be discarded, NEVER allow blood or brain tissue to dry on the steel (dried CNS prions bind irreversibly!)—keep instruments submerged in water or covered with wet sterile towels inside a locked, sealed, biohazard-labeled rigid quarantine container (NEVER load into routine CSSD automated washer-disinfectors with other surgical sets!) until neuropathology confirms or rules out prion disease. [E-57]',
          '3. WHO / CDC Validated Prion Decontamination Options (Only for Heat- & Alkali-Resistant Reusable Steel): When durable reusable instruments must be reprocessed under WHO/CDC CJD protocols, immerse in 1N Sodium Hydroxide (1 mol/L NaOH = 40 g/L) OR freshly prepared 20,000 ppm (2%) Sodium Hypochlorite for 1 HOUR, then rinse thoroughly in water and run an EXTENDED steam sterilization cycle: 121 C gravity displacement for 60 minutes OR 134 C prevacuum porous-load sterilizer for >=18–60 minutes per specific WHO/CDC option (WARNING: NEVER autoclave instruments while still immersed in NaOCl, and check sterilizer IFU before autoclaving in 1N NaOH due to caustic steam seal/chamber corrosion and staff alkali-burn hazards!). Disinfect contaminated noncritical OR tables/floors by flooding with 1N NaOH or 20,000 ppm NaOCl for 1 hour, then mopping up and rinsing thoroughly with water. [E-24, E-27, E-57]'
        ]
      }
    ],
    table: {
      headers: ['Post-Mortem / Prion Scenario', 'Required PPE & Engineering', 'Chemical / Sterilization / Burial Mandate'],
      rows: [
        ['Routine Hospital Death [E-66]', 'Standard Precautions (gloves + gown; mask/eye if splash)', 'Body bag ONLY if leaking fluid; allow respectful family viewing'],
        ['Pulmonary TB Autopsy [E-46, E-66]', 'Negative-pressure suite (>=12 ACH) + PAPR/N95 + cut gloves', 'Vacuum-shrouded oscillating bone saw or manual hand saw'],
        ['Ebola / Marburg VHF Remains [E-66]', 'PB70 Level 4 VHF PPE + Trained Observer buddy system', 'ZERO autopsy/washing/embalming; leave lines IN; double body bag wiped with 0.5% (5,000 ppm) Cl'],
        ['Cholera Remains [E-58, E-66]', 'Gown + utility/nitrile gloves + apron + mask/eye shield', 'Wash & plug orifices with 2% (20,000 ppm) active chlorine; zero funeral food handling by preparers'],
        ['CJD High-Infectivity CNS / Retina [E-57]', 'Single-use drapes; keep reusable steel MOIST & quarantined', 'Incinerate preferred; OR 1N NaOH / 20,000 ppm NaOCl x 1 h + extended 121 C/134 C steam (ZERO aldehydes!)']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 29A. Preoperative CJD Risk Screening Gate Before Neurosurgery & Posterior Ophthalmology',
        body: 'Virtually every iatrogenic CJD surgical lookback crisis happened because a patient underwent "routine" brain biopsy for unexplained progressive encephalopathy and the craniotomy tray cycled through routine CSSD washing and 4-minute 132 C autoclaving onto 15 subsequent neurosurgical patients BEFORE pathology reported spongiform change two weeks later: [E-27, E-57]',
        bullets: [
          'Mandatory Pre-Booking Neurosurgical & Vitreoretinal Checklist: Require surgeons booking any procedure contacting brain, spinal cord, dura, pituitary, or retina/optic nerve to answer 3 screening questions on the OR booking slip: (1) Does the patient have unexplained rapidly progressive dementia, cerebellar ataxia, visual cortical decline, or myoclonus? (2) Does the patient have a family history of genetic prion disease (CJD, GSS, FFI)? (3) Did the patient ever receive cadaveric human pituitary growth/gonadotropin hormone or a cadaveric dura mater graft? Any "YES" or "Diagnostic Brain Biopsy for Unexplained Encephalopathy" automatically triggers the CJD Disposable/Quarantine Instrument Protocol BEFORE the skin incision starts! [E-57]'
        ]
      },
      {
        heading: 'Extended 29B. Mortuary Cavity Sharps Hazards, Cardiac Defibrillators (ICDs) & Embalming Prohibitions',
        body: 'Pathologists, dieners, and mortuary technicians sustain high rates of scalpel cuts, bone-spicule punctures, and unexpected physical hazards inside body cavities: [E-39, E-66]',
        bullets: [
          'Blind Cavity Palpation, Cut-Resistant Gloves & Implanted ICDs: Never palpate blindly inside a thoracic or abdominal cavity while holding a scalpel or needle; blunt-tip scissors, forceps-only suturing, rib-edge towel guards, and cut-resistant stainless-mesh or para-aramid liner gloves worn between two nitrile gloves prevent percutaneous HBV/HCV/HIV injuries. Verify clinical records for Implantable Cardioverter-Defibrillators (ICDs)—active ICDs can fire dangerous high-voltage shocks into a pathologist’s hands during diathermy/cutting unless deactivated by magnet/programmer BEFORE autopsy or cremation (and ICD lithium batteries explode inside cremators if not explanted!). [E-39, E-66]',
          'Infections Where Embalming Is Prohibited or Restricted: Never embalm remains with confirmed/suspected Ebola/Marburg/Lassa VHF, Smallpox, Pneumonic Plague, Anthrax, Cholera, or Creutzfeldt-Jakob Disease (arterial trocar cannulation creates intense high-pressure blood/CNS splashes and incurable waste!). [E-57, E-58, E-66, E-67]'
        ]
      }
    ],
    extendedTable: {
      headers: ['CJD Tissue Risk Category (WHO / CDC) [E-57]', 'Anatomic Tissues Included', 'Required Surgical Instrument Action'],
      rows: [
        ['High-Infectivity Tissues', 'Brain, spinal cord, dura mater, pituitary gland, cranial/spinal ganglia, retina & optic nerve', 'Full CJD Prion Protocol (single-use + incinerate; or moist quarantine + 1N NaOH/20,000 ppm Cl + extended steam)'],
        ['Lower-Infectivity Tissues (+ vCJD Lymphoid)', 'CSF, kidney, liver, lung, lymph nodes/spleen/tonsils (tonsils/spleen treated as HIGH risk in variant CJD!)', 'CJD precautions recommended for CSF/ganglion/vCJD lymphoid invasive procedures per policy'],
        ['No Detectable Infectivity (Routine Care)', 'Intact skin, sweat, tears, saliva, sputum, urine, feces, peripheral blood (in sporadic CJD), anterior tooth pulp', 'Standard Precautions & routine CSSD reprocessing (no special prion autoclaving needed for BP cuffs/dishes/endoscopes outside vCJD)']
      ]
    },
    literatureNotes: [
      'WHO Safe Management of a Dead Body (2020) & CDC VHF Remains Guidance: Use Standard Precautions for routine deaths, negative-pressure >=12 ACH + vacuum-shrouded saws for TB autopsies, 2% chlorine for Cholera corpses, and zero-autopsy/double leak-proof bags wiped with 0.5% chlorine for Ebola/Marburg [E-58, E-66].',
      'CDC Infection Control for CJD (updated Jan 2026) & WHO TSE Guidelines (2000): Recognize Standard Precautions for routine bedside CJD care, strictly avoid aldehydes (glutaraldehyde/OPA/formalin fix prions!), keep neurosurgical tools moist, incinerate single-use tools, or apply 1N NaOH / 20,000 ppm NaOCl 1 h + extended 121 C/134 C steam [E-57].'
    ],
    sopChecklist: [
      'Embed the 3-question CJD Preoperative Screening Gate into all neurosurgery, spine/dural, pituitary, and vitreoretinal OR booking forms, backed by a stocked CJD Quarantine & Disposable Biopsy Kit. [E-57]',
      'Post a red "NEVER USE GLUTARALDEHYDE / OPA / FORMALIN ON SUSPECTED PRION INSTRUMENTS" warning sign in OR soiled utility rooms, endoscopy, and CSSD decontamination. [E-28, E-57]',
      'Audit autopsy suite negative pressure (>=12 ACH, direct outdoor exhaust), vacuum-shrouded oscillating bone saw HEPA filters, cut-resistant glove stock, and pre-autopsy ICD deactivation checks. [E-46, E-66]',
      'Maintain a Mortuary Emergency VHF/Cholera Kit (heavy-duty >=150 um leak-proof body bags, PB70 Level 4 coveralls, 5% bleach/70% HTH with 0.5% and 2% mixing charts). [E-45, E-58, E-66]'
    ],
    pitfalls: [
      'Pitfall: Soaking a flexible neuroendoscope or craniotomy instrument from a suspected CJD brain biopsy in glutaraldehyde or OPA "just to be extra safe"—aldehydes chemically cross-link and cement prions permanently onto the device! [E-28, E-57]',
      'Pitfall: Placing a ward patient with sporadic Creutzfeldt-Jakob Disease in an Airborne or Contact Isolation room and burning their dinner trays and bedsheets—prions are NOT transmitted by air, skin, saliva, or routine nursing care! [E-57]',
      'Pitfall: Removing central venous catheters and endotracheal tubes from a deceased Ebola or Marburg patient before bagging the corpse, spraying lethal high-titer blood onto staff. Leave all tubes/lines in place! [E-66]'
    ]
  },
  {
    id: 'm30', num: 30, tier: 'extended',
    title: 'IPC Leadership, WHO IPCAF (800-Point), Multimodal QI (PDSA, RCA, FMEA) & DHIS2 Informatics',
    tracks: ['all', 'ipc_lead'],
    readMin: 10, extReadMin: 22,
    evidence: ['E-49', 'E-50', 'E-01', 'E-03', 'E-74', 'E-75'],
    summary: 'Strategic IPC program governance combining the WHO IPCAF 8-component 800-point assessment scale, WHO 2024–2030 Global Action Plan alignment, multimodal Quality Improvement (PDSA, Root Cause Analysis, proactive FMEA, positive deviance & psychological safety), epidemiologic & All-or-None bundle reliability math, and zero-PHI national HMIS/DHIS2 dataValueSets interoperability.',
    sections: [
      {
        heading: '1. WHO IPCAF 8-Component 800-Point Maturity Scoring & Global Strategy (2024–2030)',
        body: 'The WHO Infection Prevention and Control Assessment Framework (IPCAF, 2018) translates all eight WHO Core Components into an objective, repeatable acute-care facility diagnostic instrument aligned with the WHO Global Strategy and Global Action Plan on IPC (2024–2030): [E-01, E-03, E-49]',
        bullets: [
          'Structure of the 800-Point IPCAF Score: Each of the 8 Core Components—(CC1) IPC Programme, (CC2) IPC Guidelines, (CC3) IPC Education & Training, (CC4) HAI Surveillance, (CC5) Multimodal Strategies, (CC6) Monitoring/Audit & Feedback, (CC7) Workload, Staffing & Bed Occupancy (<=1 patient per bed, >=1 meter edge-to-edge bed spacing, dedicated IP ratio target >=1 per 250 beds), and (CC8) Built Environment, Materials & WASH—is scored from 0 to 100 points (Maximum Total = 800 points). [E-01, E-02, E-49]',
          'Four Verified WHO IPCAF Facility Maturity Levels: 0 – 200 points = INADEQUATE (IPC core components implementation is deficient; significant urgent improvement required); 201 – 400 points = BASIC (some aspects in place, but insufficiently or inconsistently implemented; further baseline building required); 401 – 600 points = INTERMEDIATE (most aspects appropriately implemented; sustain quality and develop long-term expansion plans); 601 – 800 points = ADVANCED (all core components fully implemented per WHO recommendations and adapted to facility needs). [E-49]'
        ]
      },
      {
        heading: '2. Multimodal Quality Improvement Science: PDSA, RCA, Proactive FMEA & Psychological Safety',
        body: 'Writing thicker policy binders or scolding individuals after an outbreak never produces high-reliability care. Effective IPC leaders integrate APIC Quality Improvement tools with human-factors engineering and WHO Core Component 5 multimodal culture change: [E-01, E-04, E-50]',
        bullets: [
          'Plan-Do-Study-Act (PDSA Rapid Cycles): Test workflow modifications on 1 pilot ward or 1 shift first (Plan hypothesis & metric -> Do small pilot -> Study before/after numerator-denominator counts & frontline nurse feedback -> Act to adopt facility-wide, adapt friction points, or abandon ineffective ideas). [E-50]',
          'Root Cause Analysis (RCA — Reactive Blame-Free System Investigation): Convene within days of any sentinel event (e.g., wet/failed sterilizer implant load recall, surgical M. abscessus cluster, dialysis HBV seroconversion) using "5 Whys" drilling and Ishikawa Fishbone diagrams (People, Process, Equipment, Environment, Materials, Management/Workload). Prioritize high-leverage engineering/forcing-function fixes (e.g., ENFit connectors, automatic EHR hard-stops, point-of-care line carts) over weak "re-educate staff / hang another poster" actions! [E-50, E-73]',
          'Failure Mode and Effects Analysis (FMEA — Proactive Risk Engineering): Conducted BEFORE opening a new NICU/transplant wing, introducing a complex duodenoscope, or changing IV needleless connectors—scoring every step by Severity x Occurrence x Detectability = Risk Priority Number (RPN) so physical and workflow safeguards are built in BEFORE any patient is harmed! [E-50, E-69]',
          'Positive Deviance & Psychological Safety ("Stop the Line"): Identify frontline peers who achieve near-100% hand hygiene or zero CLABSIs under identical staffing constraints ("positive deviance") to share practical peer workflows, and cultivate executive-backed psychological safety where any student, cleaner, or nurse is praised for halting a central-line or OR drape breach in real time. [E-01, E-04]'
        ]
      },
      {
        heading: '3. Epidemiologic Surveillance Formulas & "All-or-None" Care Bundle Reliability Math',
        body: 'IPC leads must master both standardized CDC/NHSN risk-adjusted outcome metrics and process-bundle reliability mathematics so executive boards are never misled by raw counts or inflated item-average percentages: [E-05, E-31, E-39, E-50]',
        bullets: [
          'Core Epidemiologic Rate & Ratio Suite: Device-Associated Incidence Density = (CLABSI or CAUTI cases / Total device-days) x 1,000; Device Utilization Ratio (DUR) = Device-days / Patient-days (tracks invasive exposure burden!); Surgical Site Infection Rate = (SSI cases / Operative procedures) x 100; Outbreak Attack Rate (%) = (New cases / Total exposed population at risk) x 100; Relative Risk (RR) = Attack Rate (Exposed) / Attack Rate (Unexposed); and Standardized Infection Ratio (SIR) = Observed HAIs / Predicted HAIs (SIR = 1.0 matches baseline; SIR > 1.0 indicates excess HAIs; SIR < 1.0 indicates fewer HAIs than predicted). Always sum raw numerators and denominators before calculating pooled compliance—never average session percentages! [E-05, E-39, E-50]',
          '"All-or-None" Bundle Reliability Math (Why 90% Per Element Equals 59% Patient Protection!): Care bundles (CLABSI, CAUTI, VAE, SSI) work synergistically only when EVERY single patient receives ALL 4 or 5 evidence-based elements unless medically contraindicated. Mathematically, if a 5-element central line insertion bundle has 90% (0.90) independent compliance on each individual step, the probability a patient receives all 5 protections is 0.90^5 = 0.590—meaning 41% of patients suffer at least one aseptic breach! At 80% per step (0.80^5), All-or-None bundle compliance plunges to 32.8%; reaching >=95% All-or-None bundle delivery requires ~99% reliability on every single element via pre-packaged all-inclusive insertion kits and observer checklists. [E-31, E-50]'
        ]
      },
      {
        heading: '4. Zero-PHI Informatics, National DHIS2 dataValueSets Reporting & Offline Cryptographic Resilience',
        body: 'Modern IPC programs bridge offline rural/field clinics with national Ministry of Health surveillance platforms (HMIS / DHIS2) while strictly safeguarding patient and staff confidentiality and spreadsheet/storage security: [E-40, E-74, E-75]',
        bullets: [
          'Strict Zero-PHI Data Minimization: Training completion tallies, hand hygiene observation sheets, and offline browser backups must exclude personal names, employee IDs, medical record numbers, dates of birth, and room/bed identifiers—enforced structurally via strict JSON property allowlists (keysExactly) and UTF-8 CRC32 integrity checksums. [E-40]',
          'DHIS2 Aggregate Interoperability (Web API JSON & 10-Column Flat CSV): Export aggregate monthly (ISO YYYYMM, e.g., 202611) or quarterly (ISO YYYYQn, e.g., 2026Q4) zero-PHI facility IPC indicators directly into national DHIS2 servers using either the official DHIS2 Web API dataValueSets JSON payload (dataSet, completeDate, period, orgUnit, and dataValues[] objects mapping local indicators to 11-character DHIS2 dataElement UIDs, leaving categoryOptionCombo blank when resolving to the server default combo) or the 10-column positional Flat Import CSV (dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup). [E-74]',
          'Cryptographic Backup Protection & OWASP CSV Formula-Injection Defense: Protect optional exported backups and local state with native W3C Web Cryptography (PBKDF2-HMAC-SHA256 key derivation at 210,000 iterations + AES-256-GCM 128-bit authenticated encryption), neutralize malicious spreadsheet formula triggers (=, +, -, @, |, and leading control/whitespace characters) across all CSV exports, and mitigate offline file:// browser storage eviction via dual localStorage + IndexedDB mirroring, Portable HTML Snapshots, and scheduled backup alerts. [E-75]'
        ]
      }
    ],
    table: {
      headers: ['Leadership / Informatics Framework', 'Benchmark Scale or Specification', 'Operational Decision Rule'],
      rows: [
        ['WHO IPCAF Facility Score [E-49]', '0–200 Inadequate | 201–400 Basic | 401–600 Intermediate | 601–800 Advanced', '8 Core Components x 100 pts; audit annually to target weakest component'],
        ['Standardized Infection Ratio (SIR) [E-50]', 'SIR = Observed HAIs / Predicted HAIs', 'SIR > 1.0 = more HAIs than predicted; pair with DUR to check device overuse'],
        ['All-or-None Bundle Reliability [E-31, E-50]', 'Patients getting 100% of bundle steps / Total eligible patients', '0.90^5 = 59% All-or-None; never report inflated average-of-items scores alone'],
        ['QI Method Selection [E-50]', 'PDSA (pilot) | RCA (post-event reactive) | FMEA (pre-launch proactive)', 'Prioritize engineering forcing functions over "re-educate / blame" fixes'],
        ['DHIS2 HMIS Export [E-40, E-74, E-75]', 'dataValueSets JSON & 10-col CSV (YYYYMM / YYYYQn)', 'Zero PHI; OWASP CSV formula guard; optional PBKDF2-210k + AES-256-GCM backup']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 30A. Five Worked Epidemiologic, SIR & All-or-None Bundle Calculations for IPC Certification',
        body: 'Walk step-by-step through these five high-yield quantitative problems used in IPC leadership reviews and board examinations: [E-05, E-31, E-39, E-50]',
        bullets: [
          '1. Incidence Density & Device Utilization Ratio (DUR): An adult ICU logs 1,500 patient-days and 600 central line-days in Quarter 4, with 3 laboratory-confirmed CLABSIs. DUR = 600 / 1,500 = 0.40 (40% of patient-days carried a central line). CLABSI Rate = (3 / 600) x 1,000 = 5.0 per 1,000 central line-days.',
          '2. Outbreak Attack Rate & Relative Risk (RR): After an hospital cafeteria meal or shared vial exposure among 40 surgical patients, 12 of 15 exposed to Batch X developed bacteremia (Attack Rate exposed = 12/15 = 80%), while 1 of 25 unexposed developed bacteremia (Attack Rate unexposed = 1/25 = 4%). Relative Risk (RR) = 80% / 4% = 20.0 (exposed patients had 20 times the infection risk!).',
          '3. Standardized Infection Ratio (SIR): A colon surgery service recorded 6 SSIs over the year while risk-adjusted NHSN modeling predicted 4.0 SSIs -> SIR = 6 / 4.0 = 1.50 (50% MORE infections occurred than predicted; if 2 SSIs had occurred vs 4.0 predicted, SIR = 0.50 = 50% fewer than predicted).',
          '4. Pooling Unequal Hand Hygiene Observation Sessions: Morning shift observed 3/3 (100%) and night shift observed 12/17 (70.6%). NEVER average 100% and 70.6% (= 85.3% false score!); sum numerators and denominators first: (3 + 12) / (3 + 17) = 15 / 20 = 75.0% (and flag <200 opportunities as a small sample!). [E-05]',
          '5. All-or-None vs. Item-Average Bundle Scoring: Across 50 CVC insertions (5 elements x 50 = 250 total item checks), 12 insertions missed just ONE distinct element each (238/250 items = 95.2% item-average), leaving only 38 insertions that received ALL 5 elements -> True All-or-None Bundle Compliance = 38 / 50 = 76.0%! Tracking All-or-None exposes the 24% breach rate hidden by 95.2% item averaging. [E-31, E-50]'
        ]
      },
      {
        heading: 'Extended 30B. Building the Executive Business Case for IPC & Pre-Rollout Facility Governance',
        body: 'Sustaining Core Component 1 (IPC Programme Budget & Dedicated Staffing) requires translating clinical infection prevention into executive operational resilience, bed-capacity preservation, and accredited data governance: [E-01, E-02, E-41, E-74]',
        bullets: [
          'Quantifying Bed-Days Freed & Avoided Unreimbursed Costs: Every prevented CLABSI, deep sternal/orthopedic SSI, or VAE saves ~7–14 excess ICU/hospital length-of-stay bed-days, expensive Reserve salvage antimicrobials (ceftazidime-avibactam, linezolid, liposomal amphotericin), surgical washout OR hours, and outbreak ward closures—demonstrating that IPC and ASP staffing rapidly pay for themselves while freeing beds for elective admissions. [E-01, E-54]',
          'Local Pre-Rollout Sign-Off & DHIS2 Mapping Governance (Sheet 9): Before deploying offline digital training or DHIS2 exports across a hospital or district network, the local IPC Lead must verify facility pass thresholds (default 80%), chemical disinfectant/sterilizer IFUs, clinical terminology in any non-English UI pack (Arabic, Chinese, French, Russian, Spanish), and exact 11-character DHIS2 orgUnit/dataSet/dataElement UID mappings in a test/staging instance first. [E-41, E-74]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Hierarchy of Corrective Action Effectiveness (RCA / FMEA)', 'IPC System Design Example', 'Relative Sustainability [E-01, E-50]'],
      rows: [
        ['1. Architectural / Physical Forcing Functions (Strongest)', 'ISO 80369-3 ENFit connectors; auto-retracting safety lancets; negative-air AIIRs; removing phenolics from hospital stock', 'High — eliminates human-error pathway physically [E-48, E-65, E-73]'],
        ['2. Standardization, Bundled Kits & EHR Hard-Stops', 'All-inclusive CVC insertion carts; EHR C. diff laxative hard-stop; automatic OR post-closure antibiotic stop', 'Med-High — makes the right action the default workflow [E-31, E-55, E-62]'],
        ['3. Checklists, Buddy Observers & Visual Cues', 'VHF Trained Observer doffing checklist; CVC/surgical timeout observer with Stop-the-Line authority; bedside ABHR', 'Moderate — effective when paired with psychological safety [E-05, E-31, E-45]'],
        ['4. Policies, Posters & Standalone Didactic Lectures (Weakest Alone)', 'Emailing a memo telling tired staff to "be more careful" without fixing broken sinks or missing gloves', 'Low alone — fails unless embedded inside a 5-part WHO Multimodal Strategy! [E-01]']
      ]
    },
    literatureNotes: [
      'WHO IPCAF (2018) & Core Components Guidelines (2016) / Global Action Plan (2024–2030): Score all 8 Core Components (0–800 points: Inadequate 0–200, Basic 201–400, Intermediate 401–600, Advanced 601–800) and embed 5-element multimodal improvement cycles [E-01, E-03, E-49].',
      'CDC Principles of Epidemiology, NHSN SIR Guide & APIC QI Domain: Standardize rates by device-days/procedures, interpret SIR & DUR jointly, calculate All-or-None bundle reliability, and apply blame-free PDSA, RCA, and FMEA [E-04, E-39, E-50].',
      'DHIS2 Core Developer Manual & Toolkit Zero-PHI / Web Crypto Architecture: Export aggregate zero-PHI indicators via official dataValueSets JSON / 10-column CSV with OWASP formula-injection defense and PBKDF2-HMAC-SHA256 (210k) + AES-256-GCM backup protection [E-40, E-74, E-75].'
    ],
    sopChecklist: [
      'Conduct an annual multidisciplinary WHO IPCAF self-assessment (0–800 points), presenting component-by-component gaps and a 12-month multimodal PDSA roadmap to Hospital Executive Leadership. [E-01, E-49]',
      'Report ICU/ward HAI surveillance dashboards monthly displaying Incidence Density Rates, Device Utilization Ratios (DUR), SIR (where applicable), AND All-or-None Care Bundle percentages side by side. [E-31, E-39, E-50]',
      'Complete Sheet 9 (IPC Lead Pre-Rollout Checklist) and test aggregate YYYYMM / YYYYQn DHIS2 dataValueSets JSON/CSV exports in staging while confirming zero personal identifiers exist anywhere in notes or labels. [E-40, E-41, E-74]',
      'Enable passphrase-encrypted (AES-256-GCM) weekly JSON backups stored in the facility-approved repository and verify spreadsheet exports keep OWASP formula-injection protection active. [E-40, E-75]'
    ],
    pitfalls: [
      'Pitfall: Celebrating "96% CLABSI bundle compliance" calculated by averaging individual checklist boxes when only 72% of patients actually received ALL 5 bundle elements (All-or-None reliability). [E-31, E-50]',
      'Pitfall: Closing a Root Cause Analysis after an outbreak with "Root cause: staff non-compliance; Action: re-educate nurse" while leaving empty ABHR dispensers, shared lancing pens, or splash-prone sinks untouched. [E-01, E-48, E-50]',
      'Pitfall: Entering staff names, employee IDs, or patient medical record numbers into free-text DHIS2 comments or offline browser policy notes—violating zero-PHI governance! [E-40, E-74]'
    ]
  }
);
