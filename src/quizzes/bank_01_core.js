/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   Quiz Bank 01 — Core Essentials (q1..q30, 30 questions across m1..m12)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
QUIZ_QUESTIONS.push(
  {
    id: 'q1',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'A nurse finishes taking Patient A’s blood pressure, applies alcohol-based hand rub (ABHR), and immediately moves to insert a peripheral IV on Patient B. How many WHO hand hygiene opportunities occurred between these two care tasks?',
    opts: [
      'Two separate opportunities requiring two sequential handrub applications at each bedside',
      'One opportunity covering simultaneous moments (Moment 4 after Patient A and Moment 1 before Patient B)',
      'Three opportunities covering Moment 4, Moment 1, and Moment 2 before donning clean exam gloves',
      'Zero opportunities provided fresh non-sterile nitrile exam gloves are donned before touching Patient B'
    ],
    ans: 1,
    expl: 'Under the WHO My 5 Moments observation method, simultaneous indications (Moment 4 after touching Patient A and Moment 1 before touching Patient B) combine into ONE hand hygiene opportunity satisfied by a single effective ABHR action (a separate Moment 2 opportunity occurs right before aseptic IV insertion).',
    ev: 'E-05'
  },
  {
    id: 'q2',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'What are the WHO-recommended total procedure durations for routine alcohol-based handrubbing (ABHR) versus soap-and-water handwashing?',
    opts: [
      '10–15 seconds for ABHR handrubbing and 20–30 seconds for soap-and-water handwashing',
      '20–30 seconds for ABHR handrubbing and 40–60 seconds for soap-and-water handwashing',
      '40–60 seconds for ABHR handrubbing and 20–30 seconds for soap-and-water handwashing',
      '60–90 seconds for ABHR handrubbing and 90–120 seconds for soap-and-water handwashing'
    ],
    ans: 1,
    expl: 'WHO Hand Hygiene Guidelines specify 20–30 seconds of friction covering all hand surfaces until dry for ABHR, and 40–60 seconds for the complete wet-lather-scrub-rinse-dry soap-and-water handwashing procedure.',
    ev: 'E-06'
  },
  {
    id: 'q3',
    mod: 'm2',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Why do CDC Hand Hygiene Guidelines specify 60%–95% alcohol for healthcare ABHR and warn that concentrations above 95% (anhydrous alcohol) are LESS microbicidal?',
    opts: [
      'Anhydrous alcohol evaporates too slowly to disrupt lipid viral envelopes before patient contact',
      'Alcohol above 95% triggers rapid sporulation in Gram-negative rods on palmar skin creases',
      'Concentrations above 95% chemically oxidize glycerol emollients into inactive fatty esters',
      'Microbial proteins are not readily denatured in the absence of water molecules'
    ],
    ans: 3,
    expl: 'Alcohol microbicidal activity relies on protein denaturation, which requires water; absolute (>95%) alcohol dehydrates surface proteins without penetrating and denaturing intracellular proteins, making 60%–95% alcohol far more potent.',
    ev: 'E-07'
  },
  {
    id: 'q4',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'core',
    q: 'After assisting an inpatient with confirmed Clostridioides difficile diarrhea onto a commode and doffing gloves, which hand hygiene action is preferred?',
    opts: [
      'Rub bare hands with 80% v/v ethanol handrub for 30 seconds until completely dry',
      'Wash bare hands thoroughly with soap and running water to physically remove bacterial spores',
      'Disinfect gloved hands with 75% isopropanol rub prior to doffing to prevent wrist contamination',
      'Apply a 2% chlorhexidine gluconate waterless foam without rinsing at the hallway dispenser'
    ],
    ans: 1,
    expl: 'Alcohol, chlorhexidine, and iodophors have virtually no sporicidal activity against C. difficile spores; mechanical friction and rinsing with soap and running water physically removes spores from contaminated hands.',
    ev: 'E-07, E-12'
  },
  {
    id: 'q5',
    mod: 'm2',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Which fingernail standard matches CDC Category IA/II Hand Hygiene recommendations for clinicians providing direct care to ICU, surgical, or transplant patients?',
    opts: [
      'Acrylic or gel extenders are acceptable if covered continuously by double nitrile exam gloves',
      'Natural nail tips may extend up to 12 mm provided fresh clear topcoat polish is applied daily',
      'Prohibit artificial fingernails or extenders and keep natural nail tips shorter than 1/4 inch (<6 mm)',
      'UV-cured shellac overlays are permitted in ICUs because they seal subungual keratin microcracks'
    ],
    ans: 2,
    expl: 'CDC Category IA prohibits artificial fingernails or extenders when caring for high-risk patients because subungual spaces harbor Gram-negative bacilli (e.g., Pseudomonas, Klebsiella) and yeasts, and recommends natural nail tips <1/4 inch (<6 mm).',
    ev: 'E-07'
  },
  {
    id: 'q6',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'A nurse needs to draw an additional IV bolus dose from a medication vial for the SAME patient whose IV tubing was accessed 10 minutes earlier. Which practice is mandatory?',
    opts: [
      'Use both a brand-new sterile needle and a brand-new sterile syringe before entering the medication vial',
      'Attach a fresh sterile needle onto the original patient syringe before re-entering the disinfected vial septum',
      'Reuse the original syringe and needle provided no visible blood reflux entered the Luer hub',
      'Bring the multi-dose vial to the patient bedside cart and dedicate only the needle to that room'
    ],
    ans: 0,
    expl: 'Microscopic backflow contaminates the syringe barrel once connected to a patient’s IV line; changing only the needle still contaminates the medication vial. Safe injection mandates One Needle, One Syringe, Only One Time for every vial entry.',
    ev: 'E-04, E-08'
  },
  {
    id: 'q7',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Under CDC Standard Precautions, which barrier item is specifically required when performing a lumbar puncture, myelogram, or epidural/spinal anesthesia injection?',
    opts: [
      'Non-skid fluid-repellent shoe covers worn by all room personnel',
      'Double chemotherapy-rated nitrile gloves worn over a lead apron',
      'A powered air-purifying respirator (PAPR) with loose-fitting hood',
      'A surgical facemask covering mouth and nose to block oropharyngeal droplets'
    ],
    ans: 3,
    expl: 'Outbreaks of iatrogenic bacterial meningitis (especially viridans group streptococci from clinician oral flora) led CDC Standard Precautions (Section IV.H) to mandate wearing a surgical facemask whenever placing a catheter or injecting material into the spinal, epidural, or subdural space.',
    ev: 'E-04, E-08'
  },
  {
    id: 'q8',
    mod: 'm1',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Which WHO IPC Core Component requires pairing infrastructure/supply availability, education, monitoring with feedback, workplace reminders, and institutional safety culture instead of relying on classroom training alone?',
    opts: [
      'WHO Core Component 5 — Multimodal Improvement Strategies ("Build it, Teach it, Check it, Sell it, Live it")',
      'WHO Core Component 2 — Facility-Level Evidence-Based Standard Operating Guidelines',
      'WHO Core Component 4 — Healthcare-Associated Infection Surveillance and Outbreak Detection',
      'WHO Core Component 7 — Bed Occupancy, Staffing Ratios, and Acute Workload Management'
    ],
    ans: 0,
    expl: 'WHO Core Component 5 (strong recommendation) mandates implementing IPC interventions via multimodal strategies combining 5 synergistic elements: system/supply change, training & education, monitoring & feedback, workplace reminders, and safety culture.',
    ev: 'E-01'
  },
  {
    id: 'q9',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'core',
    q: 'In the 2019 APIC Infection Preventionist (IP) Competency Model, what core principle sits at the center surrounded by the six professional competency domains?',
    opts: [
      'Regulatory Accreditation and Hospital Reimbursement Optimization',
      'Antimicrobial Formulary Expenditure and Supply Chain Containment',
      'Patient Safety across Novice, Proficient, Expert, and Leader career stages',
      'Electronic Health Record Automation and Administrative Risk Coding'
    ],
    ans: 2,
    expl: 'The 2019 APIC IP Competency Model places Patient Safety at the center across 4 developmental career stages and 6 domains: Leadership, Professional Stewardship, Quality Improvement, IPC Operations, IPC Informatics, and Research.',
    ev: 'E-04'
  },
  {
    id: 'q10',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'An adult presents to emergency triage with high fever, cough, coryza, conjunctivitis, and a cephalocaudal maculopapular rash (suspected Measles). Which empirical isolation protocol must begin immediately?',
    opts: [
      'Droplet Precautions in a curtained bay with an ASTM Level 2 mask for unvaccinated staff only',
      'Contact plus Droplet Precautions in a single room until 24 hours after antipyretic therapy',
      'Airborne Precautions in an AIIR where measles-vaccinated staff may enter without respiratory PPE',
      'Airborne Precautions in a negative-pressure AIIR (door closed) with a fit-tested NIOSH N95 for all entering staff regardless of immunity'
    ],
    ans: 3,
    expl: 'Suspected measles requires immediate placement in a negative-pressure AIIR (masking the patient during transfer), restricting non-immune staff if immune staff are available, and requiring a fit-tested NIOSH N95 (or higher) respirator for ALL entering HCP regardless of presumptive immunity.',
    ev: 'E-12, E-13, E-17'
  },
  {
    id: 'q11',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'core',
    q: 'Under CDC Appendix A isolation criteria, how long must Contact Precautions be maintained for an inpatient recovering from acute Norovirus gastroenteritis?',
    opts: [
      'Continue for at least 48 hours after complete resolution of vomiting and diarrhea symptoms',
      'Discontinue immediately once the patient tolerates oral fluids without emesis for 6 hours',
      'Continue until three sequential stool specimens collected 24 hours apart test PCR-negative',
      'Discontinue 24 hours after initiating oral metronidazole or vancomycin antimicrobial therapy'
    ],
    ans: 0,
    expl: 'Because viral shedding persists after acute symptoms subside, CDC Appendix A (updated 2019) requires Contact + Standard Precautions for Norovirus gastroenteritis for a minimum of 48 hours after symptoms resolve (or longer during ward outbreaks).',
    ev: 'E-12'
  },
  {
    id: 'q12',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'When may Airborne Precautions be safely discontinued for a hospitalized adult with confirmed infectious pulmonary tuberculosis?',
    opts: [
      'After completing exactly 48 hours of four-drug anti-tuberculosis therapy and defervescence',
      'Once a repeat chest radiograph shows partial clearing and cough frequency decreases by half',
      'When receiving effective therapy, improving clinically, and having 3 consecutive negative AFB sputum smears collected 8–24 hours apart (at least one early morning)',
      'After 14 calendar days of isolation regardless of sputum smear status or clinical drug susceptibility'
    ],
    ans: 2,
    expl: 'CDC Appendix A requires all three criteria before discontinuing TB Airborne Precautions: (1) effective multidrug therapy, (2) clinical improvement, and (3) three consecutive negative acid-fast bacilli (AFB) sputum smears collected 8–24 hours apart, including at least one early-morning specimen.',
    ev: 'E-12'
  },
  {
    id: 'q13',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'core',
    q: 'How does airflow engineering in a Protective Environment (PE) room for allogeneic hematopoietic stem-cell transplant (HSCT) patients differ from an Airborne Infection Isolation Room (AIIR)?',
    opts: [
      'PE maintains POSITIVE pressure (>=2.5 Pa) with >=12 ACH HEPA-filtered supply air to exclude fungal spores; AIIR maintains NEGATIVE pressure to contain airborne pathogens',
      'PE maintains NEGATIVE pressure with UV-C exhaust to trap neutropenic flora; AIIR maintains POSITIVE pressure to dilute exhaled droplet nuclei',
      'Both PE and AIIR maintain neutral pressure relative to the corridor while relying solely on portable activated-carbon room scrubbers',
      'PE opens operable exterior windows for natural cross-breeze dilution; AIIR recirculates unfiltered air directly into adjacent nursing bays'
    ],
    ans: 0,
    expl: 'Protective Environment (PE) rooms shield severely immunocompromised allogeneic HSCT patients from environmental Aspergillus spores via positive room pressure (>=2.5 Pa), >=12 ACH, 99.97% (>=0.3 um) supply HEPA filtration, well-sealed envelopes, and zero plants/carpets, whereas AIIRs use negative pressure.',
    ev: 'E-11, E-46'
  },
  {
    id: 'q14',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Under ASTM F2100-23a medical face mask specifications, what synthetic blood penetration pressure (ASTM F1862) must a Level 3 mask resist compared with a Level 1 mask?',
    opts: [
      '120 mmHg for Level 3 versus 60 mmHg for Level 1',
      '160 mmHg for Level 3 versus 80 mmHg for Level 1',
      '200 mmHg for Level 3 versus 100 mmHg for Level 1',
      '80 mmHg for Level 3 versus 160 mmHg for Level 1'
    ],
    ans: 1,
    expl: 'ASTM F2100 classifies medical face masks across three fluid-resistance tiers via ASTM F1862 synthetic blood splash testing: Level 1 resists 80 mmHg (venous pressure), Level 2 resists 120 mmHg (arterial pressure), and Level 3 resists 160 mmHg (high-pressure trauma/orthopedic surgery), with >=98% BFE/PFE on Levels 2–3.',
    ev: 'E-16'
  },
  {
    id: 'q15',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'A clinician prepares to assist with bronchoscopy on a patient with suspected laryngeal tuberculosis and reaches for an ASTM F2100 Level 3 surgical mask instead of a NIOSH N95. Why is this unsafe?',
    opts: [
      'Level 3 masks are only tested against fluid splash and lack sub-micron particulate filtration media',
      'Double-layering two Level 3 masks with surgical tape is required to pass OSHA fit-factor standards',
      'Medical masks are loose-fitting fluid/droplet barriers that allow inward face-seal leakage of airborne droplet nuclei',
      'Level 3 masks lose filtration efficiency immediately when exposed to humidified bronchoscopy oxygen'
    ],
    ans: 2,
    expl: 'Even though ASTM Level 3 masks filter >=98% of test particles through flat media, they do not form a tight facial seal, allowing airborne droplet nuclei to bypass the filter edges during inhalation. Aerosol-generating procedures and TB care require a fit-tested NIOSH 42 CFR Part 84 N95 (or PAPR/higher).',
    ev: 'E-16, E-17'
  },
  {
    id: 'q16',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Under ANSI/AAMI PB70:2022 protective apparel standards, which barrier tier requires passing ASTM F1671 testing with zero penetration of Phi-X174 bacteriophage surrogate virus at 2 psi?',
    opts: [
      'ANSI/AAMI PB70 Level 2 (AATCC 42 spray impact and AATCC 127 hydrostatic head >=20 cm H2O)',
      'ANSI/AAMI PB70 Level 3 (AATCC 42 <=1.0 g and AATCC 127 hydrostatic head >=50 cm H2O)',
      'ANSI/AAMI PB70 Level 4 (impervious surgical gown/coverall passing ASTM F1670 and ASTM F1671 viral barrier test)',
      'ANSI/AAMI PB70 Level 1 (AATCC 42 water impact penetration <=4.5 g for minimal fluid exposure)'
    ],
    ans: 2,
    expl: 'ANSI/AAMI PB70 Level 4 is the only liquid- and viral-impervious gown/coverall tier tested with synthetic blood (ASTM F1670) and Phi-X174 bacteriophage suspension (ASTM F1671, 27 nm bloodborne pathogen surrogate) at 2 psi (13.8 kPa) with zero allowable penetration.',
    ev: 'E-20'
  },
  {
    id: 'q17',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Which consensus standard specifically governs medical glove permeation resistance against hazardous chemotherapy agents (and fentanyl) at 35°C over 240 minutes using a strict 0.01 µg/cm²/min breakthrough limit?',
    opts: [
      'ASTM D5250-19 specification for poly(vinyl chloride) examination gloves',
      'ASTM D5151-19 1,000 mL water-leak pinhole barrier inspection test',
      'ASTM F739 general industrial solvent permeation test (0.1 µg/cm²/min limit at 23°C)',
      'ASTM D6978-05(2023) standard practice for assessment of resistance of medical gloves to permeation by chemotherapy drugs'
    ],
    ans: 3,
    expl: 'ASTM D6978 tests medical gloves at body-simulating temperature (35 +/- 1°C, which accelerates chemical permeation) for 240 minutes against a mandatory battery of cytotoxic drugs using a 0.01 µg/cm²/min threshold — 10 times stricter than industrial ASTM F739.',
    ev: 'E-19'
  },
  {
    id: 'q18',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'core',
    q: 'After completing care inside an Airborne Infection Isolation Room (wearing gloves, gown, goggles, and an N95 respirator), when and how must the N95 respirator be removed?',
    opts: [
      'Remove the N95 LAST by its elastic straps AFTER exiting the AIIR and closing the door, never touching the respirator front, followed immediately by hand hygiene',
      'Remove the N95 FIRST at the patient bedside before removing soiled gloves so inner glove surfaces stay dry',
      'Grasp the front filter cup inside the doorway threshold to pull the N95 forward while keeping gloves on',
      'Lower the N95 beneath the chin inside the room and discard it after charting at the central nursing desk'
    ],
    ans: 0,
    expl: 'Inside the AIIR, infectious airborne droplet nuclei remain suspended; staff must doff gloves, eye protection, and gown inside/at the doorway, exit and close the AIIR door, then remove the N95 last by handling only the back straps and immediately perform hand hygiene.',
    ev: 'E-04, E-15'
  },
  {
    id: 'q19',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Why do CDC and WHO/ICAN environmental cleaning guidelines mandate physical cleaning with detergent and water BEFORE applying sodium hypochlorite or hospital disinfectants to soiled surfaces?',
    opts: [
      'Anionic surfactants chemically convert sodium hypochlorite into sporicidal chlorine dioxide gas on contact',
      'Organic matter (blood, pus, feces, biofilm) rapidly neutralizes disinfectants and shields microbes; physical cleaning removes >=90% of bioburden',
      'Applying hypochlorite directly to dry plastic surfaces permanently polymerizes hospital-grade polyurethane coatings',
      'Detergent residue extends the wet contact time of 70% alcohol wipes from 30 seconds to 30 minutes'
    ],
    ans: 1,
    expl: 'Most chemical disinfectants (especially chlorine, iodophors, and quaternary ammonium compounds) are inactivated by organic proteins and cannot penetrate dried soil; physical friction with detergent and water removes dirt and >=90% of microorganisms so subsequent disinfection succeeds.',
    ev: 'E-22'
  },
  {
    id: 'q20',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Which environmental housekeeping technique is strictly PROHIBITED inside inpatient wards, operating suites, and outpatient clinical areas?',
    opts: [
      'Wiping high-touch bedside surfaces prior to damp-mopping the patient room floor',
      'Dry sweeping with a broom or dry dusting with untreated feather/cloth dusters',
      'Folding a dampened microfiber cloth into quadrants to expose fresh wiping faces per surface',
      'Cleaning from least-contaminated areas toward heavily soiled areas such as patient toilets'
    ],
    ans: 1,
    expl: 'Dry sweeping and dry dusting aerosolize settled dust, skin squames, MRSA/C. difficile spores, and Aspergillus conidia into patient breathing zones and onto sterile equipment; facilities must use damp dusting and wet/damp mopping exclusively.',
    ev: 'E-22'
  },
  {
    id: 'q21',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'A 50 mL blood spill occurs on a ward corridor floor. Using 5% household/hospital liquid sodium hypochlorite stock, which protocol applies AFTER donning PPE, absorbing bulk blood with disposable towels, and cleaning with detergent and water?',
    opts: [
      'Wipe briefly with 0.05% chlorine (500 ppm, 1:100 dilution) and dry immediately with paper towels',
      'Apply freshly prepared 0.5% chlorine (5,000 ppm = 100 mL 5% bleach + 900 mL water per liter) for at least 10 minutes wet contact',
      'Pour undiluted 5% bleach mixed 1:1 with ammonia floor cleaner directly onto the wet blood pool',
      'Spray 70% isopropyl alcohol mist from 30 cm height and allow 60 seconds of air evaporation'
    ],
    ans: 1,
    expl: 'Large blood/body-fluid spills (>10 mL) require PPE, confining/absorbing bulk liquid first (to avoid splash and chlorine neutralization), detergent cleaning, and applying 0.5% (5,000 ppm = 1:10 dilution from 5% stock) sodium hypochlorite for >=10 minutes wet contact. Never mix chlorine with ammonia or acids.',
    ev: 'E-23, E-24'
  },
  {
    id: 'q22',
    mod: 'm5',
    tracks: ['all', 'evs', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'Once diluted with water to a working concentration (e.g., 1,000 ppm or 5,000 ppm), how long may a sodium hypochlorite solution be kept before discarding and preparing a fresh batch?',
    opts: [
      'Maximum 24 hours when stored in a clean, closed, labeled opaque non-metallic container away from heat and sunlight',
      'Up to 7 days provided the solution is stored in clear polycarbonate spray bottles on the housekeeping cart',
      'Up to 28 days matching the post-opening expiration standard of multi-dose parenteral vials',
      'Indefinitely until the bucket is empty as long as a faint chlorine odor remains detectable'
    ],
    ans: 0,
    expl: 'Diluted sodium hypochlorite decomposes rapidly when exposed to UV light, heat, air, and organic trace contaminants; working dilutions must be prepared fresh every 24 hours in clean, covered, opaque non-metallic containers (and sooner if visibly turbid).',
    ev: 'E-24'
  },
  {
    id: 'q23',
    mod: 'm8',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Under the Spaulding classification, a flexible video colonoscope contacts intact gastrointestinal mucous membranes. What is its classification and minimum required reprocessing workflow?',
    opts: [
      'Noncritical device — wipe insertion tube externally with EPA-registered quaternary ammonium wipes for 3 minutes',
      'Critical device — place directly into a 134°C prevacuum steam autoclave for 4 minutes without manual brushing',
      'Semicritical device — immerse directly into 0.55% OPA for 5 minutes without leak testing or channel brushing',
      'Semicritical device — immediate point-of-use pre-cleaning, leak testing, meticulous manual channel brushing in detergent, validated HLD (or sterilization), sterile/filtered rinse, forced-air/alcohol drying, and vertical hanging'
    ],
    ans: 3,
    expl: 'Flexible GI endoscopes contact intact mucous membranes (Semicritical) and require High-Level Disinfection minimum (sterilization for critical accessories like biopsy forceps), preceded unconditionally by bedside pre-cleaning, leak testing, and manual channel brushing, then sterile/filtered water rinsing and thorough lumen drying.',
    ev: 'E-26, E-30'
  },
  {
    id: 'q24',
    mod: 'm6',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'According to CDC Disinfection and Sterilization Guidelines (Table 7), what are the minimum steam exposure times for wrapped surgical instrument trays in a gravity-displacement versus a dynamic-air-removal (prevacuum) autoclave?',
    opts: [
      'Gravity-displacement at 121°C (250°F) for 30 minutes; Prevacuum at 132°C (270°F) for 4 minutes (with daily Bowie-Dick test)',
      'Gravity-displacement at 121°C (250°F) for 4 minutes; Prevacuum at 132°C (270°F) for 30 minutes',
      'Gravity-displacement at 100°C (212°F) for 15 minutes; Prevacuum at 115°C (239°F) for 3 minutes',
      'Gravity-displacement at 132°C (270°F) for 3 minutes unwrapped; Prevacuum at 121°C (250°F) for 10 minutes'
    ],
    ans: 0,
    expl: 'CDC Table 7 specifies wrapped instrument minimum exposure times (after reaching sterilization temperature) of 30 minutes at 121°C (or 15 minutes at 132°C) for gravity-displacement autoclaves, and 4 minutes at 132°C for prevacuum sterilizers paired with daily Bowie-Dick air-removal verification.',
    ev: 'E-27'
  },
  {
    id: 'q25',
    mod: 'm7',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Which safety contraindication and quality check apply when performing manual High-Level Disinfection (HLD) with 0.55% ortho-phthalaldehyde (OPA)?',
    opts: [
      'OPA requires 45 minutes of manual immersion at 55°C and needs no post-soak water rinse on laryngoscopes',
      'OPA permanently dissolves silicone endoscope insertion tubes unless diluted 1:10 with tap water prior to soaking',
      'Verify Minimum Effective Concentration (MEC) via test strip before EACH load, soak 12 min at >=20°C, note that OPA stains residual protein grey and is contraindicated for urological scopes in patients with bladder cancer history, and rinse thoroughly',
      'OPA neutralizes prion infectivity on neurosurgical instruments within 5 minutes at ambient room temperature'
    ],
    ans: 2,
    expl: '0.55% OPA achieves manual HLD in 12 minutes at >=20°C (5 min at >=25°C in cleared AERs), cross-links missed protein into visible grey stains, must be checked with chemical MEC strips before every load, requires thorough sterile/filtered water rinsing, and is contraindicated for repeated cystoscopy in bladder cancer history due to anaphylaxis risk.',
    ev: 'E-28'
  },
  {
    id: 'q26',
    mod: 'm7',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'In CSSD sterile barrier packaging validation (supporting ISO 11607 compliance), which pair of ASTM standards evaluates heat-seal tensile peel strength and microscopic seal channel leaks (>=50 µm)?',
    opts: [
      'ASTM F2100 and ASTM F1862',
      'ASTM E1174 and ASTM E2755',
      'ASTM D6319 and ASTM D5151',
      'ASTM F88/F88M (seal peel strength) and ASTM F1929 (dye penetration leak detection)'
    ],
    ans: 3,
    expl: 'ASTM F88/F88M measures the mechanical force required to peel open a flexible sterile barrier seal (200–300 mm/min pull rate), while ASTM F1929 uses surfactant-dye capillary wicking to detect open seal channels >=50 µm wide.',
    ev: 'E-29'
  },
  {
    id: 'q27',
    mod: 'm9',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Which combination of practices forms the core CDC and SHEA/IDSA/APIC bundle for preventing Central Line-Associated Bloodstream Infections (CLABSI) in adults?',
    opts: [
      'Preferential adult femoral vein cannulation, povidone-iodine wipe without drying, and scheduled catheter guidewire exchange every 72 hours',
      'Sterile gloves alone without cap or drape, 70% isopropyl alcohol prep only, and daily prophylactic systemic vancomycin infusions',
      'Hand hygiene, maximal sterile barrier precautions (cap, mask, sterile gown, sterile gloves, full-body drape), >0.5% CHG-alcohol skin antisepsis allowed to air-dry completely, subclavian site preference (avoiding femoral), and daily line-necessity review',
      'Topical triple-antibiotic ointment at central venous insertion sites, gauze replacement every 10 days, and blood administration tubing replacement every 7 days'
    ],
    ans: 2,
    expl: 'Essential CLABSI prevention practices combine hand hygiene, maximal sterile barriers, >0.5% chlorhexidine-alcohol skin prep (completely air-dried), ultrasound-guided cannulation with subclavian preference / femoral avoidance in adults, CHG dressings, hub scrubbing, and daily review for prompt removal.',
    ev: 'E-31, E-61'
  },
  {
    id: 'q28',
    mod: 'm11',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Under CDC, WHO, and 2023 SHEA/IDSA/APIC Surgical Site Infection (SSI) guidelines, how should preoperative hair removal and perioperative parenteral antimicrobial prophylaxis be managed?',
    opts: [
      'Shave the incision site with a safety razor the night before surgery and continue IV prophylactic antibiotics until all surgical drains are pulled',
      'Apply depilatory cream inside the operating room after skin incision and administer the first antibiotic dose at wound closure',
      'Remove all body hair routinely with a straight razor 2 hours pre-op and extend IV cefazolin for 72 hours postoperatively',
      'Avoid hair removal unless interfering with surgery (if needed, use clippers — never razors), infuse prophylaxis within 60–120 min pre-incision, and discontinue prophylactic doses at OR incision closure'
    ],
    ans: 3,
    expl: 'Razors create microscopic cutaneous nicks that multiply SSI risk; use electric clippers only if hair interferes. Administer weight-based IV prophylaxis so bactericidal tissue levels exist at incision (within 60 min; 120 min for vancomycin/fluoroquinolones) and do NOT extend prophylaxis after incision closure in the OR.',
    ev: 'E-33, E-62'
  },
  {
    id: 'q29',
    mod: 'm12',
    tracks: ['all', 'evs', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'core',
    q: 'According to the WHO Safe Management of Wastes from Health-Care Activities ("Blue Book"), approximately what proportion of hospital waste is hazardous, and at what fill threshold must sharps boxes and infectious waste bags be sealed and replaced?',
    opts: [
      'Approximately 85% is hazardous infectious waste; seal and replace containers only when 100% full to conserve supplies',
      'Approximately 15% is hazardous (~85% is general non-hazardous waste); seal and replace rigid sharps containers and infectious bags at three-quarters (3/4) full',
      'Approximately 50% is hazardous chemical waste; empty reusable sharps containers manually into yellow plastic bags at shift end',
      'Approximately 5% is hazardous waste; compact infectious bags by hand to half volume before tying closed'
    ],
    ans: 1,
    expl: 'WHO estimates ~85% of healthcare waste is general non-hazardous domestic-type waste (strict segregation prevents costly/polluting over-incineration) and ~15% is hazardous (~10% infectious, ~5% chemical/radioactive). Sealing sharps boxes and yellow infectious bags at the 3/4 fill line prevents protruding-needle injuries and bag rupture.',
    ev: 'E-37'
  },
  {
    id: 'q30',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'core',
    q: 'Which evidence-based interventions reflect current CDC and 2022–2023 SHEA/IDSA/APIC Compendium Essential Practices for preventing CAUTI and Ventilator-Associated Events (VAE)?',
    opts: [
      'Routine daily bladder irrigation with antimicrobial solution, disconnecting catheter junctions for urine sampling, and daily oral chlorhexidine rinses on ventilated patients',
      'Placing indwelling urinary catheters for routine incontinence care, resting drainage bags flat on the bed, and maintaining supine 0° positioning on ventilators',
      'Strict urinary catheter indications with closed drainage kept below bladder level (off the floor) and daily removal prompts; plus HOB 30°–45°, daily toothbrushing WITHOUT routine oral chlorhexidine, and paired SAT/SBT weaning trials',
      'Routine weekly replacement of indwelling Foley catheters and scheduled 48-hour replacement of clean mechanical ventilator breathing circuits'
    ],
    ans: 2,
    expl: 'CAUTI prevention relies on avoiding unnecessary insertion, aseptic closed drainage unobstructed below the bladder and off the floor, and daily nurse-driven removal protocols. The 2022 SHEA/IDSA/APIC VAE update recommends HOB 30°–45°, minimizing sedation with paired SAT+SBT weaning, early mobility, and daily toothbrushing WITHOUT routine oral chlorhexidine.',
    ev: 'E-32, E-34, E-60, E-61'
  }
);
