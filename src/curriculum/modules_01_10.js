/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   Offline IPC Training & Knowledge Toolkit v2.0.0
   Curriculum Modules 1–10 (Core Foundations, Precautions, PPE, Cleaning,
   CSSD/HLD/Endoscopes & Invasive Device Bundles)
   100% Original Synthesized Clinical Guidance · Evidence Register E-01..E-75
   ========================================================================== */

MODULES.push(
  {
    id: 'm1', num: 1, tier: 'core',
    title: 'IPC Foundations, Core Components & Competency Frameworks',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    readMin: 6, extReadMin: 16,
    evidence: ['E-01', 'E-02', 'E-03', 'E-04', 'E-35', 'E-41', 'E-49'],
    summary: 'Chain of infection mechanics, WHO 8 Core Components (2016) & Minimum Requirements (2019), WHO Global Strategy & Action Plan (2024–2030), CDC 8 Core Practices, and the APIC 6-Domain IP Competency Model.',
    sections: [
      {
        heading: '1. Breaking the Six-Link Chain of Infection',
        body: 'A healthcare-associated infection (HAI) develops only when six sequential links connect without interruption. Every clinical, environmental, and reprocessing control targets one or more links to stop transmission before patient harm occurs.',
        bullets: [
          'Infectious Agent & Reservoir: Bacteria, viruses, fungi, parasites, or prions residing in colonized/infected patients, personnel, wet plumbing/sink traps, or dry high-touch surfaces — disrupted by cleaning, sterilization, water safety, and antimicrobial stewardship. [E-01, E-22, E-35]',
          'Portal of Exit & Mode of Transmission: Microbes exit via respiratory droplets/aerosols, blood, stool, urine, or draining wounds and travel via direct/indirect contact, droplets, airborne nuclei, or contaminated common vehicles — blocked by hand hygiene, syndromic isolation, PPE, and aseptic injection prep. [E-04, E-06, E-11]',
          'Portal of Entry & Susceptible Host: Surgical incisions, vascular/urinary catheters, mucous membranes, and immunocompromised or extreme-age hosts — protected by prompt device removal, vaccination, skin antisepsis, normothermia, and glycemic control. [E-04, E-31, E-33]'
        ]
      },
      {
        heading: '2. WHO 8 Core Components (2016), Minimum Requirements (2019) & Global Plan (2024–2030)',
        body: 'WHO establishes 8 evidence-based Core Components (CC1–CC8) for acute-care facilities, paired with tiered Minimum Requirements (2019) for primary, secondary, and tertiary facilities and scaled globally under the WHO Global Strategy (2023) and Global Action Plan 2024–2030. [E-01, E-02, E-03]',
        bullets: [
          'CC1 IPC Programme & CC2 Guidelines: Dedicated, trained IPC focal person/team (~1 full-time IP per 250 acute beds) backed by leadership budget, multidisciplinary committee, and locally adapted evidence-based SOPs. [E-01, E-02]',
          'CC3 Education/Training & CC4 HAI Surveillance: Practical onboarding and annual return-demonstration training for all staff tiers, coupled with active standardized HAI/AMR surveillance and timely ward feedback. [E-01, E-04]',
          'CC5 Multimodal Strategies & CC6 Monitoring/Audit: Implementing interventions across 5 synergistic elements (system change, training, monitoring/feedback, workplace reminders, safety climate) with regular non-punitive compliance audits. [E-01, E-49]',
          'CC7 Workload/Staffing/Occupancy & CC8 Built WASH Environment: Strictly <=1 patient per bed, >=1 meter between bed edges, safe nurse-to-patient staffing ratios, reliable safe water, ventilation, sanitation, and point-of-care supplies. [E-01, E-02]'
        ]
      },
      {
        heading: '3. CDC 8 Core Practices & APIC 6-Domain IP Competency Model',
        body: 'CDC Core Infection Prevention and Control Practices define 8 universal operational expectations across every care setting, while the APIC Competency Model structures career progression for Infection Preventionists (IPs) from Novice to Expert around Patient Safety. [E-04]',
        bullets: [
          'CDC 8 Core Practices: (1) Leadership support, (2) Initial & annual job-specific HCP training with competency checks, (3) Patient/family education, (4) Performance monitoring & feedback, (5) Standard Precautions, (6) Transmission-Based Precautions, (7) Daily necessity review of temporary invasive medical devices, and (8) Occupational health. [E-04]',
          'APIC 6 Competency Domains (2019): Centered on Patient Safety across 4 career stages (Novice, Becoming Proficient, Proficient/CIC, Expert): Leadership, Infection Prevention & Control Operations, IPC Informatics, Quality Improvement, Professional Stewardship, and Research. [E-04]',
          'Antimicrobial Stewardship Synergy: IPC teams partner directly with Antimicrobial Stewardship Programs (ASPs) because curbing MDRO emergence and Clostridioides difficile requires both transmission interruption and antibiotic optimization. [E-35]'
        ]
      }
    ],
    table: {
      headers: ['Global / National Framework', 'Structural Scope', 'Primary Facility Operational Target'],
      rows: [
        ['WHO 8 Core Components (2016)', 'CC1–CC8 structural & multimodal pillars', 'Full IPC program setup, staffing, bed spacing & WASH [E-01]'],
        ['WHO Minimum Requirements (2019)', 'Primary, Secondary & Tertiary care baselines', 'Mandatory floor standards before scaling maturity [E-02]'],
        ['WHO Global Action Plan (2024–2030)', '8 macro strategic directions & indicators', 'Safe healthcare for every patient & worker by 2030 [E-03]'],
        ['CDC Core IPC Practices (2022/2023)', '8 daily clinical & leadership safety domains', 'Universal bedside adherence & invasive device review [E-04]'],
        ['APIC IP Competency Model (2019)', '6 domains x 4 stages around Patient Safety', 'IP professional development, informatics & QI [E-04]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 1A. Stratified WHO Minimum Requirements (2019) & IPCAF Maturity Scoring (0–800)',
        body: 'WHO Minimum Requirements establish the non-negotiable starting baseline by facility tier, while the WHO Infection Prevention and Control Assessment Framework (IPCAF, 2018) quantifies acute-care facility maturity across CC1–CC8 (100 points per component; 800 maximum): [E-02, E-49]',
        bullets: [
          'Primary Care Minimums: Trained IPC link/focal person; adapted SOPs (Standard Precautions, hand hygiene, respiratory triage, safe injections, decontamination, cleaning, waste); practical onboarding training for clinical and cleaning personnel; continuous clean running water, functional toilets, point-of-care ABHR, and essential PPE. [E-02]',
          'Secondary Care Minimums: Dedicated full-time trained IPC focal person (~1:250 beds) with ring-fenced budget; quarterly multidisciplinary IPC committee; priority HAI surveillance (e.g., SSI, maternal/neonatal sepsis) per lab capacity; multimodal hand hygiene and injection safety audits; single isolation rooms or cohort capability. [E-02]',
          'Tertiary Care Minimums: Full multidisciplinary IPC team (medical + nursing specialists), quality-assured microbiology laboratory for HAI/AMR surveillance, device-associated bundle audits (CLABSI, CAUTI, VAE, SSI), negative-pressure airborne isolation, and structured feedback to senior executives. [E-01, E-02]',
          'WHO IPCAF 4 Maturity Tiers: 0–200 = Inadequate (deficient core systems; urgent action needed); 201–400 = Basic (inconsistent implementation); 401–600 = Intermediate (most elements functional; build sustainability); 601–800 = Advanced (full WHO-aligned implementation). [E-49]'
        ]
      },
      {
        heading: 'Extended 1B. WHO Global Strategy (2023) & Global Action Plan and Monitoring Framework (2024–2030)',
        body: 'Endorsed by World Health Assembly resolution WHA76(11) in 2023 and operationalized via the 2024–2030 Global Action Plan (WHA77, 2024), global and facility IPC modernization aligns around 8 Strategic Directions (SDs): [E-03]',
        bullets: [
          'SD1 Political Commitment & Policies: Executive governance, legal mandates, dedicated IPC budgets, and local policy sign-off before clinical rollout. [E-03, E-41]',
          'SD2 Active IPC Programmes & SD3 Integration/Coordination: Embedding active CC1–CC8 programs horizontally across Antimicrobial Resistance (AMR), WASH, patient safety, maternal/neonatal health, and public health emergency preparedness. [E-03, E-35]',
          'SD4 IPC Knowledge & Career Pathways: Pre-service curricula, competency-verified in-service training for clinical/EVS/CSSD workers, and recognized accreditation/career ladders for IPC specialists. [E-03, E-04]',
          'SD5 Data for Action & SD6–SD8 Advocacy, Research & Collaboration: Digital/interoperable surveillance and training metrics, executive safety culture campaigns, implementation research, and multi-stakeholder accountability toward 2030 targets. [E-03]'
        ]
      },
      {
        heading: 'Extended 1C. Multimodal Implementation Science (WHO CC5) & APIC Competency Progression',
        body: 'Single-component interventions (such as issuing a memo or giving a classroom lecture alone) consistently fail under ward workload pressure. WHO CC5 requires bundling 5 multimodal elements simultaneously, guided by APIC domain competencies: [E-01, E-04]',
        bullets: [
          'WHO CC5 Five-Part Formula: (1) Build It (System Change — bedside ABHR brackets, uninterrupted water, safety syringes, 3-bin waste), (2) Teach It (practical role-specific simulation & return demo), (3) Check It (audits of process compliance + HAI rates shared transparently), (4) Sell It (point-of-care pocket cards/visual cues), and (5) Live It (visible leadership modeling & non-punitive safety climate). [E-01]',
          'Applying the APIC 6 Domains on the Ward: IPC Operations translates guidelines into bedside bundles; IPC Informatics validates electronic denominators and outbreak alerts; Quality Improvement runs PDSA/RCA/FMEA cycles; Leadership aligns C-suite resources; Professional Stewardship upholds ethics and zero-PHI confidentiality; Research critically appraises emerging literature. [E-04]'
        ]
      }
    ],
    extendedTable: {
      headers: ['WHO CC5 Multimodal Pillar', 'Diagnostic Ward Audit Question', 'Concrete Facility System Intervention'],
      rows: [
        ['1. System Change ("Build It")', 'Are ABHR, soap, towels, PPE, and sharps bins within arm reach?', 'Mount point-of-care ABHR brackets; repair sinks & stock PPE carts [E-01, E-02]'],
        ['2. Training & Education ("Teach It")', 'Can clinical, EVS, and CSSD staff physically demonstrate the skill?', 'Run 15-min hands-on return-demonstration sign-offs on hire & annually [E-01, E-04]'],
        ['3. Monitoring & Feedback ("Check It")', 'Do ward teams see monthly compliance denominators & stockout logs?', 'Feed back non-punitive raw counts, percentages & run charts monthly [E-01, E-49]'],
        ['4. Workplace Reminders ("Sell It")', 'Are concise visual SOP cues posted directly at action points?', 'Place washable laminated PPE, dilution, and 5-Moments job aids [E-01]'],
        ['5. Safety Climate ("Live It")', 'Do senior physicians/matrons model IPC and welcome speaking up?', 'Empower stop-the-line observers & review IPC logs at executive rounds [E-01, E-04]']
      ]
    },
    literatureNotes: [
      'WHO Core Components Guidelines (2016): Strong recommendations establish CC1–CC8, demonstrating that multimodal strategies (CC5) and safe staffing/occupancy (CC7: <=1 patient/bed, >=1 m spacing) significantly cut HAI and MDRO rates. [E-01]',
      'WHO Minimum Requirements for IPC Programmes (2019): Defines mandatory baseline structural, training, and WASH floor requirements stratified across primary, secondary, and tertiary healthcare facilities. [E-02]',
      'WHO Global Strategy (2023) & Global Action Plan 2024–2030 (2024): Sets 8 global strategic directions and measurable facility/national targets to ensure every patient and health worker is protected from avoidable HAIs by 2030. [E-03]',
      'CDC Core IPC Practices (2022/2023) & APIC Competency Model (AJIC 2019): Codifies 8 universal care-setting safety practices (including daily invasive device necessity review) and 6 Patient-Safety-centered IP career domains. [E-04]',
      'WHO IPCAF Facility Assessment Tool (2018): Validates an 800-point diagnostic scorecard (100 points x 8 Core Components) classifying acute hospitals from Inadequate (0–200) to Advanced (601–800). [E-49]'
    ],
    sopChecklist: [
      'Appoint a dedicated, trained IPC focal person/team (~1 full-time IP per 250 beds) with protected time, ring-fenced budget, and direct reporting to senior leadership. [E-01, E-02]',
      'Complete baseline and annual WHO IPCAF self-assessments (0–800 points) with the multidisciplinary IPC committee to prioritize the 3 lowest-scoring Core Components. [E-49]',
      'Verify locally adapted, leadership-approved written SOPs exist for Standard Precautions, Syndromic Isolation, Environmental Cleaning, CSSD Reprocessing, and Waste before training rollout. [E-02, E-41]',
      'Mandate practical job-specific IPC onboarding + physical return-demonstration competency verification before clinical, EVS, or CSSD staff work independently, repeated annually. [E-04]',
      'Audit inpatient wards monthly to enforce strictly one patient per bed, >=1 meter inter-bed spacing, and functional point-of-care hand hygiene supplies. [E-01, E-02]'
    ],
    pitfalls: [
      'Pitfall: Delivering classroom slide lectures without fixing missing bedside ABHR, soap, or PPE — violates WHO CC5 multimodal system-change principles and fails to alter behavior. [E-01]',
      'Pitfall: Assigning the IPC focal role as an unfunded "extra duty" to a busy ward nurse with zero protected hours, authority, or executive access. [E-01, E-02]',
      'Pitfall: Allowing corridor floor beds, shared beds, or <1 m bed spacing during admission surges, which rapidly amplifies contact and droplet outbreaks. [E-01]',
      'Pitfall: Rolling out generic external checklists without local IPC lead verification of facility chemical concentrations, product IFUs, and staff language comprehension. [E-41]'
    ]
  },
  {
    id: 'm2', num: 2, tier: 'core',
    title: 'Standard Precautions, Hand Hygiene, WHO ABHR & Safe Injection Practices',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 8, extReadMin: 19,
    evidence: ['E-04', 'E-05', 'E-06', 'E-07', 'E-08', 'E-09', 'E-10', 'E-48'],
    summary: 'WHO My 5 Moments & observation math, ABHR (20–30 s) vs soap/water (40–60 s), WHO Formulations I & II + 72 h quarantine, >=20 L/1,000 pt-days consumption target, ASTM E1174/E2755/E1115, and One & Only + WHO RUP/SIP injection safety.',
    sections: [
      {
        heading: '1. Standard Precautions & WHO My 5 Moments Audit Logic',
        body: 'Standard Precautions apply to ALL patients in ALL healthcare settings at all times, treating all blood, body fluids, secretions, excretions (except sweat), non-intact skin, and mucous membranes as potentially infectious. Hand hygiene is its single highest-impact pillar. [E-04, E-05]',
        bullets: [
          'WHO My 5 Moments: (1) Before touching a patient, (2) Before a clean/aseptic procedure, (3) After body fluid exposure risk, (4) After touching a patient, and (5) After touching patient surroundings (even if the patient was not touched). Also clean hands when moving from a contaminated to a clean body site on the same patient. [E-05]',
          'Opportunity vs. Indication Math: Multiple simultaneous indications at one transition (e.g., Moment 4 leaving Patient A + Moment 1 approaching Patient B) constitute ONE opportunity satisfied by ONE hand hygiene action. [E-05]',
          'Audit & Surrogate Benchmarks: Adherence (%) = 100 x (Rub + Wash actions) / Observed opportunities across ~20-minute sessions (target >=200 opportunities per unit/period; sum raw numerators and denominators rather than averaging session %). Track ward ABHR consumption against the WHO minimum surrogate target of >=20 L per 1,000 patient-days. [E-05, E-06]'
        ]
      },
      {
        heading: '2. ABHR (20–30 s) vs. Soap & Water (40–60 s) & ASTM Efficacy Standards',
        body: 'Alcohol-based hand rub (ABHR) containing 60%–95% ethanol or isopropanol is preferred for routine clinical care when hands are NOT visibly soiled because it acts faster, kills vegetative bacteria and enveloped viruses more effectively, and preserves skin integrity via emollients. [E-06, E-07]',
        bullets: [
          'Exact Durations & Alcohol Physics: Rub palmful of ABHR across all 6 hand surfaces for 20–30 seconds until completely dry; wash with soap and clean running water for 40–60 seconds total procedure (>=15 s vigorous lathering under CDC 2002) and dry with a single-use towel. Concentrations >95% alcohol are LESS potent because proteins do not denature readily without water. [E-06, E-07]',
          'Mandatory Soap & Water Triggers: Visibly dirty or blood/protein-soiled hands, before eating, after using the restroom, suspected/proven Bacillus anthracis exposure, and caring for Clostridioides difficile patients (alcohol does NOT kill bacterial spores). Soap-and-water washing is also preferred during Norovirus gastroenteritis outbreaks. [E-07]',
          'Fingernails & WHO Glove Pyramid: Keep natural nails <1/4 inch (<6 mm); prohibit artificial nails/extenders in high-risk care (ICU/OR/NICU). Single-use gloves NEVER replace hand hygiene — never wash or ABHR-rub disposable gloves for reuse, and always clean hands immediately after glove removal. [E-06, E-07]',
          'ASTM Product Test Standards: Handwash agents are evaluated under ASTM E1174, waterless ABHR rubs under ASTM E2755, and surgical hand scrubs/rubs under ASTM E1115. [E-10]'
        ]
      },
      {
        heading: '3. WHO Local ABHR Formulations I & II + 72-Hour Spore Quarantine',
        body: 'Facility pharmacies can compound low-cost, quality-assured WHO handrubs locally using either ethanol or isopropyl alcohol plus hydrogen peroxide and glycerol: [E-06]',
        bullets: [
          'WHO Formulation I (Final concentrations): Ethanol 80% v/v + Glycerol 1.45% v/v (emollient) + Hydrogen Peroxide (H2O2) 0.125% v/v in boiled/distilled cold water. [E-06]',
          'WHO Formulation II (Final concentrations): Isopropyl alcohol 75% v/v + Glycerol 1.45% v/v + Hydrogen Peroxide (H2O2) 0.125% v/v in boiled/distilled cold water. [E-06]',
          'Role of 0.125% H2O2 & 72-Hour Quarantine: H2O2 at 0.125% is NOT the skin antiseptic; it destroys contaminating bacterial spores (e.g., Bacillus spp.) inside bulk alcohol or reused dispenser bottles during a mandatory 72-hour post-bottling quarantine before ward release. [E-06]'
        ]
      },
      {
        heading: '4. One & Only Safe Injection Rules & WHO RUP / SIP Safety Syringes',
        body: 'Outbreaks of HBV, HCV, HIV, and bacterial bloodstream/meningeal infections repeatedly result from syringe reuse, contaminated vials, or shared capillary fingerstick devices. [E-08, E-48]',
        bullets: [
          'One Needle, One Syringe, Only One Time: Changing the needle does NOT make a syringe safe — negative pressure draws microscopic patient blood into the syringe barrel/hub. Use a brand-new sterile needle AND new sterile syringe for every entry into any vial or IV bag, even for additional doses for the SAME patient. [E-08]',
          'Single-Dose vs. Multidose Vials & IV Bags: Single-dose/single-use vials, ampules, and IV saline bags are for ONE patient only (never use common IV bags as multi-patient flush sources). Dedicate multidose vials to 1 patient whenever possible; if shared, keep strictly in a clean centralized medication room away from sinks/patient bays, scrub the rubber septum with 70% alcohol (let dry), and date upon opening (discard within 28 days unless manufacturer states otherwise). [E-04, E-08]',
          'Lumbar/Spinal Masking, POCT & RUP/SIP Syringes: Always wear a surgical facemask when placing a catheter or injecting into spinal, epidural, or subdural spaces (prevents oral streptococcal meningitis). Use single-use auto-disabling lancets for fingersticks, and transition IM/ID/SC injections to WHO safety-engineered syringes featuring Reuse Prevention (RUP) and Sharps Injury Protection (SIP). [E-08, E-09, E-48]'
        ]
      }
    ],
    table: {
      headers: ['Practice / Formulation', 'Exact Parameter / Threshold', 'Mandatory Clinical / QC Rule'],
      rows: [
        ['ABHR Handrubbing', '60%–95% alcohol; rub 20–30 s until dry', 'Default for all 5 Moments when hands are visibly clean [E-06, E-07]'],
        ['Soap & Water Handwashing', '40–60 s full WHO cycle (single-use towel)', 'Mandatory if visibly soiled, C. diff, anthrax, eating/restroom; preferred in Norovirus [E-06, E-07]'],
        ['WHO ABHR Formulations I & II', '80% EtOH (I) or 75% IPA (II) + 1.45% glycerol + 0.125% H2O2', '72-hour bottled quarantine + alcoholmeter QC; never top off bottles [E-06]'],
        ['Ward ABHR Consumption', '>= 20 Liters per 1,000 patient-days', 'WHO minimum facility surrogate benchmark (~3 mL per rub) [E-05, E-06]'],
        ['Safe Injections & Spinal Prep', '1 needle + 1 syringe + 1 time; RUP/SIP syringes', 'Single-dose vials = 1 patient; wear surgical mask for spinal/epidural access [E-08, E-09]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 2A. 10-Liter Pharmacy Compounding Protocol for WHO Formulations I & II',
        body: 'Hospital pharmacies preparing 10-liter batches in graduated glass or polypropylene vessels must follow exact volumetric sequencing, fire safety, and dispenser reprocessing controls: [E-06]',
        bullets: [
          'WHO Formulation I (10 L Batch -> 80% v/v Ethanol): Pour 8,333 mL of 96% ethanol into the graduated mixing carboy -> add 417 mL of 3% hydrogen peroxide -> add 145 mL of 98% glycerol (rinse the viscous glycerol cylinder with sterile/boiled cold water into the carboy) -> top up immediately to the 10,000 mL mark with cold boiled or distilled water -> screw cap shut at once to prevent alcohol evaporation and mix by gentle inversion.',
          'WHO Formulation II (10 L Batch -> 75% v/v Isopropanol): Pour 7,515 mL of 99.8% isopropyl alcohol -> add 417 mL of 3% H2O2 -> add 145 mL of 98% glycerol -> top up to 10,000 mL with cold boiled or distilled water -> cap and invert gently.',
          'Batch QC, Fire Storage & Zero Topping-Off: Decant immediately into labeled 500 mL wall/bedside bottles or 100 mL pocket flasks, verify final alcohol strength via alcoholmeter (+/-1% acceptance limit), and quarantine for 72 hours before distribution. Store bulk alcohol (>50 L) in ventilated fire-safe cabinets away from ignition sources. Never "top off" partially empty ABHR or liquid soap bottles — empty completely, wash with detergent/water, rinse/disinfect, and dry fully before refilling. [E-06]'
        ]
      },
      {
        heading: 'Extended 2B. ASTM Hand Antiseptic Test Methods (E1174, E2755, E1115) & Surgical Hand Preparation',
        body: 'Understanding how healthcare hand products are challenged in standard microbiological assays prevents purchasing ineffective consumer gels or damaging surgical skin with abrasive brushes: [E-06, E-07, E-10]',
        bullets: [
          'ASTM E1174 (Healthcare Personnel Handwash) vs. ASTM E2755 (Healthcare Handrub): E1174 evaluates Rinse-off antimicrobial handwashes using Serratia marcescens or E. coli liquid contamination; ASTM E2755 specifically tests waterless ABHR formulations using a small, fast-drying broth inoculum (0.2 mL) without soil-wetting interference so realistic hospital rub volumes (1.5–3 mL) and dry times are accurately measured. [E-10]',
          'ASTM E1115 (Surgical Hand Scrub) & Operating Room Prep: Evaluates both immediate log10 reduction of resident hand flora and 6-hour persistent suppression under surgical gloves. Remove all rings, watches, and bracelets; clean subungual spaces under running water with a disposable nail pick (discard harsh surgical scrub brushes that excoriate stratum corneum and increase bacterial shedding!). Perform either a 2–5 minute antimicrobial soap scrub (rinsing hands held higher than elbows, drying with sterile towel) OR a 1.5–3 minute alcohol-based surgical handrub onto visibly clean, dry hands and forearms until completely dry before gloving. [E-06, E-10]'
        ]
      },
      {
        heading: 'Extended 2C. Direct Hand Hygiene Observation Calibration & Parenteral Vial Pitfalls',
        body: 'Combining calibrated direct observation with continuous ABHR consumption tracking offsets the Hawthorne effect, while medication room audits eliminate silent bloodborne transmission vectors: [E-05, E-08, E-09, E-48]',
        bullets: [
          'Observer Calibration & Consumption Math: Validate observers side-by-side to >=80%–85% concordance on Moment identification. Example consumption check: a 30-bed ward logging 800 patient-days in a month that consumes 20 L of ABHR achieves (20 / 800) x 1,000 = 25.0 L per 1,000 patient-days (meeting >=20 L baseline, equivalent to ~8.3 rubs of 3 mL per patient-day; ICUs often require >=40–60 L/1,000 pt-days due to higher opportunity density). [E-05, E-06]',
          'High-Risk Medication & POCT Vectors: Never carry syringes or vials in uniform pockets; never leave a needle inserted through a vial stopper ("venting needle" acts as an open microbial funnel); never pool leftover preservative-free single-dose vials; dedicate insulin pens strictly to 1 patient (sharing pens even with a fresh needle transmits bloodborne viruses via cartridge backflow); and clean/disinfect shared blood glucose meters after EVERY patient per IFU. [E-08, E-48]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Standard / Reagent', 'Exact Specification / 10 L Recipe', 'Verification / Safety Requirement'],
      rows: [
        ['WHO Formulation I (10 L)', '8,333 mL EtOH (96%) + 417 mL H2O2 (3%) + 145 mL glycerol (98%) + 1,105 mL water', 'Final 80% v/v ethanol; alcoholmeter +/-1%; 72 h quarantine [E-06]'],
        ['WHO Formulation II (10 L)', '7,515 mL IPA (99.8%) + 417 mL H2O2 (3%) + 145 mL glycerol (98%) + 1,923 mL water', 'Final 75% v/v isopropanol; alcoholmeter +/-1%; 72 h quarantine [E-06]'],
        ['ASTM E1174 / ASTM E2755', 'Rinse-off handwash (E1174) vs low-volume dry-hand ABHR (E2755)', 'Verify medical-grade efficacy rather than cosmetic gel claims [E-10]'],
        ['ASTM E1115 Surgical Prep', 'Immediate log reduction + 6-hour under-glove persistence', 'No rings/artificial nails; rub surgical ABHR completely dry before gloving [E-07, E-10]'],
        ['WHO RUP & SIP Syringes', 'Auto-disable/plunger-lock (RUP) + needle shield/retraction (SIP)', 'Eliminates both syringe reuse and post-injection needlesticks [E-09]']
      ]
    },
    literatureNotes: [
      'WHO Hand Hygiene Guidelines (2009) & Local Production Guide (2010): Establishes 20–30 s ABHR vs 40–60 s soap/water, the Glove Pyramid, and local Formulations I (80% EtOH) & II (75% IPA) with 0.125% H2O2 and 72 h spore-kill quarantine. [E-06]',
      'WHO Hand Hygiene Technical Reference Manual (2009): Standardizes My 5 Moments observation rules (overlapping moments = 1 opportunity, ~20-min sessions, >=200 opportunities per unit) and surrogate ABHR tracking (>=20 L/1,000 patient-days). [E-05]',
      'CDC Hand Hygiene Guideline (MMWR 2002 & Clinical Updates): Confirms 60%–95% alcohol potency, mandatory soap-and-water washing for visible soil/C. difficile/anthrax, natural nails <1/4 inch (<6 mm), and prohibition of artificial nails in high-risk areas. [E-07]',
      'CDC Safe Injection Guidance / One & Only Campaign & APIC Position Paper (2025): Enforces 1 needle/1 syringe/1 time, single-patient single-dose vials, centralized clean multidose vial handling, spinal-procedure masking, and POCT lancet/glucometer controls. [E-08, E-48]',
      'WHO Safety-Engineered Syringes Guideline (2015/2016) & ASTM E1174/E2755/E1115: Recommends global procurement transition to RUP/SIP syringes for therapeutic injections and defines standardized laboratory efficacy benchmarks for hand antiseptics. [E-09, E-10]'
    ],
    sopChecklist: [
      'Ensure functional ABHR dispensers (60%–95% alcohol) are mounted within arm reach at every patient bed/triage desk, and monthly ward usage reaches >=20 L per 1,000 patient-days. [E-05, E-06, E-07]',
      'Conduct monthly 20-minute My 5 Moments direct observation sessions (pooling counts toward >=200 opportunities) paired with 6-step return-demonstration coaching. [E-05, E-06]',
      'Verify pharmacy ABHR compounding logs record raw reagent strengths, 10 L batch IDs, alcoholmeter readings, 72-hour quarantine release timestamps, and full wash-and-dry bottle reprocessing (zero topping off). [E-06]',
      'Audit all ward and OR medication prep zones: confirm >1 m splash separation from sinks, zero multi-patient saline flush bags, single-patient insulin pens/single-dose vials, dated centralized multidose vials, and RUP/SIP safety syringes. [E-08, E-09, E-48]',
      'Check ICU, NICU, and OR staff hands for zero artificial nails/gel extenders, natural nail length <6 mm, and surgical facemask use during all lumbar punctures and neuraxial injections. [E-07, E-08]'
    ],
    pitfalls: [
      'Pitfall: Donning examination gloves without prior hand hygiene before inserting an IV or urinary catheter (misses Moment 2 and transfers ward flora onto sterile ports), or rubbing gloved hands with ABHR between patients. [E-05, E-06]',
      'Pitfall: Using ABHR alone after caring for a patient with Clostridioides difficile diarrhea instead of washing mechanically with soap and running water to remove alcohol-resistant spores. [E-07]',
      'Pitfall: Reusing a syringe barrel on a second patient (or re-entering a shared multidose vial with a used syringe) after changing only the needle — microscopic blood in the syringe hub transmits HCV and HBV. [E-08]',
      'Pitfall: "Topping off" half-empty liquid soap or ABHR dispensers, which seeds Serratia, Pseudomonas, or Burkholderia biofilms or dilutes alcohol below effective thresholds. [E-06]'
    ]
  },
  {
    id: 'm3', num: 3, tier: 'core',
    title: 'Transmission-Based Precautions, Syndromic Triage & Isolation Tiers',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    readMin: 8, extReadMin: 18,
    evidence: ['E-04', 'E-11', 'E-12', 'E-13', 'E-14', 'E-44', 'E-45', 'E-46', 'E-51', 'E-67', 'E-68'],
    summary: 'Empiric syndromic triage (CDC Table 2), Contact, Droplet, Airborne (AIIR >=6/12 ACH, >=2.5 Pa), Protective Environment (allogeneic HSCT), and CDC Appendix A pathogen isolation durations.',
    sections: [
      {
        heading: '1. Empiric Syndromic Triage & Respiratory Hygiene at Point of Entry',
        body: 'Waiting hours or days for laboratory confirmation leaves waiting rooms and open wards exposed during peak contagiousness. Triage staff must initiate empiric Transmission-Based Precautions immediately upon arrival based on clinical syndrome and travel/exposure history (CDC Table 2). [E-04, E-11, E-13]',
        bullets: [
          'Entry Source Control (Respiratory Hygiene / Cough Etiquette): Station masks, tissues, no-touch waste receptacles, and ABHR at ED/OPD entrances; place a surgical mask on coughing patients (if tolerated) and separate febrile respiratory patients >=1 meter (>3 ft) away from general waiting lines. [E-13, E-14]',
          'High-Alert Empiric Syndromes: Acute infectious diarrhea -> Contact; Petechial/ecchymotic rash + fever or acute meningitis -> Droplet (add VHF screen if endemic travel); Vesicular rash -> Airborne + Contact; Maculopapular rash + fever + cough/coryza -> Airborne; Chronic/productive cough, hemoptysis, or apical infiltrate -> Airborne. [E-11, E-12, E-45]',
          'Handoff Communication: Always notify patient transport teams, radiology/diagnostics, and receiving wards or outside facilities BEFORE moving an isolated patient. [E-04, E-11]'
        ]
      },
      {
        heading: '2. Contact, Droplet, Airborne (AIIR) & Protective Environment Tiers',
        body: 'Transmission-Based Precautions ALWAYS layer ON TOP OF Standard Precautions and may be combined for multi-route pathogens (e.g., Varicella = Airborne + Contact + Standard): [E-11, E-12]',
        bullets: [
          'Contact Precautions: Don gown and gloves upon room entry; remove and perform hand hygiene before exiting. Prioritize a single room (or cohort ONLY identical lab-confirmed pathogens >=1 m apart) with dedicated noncritical equipment (stethoscope, BP cuff, thermometer). (Note: Nursing homes use targeted Enhanced Barrier Precautions [EBP] — gown/gloves during 8 high-contact care tasks without room confinement — for chronic wounds/devices/MDROs). [E-11, E-51]',
          'Droplet Precautions: Don a medical/surgical mask upon room entry (plus eye protection per splash risk). Single room preferred, or >=1 m (>3 ft) spatial separation with privacy curtain drawn; patient wears a medical mask during essential transport. [E-11, E-14]',
          'Airborne Precautions (AIIR): Place patient in an Airborne Infection Isolation Room (AIIR) with continuous negative air pressure >=2.5 Pa (0.01 inch w.g.) verified daily, >=6 ACH (existing buildings) or >=12 ACH (new construction/renovation), direct outdoor exhaust (or certified 99.97% HEPA filtration), and self-closing door kept shut. Staff don a fit-tested NIOSH N95 (or higher) respirator BEFORE entering and remove it AFTER leaving the room and closing the door. [E-11, E-46]',
          'Protective Environment (PE — Allogeneic HSCT): Protects severely immunocompromised hematopoietic stem cell transplant recipients from invasive fungal spores (Aspergillus) using POSITIVE room pressure >=2.5 Pa, >=12 ACH, incoming 99.97% (>=0.3 um) HEPA supply air flowing across the patient bed toward exhaust, well-sealed walls/ceilings, and strict exclusion of carpets, upholstered furniture, and fresh/dried plants or flowers. [E-11, E-46]'
        ]
      },
      {
        heading: '3. Key CDC Appendix A Pathogen Durations & Discontinuation Criteria',
        body: 'Prematurely lifting isolation fuels ward outbreaks, whereas unnecessary isolation wastes PPE and impedes bedside visits. Apply verified pathogen-specific discontinuation rules (CDC Appendix A, updated through Sept 2024): [E-12, E-67, E-68]',
        bullets: [
          'Enteric & Contact Pathogens: C. difficile = Contact for >=48 hours after diarrhea resolves (or until discharge in hyperendemic/outbreak units; soap & water + sporicidal cleaning); Norovirus = Contact until >=48 hours symptom-free; Candida auris = Contact for entire inpatient stay + EPA List P disinfectant; Scabies = Contact until 24 hours after effective scabicidal therapy. [E-12, E-44, E-62]',
          'Droplet Pathogens: Seasonal Influenza = 7 days from onset or 24 h post-fever/respiratory resolution; Neisseria meningitidis = until 24 hours of effective antibiotic therapy; Bordetella pertussis = until 5 days of effective macrolide therapy; Pneumonic plague = until 48 hours of effective therapy. [E-12, E-67]',
          'Airborne & Combined Pathogens: Measles = Airborne for 4 days after rash onset (entire illness if immunocompromised; ALL staff wear N95 regardless of immunity!); Varicella / Disseminated Zoster = Airborne + Contact until ALL lesions are dry and crusted; Pulmonary/Laryngeal TB = Airborne until effective therapy + clinical improvement + 3 consecutive negative AFB sputum smears collected 8–24 hours apart (including >=1 early-morning specimen); Mpox = N95 + eye + gown + gloves until all crusts separate and fresh intact skin forms underneath. [E-12, E-45, E-68]'
        ]
      }
    ],
    table: {
      headers: ['Isolation Tier / Room', 'Airflow & Engineering Spec', 'Core PPE & Critical Operational Rule'],
      rows: [
        ['Contact (+ Standard)', 'Standard pressure; single room or confirmed cohort', 'Gown + Gloves on entry; dedicate noncritical gear [E-11, E-12]'],
        ['Droplet (+ Standard)', 'Standard pressure; single room or >=1 m + curtain', 'Medical mask on entry; surgical mask on patient in transit [E-11]'],
        ['Airborne / AIIR (+ Standard)', 'Negative >=2.5 Pa; >=12 ACH new (>=6 existing); outdoor/HEPA exhaust', 'Fit-tested N95 BEFORE entry, remove AFTER exit & door shut [E-11, E-46]'],
        ['Protective Environment (PE)', 'Positive >=2.5 Pa; >=12 ACH; 99.97% supply HEPA; sealed room', 'For allogeneic HSCT; zero plants, flowers, carpets, or dust [E-11, E-46]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 3A. Complete Empiric Syndrome-to-Precaution Decision Matrix (CDC Table 2)',
        body: 'Frontline emergency and admission nurses should trigger empiric isolation the moment these clinical syndromes are recognized, without waiting for physician rounds or PCR/culture turnaround: [E-11, E-12, E-67, E-68]',
        bullets: [
          'Acute Diarrhea (incontinent/diapered patient or suspected outbreak): Empiric Contact Precautions + soap-and-water handwashing + sporicidal cleaning until C. difficile and Norovirus are excluded. [E-11, E-12]',
          'Meningitis (fever, neck stiffness, altered mental status): Empiric Droplet Precautions for first 24 hours of effective antimicrobials (covering N. meningitidis / H. influenzae type b); add Airborne if tuberculous meningitis with concurrent pulmonary infiltrate is possible. [E-11, E-12]',
          'Generalized Rash / Exanthem Syndromes: (a) Petechial/ecchymotic + fever -> Droplet (N. meningitidis; immediately escalate to full VHF PB70 Level 4 + Contact/Airborne if <=21-day Ebola/Marburg/Lassa epi link); (b) Vesicular -> Airborne + Contact (Varicella, disseminated zoster, smallpox); (c) Maculopapular + cough, coryza, fever -> Airborne (Measles); (d) Deeply seated umbilical pustules + lymphadenopathy -> Contact + Droplet/N95 + Eye (Mpox). [E-11, E-12, E-45, E-67]',
          'Acute Respiratory Syndromes: (a) Persistent cough/fever/weight loss/apical cavitary infiltrate (or HIV+ with unexplained infiltrate) -> Airborne (TB); (b) Paroxysmal inspiratory whoop/post-tussive vomiting -> Droplet (Pertussis); (c) Pediatric bronchiolitis/croup -> Contact + Droplet (RSV/parainfluenza/human metapneumovirus). [E-11, E-12]'
        ]
      },
      {
        heading: 'Extended 3B. Special Pediatric, Immunocompromised & Zoonotic Appendix A Nuances (Sept 2024 Update)',
        body: 'High-stakes competency assessments and specialty wards frequently encounter nuanced Appendix A rules where host immunity or stage of disease alters contagiousness: [E-12, E-67, E-68]',
        bullets: [
          'Localized Herpes Zoster (Shingles): In an immunocompetent patient with fully containable/covered lesions -> Standard Precautions; in ANY immunocompromised patient (even if rash appears localized initially) -> empiric Airborne + Contact Precautions until disseminated infection is ruled out AND all lesions have crusted! [E-12, E-68]',
          'Parvovirus B19, Congenital Rubella & Hepatitis A: Parvovirus B19 requires Droplet Precautions for 7 days in transient aplastic crisis (or entire stay if chronically immunodeficient), whereas normal immunocompetent children with "slapped-cheek" fifth disease are no longer infectious once the rash appears (Standard Precautions). Congenital rubella requires Contact Precautions until 1 year of age (unless nasopharyngeal and urine cultures after 3 months are negative). Hepatitis A in diapered/incontinent patients requires Contact Precautions (<3 yr: entire stay; 3–14 yr: 2 wk post-onset; >14 yr: 1 wk post-onset). [E-68]',
          'Cystic Fibrosis & Bioterrorism Agents: Burkholderia cepacia complex in CF patients requires strict Contact Precautions and ZERO cohorting with other CF patients. Pharyngeal diphtheria requires Droplet (cutaneous = Contact) until off antibiotics AND 2 negative cultures >=24 h apart. Inhalation/cutaneous anthrax patient-to-patient spread does not occur via aerosols (Standard Precautions; Contact if uncontained wound drainage + soap & water handwashing). [E-67, E-68]'
        ]
      },
      {
        heading: 'Extended 3C. Post-Discharge AIIR Air Clearance Math & Resource-Limited Natural Ventilation',
        body: 'After an infectious TB, Measles, or Varicella patient exits an AIIR (or after an aerosol-generating procedure), airborne droplet nuclei remain suspended until diluted by room air exchanges (CDC Environmental Appendix B formula: t = -[ln(1 - E/100) / ACH] x 60): [E-11, E-14, E-46]',
        bullets: [
          'Exact AIIR Clearance Hold Times: Keep the AIIR door closed and require N95 respiratory protection for anyone entering (including EVS terminal cleaners!) until 99%–99.9% clearance elapses: at 6 ACH -> 46 min (99%) / 69 min (99.9%); at 12 ACH -> 23 min (99%) / 35 min (99.9%). [E-11, E-46]',
          'When an Allogeneic HSCT Patient Develops Airborne Infection (e.g., Varicella or TB): A standard positive-pressure PE room would blow airborne virus into the hallway! Place the patient in an AIIR equipped with incoming HEPA supply filtration AND an anteroom pressurized positively relative to both the corridor and patient room (or use portable in-room HEPA filtration + direct outdoor exhaust). [E-11, E-46]',
          'Resource-Limited Cohorting & Natural Ventilation (WHO 2014): NEVER cohort undiagnosed coughing patients into a confirmed smear-positive TB ward. Where mechanical AIIRs do not exist, use single well-ventilated rooms or open cross-ventilated airborne wards achieving >=160 L/s/patient natural/hybrid airflow exhausted outdoors away from walkways and inpatient windows. [E-14]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Pathogen / Clinical Scenario', 'Required Tier (+ Standard)', 'Exact Discontinuation / Clearance Rule (CDC Appendix A & B)'],
      rows: [
        ['Pulmonary / Laryngeal TB', 'Airborne (AIIR >=6/12 ACH, -2.5 Pa)', 'Effective therapy + clinical improvement + 3 neg AFB smears 8–24 h apart (>=1 AM) [E-12]'],
        ['Measles (Rubeola)', 'Airborne (N95 even for immune HCP)', '4 days after rash onset (duration of illness if immunocompromised) [E-12]'],
        ['Zoster (Immunocompromised)', 'Airborne + Contact (even if localized)', 'Until dissemination ruled out AND all lesions dry & crusted [E-12, E-68]'],
        ['Mpox / Smallpox', 'Mpox: N95+Eye+Gown+Gloves; Variola: Airborne+Contact', 'Until ALL scabs/crusts separate and fresh intact skin forms underneath [E-45, E-67]'],
        ['Pneumonic Plague / Meningococcal', 'Droplet', 'Plague: 48 h effective therapy; Meningococcal: 24 h effective therapy [E-12, E-67]'],
        ['AIIR Post-Discharge Air Hold', 'Keep door closed; N95 required inside', '12 ACH: 23 min (99%) / 35 min (99.9%); 6 ACH: 46 min (99%) / 69 min (99.9%) [E-11, E-46]']
      ]
    },
    literatureNotes: [
      'CDC Guideline for Isolation Precautions (2007, updated Sept 2024): Establishes Standard + Contact/Droplet/Airborne/Protective Environment tiers, Table 2 empiric syndromic triage, and Appendix A pathogen-by-pathogen rules (including Nipah/Andes/Mpox updates). [E-11, E-12, E-67, E-68]',
      'CDC Core Practices Section 5e (2022/2023): Prioritizes front-door respiratory hygiene, cough etiquette, spatial separation, and early masking during elevated community respiratory virus transmission. [E-13]',
      'WHO Epidemic- and Pandemic-Prone Acute Respiratory Infections Guideline (2014): Provides engineering and natural ventilation flow targets (>=160 L/s/patient for airborne wards), spatial >=1 m bed separation, and AGP protection for resource-constrained hospitals. [E-14]',
      'CDC Enhanced Barrier Precautions in Nursing Homes (2022/2024): Distinguishes long-term care EBP (gown/gloves for 8 high-contact care activities without room restriction) from acute-care hospital Contact Precautions. [E-51]'
    ],
    sopChecklist: [
      'Maintain a stocked Syndromic Triage Station at ED and OPD entrances with surgical masks, tissues, ABHR, and a visual CDC Table 2 empiric isolation trigger card. [E-11, E-13]',
      'Post color-coded precaution door signs showing exact PPE/entry instructions while strictly omitting patient names or medical diagnoses (zero-PHI privacy). [E-11, E-40]',
      'Verify and log AIIR negative pressure (>=2.5 Pa inward airflow via differential gauge or smoke/flutter test with door closed) daily whenever occupied, and post 99%/99.9% ACH clearance times on the door. [E-11, E-46]',
      'Equip every Contact isolation room with dedicated stethoscope, blood pressure cuff, thermometer, and bedside commode, plus an interior exit waste bin for PPE doffing. [E-11, E-15]',
      'Enforce inter-unit and inter-facility isolation transfer communication before transporting any patient on Contact, Droplet, or Airborne precautions. [E-04, E-11]'
    ],
    pitfalls: [
      'Pitfall: Placing an undiagnosed coughing patient into an open multi-bed confirmed Tuberculosis cohort room — exposes a non-TB patient (e.g., heart failure or bacterial pneumonia) to active M. tuberculosis! [E-11, E-14]',
      'Pitfall: Allowing immune staff to enter a Measles AIIR without a fit-tested N95, or removing an N95 inside the AIIR before stepping out and closing the door. [E-12, E-15]',
      'Pitfall: Sending EVS staff into an AIIR without an N95 immediately after a TB or Measles patient is discharged before the 23–69 minute ACH air-clearance interval has elapsed. [E-11, E-46]',
      'Pitfall: Placing fresh flowers or potted plants in an allogeneic stem cell transplant (Protective Environment) room, introducing lethal Aspergillus spores. [E-11]'
    ]
  },
  {
    id: 'm4', num: 4, tier: 'core',
    title: 'PPE Selection & ASTM / NIOSH / ANSI-AAMI PB70 Barrier Standards',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    readMin: 8, extReadMin: 19,
    evidence: ['E-15', 'E-16', 'E-17', 'E-18', 'E-19', 'E-20', 'E-21', 'E-45'],
    summary: 'ASTM F2100 Levels 1–3 masks (F2101, F2299, F1862), NIOSH 42 CFR 84 N95 & Surgical N95 + fit test vs seal check, ASTM D3577–D6978 gloves, ANSI/AAMI PB70 Levels 1–4 gowns (F1670/F1671 Phi-X174), and donning/doffing + VHF buddy observer.',
    sections: [
      {
        heading: '1. Medical Face Masks (ASTM F2100) vs. NIOSH 42 CFR 84 N95 Respirators',
        body: 'Medical masks act as fluid-splash barriers and source control for large droplets, whereas tight-fitting particulate respirators filter sub-micron airborne aerosols across a sealed facial perimeter. [E-16, E-17]',
        bullets: [
          'ASTM F2100-23a Medical Mask Levels (all Class 1 flammability per 16 CFR 1610): Level 1 (Low fluid risk) = BFE >=95% (ASTM F2101), PFE >=95% at 0.1 um (ASTM F2299), synthetic blood splash resistance 80 mmHg (ASTM F1862), breathability Delta P <5.0 mm H2O/cm2; Level 2 (Moderate fluid) = BFE/PFE >=98%, fluid 120 mmHg, Delta P <6.0; Level 3 (High fluid/trauma OR) = BFE/PFE >=98%, fluid 160 mmHg, Delta P <6.0. [E-16]',
          'NIOSH 42 CFR Part 84 N95 & Surgical N95: N95 filters >=95% of ~0.3 um charge-neutralized NaCl challenge aerosols at 85 L/min ("N" = not resistant to oil; R95/P100 for oil aerosols). A Surgical N95 holds dual NIOSH 42 CFR 84 particulate certification PLUS FDA-cleared ASTM F1862 fluid barrier protection for sterile/high-splash airborne procedures. [E-17]',
          'Fit Test vs. User Seal Check: Tight-fitting respirators require medical clearance + formal qualitative (Bitrex/saccharin) or quantitative (Portacount) FIT TESTING at baseline and annually on the exact make/model/size (zero facial hair crossing the seal; use PAPR if bearded or unable to fit). Perform a positive/negative USER SEAL CHECK on every single donning — neither replaces the other! [E-15, E-17]'
        ]
      },
      {
        heading: '2. Medical Gloves (ASTM D3577–D6978) & Eye / Face Protection',
        body: 'Glove barrier reliability depends on polymer elasticity, FDA pinhole Acceptable Quality Limits (AQL), and chemical permeation testing, while splash-rated eye shields guard ocular mucous membranes. [E-18, E-19, E-21]',
        bullets: [
          'Surgical vs. Exam Gloves & ASTM D5151 Water-Leak Test: Tested by suspending gloves filled with 1,000 mL of water for 2 minutes (ASTM D5151). Under FDA 21 CFR 800.20, sterile surgical rubber gloves (ASTM D3577) must meet a stricter AQL <=1.5, whereas patient exam gloves — latex (ASTM D3578), nitrile (ASTM D6319), and vinyl (ASTM D5250) — require AQL <=2.5. Reserve vinyl only for brief minimal-risk tasks due to high in-use micro-tearing. [E-18]',
          'Chemotherapy & Fentanyl Gloves (ASTM D6978): Compounding or administering cytotoxic drugs (and handling illicit fentanyl hazards per NIOSH) requires nitrile/neoprene gloves certified to ASTM D6978-05(2023) at body temperature (35 +/- 1 C for 240 min) using an ultra-strict 0.01 ug/cm2/min breakthrough limit — 10x stricter than industrial ASTM F739! [E-19]',
          'Eye & Face Protection: Wear indirectly vented anti-fog goggles or a full face shield (forehead to below chin, wrapping past temples) whenever splash, spray, or AGPs are possible. Personal prescription eyeglasses and contact lenses provide ZERO splash barrier. [E-21]'
        ]
      },
      {
        heading: '3. Protective Gowns: ANSI/AAMI PB70:2022 Levels 1–4 & ASTM F1670 / F1671',
        body: 'ANSI/AAMI PB70 classifies surgical gowns (ASTM F2407) and isolation gowns (ASTM F3352) into 4 liquid/viral barrier tiers tested across critical zones (chest and sleeves including seams): [E-20]',
        bullets: [
          'Level 1 (Minimal) & Level 2 (Low): Level 1 passes AATCC 42 spray impact <=4.5 g (basic care). Level 2 passes AATCC 42 <=1.0 g AND AATCC 127 hydrostatic head >=20 cm H2O (venipuncture, suturing, routine ICU Contact isolation). [E-20]',
          'Level 3 (Moderate): Passes AATCC 42 <=1.0 g AND AATCC 127 >=50 cm H2O (arterial blood draw, ER trauma, major IV/irrigation tasks). [E-20]',
          'Level 4 (High / Viral Penetration Barrier): Impervious to liquid and bloodborne viruses at 2 psi (13.8 kPa) — surgical gowns pass ASTM F1671 using Phi-X174 bacteriophage (~27 nm viral surrogate for HBV/HCV/HIV; zero viral plaques allowed) and ASTM F1670 synthetic blood penetration (required for fluid-intensive surgery and Viral Hemorrhagic Fevers). [E-20, E-45]'
        ]
      },
      {
        heading: '4. Safe Donning / Doffing Sequence & VHF Trained-Observer Buddy System',
        body: 'Self-contamination occurs predominantly during PPE removal (doffing). Always remove the most heavily contaminated items first without touching inner clothing, face, or mucous membranes: [E-15, E-45]',
        bullets: [
          'Standard Donning Order: (1) Hand hygiene -> (2) Gown (fasten neck and waist ties fully) -> (3) Mask or fit-tested N95 (+ user seal check) -> (4) Goggles or face shield -> (5) Gloves pulled completely over gown wrist cuffs. [E-15]',
          'Standard Doffing Order: (1) Gloves (peel glove-in-glove, never snap; or peel gown + gloves together as one inside-out bundle) -> (2) Goggles/face shield grasped ONLY by rear headband/earpieces -> (3) Gown unfastened and rolled inside-out away from scrubs -> (4) Mask/N95 grasped ONLY by rear straps AFTER stepping out of an AIIR and closing the door -> (5) Immediate hand hygiene (plus hand hygiene mid-sequence if hands become contaminated). [E-15]',
          'Filovirus / VHF Buddy-Observed Protocol (Ebola / Marburg): Requires zero skin exposure (PB70 Level 4 / ASTM F1671 coverall or gown, double extended-cuff nitrile gloves, PAPR or N95 + full hood + face shield, waterproof apron, boot covers) and a dedicated Trained Observer reading every single step aloud from a checklist in a unidirectional doffing zone with alcohol/chlorine glove disinfection between EVERY step! [E-45]'
        ]
      }
    ],
    table: {
      headers: ['PPE Category', 'Consensus Standard & Tiers', 'Key Verified Laboratory Benchmark'],
      rows: [
        ['Medical Face Masks', 'ASTM F2100-23a Levels 1 / 2 / 3', 'BFE/PFE >=95% (L1) or >=98% (L2–3); Fluid 80 / 120 / 160 mmHg [E-16]'],
        ['Particulate Respirators', 'NIOSH 42 CFR Part 84 N95 / Surgical N95', '>=95% @ ~0.3 um NaCl (85 L/min) + fit test; Surgical adds ASTM F1862 [E-17]'],
        ['Medical Exam & Surgical Gloves', 'ASTM D3577 / D3578 / D6319 / D5250 + D5151', '1,000 mL water leak AQL <=1.5 (surgical) vs <=2.5 (exam) [E-18]'],
        ['Chemotherapy / Hazardous Gloves', 'ASTM D6978-05(2023)', 'Breakthrough <0.01 ug/cm2/min @ 35 C x 240 min (10x stricter than F739) [E-19]'],
        ['Surgical & Isolation Gowns', 'ANSI/AAMI PB70:2022 Levels 1–4', 'L1–3 AATCC 42/127; L4 zero Phi-X174 viral penetration @ 2 psi (F1671) [E-20]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 4A. Physics of ASTM / AATCC Barrier Challenge Tests for Procurement Verification',
        body: 'IPC leads sitting on hospital procurement committees must verify vendor test reports against genuine ASTM/AATCC test conditions rather than accepting vague marketing phrases like "fluid-repellent" or "3-ply": [E-16, E-18, E-19, E-20]',
        bullets: [
          'Mask Challenge Triad (F2101, F2299, F1862): ASTM F2101 nebulizes live Staphylococcus aureus (~3.0 um mean droplet size at 28.3 L/min); ASTM F2299 challenges sub-micron filtration with 0.1 um monodisperse latex spheres; ASTM F1862 shoots a 2 mL stream of synthetic blood (surface tension matched to real blood ~42 dyn/cm) from 30.5 cm at 80 mmHg (venous), 120 mmHg (mean arterial), or 160 mmHg (hypertensive/trauma arterial spurt). [E-16]',
          'Gown Critical-Zone Testing (AATCC 42/127 & ASTM F1670/F1671): AATCC 42 drops 500 mL of water from 61 cm onto an inclined blotter-backed specimen (measuring grams absorbed through fabric); AATCC 127 ramps hydrostatic water column pressure at 60 mbar/min until 3 droplets appear. For Level 4, ASTM F1670 (synthetic blood) and ASTM F1671 (Phi-X174 bacteriophage, 27 nm icosahedral non-enveloped virus) hold 0 psi for 5 min, 2 psi (13.8 kPa) for 1 min, and 0 psi for 54 min across both fabric AND critical sleeve/chest seams — even 1 plaque-forming unit crossing fails Level 4! Note: ASTM F3352 isolation gowns require complete 360-degree torso wrap coverage, whereas surgical gowns (ASTM F2407) concentrate Level 4 protection on front chest and forearms. [E-20]',
          'Why ASTM D6978 Replaces Industrial ASTM F739 for Cytotoxics: Cytotoxic drugs (carmustine, cyclophosphamide, 5-FU, cisplatin, thiotepa) diffuse rapidly through warm, stretched latex or thin vinyl. ASTM D6978 tests a minimum panel of 9+ chemotherapy drugs (including carmustine and thiotepa) at 35 C (hand temperature) rather than 23–27 C and lowers allowable permeation 10-fold (0.01 vs 0.1 ug/cm2/min). Double-gloving with ASTM D6978 powder-free nitrile gloves changed every 30 minutes (or immediately if torn/spilled) is standard hazardous-drug practice. [E-19]'
        ]
      },
      {
        heading: 'Extended 4B. OSHA / CDC Respiratory Protection Program & Reusable Eye Shield Reprocessing',
        body: 'Respirators protect healthcare workers only when administrative fit-testing, seal verification, and safe eye-shield decontamination operate reliably: [E-15, E-17, E-21]',
        bullets: [
          'Respiratory Protection Program Pillars (29 CFR 1910.134): Written program administrator -> medical evaluation questionnaire before fit testing -> annual fit testing + repeat fit testing if weight changes >=10%, facial scarring, dental surgery, or brand/model switch -> stocking multiple N95 sizes/cup- vs flat-fold shapes + loose-fitting PAPRs with HEPA cartridges. Never wear surgical masks underneath an N95 (breaks the perimeter face seal) and never use valved N95s inside sterile surgical fields (exhalation valves vent unfiltered wearer droplets!). [E-17]',
          'Cleaning & Disinfecting Reusable Goggles / Face Shields: While still wearing clean exam gloves inside the designated reprocessing area, wipe the INSIDE (clean face-side) of the shield/goggles first, then wipe the OUTSIDE (contaminated splash-side) thoroughly with an EPA-registered hospital disinfectant wipe respecting full wet contact time; rinse with clean water or alcohol if residue blurs vision, air-dry completely on a clean rack, remove gloves, and perform hand hygiene. [E-15, E-21]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Clinical / Non-Clinical Task', 'Gloves', 'Gown Tier (PB70)', 'Mask / Respirator', 'Eye / Face Gear'],
      rows: [
        ['Intact skin vitals (Standard, no splash)', 'None (Hand hygiene)', 'None', 'None', 'None [E-15]'],
        ['Routine Contact Isolation (MRSA/C. diff)', 'ASTM D6319 Nitrile (AQL <=2.5)', 'PB70 Level 1 or Level 2 (F3352)', 'None unless splash/droplet', 'Add if splash risk [E-18, E-20]'],
        ['Pulmonary TB / Measles (no splash)', 'Per Standard Precautions', 'Per Standard Precautions', 'Fit-tested NIOSH N95', 'Add if cough/AGP splash [E-17, E-21]'],
        ['Trauma / Fluid-Heavy Surgery (+ Airborne)', 'Sterile ASTM D3577 (AQL <=1.5; double)', 'Sterile PB70 Level 4 (F2407 / F1671)', 'FDA Surgical N95 (or Level 3 if non-airborne)', 'Full face shield / goggles [E-16, E-17, E-18, E-20]'],
        ['Cytotoxic Chemotherapy Handling', 'Double ASTM D6978 Nitrile', 'Low-lint coated chemo gown', 'Per aerosol/spill SOP (N95 for spill)', 'Goggles + face shield if splash [E-19]'],
        ['Filovirus / VHF Care (Ebola / Marburg)', 'Double extended-cuff nitrile', 'PB70 Level 4 / ASTM F1671 + apron + boots', 'PAPR + hood OR N95 + full hood', 'Full shield + Buddy Observer [E-20, E-45]']
      ]
    },
    literatureNotes: [
      'CDC Core Practices 5d & OSHA 29 CFR 1910.1030 / 1910.134: Standardizes risk-based PPE selection, safe donning and most-contaminated-first doffing sequences, and mandatory respiratory protection program elements. [E-15, E-21]',
      'FDA 21 CFR 878.4040 & ASTM F2100-23a / NIOSH 42 CFR Part 84: Defines Level 1–3 medical face mask filtration/splash tiers (F2101, F2299, F1862) vs fit-tested NIOSH N95 and dual-certified Surgical N95 respirators. [E-16, E-17]',
      'FDA 21 CFR 800.20 & ASTM D3577 / D6319 / D5151 / D6978-05(2023): Sets surgical (AQL 1.5) vs exam (AQL 2.5) 1,000 mL pinhole limits and the 35 C, 0.01 ug/cm2/min chemotherapy/fentanyl permeation limit. [E-18, E-19]',
      'ANSI/AAMI PB70:2022 & CDC/WHO VHF PPE Guidance: Classifies gown liquid barriers Levels 1–4 (culminating in Level 4 Phi-X174 viral resistance via ASTM F1671) and mandates Trained-Observer buddy-system doffing for Ebola/Marburg. [E-20, E-45]'
    ],
    sopChecklist: [
      'Require vendor bid packets to include lab test certificates specifying exact ASTM F2100 mask tier (1–3), ANSI/AAMI PB70 gown level (1–4), and ASTM D3577/D6319/D6978 glove compliance. [E-16, E-18, E-19, E-20]',
      'Maintain an up-to-date N95 fit-testing registry covering >=2 respirator models/sizes and stock PAPRs for staff with medical/anatomical or facial-hair fit exclusions. [E-17]',
      'Stock powder-free ASTM D6978 chemotherapy-rated nitrile gloves in all oncology compounding, infusion, and hazardous-waste stations (eliminate powdered latex gloves facility-wide). [E-18, E-19]',
      'Mount laminated Donning (outside room) and Doffing (inside doorway next to no-touch waste bin + ABHR) visual guides on every isolation ward. [E-15]',
      'Run semi-annual high-consequence PPE donning/doffing drills using UV fluorescent lotion and a Trained Observer checklist with ED and ICU teams. [E-45]'
    ],
    pitfalls: [
      'Pitfall: Wearing an ASTM F2100 Level 3 surgical mask into a Tuberculosis or Measles room thinking "Level 3" equals airborne protection — loose side gaps bypass filtration regardless of fluid rating! [E-16, E-17]',
      'Pitfall: Touching the contaminated front dome of an N95 or the front visor of a face shield with bare hands during doffing instead of lifting strictly from rear straps. [E-15, E-21]',
      'Pitfall: Using standard exam gloves (or industrial ASTM F739 gloves) instead of ASTM D6978-certified nitrile gloves when spiking or cleaning spills of cytotoxic chemotherapy. [E-19]',
      'Pitfall: Wearing a single pair of isolation gloves and gown from one Contact-isolated bed into the hallway or adjacent bed bay without doffing and cleaning hands. [E-15]'
    ]
  },
  {
    id: 'm5', num: 5, tier: 'core',
    title: 'Environmental Cleaning, Disinfectant Chemistry, Spills & Chlorine Science',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    readMin: 8, extReadMin: 18,
    evidence: ['E-22', 'E-23', 'E-24', 'E-25', 'E-26', 'E-44', 'E-45', 'E-58'],
    summary: 'Clean-to-dirty/top-to-bottom workflows, 2-step vs 1-step disinfection, fluorescent/ATP high-touch audits, blood spills (1:100 vs 1:10 / 5,000 ppm), liquid bleach / HTH / NaDCC chlorine math, ASTM E1053/E2197, EPA Lists K/P/Q, and microfiber hygiene.',
    sections: [
      {
        heading: '1. Physical Cleaning Sequencing, 2-Step vs. 1-Step & High-Touch Audits',
        body: 'Blood, mucus, feces, and dry surface biofilms physically shield microbes and chemically neutralize disinfectants (especially chlorine and quats). Mechanical friction is mandatory before or during chemical disinfection. [E-22]',
        bullets: [
          'Directional Rules: Clean from CLEAN-TO-DIRTY (shared/general areas before isolation rooms; patient bed zone before the en-suite toilet) and TOP-TO-BOTTOM (overhead lights/vents -> monitors/rails/tables -> floor last). Use damp wiping/mopping ONLY — never dry sweep, dry dust, or aerosol-spray disinfectants in occupied areas. [E-22]',
          '2-Step Cleaning vs. 1-Step Detergent-Disinfectant: A 2-step process (scrubbing with neutral detergent + water to remove >=90% bioburden, then applying chemical disinfectant) is mandatory whenever visible soil/blood is present or when using plain sodium hypochlorite (which lacks surfactant). A 1-step EPA-registered cleaner-disinfectant (combined surfactant + biocide wipe/solution) may be used on surfaces free of gross soil provided the surface stays visibly wet for the full label contact time. [E-22, E-24]',
          'High-Touch Surfaces & Objective Monitoring: Clean bed rails, call bells, overbed tables, IV poles, infusion pump keypads, monitor touchscreens, door handles, and bathroom grab bars/taps >=1x daily (2x+ in ICUs) and at every discharge. Validate terminal cleaning quality objectively using invisible UV fluorescent gel markers (target >=80%–90% marker removal) or ATP bioluminescence swabs alongside direct observation. [E-22]'
        ]
      },
      {
        heading: '2. Blood & Body Fluid Spills (1:100 Smooth vs. 1:10 Large / Porous 5,000 ppm)',
        body: 'Spilled blood and body fluids pose immediate bloodborne (HBV survives >=7 days in dried blood!) and splash hazards. Never pour raw bleach directly onto an unabsorbed pool of blood: [E-22, E-23, E-24]',
        bullets: [
          'PPE First: Perform hand hygiene and don heavy utility gloves (or double nitrile exam gloves), fluid-resistant gown/apron, and medical mask + goggles/face shield if splashing is possible; use forceps/cardboard scoop (never hands!) to pick up broken glass or sharps into a sharps bin. [E-23]',
          'Small Spot Spills (<10 mL on smooth nonporous surfaces): Wipe visible spot with disposable paper towel, clean with detergent/water, and disinfect with freshly diluted 1:100 (500–600 ppm) or 1:50 (1,000 ppm) household bleach (or EPA hospital tuberculocidal/HBV-HIV disinfectant) for validated wet contact time. [E-23, E-24]',
          'Large Spills (>10 mL), Porous Surfaces, Culture Spills, or C. diff / VHF: Contain & absorb bulk liquid FIRST using disposable paper towels or solidifying granules (discard in yellow biohazard bag) -> scrub thoroughly with detergent and water -> saturate with freshly prepared 1:10 dilution (0.5% / 5,000 ppm available chlorine) for >=10 minutes wet contact time -> rinse stainless steel with clean water to prevent pitting. [E-23, E-24, E-45]'
        ]
      },
      {
        heading: '3. Chlorine Chemistry: Liquid Bleach, HTH Granules & NaDCC Tablets',
        body: 'Healthcare facilities rely on three distinct chlorine donors; accurate daily dilution prevents both sub-lethal underdosing and toxic respiratory/corrosive overexposure: [E-24, E-58]',
        bullets: [
          'Liquid Sodium Hypochlorite (NaOCl, e.g., 5% stock): Parts water per 1 part bleach = (% stock / % target) - 1. From 5% bleach: 0.05% (500 ppm) = 1:100 (10 mL + 990 mL water); 0.1% (1,000 ppm) = 1:50 (20 mL + 980 mL); 0.5% (5,000 ppm) = 1:10 (100 mL + 900 mL). (Cholera centers use 0.2% [2,000 ppm] for cots/floors and 2.0% [20,000 ppm] for stool buckets/corpses). [E-24, E-58]',
          'Calcium Hypochlorite (HTH Powder/Granules, ~70% available Cl) & NaDCC Tablets: Grams HTH per liter = (% target / % available Cl) x 1,000 -> from 70% HTH: ~0.7 g/L (500 ppm), ~1.4 g/L (1,000 ppm), ~7.1 g/L (5,000 ppm); stir in plastic vessel, settle 30 min, and decant clear supernatant. Sodium dichloroisocyanurate (NaDCC) effervescent tablets offer multi-year tropical dry stability and dissolve at near-neutral pH (less corrosive and higher free undissociated HOCl activity in mild soil than alkaline NaOCl). [E-24]',
          'Universal 24-Hour & Gas Safety Rules: Prepare chlorine solutions fresh every 24 hours in clean, labeled OPAQUE non-metallic containers with lids. NEVER mix chlorine with ammonia, urine/acid toilet bowl cleaners, or vinegar — releases lethal chloramine or chlorine gas! Never dilute with hot water (accelerates chlorine off-gassing). [E-24]'
        ]
      },
      {
        heading: '4. ASTM Efficacy Standards, EPA Lists K / P / Q & Microfiber / Bucket Hygiene',
        body: 'Selecting the wrong disinfectant class or reusing contaminated mop water spreads C. difficile, Candida auris, and Gram-negative MDROs across rooms: [E-22, E-25, E-26, E-44, E-45]',
        bullets: [
          'ASTM E1053 & E2197 + EPA Lists K, P, Q: Nonporous virucidal claims are verified via ASTM E1053-20, and multi-pathogen/sporicidal disk carrier potency via ASTM E2197-17(2022) (QCT-2). Match outbreak agents to verified EPA lists: List K = Clostridioides difficile sporicides; List P = Candida auris (routine quaternary ammonium wipes FAIL against C. auris!); List Q = Emerging Viral Pathogens (Mpox, novel coronaviruses/enteroviruses). [E-25, E-44, E-45]',
          'Microfiber Folding, Zero Double-Dipping & Bucket Hygiene: Fold wiping cloths into 8 clean faces (1 cloth per patient bed zone; separate color-coded cloths/brushes for toilets). NEVER "double-dip" a used cloth or mop back into a clean disinfectant bucket! Use single-room flat microfiber mop pads (charged in a clean manifold) or a 3-bucket system (detergent, rinse/wring, disinfectant); avoid cotton cloths with quats ("quat binding" absorbs up to 50%+ of active biocide!), launder mops/cloths daily in hot cycle without fabric softener, and wash/invert buckets dry after every shift. [E-22, E-26]'
        ]
      }
    ],
    table: {
      headers: ['Target Chlorine / EPA Class', 'Preparation (per 1 L from 5% Bleach or 70% HTH)', 'Primary Clinical / Outbreak Indication'],
      rows: [
        ['0.05% (500 ppm)', '10 mL 5% bleach + 990 mL water (1:100) | ~0.7 g HTH', 'Cleaned smooth spot spills / baseline low-risk surfaces [E-23, E-24]'],
        ['0.1% (1,000 ppm)', '20 mL 5% bleach + 980 mL water (1:50) | ~1.4 g HTH', 'Routine ward terminal disinfection & CRE outbreak surfaces [E-24]'],
        ['0.5% (5,000 ppm) / List K & P', '100 mL 5% bleach + 900 mL water (1:10) | ~7.1 g HTH', 'Large blood spills (>10 mL, >=10 min), C. diff, C. auris, VHF [E-23, E-24, E-44, E-45]'],
        ['0.2% (2,000 ppm) / 2% (20,000 ppm)', '40 mL / 400 mL 5% bleach + water to 1 L', 'Cholera cots/floors (0.2%) vs direct cholera stool/corpse (2%) [E-58]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 5A. Comparative Chemistry of Hospital Surface Disinfectant Classes',
        body: 'IPC leads must align surface disinfectant chemistry with target organisms, realistic ward contact times, electronic medical equipment tolerances, and staff respiratory safety: [E-24, E-25, E-26, E-44]',
        bullets: [
          'Quaternary Ammonium Compounds (Quats) & Alcohol-Quat Blends: Good surfactant cleaning and low corrosion for routine intact-skin noncritical gear, but ZERO sporicidal activity (C. difficile), poor standalone efficacy against small non-enveloped viruses (Norovirus, Poliovirus, Adenovirus), ineffective alone against Candida auris, and vulnerable to cotton/cellulose adsorption ("quat binding"). [E-26, E-44]',
          'Improved / Accelerated Hydrogen Peroxide (AHP, 0.5%–4.5%) & Peracetic Acid-H2O2 Wipes: Rapid 1–5 minute wet contact times, active in light organic soil, non-quat-binding with microfiber, breaks down into water and oxygen; concentrated H2O2/PAA sporicidal formulations hold both EPA List K (C. diff) and EPA List P (C. auris) claims with gentler odor/corrosion profiles than 5,000 ppm bleach. [E-25, E-44]',
          'Phenolics & Alcohols: Phenolics leave persistent surface films and are STRICTLY PROHIBITED on neonatal bassinets, incubators, and nurseries because cutaneous absorption causes severe neonatal hyperbilirubinemia and kernicterus! Alcohols (70% IPA/ethanol) disinfect small clean items (vial septa, stethoscopes), but flash-evaporate before achieving broad contact times, fix blood proteins onto surfaces, crack certain plastics/ultrasound transducer lenses, and never kill spores. [E-07, E-26]',
          'Adjunctive No-Touch Room Decontamination (UV-C 254 nm & Vaporized H2O2): Automated UV-C towers or VHP fogging systems serve ONLY as terminal-cleaning adjuncts AFTER full manual cleaning/disinfection (UV-C is blocked by shadows and organic soil; VHP requires sealing HVAC vents and unoccupied room safety lockouts). [E-22, E-26]'
        ]
      },
      {
        heading: 'Extended 5B. Terminal Discharge Cleaning SOP & Environmental Audit Scoring',
        body: 'Standardized room turnover prevents the "prior-occupant effect," where a newly admitted patient acquires MRSA, VRE, C. difficile, Acinetobacter, or C. auris left behind by the previous room occupant: [E-22, E-44]',
        bullets: [
          'Step-by-Step Terminal Room Turnover: (1) Verify airborne ACH wait time if AIIR -> perform hand hygiene & don PPE -> (2) Strip soiled linen gently from corners inward into leak-proof laundry bag (never shake); discard open single-patient supplies -> (3) Inspect mattress cover (unzip if applicable) for micro-tears/strikethrough staining into foam core (discard torn mattresses — hidden blood/MDRO reservoir!) and change privacy curtains per isolation SOP -> (4) Clean & disinfect patient zone high-touch points top-to-bottom using 8-folded damp microfiber cloths -> (5) Clean en-suite bathroom last (sink -> shower -> toilet bowl/seat/flush handle last with dedicated red bathroom cloths) -> (6) Damp-mop floor from farthest corner backing out the door. [E-22]',
          'Fluorescent Marker vs. ATP Audit Coaching: Dot 8–12 high-touch sites (call bell, inner/outer bed rails, IV pump, bathroom grab bar, toilet flush lever, light switch, overbed table underside) with invisible UV-reactive gel before discharge cleaning; inspect with a handheld UV-A torch post-clean and share immediate non-punitive visual feedback with EVS staff. [E-22]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Chemical Class', 'Bacteria & Enveloped Viruses', 'Norovirus & Mycobacteria', 'C. diff (List K) & C. auris (List P)', 'Critical Compatibility / Safety Rule'],
      rows: [
        ['Quaternary Ammonium (Quats)', 'Effective', 'Poor / Variable (unless alcohol blend)', 'FAILS both C. diff & C. auris', 'Avoid cotton quat-binding; routine non-outbreak use only [E-26, E-44]'],
        ['Sodium Hypochlorite / NaDCC', 'Effective', 'Effective (1,000–5,000 ppm)', 'Effective at ~5,000 ppm (List K/P)', 'Clean soil first; 24 h opaque bottle; rinse metal; never mix w/ acid/ammonia [E-24]'],
        ['Accelerated H2O2 / PAA-H2O2', 'Effective (1–3 min)', 'Effective', 'Effective in sporicidal List K/P grades', 'Low residue; verify exact EPA registration & wet contact time [E-25, E-44]'],
        ['Phenolics', 'Effective', 'Variable', 'FAILS spores', 'NEVER use on NICU incubators or bassinets (kernicterus risk!) [E-26]'],
        ['70% Ethyl / Isopropyl Alcohol', 'Effective (rapid)', 'TB Yes / Noro poor', 'FAILS spores', 'Small pre-cleaned items only; flammable; fixes protein & clouds plastics [E-07, E-26]']
      ]
    },
    literatureNotes: [
      'CDC Environmental Infection Control Guidelines (2003/2019) & CDC/ICAN Best Practices for Resource-Limited Settings (2019/2021): Establishes clean-to-dirty/top-to-bottom damp cleaning, 3-bucket/microfiber zero-double-dipping, and UV/ATP high-touch terminal audits. [E-22]',
      'CDC Spill & Hypochlorite Guidance + GTFCC/CDC Cholera IPC (2019/2024): Defines small (<10 mL, 500–1,000 ppm) vs large (>10 mL, bulk absorption + detergent + 5,000 ppm x >=10 min) spill rules, 24 h opaque chlorine shelf life, and cholera 0.2%/2% tiers. [E-23, E-24, E-58]',
      'ASTM E1053-20 & ASTM E2197-17(2022) (QCT-2): Standardizes laboratory carrier test methodologies with organic soil loads underpinning US EPA virucidal, mycobactericidal, and sporicidal hospital registration claims. [E-25]',
      'CDC Candida auris & Mpox / VHF Environmental Guidance: Mandates EPA List P (or sporicidal/5,000 ppm chlorine) rather than quaternary ammoniums for C. auris, EPA List Q wet cleaning without shaking linen for Mpox, and 0.5% chlorine for filoviruses. [E-44, E-45]'
    ],
    sopChecklist: [
      'Label every daily chlorine carboy/spray-free bottle with exact ppm/% strength, preparation date/time, preparer initials, and 24-hour discard timestamp inside an opaque non-metallic container. [E-24]',
      'Equip every EVS cart with color-coded microfiber cloths (separate patient-zone vs red toilet cloths), 3-bucket or single-room flat mop pads, and a posted dilution reference card. [E-22, E-24]',
      'Stock an accessible Blood & Body Fluid Spill Kit on every ward, ED, lab, and dialysis unit containing utility gloves, apron, mask/eye shield, scoop/forceps, absorbent towels/granules, yellow biohazard bags, and 5,000 ppm chlorine reagents. [E-23]',
      'Verify an EPA List P / List K sporicidal disinfectant is immediately available for all C. difficile and Candida auris isolation rooms, and inspect mattress covers for tears during every terminal clean. [E-22, E-44]',
      'Perform weekly UV fluorescent marker checks across 8–10 high-touch terminal surfaces per unit, coaching toward >=85% removal compliance. [E-22]'
    ],
    pitfalls: [
      'Pitfall: Pouring bleach directly onto a large pool of blood — blood proteins rapidly neutralize free chlorine while splashing biohazardous fluid; always absorb bulk fluid and clean with detergent first! [E-22, E-23]',
      'Pitfall: Mixing sodium hypochlorite bleach with acidic toilet descalers or ammonia cleaners, generating acute toxic chlorine or chloramine gas inhalation emergencies. [E-24]',
      'Pitfall: Dipping a dirty cloth or mop head repeatedly back into a shared disinfectant bucket ("double-dipping"), or dipping cotton rags into a quaternary ammonium bucket where cellulose binds the active disinfectant. [E-22, E-26]',
      'Pitfall: Wiping a Candida auris room with standard quaternary ammonium wipes, leaving viable multidrug-resistant yeast across bed rails, glucometers, and axillary thermometers. [E-44]'
    ]
  },
  {
    id: 'm6', num: 6, tier: 'core',
    title: 'Spaulding Classification, CSSD Workflow & Steam Sterilization',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    readMin: 8, extReadMin: 19,
    evidence: ['E-26', 'E-27', 'E-29', 'E-57', 'E-59'],
    summary: 'Spaulding classification, unidirectional 3-zone CSSD (Dirty negative -> Clean positive -> Sterile storage), point-of-use moisture & ultrasonic cavitation, CDC Table 7 steam cycles (121 C 30 m; 132 C 4 m; 134 C prion), Bowie-Dick, Class 1–6 CIs, BIs, IUSS prohibitions & wet packs.',
    sections: [
      {
        heading: '1. Spaulding Classification & Microbial Resistance Hierarchy',
        body: 'Earle Spaulding’s rational framework matches instrument reprocessing rigor to the anatomical tissue contacted during next patient use (CDC Disinfection & Sterilization Guideline): [E-26]',
        bullets: [
          'Critical Devices (enter sterile tissue, body cavities, or the vascular system — surgical instruments, cardiac/urinary catheters, biopsy forceps, implants, ophthalmic tools): Require STERILIZATION (complete destruction of all microbial life including high loads of bacterial spores). [E-26]',
          'Semicritical Devices (contact intact mucous membranes or non-intact skin — flexible GI endoscopes, laryngoscope blades, respiratory therapy equipment, endocavitary ultrasound probes, Goldmann tonometers): Require HIGH-LEVEL DISINFECTION (HLD) minimum; heat sterilization is preferred whenever material is heat-tolerant (e.g., cystoscopes and dental handpieces). [E-26, E-59]',
          'Noncritical Devices (contact intact skin only — blood pressure cuffs, stethoscopes, pulse oximeters, bedpans, crutches): Require Low-Level Disinfection (or Intermediate-Level if visibly contaminated with blood). [E-26]',
          'Intrinsic Resistance Ladder (Hardest -> Easiest to Kill): Prions (CJD) > Bacterial spores (G. stearothermophilus, C. difficile) > Mycobacteria (M. tuberculosis) > Small non-enveloped viruses (Polio, Noro, Adenovirus) > Fungi > Vegetative bacteria > Enveloped lipid viruses (HBV, HCV, HIV, Influenza). [E-26, E-57]'
        ]
      },
      {
        heading: '2. Unidirectional 3-Zone CSSD Flow, Point-of-Use Moisture & Ultrasonic Cavitation',
        body: 'You can NEVER sterilize a dirty instrument — dried blood, bone cement, and saline crystals insulate microbes from saturated steam and pit surgical steel. [E-26, E-27]',
        bullets: [
          'Point-of-Use Pre-Treatment: In the OR/clinic immediately after use, wipe gross soil with sterile water and apply enzymatic transport foam/gel or a damp water towel inside a closed biohazard bin to prevent drying. NEVER soak or transport stainless steel instruments in 0.9% normal saline (chloride ions cause rapid corrosion pitting!). [E-26, E-57]',
          'Unidirectional 3-Zone CSSD Engineering: Zone 1 Decontamination (Dirty) = NEGATIVE air pressure (>=6–10 ACH), temp 16–18 C, staff wear utility gloves, fluid-resistant gown, mask & full face shield; brush lumens/serrations SUBMERGED under warm neutral/enzymatic detergent water to prevent infectious aerosols -> Pass-through washer-disinfector/window -> Zone 2 Inspection, Assembly & Sterilization (Clean) = POSITIVE air pressure, hair covers, lighted magnification, hinged box-locks opened/unlocked -> Zone 3 Sterile Storage = POSITIVE pressure, temp <24 C, RH <70%, racks >=8–10 in off floor, >=18 in below ceiling sprinklers, >=2 in from exterior walls. [E-26, E-27]',
          'Ultrasonic Cavitation: Ultrasonic cleaners transmit high-frequency sound waves that create millions of microscopic vacuum bubbles whose implosion ("cavitation") pulls soil out of fine box-locks and serrations. Degas fresh detergent solution before placing open instruments, keep lid closed during operation, and rinse thoroughly with deionized/treated water. (Caveat: NEVER process intraocular eye instruments in shared general ultrasonic baths or routine enzymatic detergents — heat-stable bacterial endotoxin causes Toxic Anterior Segment Syndrome [TASS]!). [E-26, E-59]'
        ]
      },
      {
        heading: '3. CDC Table 7 Steam Cycles, Prion Protocols & Bowie-Dick / CI (1–6) / BI Monitoring',
        body: 'Saturated steam under pressure kills microbes rapidly via irreversible coagulation of structural and enzymatic proteins, provided all air is evacuated so steam contacts every surface: [E-27, E-57]',
        bullets: [
          'CDC Table 7 Wrapped Steam Minimums: Gravity Displacement = 121 C (250 F) for 30 minutes (15–30 min dry) OR 132 C (270 F) for 15 minutes (15–30 min dry). Dynamic Air Removal (Prevacuum / Steam-Flush Pressure-Pulse) = 132 C (270 F) for 4 minutes (20–30 min dry) — or 134 C for 3–4 minutes per WHO/ISO standards. [E-27]',
          'WHO / CDC Prion (CJD) Extended Protocol: Prions survive routine 132 C x 4 min cycles and are chemically FIXED onto steel by aldehydes/alcohol! Keep high-infectivity neurosurgical/posterior-eye tools moist; incinerate when feasible or immerse 1 hour in 1N NaOH (or 20,000 ppm NaOCl) + extended steam sterilization (134 C prevacuum for 18 min or 121 C gravity for 1 hour). [E-57]',
          'Bowie-Dick & Chemical Indicators (Classes/Types 1–6): Run a Bowie-Dick (Type 2) air-removal/air-leak test DAILY in an empty prevacuum chamber before the first load. Place Type 1 process tape externally on every pack and an internal Type 4 (multi-variable), Type 5 (integrating indicator correlated to BI across time/temp/steam), or Type 6 (cycle-specific emulating indicator) inside the geometric center of every pack/tray. [E-27]',
          'Biological Indicators (BI) & Implants: Challenge autoclaves with Geobacillus stearothermophilus spores (10^5–10^6) at least weekly (preferably DAILY) AND in EVERY SINGLE LOAD containing implantable devices — quarantine all implants until the BI reads negative! [E-27]'
        ]
      },
      {
        heading: '4. Immediate-Use Steam Sterilization (IUSS) Prohibitions & Wet Packs',
        body: 'Shortcut sterilization and moisture strike-through directly cause postoperative surgical site outbreaks: [E-27, E-29]',
        bullets: [
          'Strict IUSS ("Flash") Prohibitions: IUSS is STRICTLY PROHIBITED for implants (except documented life-or-limb emergencies with concurrent BI + surgeon/IPC notification), routine instrument inventory shortages, or staff convenience. Even urgent IUSS requires full decontamination/cleaning first, validated rigid closed IUSS containment trays, and physical/CI documentation. [E-27]',
          'Wet Packs = Contaminated Packs: Any wrapped pack or rigid container filter showing visible water droplets, dampness, or water stains inside or outside after cooling for 30–60 minutes on the sterilizer rack MUST BE REJECTED as non-sterile (moisture wicks ambient bacteria through porous wraps) and completely unpacked, re-wrapped, and re-sterilized. [E-27, E-29]'
        ]
      }
    ],
    table: {
      headers: ['Steam Cycle / Monitor', 'Verified Parameter / Organism', 'Mandatory Frequency & Pass/Fail Rule'],
      rows: [
        ['Gravity Steam (Wrapped)', '121 C x 30 min (or 132 C x 15 min) + 15–30 m dry', 'Verify physical time/temp/pressure printout every load [E-27]'],
        ['Prevacuum Steam (Wrapped)', '132 C x 4 min (or 134 C x 3–4 min) + 20–30 m dry', 'Daily empty-chamber Bowie-Dick test before 1st load [E-27]'],
        ['CJD / Prion Decontamination', '1N NaOH or 20,000 ppm NaOCl (1 h) + 134 C prevac 18 m (or 121 C grav 1 h)', 'Keep moist; incinerate single-use; NEVER expose to aldehydes [E-57]'],
        ['Chemical Indicators (Types 1–6)', 'Type 1 external; Type 2 Bowie-Dick; Type 4/5/6 internal', 'Every package exterior + interior; reject pack if CI fails [E-27]'],
        ['Biological Indicator (Steam)', 'Geobacillus stearothermophilus spores', 'Weekly/daily + EVERY implant load (quarantine until negative) [E-27]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 6A. ISO 11140-1 / AAMI ST79 Chemical Indicator Classes (Types 1–6) & Autoclave Loading Physics',
        body: 'CSSD supervisors must distinguish what each ISO 11140-1 Chemical Indicator class proves — and why improper chamber loading causes cold air pockets and wet packs even when chamber wall gauges look normal: [E-27, E-29]',
        bullets: [
          'ISO 11140-1 Six CI Types: Type 1 (Process Indicator — autoclave tape distinguishing processed vs unprocessed packs); Type 2 (Specific Use — Bowie-Dick sheet placed horizontally above chamber drain inside a porous test pack to detect residual non-condensable air/vacuum leaks); Type 3 (Single Critical Variable — reacts to temperature alone, inadequate for pack release); Type 4 (Multi-Variable — reacts to >=2 critical variables such as time + temp); Type 5 (Integrating Indicator — reacts to ALL critical steam variables [time, temp, saturated moisture] across a stated range with performance equivalent to or exceeding G. stearothermophilus BIs; used for non-implant load monitoring in PCDs); Type 6 (Emulating Indicator — reacts to all critical variables for one exact specified cycle, e.g., 134 C x 3.5 min). [E-27]',
          'Autoclave Loading & Wet-Pack Prevention Rules: Place heavy metal instrument sets/rigid containers on LOWER shelves and textile/peel pouches on UPPER shelves (so condensate dripping off cold metal never wets textiles below!); stand peel pouches on edge in slotted racks oriented paper-to-plastic (never flat stacked); place solid basins tilted on edge so water drains freely; leave >=2.5 cm clearance from chamber walls; keep chamber drain strainer clean; and let loads cool undisturbed on the carriage away from cold AC vents before touching with bare hands! [E-27, E-29]'
        ]
      },
      {
        heading: 'Extended 6B. Step-by-Step Sterilizer Recall SOP After a Positive Biological Indicator',
        body: 'A positive biological indicator (or failed Bowie-Dick test) signals potential sterilization failure and triggers an immediate standardized recall across CSSD, OR, and IPC: [E-27]',
        bullets: [
          'Step 1 — Immediate Quarantine: Pull the suspect sterilizer out of service immediately and verify that the positive test BI was incubated at the correct temperature alongside a positive-growth unprocessed control vial from the same lot (and perform Gram stain/subculture if contaminant vs true G. stearothermophilus survival is questioned). [E-27]',
          'Step 2 — Load Recall & Clinical Notification: Recall and reprocess EVERY sterile item processed in that sterilizer back to the last negative BI! If any item from quarantined/recalled loads was already used on a patient, notify the IPC team and attending surgeon immediately for prospective SSI surveillance and clinical risk evaluation. [E-27]',
          'Step 3 — Root-Cause Repair & Requalification: Inspect physical cycle printouts, steam quality/trap dryness, door gaskets, and loading configuration. After biomedical repair (or major steam line plumbing work), require 3 CONSECUTIVE negative BI process-challenge tests in empty/test loads (plus 3 consecutive passed Bowie-Dick tests for prevacuum units) before returning the sterilizer to clinical service. [E-27]'
        ]
      }
    ],
    extendedTable: {
      headers: ['CSSD Zone / Failure Event', 'Engineering & PPE Standard', 'Corrective / Quality Verification Action'],
      rows: [
        ['Zone 1: Decontamination (Dirty)', 'Negative pressure (>=6–10 ACH); 16–18 C; full fluid PPE', 'Submerge brushing; degas ultrasonic; zero saline soaking [E-26]'],
        ['Zone 2: Assembly & Sterilization', 'Positive pressure; hair cover; lighted magnifier', 'Unlock ratchets/hinges; disassemble multi-part lumens; check Type 5 CI [E-27]'],
        ['Zone 3: Sterile Storage', 'Positive pressure; <24 C, <70% RH; 8–10 in off floor', '18 in below sprinklers, 2 in from outer walls; FIFO & event-related check [E-27, E-29]'],
        ['Ophthalmic Intraocular Tools', 'Dedicated cleaning tray & sterile distilled water flush', 'Avoid routine enzymatic soap & shared ultrasonic baths (prevents TASS) [E-59]'],
        ['Positive BI / Failed Bowie-Dick', 'Immediate sterilizer lockout', 'Recall all items since last neg BI; 3 consecutive passed BI + BD cycles post-fix [E-27]']
      ]
    },
    literatureNotes: [
      'CDC Disinfection & Sterilization Guideline (2008, updated 2019/2024) & Spaulding Framework: Defines Critical/Semicritical/Noncritical device processing and Table 7 wrapped gravity (121 C 30 m) and prevacuum (132 C 4 m) steam cycles. [E-26, E-27]',
      'ANSI/AAMI ST79 & ISO 11140-1 Public Summary Benchmarks: Standardizes 3-zone unidirectional CSSD airflow, daily Bowie-Dick testing, Types 1–6 chemical indicators, BI implant quarantine, wet-pack rejection, and IUSS restrictions. [E-27, E-29]',
      'CDC / WHO Creutzfeldt-Jakob Disease (CJD) Infection Control Protocols (updated 2026): Details extreme prion resistance to standard autoclaving/aldehydes and specifies incineration or 1N NaOH / 20,000 ppm NaOCl + extended 134 C/121 C steam sterilization. [E-57]',
      'ASCRS / AAO / CDC Intraocular Instrument & TASS Guidelines: Highlights heat-stable bacterial endotoxin survival on ophthalmic cannulas/handpieces, requiring immediate sterile distilled water flushing and dedicated non-enzymatic processing. [E-59]'
    ],
    sopChecklist: [
      'Enforce point-of-use wiping with sterile water and humectant foam/damp towel containment in closed bins (audit OR carts to eliminate 0.9% saline instrument soaking bowls). [E-26]',
      'Verify daily negative pressure in CSSD Decontamination and positive pressure in Clean Assembly and Sterile Storage before starting shifts. [E-26, E-27]',
      'Run and archive a daily empty-chamber Bowie-Dick test on every prevacuum autoclave before the first load, and sign physical printout + CI/BI release logs for every cycle. [E-27]',
      'Include a Geobacillus stearothermophilus BI PCD in every load containing surgical implants and hold all implants under physical lock/quarantine until the BI reads negative. [E-27]',
      'Audit IUSS logs monthly with OR leadership (target ~0%; zero implants) and reject/reprocess 100% of wet or damaged packs at point of inspection. [E-27, E-29]'
    ],
    pitfalls: [
      'Pitfall: Placing ratcheted hemostats or needle holders into sterile pouches clicked shut — steam cannot reach locked jaw serrations, leaving viable spores trapped inside. [E-27]',
      'Pitfall: Transporting soiled surgical instruments submerged in 0.9% normal saline, which rapidly pits passive chromium-oxide layers on surgical steel and harbors biofilm. [E-26]',
      'Pitfall: Releasing an orthopedic or vascular implant to the OR based on a Type 5 chemical integrator alone before the Geobacillus stearothermophilus Biological Indicator finishes incubation. [E-27]',
      'Pitfall: Immersing neurosurgical instruments from a suspected CJD patient in glutaraldehyde or OPA, which cross-links and permanently fixes infectious prions onto metal surfaces! [E-57]'
    ]
  },
  {
    id: 'm7', num: 7, tier: 'core',
    title: 'High-Level Disinfection (HLD), Chemical Sterilants & Sterile Packaging',
    tracks: ['all', 'cssd', 'ipc_lead'],
    readMin: 8, extReadMin: 18,
    evidence: ['E-26', 'E-27', 'E-28', 'E-29', 'E-57'],
    summary: 'Glutaraldehyde (>=2%, 20 C), OPA (0.55%, 12 m manual / 5 m AER; bladder cancer contraindication!), H2O2 (7.5%), Peracetic acid (0.2%), MEC strips BEFORE EVERY CYCLE, EtO / H2O2 gas plasma / VHP (zero cellulose!), ASTM F88 & F1929 seals, and event-related sterility.',
    sections: [
      {
        heading: '1. Liquid High-Level Disinfectant (HLD) Chemistry & Exact Exposure Benchmarks',
        body: 'Heat-sensitive semicritical devices (flexible endoscopes, endocavitary probes, respiratory gear) undergo immersion in FDA-cleared / WHO-recognized liquid HLDs ONLY after meticulous manual detergent cleaning and drying (residual water dilutes the chemical bath!): [E-26, E-28]',
        bullets: [
          'Glutaraldehyde (>=2.0%–2.4% activated alkaline): >=20 minutes at 20 C (CDC scientific HLD benchmark; typical FDA labels specify 20–45 min at 20–25 C; ~10 hours for liquid sterilization). Requires alkaline activator mixing, local exhaust ventilation / ductless fume hood (ACGIH 0.05 ppm TLV-Ceiling vapor limit for asthma/dermatitis/conjunctivitis), and coagulates/fixes blood proteins if pre-cleaning is skipped. [E-28]',
          'Ortho-Phthalaldehyde (OPA, 0.55%): 12 minutes at 20 C (manual soak) or 5 minutes at >=25 C inside a cleared Automated Endoscope Reprocessor (AER). Ready-to-use (no activation), minimal odor, stains uncleaned residual proteins/skin grey-black. CRITICAL CONTRAINDICATION: OPA is STRICTLY CONTRAINDICATED for reprocessing urological instruments (cystoscopes) in patients with a history of bladder cancer due to IgE-mediated anaphylaxis after repeated mucosal exposure! [E-28]',
          'Stabilized Hydrogen Peroxide (7.5%): 30 minutes at 20 C for HLD (6 hours sterilization); odorless and requires no activation, though incompatible with copper, brass, zinc, or certain anodized finishes. [E-28]',
          'Peracetic Acid (0.2%) & HP/PAA Blends: Automated 0.2% peracetic acid at 50–56 C for 12 minutes achieves point-of-use liquid chemical sterilization for immersible scopes (rinse water bacteria-filtered; must be used immediately or reprocessed per IFU because wet unwrapped items cannot maintain packaged shelf sterility). Blended 7.35% H2O2 + 0.23% PAA achieves HLD in 15 minutes at 20 C. [E-28]'
        ]
      },
      {
        heading: '2. Mandatory MEC Strip Testing BEFORE EVERY CYCLE & Post-HLD Rinsing',
        body: 'Calendar reuse dates (e.g., "up to 14 days" or "up to 28 days") indicate ONLY the maximum upper ceiling — wet scopes, organic load, and evaporation routinely drop chemical strength below microbicidal levels days earlier! [E-28]',
        bullets: [
          'Test MEC BEFORE EVERY CYCLE: Dip a chemical-specific Minimum Effective Concentration (MEC) test strip into the HLD bath BEFORE EVERY REPROCESSING CYCLE (e.g., testing OPA against its ~0.3% MEC cutoff or glutaraldehyde against ~1.5% MEC). If the strip fails, DISCARD THE ENTIRE BATH IMMEDIATELY even if only 3 days into a 14-day reuse window — never "top off" with fresh chemical! [E-28]',
          'Strip QC & Temperature Logging: Validate every newly opened bottle of MEC strips using positive (full-strength) and negative (1:1 diluted) control solutions, cap strip bottles tightly against humidity, and log bath temperature (>=20 C or >=25 C per IFU) + exact immersion start/end times on every cycle. [E-28]',
          'Thorough Post-HLD Rinsing: Residual glutaraldehyde or OPA causes severe chemical colitis, proctitis, corneal burns, or laryngospasm! Rinse immersible devices with copious sterile water or 0.2-micron bacteria-filtered water (3 separate fresh rinse volumes if manual), never reusing rinse water. [E-28]'
        ]
      },
      {
        heading: '3. Low-Temperature Sterilization: EtO, H2O2 Gas Plasma & VHP (NO Cellulose!)',
        body: 'Heat- and moisture-sensitive CRITICAL surgical instruments (arthroscopes, robotic cameras, microsurgical cables, delicate plastics) require terminal packaged low-temperature sterilization rather than HLD: [E-26, E-27, E-29]',
        bullets: [
          'Ethylene Oxide (100% EtO Gas): Penetrates long narrow polymeric lumens at 37–55 C using Bacillus atrophaeus spore BIs. Major hazards: human carcinogen, mutagen, neurotoxin, and explosive gas — requires negative-pressure room engineering, continuous gas monitors, and MANDATORY mechanical aeration (8–12+ hours at 50–60 C) to purge toxic EtO residuals before patient contact. [E-26, E-27]',
          'Hydrogen Peroxide Gas Plasma (HPGP) & Vaporized Hydrogen Peroxide (VHP): Rapid 28–75 minute cycles at <=50 C leaving harmless water and oxygen vapor (zero aeration needed!), monitored with Geobacillus stearothermophilus BIs. [E-26, E-27]',
          'ABSOLUTE H2O2 CELLULOSE PROHIBITION: NEVER place ANY cellulose-containing material — paper peel pouches, cotton towels, linen wraps, gauze sponges, cardboard, or wooden sticks — inside an H2O2 Gas Plasma or VHP sterilizer! Cellulose rapidly absorbs H2O2 vapor, dropping chamber concentration and causing aborted cycles or non-sterile instruments. Use ONLY non-woven polypropylene wraps, Tyvek/Mylar pouches, and compatible rigid trays, and verify lumen internal diameter/length limits and bone-dry instruments! [E-26, E-29]'
        ]
      },
      {
        heading: '4. Sterile Barrier Packaging (ISO 11607, ASTM F88 & F1929) & Event-Related Sterility',
        body: 'A sterilized critical device remains sterile at the bedside only if its Sterile Barrier System (SBS) resists mechanical stress, microbial ingress, and seal channeling during transport and storage: [E-29]',
        bullets: [
          'ASTM F88 & ASTM F1929 Seal Integrity: Rotary heat sealers are validated using ASTM F88 / F88M-21 (tensile peel-seal strength pull test at 200–300 mm/min ensuring continuous weld strength without paper fiber tearing on aseptic opening) and ASTM F1929-15(2023) (colored surfactant dye-penetration test detecting seal micro-channels >=50 um). [E-29]',
          'Pouching & Wrapping Rules: Leave >=2.5 cm headroom around instruments inside pouches; never fold an inner pouch inside an outer pouch (if double-pouching, ensure paper faces paper and plastic faces plastic without creasing seals); never write on the porous paper/Tyvek face with ballpoint pens (write ONLY on the plastic film outside the chevron seal with non-toxic sterilizer markers). [E-29]',
          'Event-Related Sterility Policy: Time alone does not contaminate a properly packaged sterile item; EVENTS do (moisture/condensation, drop onto floor, compression/creasing, puncture, broken seal, vermin/dust). Combine First-In-First-Out (FIFO) stock rotation with mandatory point-of-use package inspection before opening onto any sterile field. [E-29]'
        ]
      }
    ],
    table: {
      headers: ['HLD / Low-Temp Modality', 'Exposure / BI Standard', 'Critical Clinical Contraindication or Incompatible Material'],
      rows: [
        ['Glutaraldehyde (>=2.0%–2.4%)', '>=20 m @ 20 C (CDC) / 45 m FDA; MEC strip each cycle', 'ACGIH 0.05 ppm TLV-Ceiling (exhaust hood); fixes protein & prions [E-28, E-57]'],
        ['OPA (0.55%)', '12 m @ 20 C manual / 5 m @ >=25 C AER; MEC strip each cycle', 'CONTRAINDICATED for cystoscopy in bladder cancer history (anaphylaxis!) [E-28]'],
        ['Stabilized H2O2 (7.5%) / 0.2% PAA', 'H2O2: 30 m @ 20 C; Auto 0.2% PAA: 12 m @ 50–56 C', 'Check soft metal/anodized compatibility; wet PAA cycle has zero shelf storage [E-28]'],
        ['100% Ethylene Oxide (EtO)', '37–55 C; Bacillus atrophaeus BI', 'Carcinogenic/toxic — mandatory 8–12+ h mechanical aeration before use [E-26, E-27]'],
        ['H2O2 Gas Plasma / VHP', '28–75 m @ <=50 C; G. stearothermophilus BI', 'ZERO CELLULOSE (no paper, cotton, linen, gauze) & must be 100% dry! [E-26, E-29]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 7A. Auditing Manual HLD Soak Stations vs. Automated Reprocessors',
        body: 'Outpatient ENT, OB/GYN, GI, and urology clinics performing manual HLD frequently harbor hidden process gaps that render immersion completely ineffective: [E-28]',
        bullets: [
          'Five Mandatory Manual HLD Controls: (1) Clean AND dry the instrument after detergent washing so carry-over water does not rapidly dilute the HLD bath -> (2) Test MEC strip BEFORE EVERY CYCLE and verify solution temperature with a calibrated thermometer (cooling from 20 C down to 16 C invalidates exposure time!) -> (3) Submerge completely AND syringe-flush HLD liquid into all hollow lumens eliminating every trapped air bubble -> (4) Start timer ONLY after the last instrument is submerged (never add a second scope mid-cycle without resetting the full timer!) -> (5) Perform 3 sequential fresh sterile/filtered water rinses, dry thoroughly, and store protected from recontamination. [E-28]',
          'Protecting Patients from Chemical Injury: Inadequate rinsing of OPA on laryngoscope blades or TEE probes causes grey-black mucosal staining and acute anaphylaxis/angioedema; residual glutaraldehyde in colonoscopes causes hemorrhagic chemical colitis mimicking ischemic bowel; and OPA on cystoscopes in patients undergoing repeated bladder cancer surveillance triggers systemic anaphylactic shock — sterilize cystoscopes (steam/HPGP/VHP) or use an alternative non-OPA disinfectant for urology! [E-26, E-28]'
        ]
      },
      {
        heading: 'Extended 7B. ISO 11607 Packaging Qualification, Rotary Heat Sealer Checks & Point-of-Use Inspection',
        body: 'Sterile barrier systems (pouches, CSR non-woven wraps, and rigid anodized aluminum containers with latch-protected HEPA/PTFE filters) must pass both CSSD seal qualification and OR scrub-nurse verification: [E-27, E-29]',
        bullets: [
          'Daily Rotary Sealer Verification (ASTM F88 / F1929): Check sealer jaw temperature, dwell speed, and pressure daily; run a visual/dye seal check (ASTM F1929 >=50 um channel test) and periodic tensile peel tests (ASTM F88) to catch wrinkles, burned seals, or delamination before clinical packaging starts. Inspect rigid sterilization containers before every assembly for dented rim gaskets, loose filter retention plates, and intact tamper-evident locks. [E-29]',
          'Five-Point Bedside / OR Sterile Pack Inspection Before Opening: (1) Intact outer wrap/pouch (zero tears, pinholes, crushed corners, or open chevron seals), (2) Dryness (zero moisture spots or water rings), (3) External Type 1 CI color shift verified, (4) Internal Type 4/5/6 CI color shift confirmed immediately upon opening BEFORE handing instrument to sterile field, and (5) Correct peel opening along chevron thumb notch (never push hard instruments through paper!). [E-27, E-29]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Packaging / Sterilization Standard', 'Test Method / Barrier Material', 'Failure Mode Prevented'],
      rows: [
        ['ASTM F88 / F88M-21', 'Tensile peel-seal pull test (200–300 mm/min)', 'Weak seals popping open in vacuum OR over-welded seals shredding paper fibers [E-29]'],
        ['ASTM F1929-15(2023)', 'Wetting-agent dye penetration along heat seals', 'Detects invisible >=50 um seal channels allowing post-sterilization bacterial entry [E-29]'],
        ['Steam Pouches vs H2O2 Pouches', 'Medical kraft paper/film (Steam) vs Tyvek/Mylar (H2O2)', 'Prevents cellulose H2O2 absorption & cycle abort in gas plasma / VHP [E-29]'],
        ['Rigid Sterilization Containers', 'Gasketed lid + validated filter/valve + tamper lock', 'Eliminates wrap tears during heavy orthopedic tray transport [E-27, E-29]'],
        ['Event-Related Sterility Check', 'FIFO rotation + 5-point visual moisture/seal check', 'Catches dropped, wet, or punctured packs regardless of calendar date [E-29]']
      ]
    },
    literatureNotes: [
      'CDC Disinfection & Sterilization Guideline — Table 4 Chemical HLDs (2008, updated 2024): Details exact exposure concentrations/times for glutaraldehyde, OPA (including the bladder-cancer cystoscopy anaphylaxis contraindication), 7.5% H2O2, and 0.2% PAA, plus mandatory pre-use MEC strip testing. [E-28]',
      'CDC Low-Temperature Sterilization Guidance: Compares 100% Ethylene Oxide (requiring mandatory aeration and B. atrophaeus BIs) against Hydrogen Peroxide Gas Plasma and VHP (G. stearothermophilus BIs; strict exclusion of cellulose and moisture). [E-26, E-27]',
      'FDA Recognized Consensus Standards ISO 11607, ASTM F88/F88M-21 & ASTM F1929-15(2023): Establishes mechanical peel strength and >=50 um dye-leak channel integrity requirements for sterile medical device pouches and wraps. [E-29]'
    ],
    sopChecklist: [
      'Mandate and log an MEC test strip check (plus thermometer reading and strip-lot QC verification) BEFORE EVERY SINGLE HLD cycle; immediately dump any bath failing MEC. [E-28]',
      'Verify adequate room exhaust ventilation (>=10 ACH or ductless vapor-capture hood) wherever activated glutaraldehyde is used, and screen urology reprocessing to ensure OPA is NEVER used on bladder-cancer cystoscopes. [E-28]',
      'Post a bold "ZERO CELLULOSE / ZERO LIQUIDS" red stop-sign on all Hydrogen Peroxide Gas Plasma and VHP sterilizers, stocking exclusively Tyvek pouches and polypropylene wraps nearby. [E-26, E-29]',
      'Test CSSD rotary pouch sealers daily for uniform seal width and zero channeling (ASTM F1929 / F88), leaving >=2.5 cm clearance around instruments. [E-29]',
      'Train all OR and ward clinicians to execute the 5-point event-related package inspection (dryness, intact seal, undamaged wrap, external CI, internal CI) before placing any item onto a sterile field. [E-27, E-29]'
    ],
    pitfalls: [
      'Pitfall: Relying on the "14-day reuse" calendar sticker on an OPA or glutaraldehyde tub without dipping an MEC strip before each cycle — water carry-over routinely drops concentration below MEC by Day 5–7! [E-28]',
      'Pitfall: Reprocessing a flexible cystoscope in 0.55% OPA for a patient undergoing serial bladder carcinoma surveillance, triggering life-threatening systemic anaphylaxis! [E-28]',
      'Pitfall: Placing a standard paper-backed steam peel pouch or a cotton surgical towel inside a Hydrogen Peroxide Gas Plasma / VHP chamber — cellulose absorbs H2O2 and compromises the entire load. [E-26, E-29]',
      'Pitfall: Writing pack labels with a ballpoint pen directly on the porous paper/Tyvek side of a peel pouch (micro-perforates the barrier and leaches ink during steaming) instead of writing on the plastic film margin outside the seal. [E-29]'
    ]
  },
  {
    id: 'm8', num: 8, tier: 'core',
    title: 'Flexible Endoscope, Duodenoscope, Bronchoscope & Ultrasound Probe Reprocessing',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 19,
    evidence: ['E-26', 'E-28', 'E-30', 'E-59', 'E-69'],
    summary: 'Complete 8-step flexible endoscope cycle, duodenoscope elevator-channel CRE biofilm & FDA/CDC supplemental measures, bronchoscope pseudo-outbreaks, and mandatory HLD for endocavitary/TEE ultrasound probes even when sterile probe covers are used.',
    sections: [
      {
        heading: '1. The 8-Step Flexible Endoscope Reprocessing Cycle (CDC / HICPAC)',
        body: 'Flexible endoscopes carry the narrowest safety margin of any reusable medical device (~10^7–10^10 enteric organisms inside long, narrow, heat-labile channels that tolerate <60 C). Skipping or rushing ANY of the 8 sequential steps causes patient-to-patient outbreaks: [E-30, E-69]',
        bullets: [
          'Step 1 Bedside Pre-Cleaning & Step 2 Leak Testing: Immediately at bedside upon withdrawal (before mucus/blood dries!), wipe the exterior shaft with wet detergent sponge, aspirate enzymatic/detergent solution through suction/biopsy channels, flush air/water channels per IFU, cap electrical connector if required, and transport in a closed biohazard bin. In Dirty Zone BEFORE detergent immersion, pressurize and flex the distal tip during wet/dry LEAK TESTING (if a pinhole leak appears, stop HLD immediately and follow damaged-scope decontamination/repair IFU!). [E-30]',
          'Step 3 Manual Brush/Flush & Step 4 Visual + Borescope Check: Completely submerge in fresh low-foaming detergent; brush ALL channels, valve cylinders, and distal tip using model-sized brushes until clean, and flush EVERY channel (including auxiliary waterjet even if unused in the case!). Inspect externally with lighted magnification and internally with an optical BORESCOPE for channel shredding, moisture, or residual debris (+ rapid ATP/protein cleaning verification where adopted). [E-30, E-69]',
          'Step 5 Verified HLD / AER & Step 6 Sterile Rinse + 70%–90% Alcohol Flush: Check HLD MEC before every cycle, attach ALL model-specific AER channel connectors (missing adapter = zero channel disinfection!), run full validated cycle, rinse thoroughly with sterile or 0.2-micron bacteria-filtered water (NEVER untreated tap water!), and purge lumens with 70%–90% ethyl or isopropyl alcohol. [E-28, E-30]',
          'Step 7 Forced-Air Vertical Drying & Step 8 Dedicated Cabinet Storage: Blow pressure-regulated instrument-grade filtered compressed air through every channel until 100% dry, then hang VERTICALLY (distal tip hanging freely, all biopsy/suction/air-water valves REMOVED) inside a clean, ventilated or active channel-drying cabinet — never store coiled in dark carrying cases! [E-30]'
        ]
      },
      {
        heading: '2. Duodenoscope Elevator-Channel CRE Biofilm & Supplemental Measures',
        body: 'Side-viewing ERCP duodenoscopes (and linear echoendoscopes) caused dozens of multi-hospital Carbapenem-Resistant Enterobacterales (KPC/NDM CRE) and MDR Pseudomonas outbreaks EVEN WHEN staff followed standard HLD instructions, because the tiny distal elevator wire/recess shields microscopic biofilm: [E-69]',
        bullets: [
          'Anatomy of the Elevator Trap: The movable forceps elevator hinge at the distal tip has microscopic crevices and O-ring recesses narrower than standard channel brushes where enteric biofilm survives detergent and HLD. [E-69]',
          'CDC / FDA Supplemental Duodenoscope Measures: (1) Meticulous manual micro-brushing and high-pressure flushing of the elevator recess with the lever toggled across raised, mid, and lowered angles -> (2) Optical borescope inspection + ATP/protein cleaning verification -> (3) Supplemental processing (repeat HLD, microbiological "culture-and-quarantine", ethylene oxide gas sterilization, or liquid chemical sterilization) -> (4) Structural device transition to FDA-cleared duodenoscopes with DISPOSABLE ELEVATOR ENDCAPS or fully SINGLE-USE sterile duodenoscopes! [E-69]'
        ]
      },
      {
        heading: '3. Bronchoscope Biofilm, Pseudo-Outbreaks & Sterile Water Safeguards',
        body: 'Flexible bronchoscopes enter the sterile lower respiratory tract; torn internal biopsy liners (gouged by transbronchial needles or biopsy forceps) harbor Mycobacterium tuberculosis, nontuberculous mycobacteria (M. chelonae, M. abscessus), Pseudomonas aeruginosa, and MDR Acinetobacter: [E-28, E-30, E-69]',
        bullets: [
          'True Outbreaks vs. Pseudo-Outbreaks: A damaged or tap-water-rinsed bronchoscope seeds patient bronchoalveolar lavage (BAL) specimens (causing false-positive lab clusters = pseudo-outbreak) AND inoculates fragile ICU/lung-transplant lungs causing fatal pneumonia! [E-69]',
          'Bronchoscope Safety Rules: Perform strict leak testing and internal borescope channel inspection (retire/repair any kinked or scored biopsy lumen or loose biopsy port cap immediately); use STERILE water (or validated sub-micron bacteria-filtered water) for final rinsing; store separately with forced-air drying; and consider low-temp sterilization or single-use sterile bronchoscopes for high-risk ICU/airborne cases. [E-28, E-30, E-69]'
        ]
      },
      {
        heading: '4. Endocavitary, TEE & Percutaneous Ultrasound Probes (HLD Even With Cover!)',
        body: 'Transvaginal, transrectal, and transesophageal echocardiography (TEE) ultrasound probes contact mucous membranes and are SEMICRITICAL devices — wiping with low-level quat/alcohol surface wipes is a major patient-safety violation! [E-26, E-28]',
        bullets: [
          'Mandatory HLD Even When a Probe Cover Is Used: Disposable sterile probe sheaths/condoms suffer 1%–8%+ micro-perforations during exams and leave the probe handle/collar exposed to vaginal, rectal, or oral secretions (HPV, HBV, HCV, HSV, CRE). Therefore, EVERY endocavitary and TEE probe MUST undergo clean + validated HLD (e.g., enclosed nebulized 35% H2O2 / UV-C automated cabinet or OPA/H2O2 immersion per probe IFU, including handle wiping) between EVERY SINGLE PATIENT regardless of sheath use! [E-26, E-28]',
          'TEE Electrical Leak Testing & Ultrasound Gel Rules: Perform electrical current-leakage testing on TEE probes before HLD immersion per IFU (undetected bite marks in the TEE shaft cause lethal esophageal electrocution or chemical burns!). For percutaneous vascular line/biopsy ultrasound, use a full-length sterile probe sheath AND a single-use sterile ultrasound gel packet (never refill multi-use gel bottles or warm gel in wet water baths — major Burkholderia cepacia source!). [E-26, E-30]'
        ]
      }
    ],
    table: {
      headers: ['Specialized Device', 'Spaulding Class & Minimum Level', 'Non-Negotiable Safety & Outbreak Control Rule'],
      rows: [
        ['GI Colonoscope / Gastroscope', 'Semicritical -> 8-step HLD + forced-air dry', 'Bedside pre-clean -> leak test -> brush ALL channels -> sterile/filtered rinse + alcohol/air dry [E-30]'],
        ['ERCP Duodenoscope', 'Semicritical (High CRE biofilm risk)', 'Elevator micro-brushing + supplemental EtO/LCS/culture OR disposable-endcap / single-use scope [E-69]'],
        ['Flexible Bronchoscope', 'Semicritical -> Sterilization or HLD + sterile rinse', 'Borescope inspect biopsy lumen for forceps gouges; sterile water final rinse [E-28, E-69]'],
        ['Endocavitary (TV/TR) & TEE Probes', 'Semicritical -> Mandatory HLD EVERY patient', 'HLD required EVEN IF sterile sheath worn! Electrical bite-leak test on TEE probes [E-26, E-28]'],
        ['Goldmann Tonometer Prism', 'Semicritical (corneal mucosa)', 'Wipe clean -> 5–10 min soak in 5,000 ppm NaOCl -> rinse thoroughly w/ sterile water & dry (70% IPA fails vs Adenovirus!) [E-59]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 8A. Endoscope Suite Architecture, Simethicone Biofilm & Traceability Logs',
        body: 'High-reliability endoscopy units treat endoscope reprocessing with the same engineering, competency, and traceability rigor as surgical CSSD: [E-30, E-69]',
        bullets: [
          'Dedicated 2-Room / Unidirectional Reprocessing Suite: Separate the Dirty Decontamination Room (negative pressure, dedicated deep sinks, leak testers, ultrasonic/channel flush pumps, full splash PPE) from the Clean HLD/AER & Drying/Storage Room (positive pressure, AERs with validated 0.2 um + pre-filter water treatment, filtered medical-air manifolds, vertical drying cabinets). Never reprocess soiled scopes in the patient procedure room! [E-30]',
          'Simethicone, Tissue Glue & Contrast Hazards: High-concentration simethicone anti-foaming drops leave hydrophobic silicone oil droplets inside air/water and biopsy channels that resist enzymatic detergent, alcohol, and forced air, shielding MDR biofilms! Minimize simethicone to the lowest concentration via biopsy channel only (if permitted by scope IFU) and audit internal lumens with an optical borescope. [E-69]',
          'Endoscope Hang-Time & Complete Patient Traceability: Follow validated cabinet/facility storage hang-time policies (and reprocess before use if dropped, wet, or past local policy interval). Maintain a permanent log linking: Date/Time + Anonymous/Coded Procedure ID <-> Endoscope Model & Serial Number <-> Technician ID <-> Leak Test Pass <-> Manual Clean/Borescope Check <-> AER Serial, MEC Result, Temp & Cycle Printout — enabling instant lookback if an outbreak occurs. [E-30]'
        ]
      },
      {
        heading: 'Extended 8B. Automated Endoscope Reprocessor (AER) Failure Modes & Biofilm Remedies',
        body: 'Purchasing an AER never automates away human diligence — most AER-linked outbreaks stem from skipped manual brushing, mismatched channel connectors, or contaminated internal AER waterlines: [E-28, E-30, E-69]',
        bullets: [
          'Three Fatal AER Mistakes: (1) Placing an unbrushed scope directly into an AER (AER fluid jets cannot scrub adhered mucin/fibrin without prior manual channel brushing!), (2) Attaching the wrong brand/model channel manifold adapter (leaving the elevator or auxiliary waterjet channel completely unperfused during HLD), and (3) Failing to disinfect the AER itself and change 0.2 um bacterial water filters on schedule (Pseudomonas and Mycobacterium mucogenicum colonize AER rinse lines, re-infecting every scope during the final rinse!). [E-28, E-30]',
          'Annual Model-Specific Competency Sign-Off: Every staff member reprocessing scopes must pass hands-on return-demonstration competency on EACH specific endoscope model and AER model in inventory upon hire, annually, and whenever a new scope/endcap model is purchased — zero temporary/unvalidated float staff! [E-04, E-30]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Step # in 8-Step Cycle', 'Exact Technical Action', 'Consequence if Skipped or Rushed'],
      rows: [
        ['1. Point-of-Use Pre-Clean', 'Bedside exterior wipe + suction detergent + flush air/water immediately', 'Organic mucus/blood dries into impenetrable intraluminal biofilm within 30–60 min [E-30]'],
        ['2. Leak Test (Before Immersion)', 'Pressurize scope & angulate tip fully in all 4 planes', 'Fluid floods internal fiberoptics/electronics; creates hidden un-cleanable microbial reservoir [E-30]'],
        ['3. Submerged Manual Brush & Flush', 'Brush ALL channels/ports/elevator submerged; flush auxiliary jet', 'Surviving bioburden neutralizes HLD and shields CRE/Pseudomonas [E-30, E-69]'],
        ['4. Visual + Borescope + ATP Check', 'Magnified lens + internal borescope check for channel tears/debris', 'Scored biopsy channel harbors M. tuberculosis / NTM / CRE across dozens of patients [E-69]'],
        ['5–6. Verified HLD + Sterile/Alc Rinse', 'Check MEC + all AER connectors; sterile/0.2 um water + 70–90% alcohol', 'Tap-water rinse re-seeds Pseudomonas/Legionella; un-rinsed HLD causes chemical colitis [E-28, E-30]'],
        ['7–8. Forced-Air Dry + Vertical Hang', 'Regulated filtered air purge -> hang vertically with valves removed', 'Residual moisture amplifies surviving Gram-negative rods 1,000,000-fold overnight [E-30]']
      ]
    },
    literatureNotes: [
      'CDC / HICPAC Essential Elements of a Reprocessing Program for Flexible Endoscopes & Core Practices 5f: Establishes administrative leadership, model-specific annual competency verification, 2-zone room separation, and the complete bedside-to-cabinet reprocessing workflow. [E-30]',
      'CDC / FDA Duodenoscope & Bronchoscope Safety Communications: Documents persistent elevator-recess CRE outbreaks despite standard HLD and recommends borescope inspection, supplemental sterilization/culture-quarantine, and transition to disposable elevator endcaps or single-use duodenoscopes. [E-69]',
      'CDC Disinfection of Healthcare Equipment (Endocavitary Probes & Tonometers): Mandates HLD between every patient for vaginal/rectal/TEE probes despite probe covers (which micro-perforate) and 5,000 ppm NaOCl (not 70% alcohol) against epidemic keratoconjunctivitis adenovirus on tonometer tips. [E-26, E-28, E-59]'
    ],
    sopChecklist: [
      'Enforce immediate bedside pre-cleaning in every GI/pulmonary procedure room and time-stamp transport bins (if >30–60 min delay occurs before manual cleaning, execute the manufacturer delayed-reprocessing extended soak IFU!). [E-30]',
      'Verify model-specific channel brushes, AER connector charts, MEC test strips, and an optical borescope are actively used and logged in the endoscopy decontamination/HLD suite. [E-28, E-30, E-69]',
      'Audit ERCP duodenoscope inventory to implement FDA-cleared disposable elevator endcaps, single-use duodenoscopes, or validated supplemental sterilization/culture-quarantine protocols. [E-69]',
      'Inspect OB/GYN, ED, urology, and cardiology echocardiography areas to confirm 100% HLD compliance (plus TEE electrical bite-leak testing and handle disinfection) after EVERY endocavitary/TEE probe exam, even with sterile sheaths. [E-26, E-28]',
      'Check endoscopy storage cabinets daily to verify all scopes hang vertically without touching cabinet floors, with all suction/air-water/biopsy valves detached and channels completely dry. [E-30]'
    ],
    pitfalls: [
      'Pitfall: Wiping a transvaginal or transrectal ultrasound probe with a low-level quaternary ammonium wipe because "a sterile condom cover was used" — leaves HPV, HBV, and CRE on the probe tip and handle! [E-26, E-28]',
      'Pitfall: Skipping manual brushing of the auxiliary waterjet channel because "we didn’t use water irrigation during that colonoscopy" — backflow contaminates unused channels in every procedure. [E-30]',
      'Pitfall: Performing a final rinse of a bronchoscope or gastroscope with untreated hospital tap water, re-contaminating a high-level disinfected scope with Pseudomonas and nontuberculous mycobacteria! [E-28, E-30]',
      'Pitfall: Coiling a damp endoscope inside its padded vinyl shipping suitcase for storage — dark, warm, moist foam cases act as bacterial incubators and must NEVER be used to store patient-ready scopes. [E-30]'
    ]
  },
  {
    id: 'm9', num: 9, tier: 'core',
    title: 'Intravascular Catheter Safety — CLABSI, PIV, Midline, Arterial & Umbilical Lines',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 19,
    evidence: ['E-04', 'E-08', 'E-31', 'E-61', 'E-63', 'E-65'],
    summary: 'CDC 2011 + SHEA 2022 CLABSI Essential Practices (subclavian site, ultrasound guidance, maximal sterile barrier, >0.5% alcoholic CHG, CHG dressings & daily ICU CHG bathing >2 mo, hub scrub, IV tubing up to 7 d / lipid 24 h / propofol 6–12 h / blood 4 h) plus PIV, midline (>6 d), arterial (q96h) & umbilical (UAC <=5 d, UVC <=14 d) rules.',
    sections: [
      {
        heading: '1. CVC Insertion Bundle: Subclavian Preference, Ultrasound & Maximal Sterile Barrier (SHEA 2022)',
        body: 'Central Line-Associated Bloodstream Infections (CLABSIs) arise from extraluminal skin-flora migration along the subcutaneous tract during the first week and intraluminal hub contamination thereafter. Combining CDC 2011/2017 and the 2022 SHEA/IDSA/APIC Compendium Essential Practices drives ICU CLABSI rates toward zero: [E-31, E-61]',
        bullets: [
          'Anatomical Site & Ultrasound Guidance: Prefer the SUBCLAVIAN vein in adult ICU patients to minimize infection risk (avoid the adult femoral site whenever feasible due to high groin flora/thrombosis; in advanced CKD/dialysis candidates, prefer ultrasound-guided internal jugular to preserve subclavian veins from stenosis). Real-time ULTRASOUND GUIDANCE is a SHEA 2022 Essential Practice to reduce multiple cannulation attempts and mechanical injury! [E-31, E-61]',
          'Maximal Sterile Barrier Precautions (MSBP) & Empowered Checklist: For ALL central venous and PICC insertions, the operator (and sterile assistants) wears a surgical cap, mask, sterile gown, and sterile gloves while covering the patient head-to-toe with a LARGE FULL-BODY STERILE DRAPE. An empowered bedside observer monitors an insertion checklist with authority to halt non-emergent insertion if asepsis breaks. [E-31, E-61]',
          'Alcoholic Chlorhexidine Skin Prep: Prepare clean skin before insertion (and dressing changes) using >0.5% chlorhexidine gluconate (CHG) in 70% alcohol applied with back-and-forth friction and ALLOWED TO AIR-DRY COMPLETELY before skin puncture (NICU extreme preterm <28 wk / <1,000 g require cautious age/weight skin protocol due to chemical burn risk; never use tincture of iodine on neonates). Choose the minimum number of lumens required. [E-31, E-61, E-63, E-65]'
        ]
      },
      {
        heading: '2. CVC Maintenance: CHG Dressings, ICU CHG Bathing, Hub Scrub & Daily Removal',
        body: 'In the 2022 SHEA/IDSA/APIC Compendium update, both CHG-containing central-line dressings and daily ICU CHG bathing were elevated from "Additional" to routine ESSENTIAL PRACTICES: [E-31, E-61]',
        bullets: [
          'CHG Dressings & Replacement Intervals: Apply chlorhexidine-containing dressings (CHG sponge disk or integrated CHG gel transparent dressing) on CVCs in patients >2 months of age (Essential Practice, SHEA 2022). Replace transparent semipermeable dressings every 7 days and sterile gauze dressings every 2 days (48 h) — or IMMEDIATELY if damp, loosened, or visibly soiled! [E-31, E-61]',
          'Daily ICU CHG Bathing & Hub Disinfection ("Scrub the Hub"): Perform daily skin cleansing with 2% CHG cloths / 4% CHG wash for ICU patients >2 months of age. Before EVERY single hub access, vigorously scrub the needleless connector septum with alcoholic CHG or 70% alcohol (5–15 s per IFU) and allow to dry completely (or apply passive alcohol-impregnated antiseptic barrier caps). [E-31, E-61]',
          'Daily Necessity Review (Prompt Removal): Audit every central line daily on multidisciplinary rounds and remove non-essential lines immediately (never perform routine scheduled guidewire exchanges or administer systemic antibiotic prophylaxis!). [E-04, E-31, E-61]'
        ]
      },
      {
        heading: '3. IV Administration Set & Infusate Replacement Timelines',
        body: 'Replacing standard tubing too frequently introduces hub handling contamination, whereas leaving lipid or blood sets hanging breeds rapid bacterial/fungal sepsis: [E-31, E-61]',
        bullets: [
          'Standard Non-Blood / Non-Lipid Administration Sets: Replace continuous primary and secondary sets at intervals UP TO 7 DAYS (CDC 2011: no more frequently than every 96 h, at least every 7 days; SHEA 2022 Essential Practice: intervals up to 7 days). [E-31, E-61]',
          'Lipid Emulsions / Parenteral Nutrition (TPN): Replace tubing used to infuse fat emulsions (alone or in 3-in-1 TPN) WITHIN 24 HOURS of initiating the infusion (supports Malassezia & Gram-negative growth). [E-31, E-61]',
          'Propofol & Blood Products: Replace propofol infusion tubing EVERY 6 TO 12 HOURS (or whenever the vial is changed, per FDA manufacturer label). Complete each unit of blood/blood components within 4 hours of hanging and replace blood administration sets within maximum 4–24 hours per transfusion/CDC SOP (never exceed 24 hours). [E-31]'
        ]
      },
      {
        heading: '4. Short Peripheral IVs (PIV), Midline (>6 Days), Arterial (q96h) & Umbilical Catheters',
        body: 'Peripheral venous, arterial, and neonatal umbilical lines account for substantial preventable Staphylococcus aureus bacteremias when dwell limits or transducer rules are overlooked: [E-63]',
        bullets: [
          'Device Choice (>6-Day Rule) & PIV Replacement: Select a MIDLINE catheter or PICC instead of a short PIV whenever IV therapy will likely EXCEED 6 DAYS (note: vesicants, hyperosmolar TPN, and extreme-pH drugs require central tip placement, NOT a midline!). Insert adult PIVs in upper extremities (replace any lower-extremity line promptly and replace emergency non-aseptic field PIVs within 48 hours). Replace adult short PIVs no more often than 72–96 hours (clinically indicated replacement requires strict shift-by-shift phlebitis inspection); replace PEDIATRIC PIVs and midlines ONLY when clinically indicated! [E-63]',
          'Peripheral Arterial Catheters (q96h): Prefer radial, brachial, or dorsalis pedis over femoral/axillary sites; wear minimum cap, mask, sterile gloves + small sterile fenestrated drape (use full MSBP for axillary/femoral arterial lines!). Use disposable transducers and replace the transducer, continuous flush device, tubing, and sterile saline flush solution EVERY 96 HOURS — NEVER infuse dextrose-containing solutions through arterial pressure-monitoring lines! [E-63]',
          'Neonatal Umbilical Catheters: Add low-dose heparin (0.25–1.0 U/mL) to continuous infusate; remove Umbilical Arterial Catheters (UAC) as soon as possible and <=5 DAYS; remove Umbilical Venous Catheters (UVC) as soon as possible and <=14 DAYS (remove immediately and NEVER exchange if CRBSI, vascular insufficiency, or thrombosis occurs). [E-63]'
        ]
      }
    ],
    table: {
      headers: ['Catheter / Administration Set', 'Verified Dwell / Replacement Limit', 'Critical Aseptic or Clinical Rule'],
      rows: [
        ['Non-Tunneled CVC (Insertion & Dressing)', 'Transparent + CHG q7d; Gauze q2d (48 h)', 'Subclavian + Ultrasound + MSBP + >0.5% CHG-alcohol; daily ICU CHG bath (>2 mo) [E-31, E-61]'],
        ['Non-Blood / Non-Lipid IV Tubing', 'Up to 7 days (no more often than q96h)', 'Scrub needleless hub before EVERY access [E-31, E-61]'],
        ['Lipids (TPN) / Propofol / Blood', 'Lipids: <=24 h | Propofol: q6–12 h | Blood: 4 h/unit (set <=24 h)', 'High microbial nutrient risk — date/time every set [E-31, E-61]'],
        ['Adult PIV / Pediatric PIV / Midline', 'Adult: >=72–96 h (or clinical); Peds/Midline: clinical only', 'Choose midline/PICC if therapy >6 days; replace field EMS PIV <=48 h [E-63]'],
        ['Arterial Line / Umbilical (UAC & UVC)', 'Arterial transducer: q96h | UAC: <=5 d | UVC: <=14 d', 'Zero dextrose in arterial flush; zero tincture of iodine on neonates [E-63]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 9A. 2022 SHEA/IDSA/APIC CLABSI Compendium Tiering: Essential vs. Additional Practices',
        body: 'When baseline CLABSI incidence remains unacceptable despite >=95% compliance with Essential Practices, facilities perform a formal risk assessment before layering Additional Practices: [E-31, E-61]',
        bullets: [
          'Essential Practices (Every Hospital): Pre-insertion education & competency verification -> Subclavian preference & ultrasound guidance -> Maximal sterile barrier + >0.5% alcoholic CHG skin prep -> Appropriate nurse-to-patient ICU staffing -> CHG-containing dressings (>2 mo) & daily ICU CHG bathing (>2 mo) -> Hub disinfection before every access -> IV tubing replacement up to 7 days -> Daily review and immediate removal of unnecessary CVCs. [E-61]',
          'Additional Practices (For Units With Persistent High CLABSI Despite Essential Compliance): (1) Antimicrobial- or antiseptic-impregnated CVCs (minocycline/rifampin or CHG/silver sulfadiazine), (2) Passive alcohol-impregnated antiseptic hub protector caps, (3) Antimicrobial lock therapy (for long-term hemodialysis/oncology catheters with recurrent CRBSI or salvage situations), and (4) Recombinant tPA weekly thrombolytic locks in selected hemodialysis catheters. [E-31, E-61]',
          'Practices NEVER Recommended for Routine CLABSI Prevention: Systemic antimicrobial prophylaxis during insertion or dwell; topical antibiotic ointment on CVC insertion sites (except dialysis catheters after each session if compatible with catheter polymer — mupirocin/povidone-iodine per dialysis SOP; otherwise promotes fungal resistance and Candida!); routine scheduled CVC replacement every N days; or routine guidewire exchange of infected lines! [E-31, E-61]'
        ]
      },
      {
        heading: 'Extended 9B. NICU Central Line Safeguards, Phlebitis Inspection & Blood Culture Contamination Control',
        body: 'Fragile neonatal stratum corneum, peripheral IV phlebitis, and false-positive coagulase-negative staphylococcal blood cultures demand disciplined bedside protocols: [E-31, E-63, E-65]',
        bullets: [
          'NICU Skin Antisepsis Balance (<28 Weeks / <1,000 g): Alcoholic and high-concentration aqueous CHG can cause full-thickness chemical burns in extreme preterm infants during the first weeks of life, while povidone-iodine causes neonatal thyroid suppression (tincture of iodine is strictly prohibited!). Follow gestational/chronologic-age-stratified NICU skin SOPs, using the minimum non-pooling antiseptic volume and gently wiping residual agent with sterile saline/water once antisepsis contact time completes if per local NICU policy. [E-63, E-65]',
          'Clinically Indicated Adult PIV Replacement Prerequisites: Hospitals switching adult PIVs from routine 72–96 h rotation to clinically indicated replacement MUST audit every PIV site every shift (looking through a clean transparent dressing + palpating for warmth, tenderness, erythema, palpable venous cord, or sluggish flow) and remove any PIV unused for >=24 hours — unmonitored idle PIVs cause lethal S. aureus endocarditis! [E-63]',
          'Preventing Blood Culture Contamination & Line Over-Sampling: Draw peripheral venipuncture blood cultures (after >0.5% alcoholic CHG skin prep dried fully + bottle septum disinfected with 70% alcohol; target contamination <1%–3%) rather than drawing lone blood cultures through colonized CVC hubs whenever clinically appropriate. [E-08, E-31, E-61]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Clinical Question / Decision Point', 'Evidence-Based Rule (CDC 2011 + SHEA 2022)', 'Why It Matters'],
      rows: [
        ['Patient needs 10 days of IV vancomycin', 'Place PICC (or midline only if non-vesicant peripheral-safe dilution)', 'Short PIVs fail/cause phlebitis when therapy >6 days; vesicants need central tip [E-63]'],
        ['EMS placed antecubital PIV in ambulance', 'Remove & re-site aseptically within 48 hours of arrival', 'Field insertions lack full skin prep/asepsis and carry high phlebitis/BSI risk [E-63]'],
        ['Gauze placed under transparent dressing on oozing IJ CVC', 'Count as a GAUZE dressing -> replace within 48 hours!', 'Opaque blood-soaked gauze blocks site inspection and breeds flora if left 7 days [E-31, E-61]'],
        ['Suspected CLABSI at CVC exit site with purulence', 'Remove CVC & re-site at a NEW anatomical location (NEVER guidewire exchange!)', 'Guidewire through purulent tract immediately colonizes the new catheter [E-31]'],
        ['Arterial pressure flush bag selection', '0.9% normal saline (+ heparin per SOP) ONLY — ZERO dextrose; change q96h', 'Dextrose in warm transducer domes caused classic Enterobacter/Klebsiella outbreaks [E-63]']
      ]
    },
    literatureNotes: [
      'SHEA / IDSA / APIC Compendium: Strategies to Prevent CLABSI — 2022 Update (ICHE 2022;43(5):553–569): Elevates subclavian site preference, ultrasound-guided insertion, CHG-containing CVC dressings (>2 mo), daily ICU CHG bathing (>2 mo), and IV tubing replacement up to 7 days to Essential Practices. [E-61]',
      'CDC / HICPAC Guidelines for Prevention of Intravascular Catheter-Related Infections (2011, updated 2017): Establishes MSBP, >0.5% alcoholic CHG skin prep, hub scrubbing, lipid (24 h)/propofol (6–12 h) tubing limits, >6-day midline/PICC rule, PIV rules, arterial transducer q96h, and UAC (<=5 d) / UVC (<=14 d) limits. [E-31, E-63]',
      'CDC NICU CLABSI & S. aureus Prevention Guidance (2020–2024): Highlights gestational/chronologic-age risk-benefit weighing for neonatal CHG antisepsis to prevent extreme-preterm chemical burns while stopping invasive S. aureus transmission. [E-65]'
    ],
    sopChecklist: [
      'Stock pre-assembled CVC Insertion Carts/Kits containing full-body sterile drapes, >0.5% CHG-70% alcohol applicators, CHG-impregnated dressings, sterile ultrasound probe sheaths + single-use sterile gel packets, and a mandatory Stop-the-Line Insertion Checklist. [E-31, E-61]',
      'Audit all ICU central lines weekly for all-or-none maintenance compliance: clean dry intact CHG dressing dated <=7 days (<=48 h if gauze), daily CHG bath documented, dated IV sets (<=7 d standard; <=24 h lipids; <=12 h propofol), and hub scrubbing before access. [E-31, E-61]',
      'Embed a mandatory daily vascular-access necessity prompt into morning ICU and ward rounds to remove idle CVCs, PICCs, arterial lines, and unused (>24 h) short PIVs. [E-04, E-61, E-63]',
      'Flag all emergency/field-inserted PIVs with a distinct colored sticker at ED triage to ensure aseptic replacement within 48 hours. [E-63]',
      'Audit NICU umbilical lines daily to enforce UAC removal <=5 days and UVC removal <=14 days, and audit ICU arterial lines for q96h transducer changes and zero dextrose flush bags. [E-63]'
    ],
    pitfalls: [
      'Pitfall: Puncturing the skin with the introducer needle while 2% chlorhexidine-70% alcohol is still glistening wet — cuts bactericidal action short and introduces stinging alcohol/CHG subcutaneously. [E-31]',
      'Pitfall: Leaving a gauze pad tucked underneath a transparent CVC film dressing for 7 days — any non-integrated gauze underneath converts the interval to the 48-hour gauze rule! [E-31, E-61]',
      'Pitfall: Hanging a 3-in-1 TPN lipid bag or propofol infusion on a standard 7-day IV administration set instead of replacing lipid tubing within 24 hours and propofol tubing every 6–12 hours. [E-31, E-61]',
      'Pitfall: Exchanging a central venous catheter over a guidewire when the insertion site is erythematous/purulent or bacteremia is suspected, seeding the replacement catheter immediately. [E-31]'
    ]
  },
  {
    id: 'm10', num: 10, tier: 'core',
    title: 'CAUTI, Ventilator-Associated Events (VAE) & Non-Ventilator HAP (NV-HAP)',
    tracks: ['all', 'clinical', 'ipc_lead'],
    readMin: 9, extReadMin: 18,
    evidence: ['E-04', 'E-32', 'E-34', 'E-35', 'E-60', 'E-61'],
    summary: 'CDC 2009 + SHEA 2023 CAUTI bundle (strict indications, bladder scanner, closed dependent drainage, daily removal, urine culture diagnostic stewardship) and SHEA 2022 VAE & NV-HAP bundle (HOB 30–45 deg, paired SAT+SBT, subglottic suction ETT >48–72 h, daily toothbrushing WITHOUT routine oral CHG, early mobility & dysphagia care).',
    sections: [
      {
        heading: '1. CAUTI Prevention: Strict Indications, Bladder Scanners & Closed Drainage (CDC / SHEA 2023)',
        body: 'Bacteria colonize indwelling urinary catheters at ~3%–10% per day, reaching nearly 100% bacteriuria by Day 30. Avoiding unnecessary catheterization and shortening dwell days are the primary drivers of CAUTI prevention: [E-04, E-32, E-61]',
        bullets: [
          'Six Strict Indwelling Foley Indications ONLY: (1) Acute anatomic/neurogenic urinary retention or bladder outlet obstruction, (2) Accurate hourly urine output monitoring in critically ill patients, (3) Selected perioperative surgeries (urologic/pelvic, prolonged duration, large-volume diuretics — remove within 24 h post-op!), (4) Assisting healing of open Stage III/IV sacral or perineal wounds in incontinent patients, (5) Prolonged strict immobilization (unstable thoracic/lumbar spine or pelvic fractures), and (6) End-of-life comfort care. NEVER insert for nursing convenience or routine incontinence! [E-32, E-61]',
          'Bladder Scanner & Non-Indwelling Alternatives (SHEA 2023): Use a portable ultrasound BLADDER SCANNER to confirm urinary retention volume before catheterizing (esp. post-op/post-extubation), and prefer external male condom catheters, female external wicking devices, or intermittent straight catheterization. [E-32, E-61]',
          'Aseptic Insertion & Unbroken Closed Dependent Drainage: Insert using sterile equipment, single-use sterile lubricant packet, smallest bore catheter (14–16 Fr), and securement device to prevent urethral traction. Keep the sterile system CLOSED, tubing unkinked (no dependent loops!), and drainage bag ALWAYS below bladder level (including during transport/CT transfers) and OFF the floor. Clean periurethral meatus with routine soap and water during daily bathing — NO meatal antiseptics, NO routine bladder irrigation, and NO prophylactic antibiotics! [E-32, E-61]'
        ]
      },
      {
        heading: '2. Nurse-Driven Foley Removal & Urine Culture Diagnostic Stewardship (SHEA 2023)',
        body: 'Culturing asymptomatic catheterized patients misdiagnoses benign biofilm colonization as CAUTI and drives massive unnecessary fluoroquinolone/cephalosporin exposure (and secondary C. difficile): [E-32, E-35, E-61]',
        bullets: [
          'Daily Necessity Review & Nurse-Driven Removal: Pair automated EHR daily stop-orders with nurse-driven removal protocols empowering bedside nurses to remove catheters without waiting for physician orders once strict indications resolve. [E-04, E-32, E-61]',
          'Urine Culture Stewardship Rules: Do NOT perform "pan-culturing" of urine for isolated fever when a clear non-urinary source exists, and NEVER culture for foul odor, cloudy urine, or sediment alone in an asymptomatic catheterized patient! Use conditional urinalysis-to-culture reflex testing where validated. [E-35, E-61]',
          'Aseptic Urine Sampling Technique: NEVER collect urine for culture from the bottom drainage bag spout! Scrub the needleless catheter sampling port with 70% alcohol, let dry, and aspirate fresh urine; if a catheter has dwelled >14 days and clinical CAUTI is genuinely suspected, REPLACE the biofilm-encrusted catheter first and draw the culture from the freshly inserted catheter! [E-32, E-61]'
        ]
      },
      {
        heading: '3. Ventilator-Associated Events (VAE / VAP) — SHEA 2022 Compendium Shift (NO Routine Oral CHG!)',
        body: 'The 2022 SHEA/IDSA/APIC Compendium overhauled adult ventilator bundles around speeding extubation and preventing microaspiration — introducing a landmark change in oral care: [E-34, E-60]',
        bullets: [
          'Avoid Intubation, Minimize Sedation & Pair SAT + SBT: Use high-flow nasal oxygen (HFNC) or non-invasive ventilation (NIPPV) when safe; avoid deep sedation and perform daily Spontaneous Awakening Trials (SAT / sedation interruption) paired directly with Spontaneous Breathing Trials (SBT) plus early progressive ICU mobilization. [E-34, E-60]',
          'Subglottic Secretion Drainage & HOB 30–45 Degrees: Keep Head-of-Bed (HOB) elevated 30–45 degrees unless medically contraindicated, maintain endotracheal cuff pressure ~20–30 cm H2O, change ventilator circuits ONLY when visibly soiled or malfunctioning (never on a scheduled timer!), and consider endotracheal tubes with dorsal SUBGLOTTIC SUCTION ports for adults expected to remain intubated >48 to 72 hours (classified as an Additional Approach in SHEA 2022 when VAE rates remain elevated despite Essential practices). [E-34, E-60]',
          'MAJOR 2022 CLINICAL UPDATE — Daily Toothbrushing WITHOUT Routine Oral Chlorhexidine: Perform DAILY MECHANICAL TOOTHBRUSHING for all ventilated patients to remove dental plaque biofilm, while ROUTINE ORAL CARE WITH CHLORHEXIDINE (CHG) IS NO LONGER RECOMMENDED (reclassified to "Not Recommended" in SHEA 2022 due to lack of mortality reduction and evidence of potential increased ICU mortality from microaspirated CHG lung injury)! [E-60]'
        ]
      },
      {
        heading: '4. Non-Ventilator Hospital-Acquired Pneumonia (NV-HAP) Prevention',
        body: 'NV-HAP affects non-intubated patients on general medical, surgical, neurology, and oncology wards more frequently than ICU VAP and carries comparable 15%–30% mortality! [E-34, E-60]',
        bullets: [
          'Core 3-Part NV-HAP Ward Bundle (SHEA 2022 & APIC): (1) Daily mechanical toothbrushing & oral care (provide soft-bristle toothbrushes rather than ineffective foam swabs; assist dependent/post-op/elderly patients 2–4x daily and clean dentures), (2) Early & frequent mobilization (sit upright in a chair for all meals, ambulate progressively), and (3) Dysphagia screening & aspiration precautions (bedside swallow evaluation post-stroke/extubation/delirium, elevate HOB >=30 degrees during and after feeding, and discontinue unindicated proton-pump inhibitors). [E-34, E-60]'
        ]
      }
    ],
    table: {
      headers: ['Device / Syndrome', '2022–2023 Essential Bundle Elements', 'Practices Explicitly NOT Recommended'],
      rows: [
        ['CAUTI (Insertion & Care)', '6 strict indications; bladder scanner; closed unkinked bag below bladder & off floor; soap/water meatal wash', 'Routine incontinence Foleys; periurethral antiseptics; routine bladder irrigation [E-32, E-61]'],
        ['CAUTI (Stewardship)', 'Daily nurse-driven removal; sample needleless port (replace >14 d Foley before culture)', 'Sampling from drainage bag; culturing cloudy/odorous urine without symptoms [E-32, E-61]'],
        ['VAE / VAP (ICU)', 'HFNC/NIPPV; paired SAT+SBT; early mobility; HOB 30–45 deg; DAILY TOOTHBRUSHING (+ subglottic ETT >48–72 h Additional)', 'ROUTINE ORAL CHLORHEXIDINE (moved to Not Recommended in 2022!); scheduled vent-circuit swaps [E-60]'],
        ['NV-HAP (General Wards)', 'Daily assisted toothbrushing + out-of-bed meals/mobility + dysphagia screening', 'Foam-swab-only oral care without brushing; feeding supine patients [E-34, E-60]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 10A. Understanding CDC/NHSN VAE Surveillance Tiers (VAC -> IVAC -> PVAP) & Pediatric Nuances',
        body: 'Why modern ICUs track Ventilator-Associated Events (VAEs) alongside VAP prevention, and how neonatal/pediatric ventilator bundles differ from adult ICUs: [E-34, E-60]',
        bullets: [
          'Three Objective Adult VAE Tiers: Because chest X-ray interpretation in ARDS/atelectasis/pulmonary edema is subjective, NHSN defines objective respiratory deterioration after >=2 calendar days of stable/improving oxygenation: Tier 1 = Ventilator-Associated Condition (VAC: sustained >=2-day rise in daily minimum FiO2 by >=0.20 [20 points] OR PEEP by >=3 cm H2O); Tier 2 = Infection-Related VAC (IVAC: VAC + temp >38 C/<36 C or WBC >=12k/<=4k + >=4 days of a new antimicrobial); Tier 3 = Possible VAP (PVAP: IVAC + objective microbiological evidence — quantitative lower respiratory culture meeting threshold, purulent secretions PLUS positive lower respiratory culture, or positive pleural/histopathologic/Legionella/respiratory-viral test; purulent secretions alone do NOT meet PVAP!). Preventing fluid overload, atelectasis, and oversedation via SAT+SBT+mobility directly lowers ALL VAE tiers! [E-34, E-60]',
          'Neonatal & Pediatric Ventilator Nuances (SHEA 2022): In preterm neonates, uncuffed or micro-cuffed ETTs do not have subglottic suction ports (subglottic drainage tubes are unavailable/contraindicated in small pediatric airways); prioritize noninvasive CPAP, lateral/elevated positioning (15–30 deg in neonates), strict sterile water in heated humidifiers, draining circuit condensate away from the ETT so colonized water never lavages the trachea, and gentle oral care with sterile water/colostrum! [E-60]'
        ]
      },
      {
        heading: 'Extended 10B. Operationalizing Nurse-Driven Catheter Removal & Post-Extubation Urinary Retention',
        body: 'Avoiding premature Foley re-insertion requires giving bedside nurses structured bladder-scanner algorithms rather than reflexively replacing the indwelling catheter: [E-32, E-61]',
        bullets: [
          'Post-Removal Voiding & Bladder-Scan Algorithm: After removing an indwelling catheter, encourage ambulation/hydration and monitor for spontaneous voiding within 4–6 hours. If the patient has not voided, perform a bedside ultrasound bladder scan: if volume is below the threshold (e.g., <300–400 mL and asymptomatic), re-scan in 2 hours; if above threshold with inability to void, perform a single aseptic INTERMITTENT STRAIGHT CATHETERIZATION rather than immediately re-anchoring a chronic Foley! [E-32, E-61]',
          'Preventing Dependent Loops & Transport Reflux: A "dependent U-loop" of drainage tubing hanging lower than the collection bag inlet acts as an airlock — urine backs up into the bladder under pressure! Coil excess tubing flat on the mattress secured to the sheet/thigh, and clamp tubing ONLY for brief moments if lifting across bed rails during stretcher transfer (unclamping immediately once hung below bladder level). [E-32]'
        ]
      }
    ],
    extendedTable: {
      headers: ['Clinical Scenario', 'Outdated / Harmful Reflex', '2022–2023 Evidence-Based Action'],
      rows: [
        ['ICU oral care order set for intubated adults', '0.12% oral chlorhexidine rinse q12h', 'Remove routine oral CHG; order soft toothbrush + suction brushing >=daily + moisturizer [E-60]'],
        ['Ventilated patient on Day 8 with clean circuit', 'Swap ventilator breathing circuit weekly', 'Leave circuit intact! Replace ONLY if visibly soiled or mechanically malfunctioning [E-60]'],
        ['Cloudy, malodorous urine in afebrile Foley patient', 'Send urine culture & start ciprofloxacin', 'Do NOT culture asymptomatic bacteriuria; check hydration & remove Foley if unindicated [E-35, E-61]'],
        ['Suspected urosepsis in patient with 3-week Foley', 'Aspirate urine from old colonized tubing or bag', 'Remove 3-week biofilm-coated Foley; insert fresh sterile Foley (if still indicated) & sample needleless port [E-32, E-61]'],
        ['Post-op hip patient has not voided 5 h after Foley out', 'Re-insert indwelling Foley catheter immediately', 'Perform ultrasound bladder scan -> intermittent straight cath only if retention threshold met [E-61]']
      ]
    },
    literatureNotes: [
      'SHEA / IDSA / APIC Compendium: Strategies to Prevent VAP, VAE, and NV-HAP — 2022 Update (ICHE 2022;43(6):687–713): Elevates daily toothbrushing, paired SAT+SBT, early mobility, and NV-HAP oral/mobility/dysphagia bundles as Essential Practices (with subglottic drainage ETTs >48–72 h as an Additional Approach), while moving routine oral chlorhexidine to NOT RECOMMENDED. [E-60]',
      'SHEA / IDSA / APIC Compendium: Strategies to Prevent CAUTI — 2023 Update (ICHE 2023;44(8):1209–1231): Reinforces strict insertion indications, bladder-scanner/external catheter alternatives, nurse-driven removal, and urine-culture diagnostic stewardship. [E-61]',
      'CDC / HICPAC Guideline for Prevention of Catheter-Associated Urinary Tract Infections (2009, updated 2019): Establishes closed dependent gravity drainage, soap-and-water meatal care without antiseptics, and aseptic needleless sampling port technique. [E-32]'
    ],
    sopChecklist: [
      'Update all adult ICU ventilator order sets and oral-care kits to supply soft toothbrushes for daily mechanical toothbrushing and discontinue routine oral chlorhexidine rinses. [E-60]',
      'Stock subglottic secretion drainage endotracheal tubes on adult ICU/ED/OR intubation carts for patients anticipated to require ventilation >48–72 hours, and audit HOB >=30 deg + paired SAT/SBT daily. [E-34, E-60]',
      'Deploy portable ultrasound bladder scanners with a written nurse-driven Foley removal + post-removal straight-catheterization protocol across surgical and medical wards. [E-32, E-61]',
      'Implement EHR clinical decision support for urine cultures requiring a documented symptomatic indication (blocking cultures ordered solely for urine odor/cloudiness or isolated fever with an obvious non-urinary source). [E-35, E-61]',
      'Launch a hospital-wide NV-HAP bundle providing quality adult toothbrushes at admission, assisted twice-daily brushing for dependent patients, out-of-bed meal seating, and post-stroke/delirium swallow screens. [E-34, E-60]'
    ],
    pitfalls: [
      'Pitfall: Continuing routine 0.12% oral chlorhexidine swabs on mechanically ventilated ICU patients while skipping mechanical toothbrushing — contradicts the 2022 SHEA Compendium update and risks CHG aspiration toxicity! [E-60]',
      'Pitfall: Placing a urinary drainage bag onto the patient’s abdomen or stretcher mattress during radiology transport, allowing colonized urine in the tubing to reflux directly into the bladder. [E-32]',
      'Pitfall: Drawing a urine culture specimen from the bottom drainage bag spigot, or culturing through a 3-week-old indwelling Foley without replacing the biofilm-laden catheter first. [E-32, E-61]',
      'Pitfall: Disconnecting ventilator circuits on a routine 48-hour or 7-day calendar schedule (increases VAP by breaking closed airway seals and spilling condensate) instead of changing circuits only when visibly soiled or malfunctioning. [E-60]'
    ]
  }
);
