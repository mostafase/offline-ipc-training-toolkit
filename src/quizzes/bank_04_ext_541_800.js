/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   EXTENDED QUIZ BANK 04 (q541–q800) — Modules m17 through m23 (260 Questions)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
QUIZ_QUESTIONS.push(
  /* ============================== MODULE m17 (q541–q578) ============================== */
  {
    id: 'q541',
    mod: 'm17',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two patients in a surgical ICU grow meropenem-resistant Klebsiella pneumoniae: Isolate A carries a blaNDM-1 plasmid, while Isolate B lacks carbapenemase genes and owes resistance to chromosomal ESBL hyperproduction plus OmpK36 porin loss. Why does Isolate A trigger a higher-tier outbreak response?',
    opts: [
      'Porin-deficient strains spontaneously revert to full susceptibility within 24 hours on dry surfaces',
      'Non-carbapenemase CRE cannot cause bloodstream or ventilator-associated infections in ICU patients',
      'Plasmid-encoded carbapenemases transfer horizontally across bacterial species and genera, rapidly amplifying multi-species unit outbreaks',
      'NDM-1 isolates are completely resistant to sodium hypochlorite and alcohol-based handrubs'
    ],
    ans: 2,
    expl: 'Carbapenemase-producing CRE (CP-CRE: KPC, NDM, VIM, OXA-48, IMP) carry mobile genetic elements (plasmids/transposons) capable of rapid horizontal gene transfer across Enterobacterales species, driving explosive facility outbreaks.',
    ev: 'E-52'
  },
  {
    id: 'q542',
    mod: 'm17',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 61-year-old traveler is admitted directly to an acute medical ward with community-acquired urosepsis. History reveals an emergency laparoscopic cholecystectomy during a 5-day hospital stay abroad 4 months ago. What admission IPC action is indicated?',
    opts: [
      'Place on pre-emptive Contact Precautions in a single room and collect rectal or perirectal screening swabs for CP-CRE and Candida auris',
      'Apply Standard Precautions only until routine blood and urine cultures finalize at 72 hours',
      'Initiate Airborne Precautions in a negative-pressure AIIR until three sputum smears are negative',
      'Administer empiric oral vancomycin to eradicate potential intestinal MDRO carriage before ward admission'
    ],
    ans: 0,
    expl: 'CDC CRE guidance mandates pre-emptive Contact Precautions plus admission rectal/perirectal screening (and C. auris axilla/groin screening per risk) for patients hospitalized or undergoing invasive procedures outside the country within the prior 6 months.',
    ev: 'E-53'
  },
  {
    id: 'q543',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On hospital day 7 in an open 6-bed trauma bay, an unisolated patient’s wound swab unexpectedly yields KPC-producing Enterobacter cloacae. After moving the index patient into single-room Contact Precautions, what surveillance step should the IPC lead initiate?',
    opts: [
      'Collect nasal swabs from all trauma surgeons and scrub nurses on the unit',
      'Wait 30 days to see whether any roommate develops a clinical KPC bloodstream infection',
      'Culture every unopened box of sterile gauze and intravenous fluid in the trauma bay',
      'Perform ring or unit-wide point-prevalence rectal screening of current and recently discharged roommates and epidemiologically linked contacts'
    ],
    ans: 3,
    expl: 'When an unrecognized CP-CRE case has been cared for without Contact Precautions, CDC recommends ring or point-prevalence rectal/perirectal screening of roommates and unit contacts to detect silent transmission early.',
    ev: 'E-53'
  },
  {
    id: 'q544',
    mod: 'm17',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the WHO 2017 guidelines for CRE, CRAB, and CRPsA, when should the IPC team collect environmental surveillance cultures from ICU sink drains and high-touch surfaces?',
    opts: [
      'Every Monday morning across all inpatient wards regardless of MDRO incidence',
      'Targeted when epidemiologically indicated—such as ongoing unexplained transmission or to verify outbreak remediation',
      'Never, because environmental Gram-negative bacteria cannot colonize hospitalized patients',
      'Only inside administrative offices and staff breakrooms adjacent to the ICU'
    ],
    ans: 1,
    expl: 'WHO Recommendation 7 advises against undirected routine environmental culturing in non-outbreak settings, reserving targeted sink/drain and surface cultures for epidemiologic outbreak investigations or post-remediation verification.',
    ev: 'E-52'
  },
  {
    id: 'q545',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three ventilated ICU patients in consecutive rooms acquire VIM-producing Pseudomonas aeruginosa (CRPsA) bacteremia over 3 weeks. Inspection shows clean IV flushes and syringes staged on a counter 40 cm from shallow handwashing sinks where faucet water hits the drain strainer directly. What is the primary transmission mechanism?',
    opts: [
      'Airborne spread of Pseudomonas spores through the ceiling supply HEPA diffuser',
      'Transcutaneous migration of Pseudomonas through intact nitrile examination gloves',
      'Droplet splash back from colonized P-trap biofilm onto adjacent clean IV medication supplies within the 1-meter splash zone',
      'Intrinsic contamination of commercial autoclaved 0.9% sodium chloride vials at the factory'
    ],
    ans: 2,
    expl: 'ICU sink P-traps harbor persistent CRPsA and CRE biofilms; faucet water striking the drain generates contaminated droplets up to 1–2 meters, contaminating nearby IV prep counters and clinical supplies.',
    ev: 'E-52'
  },
  {
    id: 'q546',
    mod: 'm17',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During ICU rounds, an IPC nurse observes staff pouring leftover enteral tube feedings and patient bath basin water down the bedside clinical handwashing sink. Why must this practice be halted immediately?',
    opts: [
      'Organic nutrients feed multidrug-resistant Gram-negative biofilms in the P-trap while patient flora seed the drain near handwashing zones',
      'Enteral formula rapidly corrodes stainless-steel faucet aerators into toxic hexavalent chromium',
      'Cold tap water converts leftover enteral feeds into volatile chlorine gas',
      'Handwashing sinks are connected directly to the hospital sterile water loop'
    ],
    ans: 0,
    expl: 'Clinical handwashing sinks must be used strictly for handwashing. Dumping body fluids, bathwater, or nutrient-rich enteral/IV fluids down handwashing drains seeds and nourishes CRE/CRPsA biofilms that splash back onto staff hands.',
    ev: 'E-38'
  },
  {
    id: 'q547',
    mod: 'm17',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult medical ICU is experiencing an active outbreak of carbapenem-resistant Acinetobacter baumannii (CRAB) linked to shared ventilator touchscreens and bedrails. Which environmental cleaning protocol aligns with WHO MDRO outbreak guidance?',
    opts: [
      'Dry microfiber dusting twice daily to avoid adding moisture to electronics',
      'Spraying 70% ethanol from 1 meter away without physical wiping',
      'Rinsing bedrails with plain warm water followed by non-antimicrobial dish soap only',
      'Physical detergent cleaning to remove soil followed by disinfection with 1,000 ppm (0.1%) sodium hypochlorite or a validated hospital disinfectant'
    ],
    ans: 3,
    expl: 'CRAB survives for weeks on dry hospital surfaces. WHO recommends meticulous physical cleaning followed by validated disinfection—commonly 1,000 ppm (0.1%) sodium hypochlorite during outbreaks—plus strict device-compatible wiping of electronics.',
    ev: 'E-52'
  },
  {
    id: 'q548',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a severe single-room shortage, the bed manager proposes cohorting Patient 1 (rectal carrier of NDM-producing Escherichia coli) in a 2-bed room with Patient 2 (wound infection with KPC-producing Klebsiella pneumoniae) because "both are CRE." How should IPC respond?',
    opts: [
      'Approve the cohort immediately since all carbapenem-resistant organisms share identical plasmids',
      'Reject the cohort: patients carrying different carbapenemase enzymes or distinct MDRO species must not be cohorted together due to dual-plasmid co-colonization risk',
      'Approve the cohort provided a privacy curtain is pulled halfway between the two beds',
      'Approve the cohort if both patients receive prophylactic intravenous colistin'
    ],
    ans: 1,
    expl: 'Cohort isolation under WHO/CDC guidelines is restricted to patients confirmed to have the exact same organism and carbapenemase mechanism; mixing NDM and KPC carriers risks cross-transfer creating pan-resistant dual-carbapenemase strains.',
    ev: 'E-52'
  },
  {
    id: 'q549',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 4-bed cohort bay is established for patients colonized with an identical outbreak clone of OXA-48 Klebsiella pneumoniae. Which staffing arrangement best satisfies WHO Recommendation 5?',
    opts: [
      'Assign dedicated nurses to the cohort bay for the entire shift so they do not cross-cover high-risk non-colonized patients',
      'Rotate every ICU nurse through the cohort bay for 2 hours per shift to share workload evenly',
      'Assign one float nurse to cover both the OXA-48 cohort bay and the neutropenic bone marrow transplant beds',
      'Eliminate nursing hand hygiene inside the cohort bay because all four patients carry the same clone'
    ],
    ans: 0,
    expl: 'WHO recommends dedicated nursing/clinical staff for cohorted CRE/CRAB/CRPsA patients during outbreaks—while still enforcing strict hand hygiene and fresh PPE between every individual patient inside the cohort bay.',
    ev: 'E-52'
  },
  {
    id: 'q550',
    mod: 'm17',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient colonized with VIM-producing Pseudomonas aeruginosa and Candida auris is being discharged from a tertiary hospital to a skilled nursing facility. Which inter-facility communication practice is mandatory?',
    opts: [
      'Omit MDRO history from transfer paperwork so the receiving facility does not delay bed acceptance',
      'Notify only the ambulance driver verbally without documenting MDRO status in the discharge summary',
      'Communicate active MDRO colonization/infection status and required precautions in writing and verbally prior to transfer',
      'Wait 14 days after transfer and send an anonymized quarterly summary to the nursing home'
    ],
    ans: 2,
    expl: 'Mandatory structured inter-facility transfer communication ensures the receiving facility prepares appropriate single-room or Enhanced Barrier Precautions and EPA List P/MDRO disinfectants before the patient arrives.',
    ev: 'E-53'
  },
  {
    id: 'q551',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'According to the 2023 SHEA/IDSA/APIC MRSA Compendium update, which ICU intervention is classified as an Essential Practice that reduces both MRSA clinical cultures and all-cause bloodstream infections?',
    opts: [
      'Daily systemic IV vancomycin prophylaxis for all mechanically ventilated patients',
      'Routine weekly throat cultures of asymptomatic ICU physicians and respiratory therapists',
      'Fumigating occupied ICU rooms daily with vaporized hydrogen peroxide',
      'Universal or targeted ICU decolonization combining daily chlorhexidine gluconate (CHG) bathing with nasal mupirocin or nasal iodophor'
    ],
    ans: 3,
    expl: 'The 2023 MRSA Compendium elevates ICU decolonization (daily CHG bathing plus 5-day nasal mupirocin or twice-daily nasal iodophor) to an Essential Practice backed by large cluster-randomized trials.',
    ev: 'E-62'
  },
  {
    id: 'q552',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult trauma ICU using universal 5-day intranasal mupirocin plus daily CHG bathing documents rising high-level mupirocin resistance (mupA, >28% of MRSA isolates). What evidence-based adjustment preserves nasal decolonization efficacy without selecting further mupirocin resistance?',
    opts: [
      'Discontinue all ICU skin and nasal antisepsis permanently',
      'Switch the intranasal decolonization agent to a 5-day twice-daily nasal povidone-iodine (iodophor) regimen paired with daily CHG bathing',
      'Replace intranasal mupirocin with intranasal meropenem gel',
      'Apply 0.5% sodium hypochlorite swabs inside the anterior nares twice daily'
    ],
    ans: 1,
    expl: 'Nasal iodophor (povidone-iodine) provides effective S. aureus nasal suppression without selecting mupirocin resistance and is an endorsed alternative in the 2023 SHEA/IDSA/APIC MRSA Compendium.',
    ev: 'E-62'
  },
  {
    id: 'q553',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Despite 96% charted compliance with daily 2% no-rinse CHG cloth bathing in a medical ICU, skin CHG concentration assays on patients are near zero. Audit reveals nurses immediately apply a standard hospital moisturizing lotion after each bath. What caused the failure?',
    opts: [
      'Anionic surfactants and emulsifiers in non-compatible skin lotions and soaps chemically bind and neutralize cationic CHG on the stratum corneum',
      'CHG evaporates completely into room air within 3 minutes unless covered by plastic wrap',
      'Fluorescent ceiling lights photodegrade CHG on intact human skin',
      'CHG requires rinsing off with hot tap water immediately after application to become active'
    ],
    ans: 0,
    expl: 'Chlorhexidine is a positively charged (cationic) molecule that binds skin proteins for residual microbial suppression; anionic lotions, soaps, and barrier creams neutralize CHG, so only CHG-compatible products may be used, and no-rinse CHG must not be rinsed off.',
    ev: 'E-62'
  },
  {
    id: 'q554',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 68-year-old patient scheduled for elective total hip arthroplasty screens positive on preoperative nasal swab for methicillin-susceptible Staphylococcus aureus (MSSA). How should the perioperative team proceed?',
    opts: [
      'Ignore the result because preoperative decolonization applies only to MRSA, never MSSA',
      'Cancel the hip replacement permanently because S. aureus nasal carriage is incurable',
      'Complete a preoperative targeted decolonization protocol (5 days intranasal mupirocin + CHG antiseptic showers) and administer standard cefazolin surgical prophylaxis',
      'Administer 14 days of oral linezolid postoperatively instead of skin preparation'
    ],
    ans: 2,
    expl: 'Both MSSA and MRSA nasal carriers face elevated orthopedic/cardiac implant SSI risk; preoperative nasal mupirocin plus CHG bathing reduces endogenous S. aureus surgical site infections.',
    ev: 'E-62'
  },
  {
    id: 'q555',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ongoing ICU MRSA cluster, admission anterior nares swabs alone are negative in several patients who subsequently grow MRSA from endotracheal aspirates within 48 hours. How can active surveillance sensitivity be improved?',
    opts: [
      'Switch from swabs to routine arterial blood gas sampling for MRSA carriage',
      'Collect earwax swabs only instead of anterior nares swabs',
      'Freeze swabs at -80 C for 7 days before plating onto blood agar',
      'Add extra-nasal anatomical sites—specifically oropharynx/throat, groin/perineum, and open wounds or catheter exit sites—to anterior nares screening'
    ],
    ans: 3,
    expl: 'Anterior nares swabs alone miss 15%–30% of colonized ICU patients who carry MRSA exclusively in the throat, perineum/groin, wounds, or endotracheal tract; multi-site swabbing significantly boosts screening sensitivity.',
    ev: 'E-62'
  },
  {
    id: 'q556',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An oncology ward identifies four new colonizations with vanA-mediated vancomycin-resistant Enterococcus faecium (VRE) in 10 days. Pulse-field/WGS typing confirms a single clone, and environmental swabs recover the clone from a shared bedside commode and vital-signs rolling stand. Which intervention directly breaks this chain?',
    opts: [
      'Install portable HEPA negative-pressure scrubbers in the oncology hallway',
      'Dedicate noncritical patient-care equipment (commodes, blood-pressure cuffs, thermometers) to each Contact Precautions room and audit daily disinfectant wet-contact times',
      'Place surgical masks on all oncology patients whenever they sleep',
      'Switch ward handwashing sinks to cold-water-only valves'
    ],
    ans: 1,
    expl: 'VRE sheds heavily in stool, survives for weeks to months on dry surfaces, and spreads predominantly via contaminated hands and shared noncritical equipment (commodes, rectal thermometer handles, cuffs).',
    ev: 'E-12'
  },
  {
    id: 'q557',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient admitted with an NDM-producing Klebsiella pneumoniae urinary tract infection completes 7 days of targeted therapy; a repeat catheter urine culture is sterile. The ward physician asks to discontinue Contact Precautions before the patient’s remaining 2-week stay. What is the correct IPC guidance?',
    opts: [
      'Maintain Contact Precautions for the remainder of the acute hospitalization because sterile urine does not clear prolonged gastrointestinal CP-CRE colonization',
      'Discontinue Contact Precautions immediately once fever resolves for 24 hours',
      'Switch from Contact Precautions to Droplet Precautions for 48 hours, then clear',
      'Administer a single dose of oral ciprofloxacin to sterilize intestinal NDM carriage'
    ],
    ans: 0,
    expl: 'Clinical cure of a urinary or bloodstream infection does not eradicate gut CP-CRE carriage, which commonly persists for many months; CDC recommends maintaining Contact Precautions throughout the acute-care admission.',
    ev: 'E-53'
  },
  {
    id: 'q558',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Ward antimicrobial consumption data reveal heavy empiric ceftriaxone use for asymptomatic bacteriuria, followed by a surge in ESBL-producing Escherichia coli UTIs, which in turn tripled meropenem prescribing. How do IPC and Antimicrobial Stewardship jointly interrupt this spiral?',
    opts: [
      'Replace empiric ceftriaxone with empiric colistin for all urinalyses with pyuria',
      'Mandate routine admission urine cultures on every asymptomatic surgical patient',
      'Enforce urine-culture diagnostic stewardship to stop treating asymptomatic bacteriuria, restrict Watch cephalosporins/carbapenems, and audit hand hygiene and catheter removal',
      'Eliminate Contact Precautions across the hospital to speed patient bed turnover'
    ],
    ans: 2,
    expl: 'Treating asymptomatic bacteriuria with 3rd-generation cephalosporins selects ESBL producers, driving carbapenem overuse ("squeezing the balloon") that selects CRE; coordinated diagnostic/antimicrobial stewardship plus IPC stops both selection and cross-transmission.',
    ev: 'E-35'
  },
  {
    id: 'q559',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'The microbiology laboratory detects a positive Carba NP test and lateral-flow immunoassay positive for OXA-48 on an inpatient blood culture isolate at 14:00. How should laboratory-to-IPC notification operate?',
    opts: [
      'Hold the result until final broth microdilution MICs and billing codes post next week',
      'Mail a printed monthly line list to the IPC committee chair at month-end',
      'Report only if the patient is in an ICU, ignoring medical-surgical ward isolates',
      'Trigger an immediate critical/STAT alert to the bedside clinical team and IPC program so Contact Precautions and epidemiologic review begin the same day'
    ],
    ans: 3,
    expl: 'CDC CRE guidance emphasizes rapid phenotypic/genotypic carbapenemase detection paired with immediate laboratory notification to IPC and clinical staff so containment starts without multi-day delays.',
    ev: 'E-53'
  },
  {
    id: 'q560',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why are OXA-48-like carbapenemase-producing Enterobacterales notoriously nicknamed "phantom" or "stealth" carbapenemases in routine microbiology laboratories?',
    opts: [
      'They fail to grow on any solid agar medium under aerobic conditions',
      'They often hydrolyze penicillins and ertapenem while exhibiting low, seemingly susceptible meropenem/imipenem MICs and sparing third-generation cephalosporins unless co-harboring an ESBL',
      'They stain Gram-positive on initial blood culture smears',
      'They lose their resistance genes whenever incubated above 30 C'
    ],
    ans: 1,
    expl: 'OXA-48 enzymes weakly hydrolyze carbapenems (ertapenem is the most sensitive indicator) and do not hydrolyze extended-spectrum cephalosporins on their own, causing automated panels that omit ertapenem/temocillin or molecular/phenotypic carbapenemase checks to miss them.',
    ev: 'E-52'
  },
  {
    id: 'q561',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Rapid molecular testing identifies blaVIM (a Class B zinc metallo-beta-lactamase) rather than blaKPC (a Class A serine carbapenemase) in an ICU bloodstream isolate. Beyond strict Contact isolation, why is distinguishing MBLs clinically critical?',
    opts: [
      'Metallo-beta-lactamases are not inhibited by avibactam, vaborbactam, or relebactam alone, dramatically narrowing active therapy options and elevating mortality if spread occurs',
      'Class B metallo-beta-lactamases are susceptible to plain penicillin G monotherapy',
      'VIM producers spread exclusively via airborne droplet nuclei over 50 meters',
      'MBL-positive isolates require negative-pressure autopsy rooms for routine nursing care'
    ],
    ans: 0,
    expl: 'Class B metallo-beta-lactamases (NDM, VIM, IMP) require zinc at their active site and evade standard serine beta-lactamase inhibitors (ceftazidime-avibactam, meropenem-vaborbactam), making rapid containment and precise stewardship essential.',
    ev: 'E-52'
  },
  {
    id: 'q562',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Five intubated patients across two ICU pods develop CRAB ventilator-associated pneumonia within 12 days. Direct observation reveals radiology technicians sliding the same uncovered portable chest X-ray detector plate behind each patient’s thorax without wiping between beds. What corrective workflow is required?',
    opts: [
      'Discontinue all portable chest radiographs in mechanically ventilated patients',
      'Autoclave the digital X-ray detector at 134 C for 18 minutes between rooms',
      'Enclose the cassette in a single-use disposable protective cover inside Contact rooms and thoroughly disinfect the plate/frame with an approved wipe upon removal before leaving the doorway',
      'Wipe the X-ray plate once every Sunday night using plain tap water'
    ],
    ans: 2,
    expl: 'Portable radiology cassettes, ultrasound probes, and ECG leads move sequentially from bed to bed and frequently transmit CRAB and MRSA unless protected with single-use covers and disinfected with approved hospital wipes after every patient.',
    ev: 'E-52'
  },
  {
    id: 'q563',
    mod: 'm17',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'During a weekly ICU CRE point-prevalence survey, all 20 occupied ICU beds undergo rectal swabbing. Two patients were already known CRE carriers from admission; 3 previously negative patients who have been in the ICU for >=5 days newly test positive. What are the point prevalence and the newly detected nosocomial colonization proportion?',
    opts: [
      'Point prevalence 15% (3/20); newly detected proportion 10% (2/20)',
      'Point prevalence 10% (2/20); newly detected proportion 15% (3/20)',
      'Point prevalence 25% (5/20); newly detected proportion 0% because rectal swabs only detect infection',
      'Point prevalence 25% (5/20); newly detected proportion among previously negative patients 16.7% (3/18)'
    ],
    ans: 3,
    expl: 'Point prevalence includes all 5 colonized patients present on the survey day (5 / 20 = 25%). Among the 18 patients at risk for new detection (excluding the 2 known admission carriers), 3 converted (3 / 18 = 16.7%), signaling active intra-unit transmission.',
    ev: 'E-53'
  },
  {
    id: 'q564',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An audit of negative CRE admission screening swabs reveals that staff lightly touched dry outer buttock skin rather than inserting the swab into the rectal canal or sampling perirectal fecal material. What is the consequence of this sampling error?',
    opts: [
      'False-positive carbapenemase PCR signals from normal skin staphylococci',
      'False-negative colonization screens that leave true gut CP-CRE carriers unisolated on open wards',
      'Improved recovery of anaerobic Gram-negative bacilli',
      'No impact on sensitivity because CRE colonizes dry gluteal skin at higher density than stool'
    ],
    ans: 1,
    expl: 'Enterobacterales reside in the intestinal lumen; valid CRE screening requires a true rectal swab (inserted ~1–2 cm past the anal verge) or a perirectal swab with visible fecal staining (or stool specimen) to avoid false negatives.',
    ev: 'E-53'
  },
  {
    id: 'q565',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In a 2-bed MRSA cohort room, a healthcare worker suctions Bed A, keeps the same gown and gloves on, walks 2 meters to Bed B, and flushes Bed B’s central venous catheter. Which statement accurately identifies the IPC breach?',
    opts: [
      'Cohort status never eliminates individual patient zones: the worker had to doff gown and gloves, perform hand hygiene before leaving Bed A, and don fresh PPE/perform aseptic hand hygiene before accessing Bed B’s central line',
      'Only the outer gloves needed alcohol handrubbing before flushing Bed B’s central line',
      'No breach occurred because both patients already carry MRSA',
      'The worker only needed to put a second pair of gloves over the soiled pair'
    ],
    ans: 0,
    expl: 'Cohorting groups patients with the same target organism, NOT identical total flora; cross-carrying respiratory/wound organisms directly to another patient’s central line without doffing PPE and performing My 5 Moments hand hygiene causes lethal CLABSI and superinfection.',
    ev: 'E-52'
  },
  {
    id: 'q566',
    mod: 'm17',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'WHO Recommendation 1 specifies that facilities implement CRE, CRAB, and CRPsA prevention using a "multimodal strategy." Which combination represents all five core elements of a WHO multimodal IPC strategy?',
    opts: [
      'Five different classes of broad-spectrum intravenous antibiotics rotated monthly',
      'Five sequential rounds of environmental fogging before reopening a closed ward',
      'System change (infrastructure/supplies), training & education, monitoring & feedback, reminders in the workplace, and an institutional safety climate',
      'Pre-admission testing, surgical prophylaxis, ICU admission, step-down transfer, and outpatient follow-up'
    ],
    ans: 2,
    expl: 'WHO’s multimodal framework integrates (1) Build it (system/supplies), (2) Teach it (education), (3) Check it (audit/feedback), (4) Sell it (workplace reminders), and (5) Live it (leadership/safety culture); single-element interventions rarely sustain MDRO control.',
    ev: 'E-52'
  },
  {
    id: 'q567',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Whole-genome sequencing links six cases of ESBL Klebsiella oxytoca urinary colonization across two surgical wards to a shared portable bladder scanner. Nurses wiped the probe head with dry paper towels to remove ultrasound gel between patients. What reprocessing tier is required?',
    opts: [
      'Steam autoclaving at 121 C for 30 minutes after each bladder scan',
      'Immersion in 2.4% glutaraldehyde for 45 minutes in an endoscopic washer',
      'Rinsing under warm handwashing tap water and storing wet inside a zippered pouch',
      'Thoroughly wiping away all gel followed by low- or intermediate-level disinfection using a probe-compatible EPA/hospital-approved disinfectant wipe for the full wet contact time'
    ],
    ans: 3,
    expl: 'A bladder-scanner transducer contacting intact abdominal skin is a Spaulding noncritical device, but ultrasound gel shields MDROs; all gel must be wiped clean and the probe/cord disinfected with a manufacturer-compatible hospital wipe after every patient.',
    ev: 'E-26'
  },
  {
    id: 'q568',
    mod: 'm17',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Targeted water/plumbing cultures during a hematology ICU CRPsA investigation isolate an identical Pseudomonas aeruginosa strain from complex mesh faucet aerators in four patient rooms, while upstream riser water is culture-negative. What engineering remediation is indicated?',
    opts: [
      'Lower the municipal hot-water boiler temperature to 35 C',
      'Remove sediment-trapping mesh aerators/flow straighteners in high-risk clinical units, clean/disinfect or replace colonized fixtures, and install point-of-use 0.2-um filters if immediate suppression is needed',
      'Inject 5% household bleach directly into patients’ intravenous lines',
      'Seal the ICU room doors positively at +10 Pa without touching the faucets'
    ],
    ans: 1,
    expl: 'Mesh faucet aerators mix air and water while trapping organic sediment and scale, serving as prime niches for CRPsA and Stenotrophomonas biofilms in oncology/ICU settings.',
    ev: 'E-52'
  },
  {
    id: 'q569',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient diagnosed 9 months ago with KPC-producing Klebsiella pneumoniae bacteremia presents to the Emergency Department with congestive heart failure exacerbation. How should the electronic health record (EHR) MDRO alert function at triage?',
    opts: [
      'Automatically flag prior CP-CRE history at registration so the ED places the patient directly into single-room Contact Precautions upon arrival',
      'Automatically expire all CP-CRE alerts 30 days after initial positive blood culture',
      'Display the alert only after the patient has spent 48 hours on an inpatient telemetry floor',
      'Hide the alert from nursing and EVS teams due to zero-visibility microbiology rules'
    ],
    ans: 0,
    expl: 'Persistent automated readmission alerts for CP-CRE and C. auris prevent unisolated ED/admission boarding delays that repeatedly spark nosocomial outbreaks.',
    ev: 'E-53'
  },
  {
    id: 'q570',
    mod: 'm17',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In an ICU where VRE "colonization pressure" (the daily proportion of unit patients colonized with VRE) climbs from 8% to 52% during a winter surge, why does a seemingly modest drop in hand hygiene compliance from 82% to 65% trigger an exponential spike in VRE acquisitions?',
    opts: [
      'VRE mutates into an airborne virus whenever more than half of ICU beds are occupied',
      'Alcohol-based handrubs chemically lose potency against VRE when room occupancy exceeds 50%',
      'High colonization pressure multiplies the probability that any uncleaned hand or shared device carries VRE directly to the next susceptible patient',
      'Patients in adjacent beds transmit VRE telepathically without physical contact'
    ],
    ans: 2,
    expl: 'Transmission risk per care contact equals (probability of picking up the MDRO from a colonized patient/environment) x (1 - hand hygiene/PPE effectiveness); high colonization pressure makes every missed hand-hygiene moment far more likely to transfer VRE.',
    ev: 'E-34'
  },
  {
    id: 'q571',
    mod: 'm17',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical resident rolls the ward’s multi-drawer clean wound-care supply cart directly inside a Contact Precautions room housing a patient with a draining CRAB sacral ulcer, rummaging through drawers with bloody gloves. What is the required correction?',
    opts: [
      'Spray the outside wheels of the cart with air freshener upon leaving the room',
      'Leave the cart in the hallway only during night shifts',
      'Keep multi-patient supply carts strictly outside isolation rooms, assemble only the single-patient supplies needed onto a clean tray before donning PPE, and quarantine/discard exposed porous stock from contaminated drawers',
      'Cover the top of the cart with a cloth bedsheet while rolling it from isolation room to isolation room'
    ],
    ans: 2,
    expl: 'Rolling shared supply carts into isolation rooms contaminates bulk sterile dressings, tape rolls, and drawers; supplies must be staged outside and brought in strictly in single-use patient aliquots.',
    ev: 'E-52'
  },
  {
    id: 'q572',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which antimicrobial stewardship intervention most directly reduces intra-hospital selection pressure for BOTH MRSA and fluoroquinolone-resistant ESBL/CRE clones?',
    opts: [
      'Mandating routine 10-day oral levofloxacin courses after every uncomplicated urinary catheter removal',
      'Prospective audit and feedback restricting unnecessary Watch-group fluoroquinolones, third-generation cephalosporins, and carbapenems',
      'Substituting intravenous vancomycin for cefazolin in all clean Beta-lactam-tolerant surgeries',
      'Adding prophylactic oral metronidazole to all inpatient proton-pump inhibitor orders'
    ],
    ans: 1,
    expl: 'Fluoroquinolones and extended-spectrum cephalosporins strongly promote MRSA nasal/skin expression, C. difficile overgrowth, and ESBL/CRE gut dominance; curbing Watch-agent overuse lowers hospital MDRO selection pressure.',
    ev: 'E-35'
  },
  {
    id: 'q573',
    mod: 'm17',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'After discharging a patient who spent 18 days in ICU Contact Precautions with KPC-producing Klebsiella pneumoniae, what objective audit check verifies terminal cleaning quality before the bed is released for a new liver-transplant patient?',
    opts: [
      'Checking whether the room smells strongly of lemon fragrance from the hallway',
      'Inspecting high-touch surfaces using pre-placed invisible UV-fluorescent markers or ATP bioluminescence swabs with immediate feedback and re-cleaning of missed points',
      'Confirming that the EVS cart spent at least 4 minutes parked outside the door',
      'Testing the hallway air pressure with a tissue paper strip'
    ],
    ans: 1,
    expl: 'Visual inspection alone cannot verify physical wiping of call buttons, bedrail undersides, IV poles, and bathroom grab bars; fluorescent UV gel markers and ATP assays provide objective terminal-cleaning verification and non-punitive EVS coaching.',
    ev: 'E-22'
  },
  {
    id: 'q574',
    mod: 'm17',
    tracks: ['evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An EVS supervisor needs 5,000 mL (5 L) of 1,000 ppm (0.1%) sodium hypochlorite solution from 5% unscented liquid bleach for daily outbreak disinfection of a CRE cohort unit. What are the exact volumes of bleach and clean water required?',
    opts: [
      '500 mL of 5% bleach + 4,500 mL of water (1:10)',
      '50 mL of 5% bleach + 4,950 mL of water (1:100)',
      '250 mL of 5% bleach + 4,750 mL of water (1:20)',
      '100 mL of 5% bleach + 4,900 mL of water (1:50, i.e., 49 parts water to 1 part bleach)'
    ],
    ans: 3,
    expl: 'Stock 5% = 50,000 ppm; target 0.1% = 1,000 ppm. Bleach needed = (5,000 mL x 1,000) / 50,000 = 100 mL bleach + 4,900 mL clean cold water in a labeled opaque container prepared fresh every 24 hours.',
    ev: 'E-24'
  },
  {
    id: 'q575',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with historical rectal KPC-CRE carriage arrives at an outpatient wound clinic with copiously draining sacral decubitus exudate soaking through outer gauze dressings. How should clinic staff manage the visit?',
    opts: [
      'Escort directly into a private exam room (skipping crowded waiting areas), wear gown and gloves for Contact Precautions, dedicate supplies, and perform thorough room/exam-table disinfection immediately after the visit',
      'Refuse outpatient care permanently to any patient with a history of carbapenemase carriage',
      'Seat the patient in the main cloth-upholstered waiting room for 90 minutes under Standard Precautions only',
      'Require the patient to wear a NIOSH N95 respirator and sit inside a sputum induction booth'
    ],
    ans: 0,
    expl: 'In ambulatory clinics, patients with CP-CRE who have uncontained wound drainage or incontinence pose high environmental contamination risk and should bypass waiting rooms into a single exam room under Contact Precautions followed by immediate disinfection.',
    ev: 'E-53'
  },
  {
    id: 'q576',
    mod: 'm17',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A polytrauma patient is repatriated by air ambulance after 11 days of mechanical ventilation in an overseas ICU where NDM-CRE, CRAB, MRSA, and Candida auris are endemic. Which admission screening bundle is most comprehensive?',
    opts: [
      'A single midstream urine culture collected after 5 days of empiric meropenem',
      'Pre-emptive single-room Contact Precautions with rectal/perirectal CRE swab, composite bilateral axilla/groin C. auris swab, nares/wound MRSA swab, and respiratory/wound MDRO cultures',
      'Serum IgG antibody titers against Klebsiella, Acinetobacter, and Candida',
      'Three consecutive morning sputum AFB smears only, with no Contact Precautions'
    ],
    ans: 1,
    expl: 'Ventilated international ICU transfers carry simultaneous high risk for plasmid CP-CRE (rectal), C. auris (axilla/groin), CRAB (tracheal/wound/skin), and MRSA; bundled multi-site admission screening under pre-emptive Contact Precautions prevents multi-pathogen seeding.',
    ev: 'E-53'
  },
  {
    id: 'q577',
    mod: 'm17',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Four patients who underwent endoscopic retrograde cholangiopancreatography (ERCP) with the same side-viewing duodenoscope develop NDM-producing Escherichia coli cholangitis despite automated endoscope reprocessor logs showing passed HLD cycles. Where does CRE typically survive on this instrument?',
    opts: [
      'On the exterior plastic light-guide plug plugged into the wall console',
      'Inside the intricate distal elevator-wire channel and elevator recess where tight clearances shield biofilm from standard brushing and liquid HLD',
      'Inside the dry wooden storage cabinet doors outside the endoscopy room',
      'On the clinician’s disposable bouffant hair cap'
    ],
    ans: 1,
    expl: 'Complex duodenoscope elevator mechanisms harbor microscopic crevices that can shield CRE biofilm from standard HLD, prompting FDA/CDC supplemental measures (meticulous elevator micro-brushing, borescope inspection, culture/quarantine, EtO/liquid sterilization, or disposable elevator endcaps/scopes).',
    ev: 'E-69'
  },
  {
    id: 'q578',
    mod: 'm17',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Which practice directly fulfills WHO Recommendation 8 in a facility’s carbapenem-resistant Gram-negative control program?',
    opts: [
      'Auditing compliance with multimodal IPC practices (hand hygiene, Contact Precautions, environmental cleaning) and feeding both process and CRE/CRAB/CRPsA outcome trends back to frontline staff and hospital leadership',
      'Filing annual antibiogram spreadsheets in a locked basement cabinet without sharing unit trends',
      'Deducting the cost of isolation gowns from individual nurses’ monthly paychecks',
      'Reporting only hand-hygiene soap purchases without observing clinical care'
    ],
    ans: 0,
    expl: 'WHO Recommendation 8 mandates regular monitoring/auditing of multimodal IPC implementation coupled with timely, actionable feedback of adherence and MDRO rates to both frontline healthcare workers and facility leadership.',
    ev: 'E-52'
  },

  /* ============================== MODULE m18 (q579–q615) ============================== */
  {
    id: 'q579',
    mod: 'm18',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient receiving scheduled senna and polyethylene glycol for opioid constipation passes two soft unformed stools in 24 hours without fever, leukocytosis, or abdominal cramping. A resident orders a stool C. difficile NAAT (PCR). Under the 2023 SHEA/IDSA/APIC Compendium, what should happen?',
    opts: [
      'Run the PCR immediately and start empiric IV metronidazole plus oral vancomycin',
      'Reject or cancel routine C. difficile testing: test only patients with clinically significant unexplained diarrhea (>=3 unformed stools in 24 hours) who are not receiving laxatives',
      'Order three consecutive daily stool PCR tests to maximize diagnostic yield',
      'Send a formed rectal swab from every patient on the same hallway as a control'
    ],
    ans: 1,
    expl: 'Testing patients with <3 unformed stools/24h or recent laxative exposure detects asymptomatic C. difficile colonization rather than true infection, driving false-positive HAI rates, unnecessary isolation, and harmful antibiotic exposure.',
    ev: 'E-62'
  },
  {
    id: 'q580',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 74-year-old woman finishes a 10-day course of oral fidaxomicin for Clostridioides difficile infection; her diarrhea resolved completely 4 days ago. Before transfer to rehabilitation, a ward nurse asks to send a "test of cure" stool PCR. What is the correct action?',
    opts: [
      'Send two stool PCRs 24 hours apart and extend fidaxomicin until both turn negative',
      'Perform flexible sigmoidoscopy to biopsy the rectosigmoid mucosa before discharge',
      'Do NOT send a test of cure: up to half of clinically cured patients shed C. difficile spores/DNA for weeks, and formed stool should never be tested',
      'Switch the patient to prophylactic oral clindamycin for 7 days before retesting'
    ],
    ans: 2,
    expl: 'Repeat C. difficile testing as a "test of cure" in asymptomatic recovered patients is strictly contraindicated because prolonged asymptomatic spore shedding yields positive tests that trigger inappropriate retreatment.',
    ev: 'E-62'
  },
  {
    id: 'q581',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital laboratory uses a multistep C. difficile algorithm: glutamate dehydrogenase (GDH) EIA + Free Toxin A/B EIA, arbitrated by NAAT (PCR). A patient with 4 watery stools after starting tube feeds tests GDH-positive, Free Toxin EIA-negative, and NAAT-positive. How is this discordant profile interpreted?',
    opts: [
      'Guaranteed laboratory contamination requiring immediate autoclave destruction of the analyzer',
      'Proof of fulminant toxic megacolon requiring emergent total colectomy regardless of exam',
      'Confirmation of non-toxigenic C. difficile lacking the pathogenicity locus (tcdA/tcdB)',
      'Presence of a toxigenic C. difficile strain without detectable free stool toxin—representing either asymptomatic colonization with another cause of diarrhea or early/low-toxin CDI requiring careful clinical evaluation'
    ],
    ans: 3,
    expl: 'GDH+/Toxin-/NAAT+ indicates a C. difficile strain carrying toxin genes without detectable free toxin by EIA; clinicians must evaluate bedside severity/alternative causes (e.g., hyperosmolar tube feeds) while maintaining appropriate enteric IPC precautions per policy.',
    ev: 'E-62'
  },
  {
    id: 'q582',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why must healthcare workers wash hands with soap and running water—rather than relying solely on 70% ethanol handrub—upon removing gloves after caring for a patient with Clostridioides difficile diarrhea during an outbreak?',
    opts: [
      'Alcohol denatures vegetative proteins and lipid membranes but lacks sporicidal activity, whereas soap-and-water lathering and rinsing physically remove dormant C. difficile endospores from skin',
      'Ethanol stimulates C. difficile spores to produce airborne neurotoxins on contact',
      'Soap contains 5% sodium hypochlorite that chemically dissolves bacterial peptidoglycan in 3 seconds',
      'Nitrile gloves dissolve when exposed to Clostridioides difficile toxin B'
    ],
    ans: 0,
    expl: 'Bacterial endospores (C. difficile, B. anthracis) are intrinsically resistant to alcohols, chlorhexidine, and iodophors; mechanical friction with soap and running water physically rinses spores off hands after glove removal.',
    ev: 'E-07'
  },
  {
    id: 'q583',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an environmental audit of a C. difficile Contact Precautions room, the IPC lead sees an EVS technician disinfecting the bedrails and commode with a standard benzalkonium chloride (quaternary ammonium) wipe. What immediate change is necessary?',
    opts: [
      'Continue the quaternary ammonium wipe but allow it to dry for 30 seconds instead of 2 minutes',
      'Switch to an EPA List K registered hospital sporicidal disinfectant (such as ~5,000 ppm sodium hypochlorite, peracetic acid/H2O2 sporicidal blend, or NaDCC) observing the full label wet-contact time after cleaning',
      'Switch to 70% isopropyl alcohol spray bottles without pre-cleaning',
      'Use dry electrostatic dusters so spores remain dry on the commode'
    ],
    ans: 1,
    expl: 'Standard quaternary ammonium disinfectants are non-sporicidal and may even enhance C. difficile sporulation; C. difficile rooms require EPA List K sporicidal agents (or 5,000 ppm [0.5%] chlorine bleach) applied with full wet-contact time.',
    ev: 'E-12'
  },
  {
    id: 'q584',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'According to CDC Appendix A and the 2023 SHEA/IDSA/APIC C. difficile Compendium, what is the minimum duration of Contact Precautions for an inpatient with acute CDI, and when should it be extended?',
    opts: [
      'Discontinue 12 hours after the first oral vancomycin capsule regardless of ongoing diarrhea',
      'Maintain for at least 48 hours after diarrhea resolves and stools return to normal—and extend for the entire duration of hospitalization in outbreak or elevated endemic CDI settings',
      'Maintain for exactly 365 days inside a negative-pressure AIIR',
      'Maintain only while the patient is febrile above 38.5 C'
    ],
    ans: 1,
    expl: 'CDC Appendix A specifies Contact Precautions for the duration of illness (>=48 hours after diarrhea resolves), while the SHEA/IDSA Compendium recommends continuing Contact Precautions until hospital discharge because recovered patients keep shedding spores onto skin and sheets.',
    ev: 'E-12'
  },
  {
    id: 'q585',
    mod: 'm18',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A cluster of six C. difficile infections in a geriatric ward is traced to multi-patient electronic rectal thermometers whose disposable probe sheaths left the reusable cord and handle unshielded. What intervention eliminates this vector?',
    opts: [
      'Dip the electronic thermometer battery pack into boiling water between rooms',
      'Replace shared electronic rectal thermometers with single-patient disposable thermometers (or non-rectal dedicated devices) and enforce sporicidal cleaning of dedicated room equipment',
      'Wrap the thermometer handle in porous cloth surgical tape changed once a week',
      'Store the shared thermometer next to the dirty utility sluice hopper'
    ],
    ans: 1,
    expl: 'Shared electronic rectal thermometer handles contaminate gloved hands even when disposable probe covers are used; switching to single-patient disposable thermometers has repeatedly halted hospital CDI and VRE outbreaks.',
    ev: 'E-62'
  },
  {
    id: 'q586',
    mod: 'm18',
    tracks: 'all clinical evs ipc_lead'.split(' '),
    bank: 'extended',
    q: 'Four patients and two nurses on a general medicine floor develop explosive projectile vomiting and watery diarrhea within 24 hours during winter; stool PCR confirms Norovirus GII. Which isolation duration and PPE nuance apply?',
    opts: [
      'Airborne Precautions in an AIIR until 14 days after symptom resolution',
      'Standard Precautions with alcohol handrub only; staff return to work as soon as nausea improves',
      'Contact Precautions (plus surgical mask and eye protection when caring for actively vomiting patients or cleaning emesis) until at least 48 hours symptom-free, alongside furlough of symptomatic staff until >=48 hours post-resolution',
      'Droplet Precautions for 24 hours of intravenous ceftriaxone therapy'
    ],
    ans: 2,
    expl: 'Norovirus has an infectious dose <20 viral particles; CDC recommends Contact Precautions until >=48 hours after symptoms resolve, surgical mask + eye protection against aerosolized vomitus droplets, soap-and-water handwashing, bleach disinfection, and strict >=48h post-symptom staff exclusion.',
    ev: 'E-12'
  },
  {
    id: 'q587',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with acute Norovirus gastroenteritis vomits across a tiled ward corridor. After donning gown, gloves, surgical mask, and eye/face protection and absorbing bulk emesis with disposable towels, which disinfectant concentration is recommended for the contaminated floor?',
    opts: [
      'Plain warm water mixed with neutral floor wax',
      '0.01% (100 ppm) quaternary ammonium spray wiped off immediately',
      '70% isopropyl alcohol misted lightly without pre-cleaning',
      'Detergent pre-cleaning followed by 1,000–5,000 ppm (0.1%–0.5%) freshly diluted sodium hypochlorite (or an EPA List G norovirus-registered disinfectant) for the full contact time'
    ],
    ans: 3,
    expl: 'Non-enveloped caliciviruses (norovirus) resist routine low-level quats and low-strength alcohols; CDC recommends cleaning visible soil and disinfecting vomitus/fecal spills with 1,000–5,000 ppm chlorine bleach or an EPA-registered norovirus virucide.',
    ev: 'E-12'
  },
  {
    id: 'q588',
    mod: 'm18',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An immunocompromised transplant recipient is admitted with profuse watery diarrhea caused by Cryptosporidium parvum. Why does routine 1,000–5,000 ppm chlorine bleach fail to reliably decontaminate surfaces soiled with Cryptosporidium oocysts?',
    opts: [
      'Thick-walled Cryptosporidium oocysts are extraordinarily chlorine-resistant; effective surface inactivation requires concentrated (6%–7.5%) hydrogen peroxide or validated moist-heat/specialized oocysticidal protocols',
      'Sodium hypochlorite instantly crystallizes Cryptosporidium into airborne fungal hyphae',
      'Cryptosporidium is an enveloped RNA virus that only responds to quaternary ammonium wipes',
      'Chlorine is neutralized exclusively by Gram-positive peptidoglycan in Cryptosporidium cell walls'
    ],
    ans: 0,
    expl: 'Cryptosporidium oocysts survive even high-level chlorination (including swimming pools and standard hospital bleach dilutions); CDC disinfection guidelines note that 6%–7.5% hydrogen peroxide (or moist heat >=65–70 C) is far more effective against oocysts than bleach or alcohol.',
    ev: 'E-26'
  },
  {
    id: 'q589',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In a Cholera Treatment Center (CTC), three distinct daily chlorine concentrations—2% (20,000 ppm), 0.2% (2,000 ppm), and 0.05% (500 ppm)—are prepared in clearly labeled non-metallic containers. Which pairing accurately matches all three tiers?',
    opts: [
      '2% for staff handwashing; 0.2% for drinking water; 0.05% for corpse washing',
      '2% for rice-water stool/vomit buckets and corpse preparation; 0.2% for floors, cholera cots, latrines, and reusable PPE; 0.05% ONLY as an emergency hand-rinsing fallback when soap+water and ABHR are both unavailable',
      '2% for spraying patients’ eyes; 0.2% for IV catheter flushes; 0.05% for stool buckets',
      '2% for surgical instruments; 0.2% for infant formula; 0.05% for cholera cots'
    ],
    ans: 1,
    expl: 'WHO/GTFCC and CDC cholera IPC guidelines standardize 2% (20,000 ppm) for bulk stool/vomit buckets and dead bodies, 0.2% (2,000 ppm) for environmental surfaces/cots/aprons/boots, and 0.05% (500 ppm) solely as a last-resort hand rinse if soap+water and >=60% ABHR are absent.',
    ev: 'E-58'
  },
  {
    id: 'q590',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A WASH technician at a rural Cholera Treatment Unit must prepare 10 liters (10,000 mL) of 2% (20,000 ppm) active chlorine solution using 70% high-test calcium hypochlorite (HTH) granules. How many grams of 70% HTH powder are needed, and what safety rule applies?',
    opts: [
      '14.3 g dissolved in an unlined galvanized steel bucket',
      '70.0 g mixed with hydrochloric toilet acid to accelerate dissolution',
      '285.7 g (~286 g or ~19 level tablespoons at 15 g each) dissolved in 10 L clean water inside a covered opaque non-metallic container while wearing heavy gloves, apron, mask, and eye protection',
      '2,000 g boiled at 100 C inside a closed pressure cooker'
    ],
    ans: 2,
    expl: 'Grams needed = (totalMl x targetPpm) / stockPpm = (10,000 x 20,000) / 700,000 = 285.7 g of 70% HTH per 10 L water. HTH is corrosive/oxidizing and must be mixed in non-metallic opaque plastic buckets with full splash PPE, never with acids or ammonia.',
    ev: 'E-58'
  },
  {
    id: 'q591',
    mod: 'm18',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A severely dehydrated cholera patient lies on a perforated cholera cot with a graduated plastic bucket underneath collecting profuse "rice-water" stool. How is the 2% (20,000 ppm) chlorine solution used to manage the collection bucket safely?',
    opts: [
      'Pour 2% chlorine into the bucket prior to placement (~100–200 mL base) and add an equal volume or sufficient 2% stock to achieve prolonged contact before disposing into a dedicated lined CTC latrine/septic pit, then rinse and disinfect the bucket with 0.2% chlorine',
      'Dump untreated rice-water stool into the nearest storm-water drainage ditch outside the tent',
      'Add 0.05% hand-rinse chlorine drop-by-drop and recycle the bucket immediately without washing',
      'Seal the full bucket airtight with bleach and nitric acid to generate pressure'
    ],
    ans: 0,
    expl: 'Bulk cholera stool has an extreme Vibrio cholerae load (~10^7–10^9 organisms/mL) and heavy organic matter; direct treatment in the bucket with 2% (20,000 ppm) chlorine before disposal into a dedicated isolated sanitary pit prevents groundwater and staff contamination.',
    ev: 'E-58'
  },
  {
    id: 'q592',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'To mop Cholera Treatment Center floors and wipe vinyl cholera cots, EVS must prepare 10 liters (10,000 mL) of 0.2% (2,000 ppm) chlorine solution starting from 5% (50,000 ppm) liquid sodium hypochlorite bleach. What is the exact recipe?',
    opts: [
      '20 mL bleach + 9,980 mL water (1:500)',
      '100 mL bleach + 9,900 mL water (1:100)',
      '2,000 mL bleach + 8,000 mL water (1:5)',
      '400 mL bleach + 9,600 mL water (1:25, i.e., 24 parts clean water to 1 part 5% bleach)'
    ],
    ans: 3,
    expl: 'StockMl = (10,000 mL x 2,000 ppm) / 50,000 ppm = 400 mL of 5% bleach + 9,600 mL clean water; parts water = (5 / 0.2) - 1 = 24 parts water to 1 part bleach.',
    ev: 'E-58'
  },
  {
    id: 'q593',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A visiting NGO coordinator proposes replacing all soap-and-water stations and alcohol-based handrub dispensers inside a Cholera Treatment Center with open bowls of 0.05% (500 ppm) chlorinated water because "chlorine is traditional in cholera camps." What is the WHO/CDC position?',
    opts: [
      'Endorse open chlorine bowls because 0.05% chlorine never degrades in sunlight or organic soil',
      'Reject the proposal: soap and safe running water (when hands are visibly soiled) and >=60% ABHR are more effective and better tolerated on skin; 0.05% chlorine is strictly a temporary fallback only when BOTH soap+water and ABHR are unavailable',
      'Upgrade the handwashing bowls to 2% (20,000 ppm) chlorine for bare-skin scrubbing',
      'Eliminate hand hygiene altogether and wash latex exam gloves in 0.2% chlorine for 7 days'
    ],
    ans: 1,
    expl: 'WHO/GTFCC and CDC emphasize that 0.05% chlorine rapidly loses potency in heat/light and repeated hand dipping, causes contact dermatitis, and is less reliable than soap + running water or >=60% ABHR; use 0.05% chlorine only as a temporary emergency fallback.',
    ev: 'E-58'
  },
  {
    id: 'q594',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Twenty nurses and cleaners are deployed to staff a newly opened 50-bed Cholera Treatment Unit. Several staff request daily prophylactic oral doxycycline or ciprofloxacin throughout their 4-week deployment. What does WHO/CDC cholera guidance advise?',
    opts: [
      'Routine antibiotic chemoprophylaxis for cholera healthcare workers is NOT indicated; protection relies on safe drinking water/food, strict hand hygiene, and Contact/splash PPE, while mass prophylaxis rapidly selects resistant Vibrio cholerae',
      'Prescribe daily oral ciprofloxacin plus intravenous ceftriaxone to every worker for 30 days',
      'Administer weekly intramuscular benzathine penicillin G to prevent cholera colonization',
      'Place all healthcare workers in negative-pressure N95 respirators without handwashing stations'
    ],
    ans: 0,
    expl: 'Secondary cholera risk among healthcare workers who practice hand hygiene and consume safe water/food is very low; mass chemoprophylaxis fails to prevent re-exposure once stopped and accelerates multidrug resistance in epidemic V. cholerae.',
    ev: 'E-58'
  },
  {
    id: 'q595',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'At 15:00 in a tropical field hospital (ambient 36 C), chlorine test strips show only 350 ppm active chlorine in a 0.2% (2,000 ppm) mop bucket that had been mixed 3 days earlier in an uncovered clear plastic tub sitting in direct sunlight. What three errors caused this failure?',
    opts: [
      'Using cold water instead of boiling water, omitting dish soap, and testing at 15:00',
      'Keeping a chlorine solution >24 hours, using a clear rather than opaque container, and leaving it uncovered in heat and UV sunlight',
      'Failing to add household ammonia stabilizer, stirring clockwise, and using plastic instead of iron',
      'Diluting from 5% liquid bleach instead of 3% hydrogen peroxide'
    ],
    ans: 1,
    expl: 'Sodium hypochlorite decomposes rapidly into salt and oxygen when exposed to UV light, heat, evaporation, or organic soil; solutions must be mixed fresh every 24 hours in clean, covered, opaque non-metallic containers stored in the shade.',
    ev: 'E-24'
  },
  {
    id: 'q596',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Where and how must Oral Rehydration Solution (ORS) and drinking water be prepared and dispensed inside a Cholera Treatment Center?',
    opts: [
      'In open wide-mouthed buckets beside the patient latrines where families scoop ORS with shared cups',
      'In a segregated Clean Zone using potable chlorinated water (0.5–1.0 mg/L free residual chlorine for drinking water; safe boiled/treated water for ORS), dispensed from covered narrow-necked/spigot containers and prepared fresh daily',
      'Using raw river water mixed directly with 0.2% environmental mop chlorine',
      'Stored unrefrigerated for 7 days in uncovered aluminum pots beneath patient cots'
    ],
    ans: 1,
    expl: 'Contaminated ORS stations can turn treatment centers into amplifiers; ORS must be mixed in a clean kitchen/prep zone with safe water and dispensed through hands-free spigots (never dipped with hands/cups) within 12–24 hours.',
    ev: 'E-58'
  },
  {
    id: 'q597',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a hospital dietary audit, a probe thermometer shows chilled tuna salad sandwiches held at 13 C (55 F) and hot beef stew on a broken ward food trolley held at 44 C (111 F) for the past 3.5 hours. How do these readings compare against safe hospital food holding limits?',
    opts: [
      'Both items are within safe limits because hospital food only spoils below 0 C or above 80 C',
      'Only the chilled sandwiches are unsafe; hot food is safe anywhere above 37 C',
      'Both violate the hospital food safety rule (cold food <=5 C [41 F]; hot food >=60 C [140 F]), sitting inside the bacterial temperature danger zone long enough to require discarding and trolley repair',
      'Reheating the tuna salad to 50 C makes both items safe for neutropenic patients'
    ],
    ans: 2,
    expl: 'Pathogens such as Staphylococcus aureus (heat-stable enterotoxin), Bacillus cereus, Clostridium perfringens, and Salmonella multiply rapidly between 5 C and 60 C; cold foods must stay <=5 C (41 F) and hot foods >=60 C (140 F).',
    ev: 'E-73'
  },
  {
    id: 'q598',
    mod: 'm18',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital kitchen line cook arrives for the 06:00 breakfast shift reporting three episodes of watery diarrhea and low-grade nausea overnight, insisting he will wear double vinyl gloves while plating patient trays. What is the mandatory occupational health action?',
    opts: [
      'Allow him to plate cold salads and fruit as long as he wears double gloves and a hairnet',
      'Reassign him to wash clean patient dishes and prepare infant formula bottles',
      'Give him two loperamide tablets and recheck his temperature at noon',
      'Exclude him immediately from all food-handling and kitchen duties until at least 48 hours after diarrhea/vomiting completely resolve (or microbiologic clearance if Salmonella Typhi, Shigella, EHEC, or Hepatitis A is identified)'
    ],
    ans: 3,
    expl: 'Gloves do not prevent foodborne outbreaks from symptomatic food handlers shedding norovirus, Salmonella, or Shigella; immediate work exclusion supported by non-punitive sick leave is a cornerstone of hospital food safety.',
    ev: 'E-73'
  },
  {
    id: 'q599',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Six inpatients across three medical wards develop Salmonella Enteritidis gastroenteritis within 36 hours. Kitchen inspection reveals raw chicken breasts were trimmed on the same cutting board used 15 minutes later (after a quick cold-water rinse) to slice watermelon for patient trays. Which controls prevent recurrence?',
    opts: [
      'Dedicated color-coded cutting boards/knives separating raw meats from ready-to-eat produce, thorough detergent washing + thermal (>=82 C final rinse) or chemical sanitization, and cooking poultry to >=74 C internal temperature',
      'Soaking raw chicken breasts in 0.5% chlorine bleach before cooking',
      'Serving only unwashed whole melons directly on patient beds',
      'Wiping raw-poultry cutting boards with dry cloth dish towels used all day'
    ],
    ans: 0,
    expl: 'Cross-contamination from raw poultry to ready-to-eat foods bypasses cooking kill steps; strict physical/color-coded separation, validated dishwasher/chemical sanitization, and internal cooking temperatures prevent hospital foodborne Salmonella and Campylobacter outbreaks.',
    ev: 'E-73'
  },
  {
    id: 'q600',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the maximum allowable room-temperature bedside hang time between (A) a sterile, closed ready-to-hang (RTH) enteral nutrition container spiked via aseptic non-touch technique and (B) an open enteral bag filled with reconstituted powdered or decanted liquid formula.',
    opts: [
      'Closed RTH system: 7 days; Open reconstituted/decanted system: 48 hours',
      'Closed RTH system: 4 hours; Open reconstituted/decanted system: 24 hours',
      'Closed RTH system: 24–48 hours per manufacturer IFU; Open reconstituted/decanted system: <=4 hours maximum (<=4 h for neonates/immunocompromised)',
      'Both systems may hang continuously for 96 hours if the IV pole is wiped daily'
    ],
    ans: 2,
    expl: 'Closed ready-to-hang sterile enteral containers spiked with ANTT maintain sterility for 24–48 hours per IFU, whereas open decanted or reconstituted powdered feeds are non-sterile and easily contaminated during mixing, limiting hang time to <=4 hours (max 8 h only in select adult low-risk policies; <=4 h strict benchmark).',
    ev: 'E-73'
  },
  {
    id: 'q601',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What dual patient-safety hazard do ISO 80369-3 (ENFit) enteral connectors plus Aseptic Non-Touch Technique (ANTT) address during enteral tube feeding?',
    opts: [
      'Preventing lethal wrong-route enteral-to-intravenous tubing misconnections while preventing touch contamination of the sterile spike/connector hub—provided ENFit moat threads are also kept clean of formula residue',
      'Allowing clinicians to infuse enteral nutrition safely into central venous catheters',
      'Eliminating the need to check nasogastric tube placement before feeding',
      'Sterilizing non-sterile tap water automatically as it passes through the purple syringe'
    ],
    ans: 0,
    expl: 'ENFit connectors are physically incompatible with Luer IV hubs (eliminating fatal enteral-into-IV infusions), while ANTT protects Key Parts (spike and port) from hand-borne Klebsiella/Enterobacter contamination; ENFit female/male moat threads also require scheduled cleaning to prevent bacterial buildup.',
    ev: 'E-73'
  },
  {
    id: 'q602',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At shift change, a nurse notices 80 mL of enteral formula remaining in an open top-fill kangaroo feeding bag that has been hanging for 4 hours. To save supplies, she pours 300 mL of fresh formula directly on top of the residual volume ("topping off"). Why is this dangerous?',
    opts: [
      'Mixing cold fresh formula with warm formula precipitates insoluble calcium stones in 60 seconds',
      'Residual warm formula acts as a logarithmic starter inoculum—rapidly multiplying Enterobacterales, Pseudomonas, or Bacillus cereus to >10^6 CFU/mL across the entire new batch and causing enteral sepsis or severe diarrhea',
      'Fresh formula neutralizes gastric hydrochloric acid permanently',
      'Open bags burst whenever refilled more than once'
    ],
    ans: 1,
    expl: '"Topping off" an open hanging enteral bag carries over exponentially dividing bacteria from the warm residual pool into the fresh feed; empty/discard the old bag and administration set at the 4-hour/scheduled limit before hanging a fresh container.',
    ev: 'E-73'
  },
  {
    id: 'q603',
    mod: 'm18',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A district pediatric ward has no sterile ready-to-feed liquid infant formula in stock and must reconstitute commercial powdered infant formula (PIF) for a 3-week-old neonate. According to WHO 2007 and CDC Cronobacter guidance, at what water temperature must the powder be reconstituted?',
    opts: [
      'Unheated bottled mineral water at 20 C so vitamins do not warm up',
      'Lukewarm tap water at 40 C tested on the nurse’s inner wrist before adding powder',
      'Safe potable water boiled first and cooled for no more than 30 minutes so it remains >=70 C (158 F) at the moment powder is mixed, followed by rapid cooling to body temperature before feeding',
      'Ice-cold sterile saline at 4 C shaken for 5 minutes'
    ],
    ans: 2,
    expl: 'Commercial powdered infant formula is NOT a sterile product and may harbor intrinsic Cronobacter sakazakii or Salmonella; reconstituting with water >=70 C kills vegetative Cronobacter cells, after which the bottle must be rapidly cooled under cold running/ice water and tested before feeding.',
    ev: 'E-73'
  },
  {
    id: 'q604',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two preterm infants in a neonatal step-down nursery develop fatal necrotizing enterocolitis and meningitis with brain abscesses; blood and CSF cultures grow Cronobacter sakazakii, matched by WGS to an opened tin of powdered infant formula mixed with 45 C warm water and left on a bedside table for 6 hours. Which two errors interacted here?',
    opts: [
      'Failure to add honey to the formula and failure to microwave the plastic nipple',
      'Using non-sterile powdered formula in high-risk preterm neonates with 45 C water (too cool to kill Cronobacter, ideal to stimulate growth) PLUS prolonged warm room-temperature holding (>2 hours before feeding / >4 hours hang)',
      'Boiling the water too long before cooling to 72 C and refrigerating at 3 C',
      'Using glass baby bottles instead of polycarbonate bottles'
    ],
    ans: 1,
    expl: 'High-risk infants (<2 months, preterm, low birthweight, immunocompromised) should receive sterile liquid formula or fortified human milk; when PIF is unavoidable, mixing at 45 C fails to kill Cronobacter (which requires >=70 C) and holding at room temperature allows rapid lethal multiplication.',
    ev: 'E-73'
  },
  {
    id: 'q605',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When mother’s own expressed breast milk is unavailable or insufficient for a 1,150 g preterm infant in the NICU, what are the safest IPC-compliant nutritional choices?',
    opts: [
      'Pasteurized donor human milk from an accredited milk bank or commercial sterile ready-to-feed liquid preterm formula',
      'Unpasteurized breast milk shared informally by another mother in the waiting room',
      'Standard powdered infant formula scooped at the bedside using tap water',
      'Fresh unpasteurized goat milk diluted 1:1 with 5% dextrose'
    ],
    ans: 0,
    expl: 'Pasteurized donor human milk (Holder pasteurization at 62.5 C for 30 min with microbiological screening) or sterile ready-to-feed liquid formula eliminates intrinsic Cronobacter and unscreened viral transmission risks.',
    ev: 'E-73'
  },
  {
    id: 'q606',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In a dedicated hospital formula preparation room, a batch of reconstituted infant feeds is prepared using >=70 C water for feedings later that night, rapidly chilled in an ice-water bath, and placed in a monitored refrigerator. What are the maximum refrigerator storage limit and maximum bedside continuous syringe-pump hang time?',
    opts: [
      'Refrigerate at <=12 C for up to 7 days; continuous pump hang time up to 24 hours',
      'Refrigerate at <=4–5 C for no more than 24 hours (discarding any unused portion at 24 h); bedside continuous hang time <=4 hours (discarding leftover feed in bottle after 2 hours of oral feeding)',
      'Freeze at -20 C for 6 months and thaw in a warm tap-water sink for 8 hours',
      'Store on an open countertop at 25 C for 12 hours before hanging for 12 hours'
    ],
    ans: 1,
    expl: 'WHO/CDC guidelines limit refrigerated storage of advance-prepared reconstituted formula at <=4–5 C to strictly <=24 hours, oral bottle feeds at room temperature to <=2 hours, and continuous enteral syringe/bag infusions of non-sterile/human-milk feeds to <=4 hours.',
    ev: 'E-73'
  },
  {
    id: 'q607',
    mod: 'm18',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A caregiver requests hospital-prepared blenderized tube feedings (pureed cooked meats and vegetables) for a gastrostomy-fed child. Where do hospital outbreaks from blenderized feeds originate, and how are they prevented?',
    opts: [
      'Blenderized feeds are intrinsically sterile and can hang for 48 hours at 30 C',
      'Biofilm trapped under uncleaned rubber blender blade gaskets and ward-sink preparation, plus prolonged warm hang times; require preparation in a sanitized central nutrition area with disassembled/heat-sanitized blenders, rapid chilling <=5 C, and strict <=2-hour bedside hang limits',
      'Adding 500 ppm sodium hypochlorite directly into the pureed vegetables',
      'Passing blenderized puree through a 0.22-micron intravenous filter'
    ],
    ans: 1,
    expl: 'Domestic/ward blenders retain heavy Klebsiella, Pseudomonas, and Listeria biofilms beneath blade o-rings unless fully disassembled, washed, and thermally/chemically sanitized in a controlled formula kitchen, with short (<=2 h) administration times.',
    ev: 'E-73'
  },
  {
    id: 'q608',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 2-year-old diapered toddler and an incontinent 19-year-old neurology patient are admitted to separate rooms on the same day with acute icteric Hepatitis A (IgM anti-HAV positive). Per CDC Appendix A, how long are Contact Precautions required for each patient?',
    opts: [
      'Standard Precautions only for both patients because Hepatitis A is exclusively bloodborne',
      '24 hours after jaundice appears for both patients',
      'Duration of hospitalization for the diapered child <3 years old, and 1 week after onset of symptoms/jaundice for the incontinent patient >14 years old (2 weeks if ages 3–14 years)',
      'Until serum ALT normalizes completely—typically 6 months—for both patients'
    ],
    ans: 2,
    expl: 'Peak fecal HAV shedding precedes jaundice, but young children (<3 years) shed virus in stool far longer than older children/adults; CDC Appendix A mandates Contact Precautions in diapered/incontinent HAV patients for the entire stay (<3 yr), 2 weeks post-onset (3–14 yr), and 1 week post-onset (>14 yr).',
    ev: 'E-68'
  },
  {
    id: 'q609',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An infant ward experiences a cluster of healthcare-associated Rotavirus gastroenteritis. Staff routinely use alcohol-free benzalkonium hand wipes after changing diapers on a shared padded vinyl changing table. Why did transmission continue?',
    opts: [
      'Rotavirus spreads solely via Anopheles mosquitoes inside pediatric wards',
      'Non-enveloped Rotavirus sheds at >10^10 particles/g of stool, survives days on diaper-changing mats, and resists benzalkonium wipes; prevent transmission via Contact Precautions for duration of illness, dedicated or virucidally disinfected changing surfaces, and soap+water / high-alcohol virucidal hand hygiene',
      'Oral rotavirus vaccine converts wildtype rotavirus into airborne measles',
      'Rotavirus requires negative-pressure AIIR isolation with PAPR hoods'
    ],
    ans: 1,
    expl: 'Rotavirus is a hardy non-enveloped dsRNA virus requiring Contact Precautions throughout acute diarrhea, thorough soap-and-water handwashing (plus >=60%–80% alcohol/virucidal rub), and validated virucidal/chlorine disinfection of diaper scales and changing pads after every use.',
    ev: 'E-12'
  },
  {
    id: 'q610',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An orthopedic ward records a 3-fold surge in hospital-onset Clostridioides difficile infection despite 92% EVS sporicidal cleaning scores. Pharmacy review shows routine post-op oral clindamycin and ciprofloxacin prescribed for 7 days after minor debridements. Which partner intervention is highest yield?',
    opts: [
      'Double the bleach concentration on ward hallways from 5,000 ppm to 25,000 ppm',
      'Administer prophylactic oral vancomycin to every patient admitted to the hospital',
      'Implement targeted Antimicrobial Stewardship restricting high-CDI-risk agents (clindamycin, fluoroquinolones, 3rd/4th-gen cephalosporins, carbapenems) and shortening surgical prophylaxis to <=24 hours / pre-incision only',
      'Screen orthopedic surgeons’ shoes daily for C. difficile spores'
    ],
    ans: 2,
    expl: 'Clinical CDI requires both spore acquisition AND antibiotic disruption of protective colonic microbiota; restricting clindamycin, fluoroquinolones, and broad cephalosporins consistently cuts ward CDI incidence by 50% or more alongside sporicidal IPC.',
    ev: 'E-62'
  },
  {
    id: 'q611',
    mod: 'm18',
    tracks: ['clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In the ward dirty utility (sluice) room, a nursing assistant empties a bedpan from an incontinent patient with Shiga toxin-producing E. coli O157:H7 and blasts the soiled bedpan with a high-pressure manual water spray hose over an open sink before wiping it. What hazard does this create, and what is the preferred method?',
    opts: [
      'High-pressure spraying generates infectious fecal aerosols and splashes across staff faces and clean counters; place the covered soiled bedpan directly into a closed thermal washer-disinfector (e.g., >=80 C x 1 min / A0 >= 60) or use disposable macerator liners with full splash PPE',
      'Cold water spray converts E. coli O157:H7 into botulinum neurotoxin',
      'High-pressure spraying is the gold-standard CDC sterilization method for reusable bedpans',
      'Reusable bedpans must be soaked in 2.4% glutaraldehyde in patient hallways'
    ],
    ans: 0,
    expl: 'Manual high-pressure spraying of soiled bedpans in open sluice sinks is a notorious aerosol/splash source for enteric pathogens, CPE, and C. difficile; closed automated bedpan washer-disinfectors (or maceratable single-use pulp pans) eliminate manual rinsing.',
    ev: 'E-22'
  },
  {
    id: 'q612',
    mod: 'm18',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an outbreak of Salmonella enterica serovar Typhi on a medical ward in an area with intermittent municipal water pressure, potable tap tests show 0.0 mg/L free residual chlorine and positive thermotolerant coliforms. What immediate IPC-WASH action is required?',
    opts: [
      'Advise patients to brush teeth and swallow medications with untreated ward tap water as long as it looks clear',
      'Halt drinking/ice/oral-care use of untreated tap water, provide safe chlorinated (0.2–0.5 mg/L residual) or boiled/filtered drinking water, inspect backflow/storage-tank contamination, and maintain enteric precautions for incontinent patients',
      'Add quaternary ammonium floor cleaner to the rooftop drinking-water tank',
      'Switch all typhoid patients to Airborne Precautions only'
    ],
    ans: 1,
    expl: 'Zero free chlorine residual with positive fecal coliforms in hospital tap water poses immediate hospital-wide typhoid/cholera/dysentery risk; safe point-of-use/chlorinated potable water and tank/backflow remediation under WASH FIT standards are urgent.',
    ev: 'E-36'
  },
  {
    id: 'q613',
    mod: 'm18',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An outbreak of Stenotrophomonas and Enterococcus colonization in an oncology unit is traced to a pantry chest-style ice bin where staff and visitors scoop ice using patient water pitchers or bare hands, leaving the plastic scoop buried inside the ice. What is the CDC environmental control standard for hospital ice?',
    opts: [
      'Use automated, hands-free gravity-dispensing ice machines (never open hand-scooped chest bins in patient areas), never touch the dispensing chute with cups, and follow a scheduled internal cleaning/descaling/disinfection maintenance log',
      'Pour 100 mL of 5% bleach into the open ice bin every morning before patients scoop ice',
      'Keep the metal ice scoop submerged at the bottom of the ice chest so cold temperatures sterilize the handle',
      'Allow nurses to store patient blood gas syringes inside the dietary ice bin'
    ],
    ans: 0,
    expl: 'Freezing preserves rather than kills pathogens; CDC environmental infection control guidelines recommend automated dispensing ice machines over open chest bins, keeping specimens/medications strictly out of dietary ice, and scheduled internal sanitization.',
    ev: 'E-38'
  },
  {
    id: 'q614',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An unimmunized 4-year-old child is admitted with acute asymmetric flaccid paralysis following a febrile diarrheal prodrome, raising clinical suspicion for acute Poliomyelitis. Which isolation category is specified in CDC Appendix A?',
    opts: [
      'Standard Precautions only once fever subsides',
      'Airborne Precautions in a +2.5 Pa positive-pressure Protective Environment',
      'Contact Precautions for the duration of hospitalization (plus public-health reporting, staff polio immunity verification, and safe biosafety handling of stool specimens)',
      'Droplet Precautions discontinued after 24 hours of intravenous acyclovir'
    ],
    ans: 2,
    expl: 'Poliovirus sheds heavily in feces for weeks and spreads via the fecal-oral/contact route; CDC Appendix A specifies Contact Precautions for acute poliomyelitis alongside immediate public health notification and verified IPV immunity among caring staff.',
    ev: 'E-68'
  },
  {
    id: 'q615',
    mod: 'm18',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a winter surge of acute ward gastroenteritis, Bed Control asks to cohort Patient X (confirmed toxin-positive Clostridioides difficile) with Patient Y (confirmed Norovirus GII) in one shared bathroom room because "both require Contact Precautions and bleach cleaning." Why must IPC refuse?',
    opts: [
      'Norovirus and C. difficile neutralize each other in shared toilets, invalidating lab tests',
      'Patients with different infectious etiologies must NEVER be cohorted together—doing so exposes the C. difficile patient to acute norovirus superinfection and the norovirus patient to toxigenic C. difficile spores',
      'Norovirus rooms must be cleaned exclusively with quaternary ammonium, which explodes on contact with bleach',
      'C. difficile patients require positive-pressure HEPA air while norovirus requires negative pressure'
    ],
    ans: 1,
    expl: 'Cohorting is strictly pathogen-specific: sharing a room and toilet between a C. difficile patient and a norovirus patient guarantees cross-infection with a second debilitating enteric pathogen.',
    ev: 'E-12'
  },

  /* ============================== MODULE m19 (q616–q653) ============================== */
  {
    id: 'q616',
    mod: 'm19',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU admits a ventilated patient colonized with Candida auris. During daily cleaning, an EVS technician prepares to wipe the bedrails and infusion pumps with a quaternary ammonium-only (benzalkonium/didecyldimethylammonium) disinfectant wipe. Why must the IPC lead intervene immediately?',
    opts: [
      'Quaternary ammonium compounds cause Candida auris to sporulate into airborne conidia',
      'Standard quaternary ammonium compounds alone lack reliable fungicidal efficacy against Candida auris; an EPA List P disinfectant (or EPA List K C. difficile sporicidal agent) must be used',
      'Candida auris surfaces should only be cleaned with warm tap water and neutral dish detergent',
      'Quaternary ammonium wipes permanently melt polyurethane central venous catheters from across the room'
    ],
    ans: 1,
    expl: 'CDC C. auris guidance warns that routine hospital quaternary ammonium disinfectants fail against C. auris biofilms and dried surface cells, allowing unit outbreaks to persist; facilities must use EPA List P (or List K sporicidal) disinfectants.',
    ev: 'E-44'
  },
  {
    id: 'q617',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'After identifying an index case of Candida auris candidemia in a surgical step-down unit, the IPC team conducts point-prevalence colonization screening of unit contacts. Which anatomical swabbing site yields the highest sensitivity for C. auris carriage?',
    opts: [
      'A composite swab of bilateral axillae and groin creases',
      'A single dry swab of the posterior pharyngeal tonsils only',
      'A midstream clean-catch urine specimen collected after chlorhexidine perineal washing',
      'A venous blood sample tested for serum beta-D-glucan'
    ],
    ans: 0,
    expl: 'Candida auris preferentially colonizes warm, moist apocrine/intertriginous skin folds; CDC specifies a single composite swab rubbed across both axillae and both groin creases as the highest-yield colonization screen.',
    ev: 'E-44'
  },
  {
    id: 'q618',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient colonized with Candida auris has been in single-room Contact Precautions for 3 weeks. A ward physician sends a repeat axilla/groin swab that returns negative and asks to remove Contact Precautions. What does CDC guidance recommend?',
    opts: [
      'Discontinue Contact Precautions immediately after any single negative screening swab',
      'Switch to Droplet Precautions for 48 hours and then move the patient into a 4-bed oncology room',
      'Administer 14 days of intravenous micafungin to decolonize the patient’s skin before removing isolation',
      'Maintain Contact Precautions for the entire duration of the inpatient stay and do NOT routinely re-screen to discontinue isolation, as C. auris colonization fluctuates above and below detection thresholds for months'
    ],
    ans: 3,
    expl: 'Patients colonized with C. auris frequently alternate between negative and positive skin swabs while remaining colonized long-term; CDC advises against routine reassessment swabs to clear acute-care isolation and recommends maintaining Contact Precautions throughout the stay.',
    ev: 'E-44'
  },
  {
    id: 'q619',
    mod: 'm19',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In a landmark neurosciences ICU outbreak of Candida auris, environmental and epidemiologic investigation achieved outbreak termination only after removing which shared bedside clinical item?',
    opts: [
      'Ceiling-mounted recessed LED light panels',
      'Single-use sterile urinary Foley catheter kits',
      'Reusable multi-patient axillary skin-temperature probes that were passed from bed to bed without List P disinfection',
      'Sealed unopened glass ampoules of 0.9% sodium chloride inside the clean med room'
    ],
    ans: 2,
    expl: 'Shared reusable axillary temperature probes, blood-pressure cuffs, glucometers, and ultrasound machines directly contact the exact skin sites (axilla/arms) heavily colonized by C. auris and are notorious outbreak vectors.',
    ev: 'E-44'
  },
  {
    id: 'q620',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital using an un-updated phenotypic yeast biochemical card reports Candida haemulonii from two ICU patients’ central-line blood cultures that failed fluconazole therapy. Why should the IPC lead immediately suspect Candida auris?',
    opts: [
      'Legacy biochemical identification panels frequently misidentify Candida auris as Candida haemulonii, Candida duobushaemulonii, or Rhodotorula glutinis unless MALDI-TOF MS (with updated database) or DNA sequencing/PCR is used',
      'Candida haemulonii spontaneously mutates into Candida auris when exposed to room light',
      'Fluconazole is uniformly 100% bactericidal against true Candida auris isolates',
      'Only moulds such as Aspergillus grow from central-line blood cultures'
    ],
    ans: 0,
    expl: 'Traditional phenotypic yeast strips often misidentify C. auris as C. haemulonii or related species; unexplained multidrug-resistant non-albicans yeasts warrant confirmation via updated MALDI-TOF or molecular assay plus pre-emptive Contact isolation.',
    ev: 'E-44'
  },
  {
    id: 'q621',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which domestic inpatient transfer profile carries the highest epidemiologic prevalence of silent Candida auris and CP-CRE co-colonization warranting admission screening and pre-emptive Contact Precautions?',
    opts: [
      'An otherwise healthy 19-year-old college athlete admitted from home with an ankle fracture',
      'A 28-year-old primigravida admitted from a community midwifery clinic in spontaneous term labor',
      'A chronically tracheostomized, ventilator-dependent patient with a gastrostomy tube and central line transferred from a ventilator-capable skilled nursing facility (vSNF) or long-term acute care hospital (LTACH)',
      'A 52-year-old accountant admitted directly from an outpatient dermatology office after mole excision'
    ],
    ans: 2,
    expl: 'Ventilator-capable SNFs (vSNFs) and LTACHs represent major amplifying reservoirs for both C. auris and CP-CRE due to prolonged invasive devices, broad antibiotic exposure, and long lengths of stay.',
    ev: 'E-44'
  },
  {
    id: 'q622',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 31-year-old patient presents to the Emergency Department with fever, inguinal lymphadenopathy, and deep-seated umbilicated vesiculopustular lesions; lesion swab PCR is ordered for Mpox (Monkeypox virus). Which room placement and PPE ensemble are required per CDC/WHO guidance?',
    opts: [
      'Open hallway stretcher with surgical mask only',
      'Positive-pressure (+2.5 Pa) transplant room with vinyl gloves only',
      'Single-patient room (with door closed; AIIR reserved if endotracheal intubation/AGPs are performed) plus gown, gloves, eye protection, and a fit-tested NIOSH-approved N95 (or higher) particulate respirator',
      'Pressurized BSL-4 moon suit with umbilical air hose for routine vital signs'
    ],
    ans: 2,
    expl: 'CDC Mpox healthcare guidance specifies a single-patient room (AIIR required for AGPs such as intubation/extubation) and full PPE comprising gown, gloves, eye protection, and a NIOSH-approved N95 or higher respirator.',
    ev: 'E-45'
  },
  {
    id: 'q623',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient with severe disseminated Mpox completes 14 days of oral tecovirimat, has been afebrile for 6 days, and notes that most facial crusts have dried, though three thick scabs remain adherent on his forearms and shins. Can Mpox isolation precautions be discontinued?',
    opts: [
      'Yes—isolation ends automatically after 10 days of antiviral therapy',
      'Yes—isolation ends 48 hours after defervescence regardless of skin lesions',
      'Yes—if covered with long cotton sleeves, remaining forearm scabs are non-infectious',
      'No—isolation must continue until ALL lesions have crusted, every scab has separated/fallen off, and a fresh layer of intact skin has formed underneath'
    ],
    ans: 3,
    expl: 'Mpox scabs/crusts contain high concentrations of viable orthopoxvirus; precautions remain strictly mandatory until all scabs detach and fresh intact epidermis forms across every lesion site.',
    ev: 'E-45'
  },
  {
    id: 'q624',
    mod: 'm19',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Documented occupational Mpox infections among healthcare and environmental services workers occurred when staff stripped bedsheets from Mpox rooms without respiratory/contact PPE. What specific linen and cleaning rule prevents this exposure?',
    opts: [
      'Gently roll soiled Mpox linens inward at the bedside without shaking, flapping, or hugging them against clothing, bag leak-resistant inside the room, avoid dry sweeping/non-HEPA vacuuming, and wet-disinfect surfaces using an EPA List Q product',
      'Shake all bedsheets vigorously over the laundry hamper to dislodge dried scabs onto the floor first, then sweep with a straw broom',
      'Incinerate the entire hospital mattress frame after every outpatient Mpox visit',
      'Rinse Mpox bedsheets in the patient’s bathroom handwashing sink before hanging them in the hallway'
    ],
    ans: 0,
    expl: 'Agitating or shaking soiled Mpox bedding or dry-sweeping floors suspends infectious dried lesion crusts and respiratory particles into the breathing zone; gentle inward rolling into containment bags plus wet wiping with an EPA List Q disinfectant prevents aerosolization.',
    ev: 'E-45'
  },
  {
    id: 'q625',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A clinician prepares to collect diagnostic swabs from a tense Mpox pustule and reaches for a #11 scalpel blade and a 25-gauge hypodermic needle to unroof the lesion first. Why does CDC explicitly warn against using sharps to unroof Mpox lesions?',
    opts: [
      'Stainless steel inactivates orthopoxvirus DNA polymerase during PCR amplification',
      'Needlestick and scalpel injuries during lesion unroofing have directly caused percutaneous occupational Mpox infections at the puncture site; vigorous swabbing of intact or spontaneously open lesions with two sterile synthetic swabs suffices without sharps',
      'Scalpel unroofing triggers fulminant disseminated intravascular coagulation in Mpox',
      'Orthopoxviruses reside exclusively in arterial blood rather than skin lesions'
    ],
    ans: 1,
    expl: 'Multiple healthcare workers contracted painful percutaneous Mpox lesions with systemic illness from sharps injuries while unroofing pustules; CDC instructs clinicians NEVER to use needles or scalpels to unroof Mpox lesions, as firm rubbing with synthetic swabs collects ample viral DNA.',
    ev: 'E-45'
  },
  {
    id: 'q626',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'For direct bedside care of a patient with confirmed Ebola or Marburg virus disease (wet-phase vomiting, diarrhea, and hemorrhage), what gown/coverall liquid-barrier test specification is required?',
    opts: [
      'ANSI/AAMI PB70 Level 1 spunbond polypropylene gown tested only by AATCC 42 water spray',
      'Washed reusable cotton surgical scrub gown without fluid barrier testing',
      'ANSI/AAMI PB70 Level 2 isolation gown rated to 20 cm hydrostatic water column only',
      'ANSI/AAMI PB70 Level 4 fluid-impermeable gown or coverall certified against synthetic blood (ASTM F1670) and viral penetration using Phi-X174 bacteriophage at 2 psi (ASTM F1671), paired with waterproof apron and boot covers'
    ],
    ans: 3,
    expl: 'Filoviruses carry extreme lethality from microscopic blood/body-fluid contact; CDC/WHO require fluid-impermeable garments passing ASTM F1670 and ASTM F1671 viral penetration testing (ANSI/AAMI PB70 Level 4) leaving zero exposed skin.',
    ev: 'E-45'
  },
  {
    id: 'q627',
    mod: 'm19',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the exact operational mandate of the "Trained Observer" during Viral Hemorrhagic Fever (Ebola/Marburg) PPE donning and doffing?',
    opts: [
      'Enter the patient’s isolation room alongside the nurse to hold IV bags and restrain confused patients',
      'Remain in the designated observer zone wearing protective PPE per protocol, read a written donning/doffing checklist aloud step-by-step, visually inspect PPE integrity, and guide unidirectional self-contamination-free removal without entering the hot patient room',
      'Observe up to six staff members doffing simultaneously from a remote CCTV screen without audio communication',
      'Sign a blanket weekly attestation sheet at the nurses’ station without watching individual doffing events'
    ],
    ans: 1,
    expl: 'Doffing blood-contaminated VHF PPE is the highest-risk moment for self-contamination; a dedicated Trained Observer who has NOT entered the patient room guides one worker at a time aloud using a written checklist in a strict unidirectional Cold -> Warm -> Hot layout.',
    ev: 'E-45'
  },
  {
    id: 'q628',
    mod: 'm19',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During unidirectional VHF PPE doffing under Trained Observer guidance, how are the double extended-cuff nitrile gloves managed across the removal sequence?',
    opts: [
      'Both pairs of gloves are pulled off together as the very first step so bare hands can untie the apron, hood, and respirator straps cleanly',
      'Gloved hands are disinfected (with ABHR or 0.5% chlorine per protocol) BEFORE starting doffing and AFTER EVERY individual PPE removal step—keeping clean inner gloves on while removing gown/hood/shield before final respirator removal with clean gloves',
      'Outer gloves are snapped off forcefully toward the observer to test elastic recoil',
      'Inner gloves are kept on and reused across three consecutive shifts without changing'
    ],
    ans: 1,
    expl: 'Step-by-step glove disinfection between every single item removed (apron -> disinfect -> boot covers -> disinfect -> outer gloves -> inspect & disinfect inner gloves -> shield/hood -> disinfect -> coverall/gown -> disinfect) prevents transferring filovirus onto inner layers or skin.',
    ev: 'E-45'
  },
  {
    id: 'q629',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While guiding VHF PPE doffing, the Trained Observer sees a tear in the clinician’s outer glove and a smear of dark emesis on the inner nitrile glove wrist. What should the Observer instruct immediately?',
    opts: [
      'Continue normal rapid doffing and shower at home at the end of the 12-hour shift',
      'Pause immediately, apply approved disinfectant/wipe to the gross contamination on the glove before proceeding carefully through controlled doffing, immediately wash any potentially exposed skin thoroughly with soap and water, and notify Occupational Health urgently for exposure risk assessment',
      'Rip off the face shield and N95 first so the clinician can inspect their own wrist closely',
      'Walk back into the clean breakroom wearing the torn PPE to fetch fresh gloves'
    ],
    ans: 1,
    expl: 'If gross contamination or a PPE breach is spotted during VHF doffing, the Observer halts the sequence to disinfect the contaminated area immediately, guides controlled completion of doffing without spreading fluid, initiates immediate skin washing/mucosal irrigation, and triggers urgent Occupational Health evaluation.',
    ev: 'E-45'
  },
  {
    id: 'q630',
    mod: 'm19',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient in an Ebola Treatment Unit has a 150 mL hemorrhagic diarrheal spill on the concrete floor. What spill-decontamination and waste-disposal protocol applies?',
    opts: [
      'Mop directly with reusable cotton string mops dipped in 0.05% chlorine and wring out by hand',
      'Wearing full VHF PPE, cover the spill gently with absorbent paper towels/pads to prevent splash, pour 0.5% (5,000 ppm) chlorine over the spill and let sit >=10–15 minutes, place waste into leak-proof double infectious/Cat A containers for on-site autoclaving/incineration, then clean and re-apply 0.5% chlorine',
      'Flush the bloody diarrhea down an unchlorinated open storm gutter using a high-pressure fire hose',
      'Sprinkle dry talcum powder on the blood and sweep it into a general black waste bag'
    ],
    ans: 1,
    expl: 'Filovirus blood/body-fluid spills require full VHF PPE, splash-free bulk absorption, 0.5% (5,000 ppm) sodium hypochlorite with prolonged wet contact time, detergent cleaning, repeat disinfection, and strict Category A (UN 2814) / on-site autoclaving or high-temperature incineration of all waste.',
    ev: 'E-45'
  },
  {
    id: 'q631',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult traveler arrives at ED triage 9 days after returning from a district with an active Marburg virus outbreak, reporting 39.2 C fever, severe headache, abdominal pain, and loose stools. What is the immediate sequence under CDC’s "Identify, Isolate, Inform" framework?',
    opts: [
      'Draw six routine purple- and red-top blood tubes in the crowded triage booth and send them through the pneumatic tube system to the core automated chemistry lab',
      'Immediately isolate the patient in a private room with dedicated bathroom/commode and closed door, restrict entry to essential trained staff in appropriate VHF PPE, avoid aerosol/routine open-line lab runs, and immediately inform Hospital IPC and Public Health authorities',
      'Send the patient home on oral paracetamol with instructions to return if frank hematemesis develops',
      'Perform emergent diagnostic flexible upper endoscopy in the outpatient GI suite first'
    ],
    ans: 1,
    expl: 'Early VHF mimics malaria, typhoid, or gastroenteritis; immediate single-room isolation at triage ("Identify, Isolate, Inform"), strict PPE before blood/fluid contact, banning pneumatic-tube/open automated lab runs without biosafety containment, and urgent public health notification protect the entire hospital.',
    ev: 'E-45'
  },
  {
    id: 'q632',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do Lassa fever and Crimean-Congo Hemorrhagic Fever (CCHF) recurrently cause devastating nosocomial clusters on obstetric and surgical wards in endemic regions prior to diagnosis?',
    opts: [
      'Both viruses replicate inside unopened bags of sterile Ringer’s lactate',
      'High viral loads in maternal blood, amniotic fluid, placenta, and surgical hemorrhage infect unmasked/ungloved staff during emergency cesarean deliveries, manual evacuations, or percutaneous sharps injuries when Standard and VHF precautions are bypassed',
      'Both viruses spread exclusively via hospital cafeteria cooked rice',
      'Surgical headlamps activate latent CCHF proviruses in healthcare workers’ retinas'
    ],
    ans: 1,
    expl: 'Obstetric emergencies (fetal loss/hemorrhage in Lassa fever) and acute surgical bleeding (CCHF) expose staff to massive blood/amniotic viral loads when Standard Precautions fail or febrile hemorrhagic epidemiology is overlooked.',
    ev: 'E-45'
  },
  {
    id: 'q633',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the CDC Appendix A isolation requirements for (1) a rancher with painful inguinal lymphadenitis (bubonic plague) WITHOUT cough or chest X-ray infiltrates versus (2) a contact presenting with fever, dyspnea, and bloody sputum (pneumonic plague, Yersinia pestis).',
    opts: [
      'Airborne Precautions for 21 days for both bubonic and pneumonic plague',
      'Standard Precautions for pneumonic plague; Droplet Precautions for bubonic plague',
      'Standard Precautions for uncomplicated bubonic plague (avoiding aerosol generation if draining bubo); Droplet Precautions for pneumonic plague until 48 hours of effective antimicrobial therapy with favorable clinical response',
      'Protective Environment (+2.5 Pa) for both forms until inguinal lymph nodes shrink'
    ],
    ans: 2,
    expl: 'Per CDC Appendix A, bubonic plague without secondary pulmonary involvement requires Standard Precautions, whereas primary or secondary pneumonic plague spreads rapidly person-to-person via respiratory droplets and requires Droplet Precautions until 48 hours of effective therapy (e.g., gentamicin/streptomycin, levofloxacin, ciprofloxacin, or doxycycline).',
    ev: 'E-67'
  },
  {
    id: 'q634',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before pneumonic plague was suspected, an ED physician and respiratory therapist examined and nebulized the patient within 1 meter while wearing no masks. Once sputum Gram stain and PCR confirm Yersinia pestis, how should these exposed workers be managed?',
    opts: [
      'No action unless they develop inguinal buboes within 30 days',
      'Administer a single dose of intramuscular benzathine penicillin G',
      'Initiate oral post-exposure antimicrobial prophylaxis (e.g., doxycycline or ciprofloxacin for 7 days) plus active twice-daily fever/cough monitoring for 7 days (isolating and treating IV immediately if fever develops)',
      'Administer live-attenuated BCG vaccine intradermally within 72 hours'
    ],
    ans: 2,
    expl: 'Close (<2 m / <6 ft) unprotected face-to-face contact with a pneumonic plague patient before 48 hours of effective therapy carries high secondary pneumonic risk; 7-day oral doxycycline or fluoroquinolone PEP plus 7-day fever surveillance is life-saving (beta-lactams are NOT first-line for plague).',
    ev: 'E-67'
  },
  {
    id: 'q635',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two siblings are admitted with toxigenic Corynebacterium diphtheriae: Child A has an adherent grayish tonsillar pseudomembrane (pharyngeal diphtheria), while Child B has an indolent punched-out leg ulcer (cutaneous diphtheria). Per CDC Appendix A, what precautions and discontinuation criteria apply?',
    opts: [
      'Droplet Precautions for pharyngeal diphtheria and Contact Precautions for cutaneous diphtheria—discontinued ONLY after antimicrobial therapy is completed AND 2 consecutive cultures taken >=24 hours apart are negative',
      'Airborne Precautions for both siblings, discontinued 24 hours after starting erythromycin',
      'Standard Precautions for cutaneous diphtheria and Contact Precautions for pharyngeal diphtheria',
      'Droplet Precautions for both siblings, discontinued as soon as diphtheria antitoxin is infused'
    ],
    ans: 0,
    expl: 'CDC Appendix A distinguishes pharyngeal diphtheria (Droplet Precautions) from cutaneous diphtheria (Contact Precautions), and both require continuing precautions until antibiotics are completed AND two cultures (nasopharyngeal or lesion) collected >=24 hours apart are negative.',
    ev: 'E-67'
  },
  {
    id: 'q636',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A bioterrorism alert is triggered when a febrile patient presents with a synchronous, deep-seated, firm centrifugal pustular rash concentrated on the face and extremities—including palms and soles—suspicious for Smallpox (Variola virus). What isolation and duration are required?',
    opts: [
      'Droplet Precautions until 4 days after rash onset',
      'Airborne + Contact Precautions (negative-pressure AIIR, fit-tested N95/PAPR, gown, gloves, eye protection) maintained until ALL scabs have crusted and separated (~3–4 weeks), plus immediate public health/reference-lab notification and ring vaccination of contacts',
      'Contact Precautions only for 48 hours of intravenous acyclovir',
      'Standard Precautions once pustules are painted with povidone-iodine'
    ],
    ans: 1,
    expl: 'Smallpox spreads via both fine airborne droplet nuclei and direct/fomite contact with lesion fluid and dried crusts; CDC Appendix A mandates combined Airborne + Contact Precautions in an AIIR until every scab separates (3–4 weeks).',
    ev: 'E-67'
  },
  {
    id: 'q637',
    mod: 'm19',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A postal worker hospitalized with mediastinal widening and hemorrhagic pleural effusions is diagnosed with inhalation anthrax (Bacillus anthracis) 4 days after initial aerosol exposure (already decontaminated). Which isolation tier and hand-hygiene rule apply to routine ICU nursing care?',
    opts: [
      'Airborne Precautions in an AIIR because inhalation anthrax spreads readily from person to person via coughing',
      'Standard Precautions (adding Contact Precautions only if uncontained cutaneous lesion drainage is present), because inhalation anthrax is NOT transmitted person-to-person—paired with soap-and-water handwashing whenever Bacillus anthracis spore contamination is possible',
      'Droplet Precautions until 48 hours of intravenous ciprofloxacin monotherapy',
      'Protective Environment (+2.5 Pa) with alcohol-only handrubbing'
    ],
    ans: 1,
    expl: 'Vegetative B. anthracis inside human lung/pleural tissue does not form spores in vivo or spread person-to-person via respiration, so hospitalized inhalation anthrax patients require Standard Precautions (Contact if copious uncontained cutaneous lesion drainage), while any potential environmental spore exposure mandates soap-and-water washing and sporicidal disinfection.',
    ev: 'E-67'
  },
  {
    id: 'q638',
    mod: 'm19',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An administrative clerk opens a threatening letter in the hospital mailroom and a fine white powder spills onto her desk and hands, raising concern for aerosolizable Bacillus anthracis spores. What immediate containment sequence is correct?',
    opts: [
      'Carry the opened envelope up the elevator to the microbiology lab and blow off the desk with compressed air',
      'Do not disturb or brush the powder; cover gently if feasible, isolate the room and shut down local air-handling/fans serving the space, have exposed individuals remove outer clothing into sealed bags and wash thoroughly with soap and water, and notify hazmat/law enforcement/public health before sporicidal remediation',
      'Spray 70% ethanol mist into the room air and vacuum the desk with a household canister vacuum',
      'Mix household bleach and vinegar in an open bucket on the desk to neutralize spores'
    ],
    ans: 1,
    expl: 'Disturbing or vacuuming suspect anthrax spore powder re-aerosolizes lethal 1–5 um spores; immediate local containment, HVAC isolation, clothing containment, soap-and-water showering, and hazmat/EPA sporicidal decontamination prevent facility-wide dispersion.',
    ev: 'E-67'
  },
  {
    id: 'q639',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A dairy-farm worker with Brucella melitensis spondylodiscitis undergoes surgical spinal abscess debridement with high-speed bone irrigation in the operating room, after spending 3 days on a medical ward without draining wounds. How do CDC Appendix A precautions differ between the ward and the OR?',
    opts: [
      'Airborne Precautions on the medical ward; Standard surgical mask only in the operating room',
      'Standard Precautions on the medical ward (Contact if draining wounds), upgraded in the OR during aerosol-generating orthopedic/obstetric procedures to a fit-tested N95 (or higher) respirator, eye/face shield, fluid-resistant gown, and gloves',
      'Droplet Precautions for 5 days of azithromycin in both locations',
      'Full Ebola Level 4 PAPR moon suits for food delivery on the medical ward'
    ],
    ans: 1,
    expl: 'Brucellosis does not spread person-to-person during routine medical ward care (Standard Precautions; Contact if uncontained drainage), but surgical irrigation/sawing or obstetric delivery of infected placental tissues generates infectious Brucella aerosols requiring N95 + eye/face protection.',
    ev: 'E-67'
  },
  {
    id: 'q640',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A landscaper who ran a lawnmower over a wild rabbit carcass is hospitalized with severe pneumonic tularemia (Francisella tularensis). What inpatient isolation category is required, and what urgent warning must accompany blood and sputum specimens sent to the laboratory?',
    opts: [
      'Airborne Precautions for 14 days; no special notice needed for the microbiology lab',
      'Standard Precautions for inpatient care (human-to-human transmission is not documented), paired with an explicit URGENT biosafety alert on all specimen requisitions so laboratory staff manipulate cultures strictly under BSL-3 / Class II BSC containment',
      'Droplet Precautions for 72 hours; freeze all blood cultures at -20 C before incubation',
      'Contact Precautions for 6 months; discard all specimens without testing'
    ],
    ans: 1,
    expl: 'Even pneumonic tularemia requires only Standard Precautions at the bedside because person-to-person spread does not occur; however, F. tularensis has an infectious aerosol dose of <10 organisms on culture plates, making immediate clinical-to-laboratory notification vital to prevent lab-acquired tularemia.',
    ev: 'E-67'
  },
  {
    id: 'q641',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three family members present with symmetric descending cranial nerve palsies (diplopia, dysarthria, dysphagia) and progressive respiratory muscle weakness afebrile after eating home-canned green beans, consistent with foodborne Botulism. What isolation precautions apply?',
    opts: [
      'Airborne Precautions in negative-pressure AIIRs until equine botulinum antitoxin is infused',
      'Contact Precautions with EPA List K bleach cleaning for 14 days',
      'Droplet Precautions for 48 hours to protect ICU nurses from neurotoxin droplets',
      'Standard Precautions only—botulinum neurotoxin is not communicable from person to person'
    ],
    ans: 3,
    expl: 'Botulism (foodborne, infant, wound, or inhalational toxin) is a non-communicable intoxication requiring Standard Precautions alongside emergent airway support, antitoxin administration, and public health food-source recall.',
    ev: 'E-67'
  },
  {
    id: 'q642',
    mod: 'm19',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the September 2024 update to CDC Appendix A, an acutely febrile traveler returning from an outbreak region with encephalitis and severe respiratory distress suspected of Nipah virus infection requires which inpatient IPC precautions?',
    opts: [
      'Standard Precautions in a multi-bed neurology observation bay',
      'Droplet Precautions with a loose Level 1 procedure mask only',
      'Placement in an AIIR (single room if AIIR unavailable, reserving AIIR for AGPs) with Airborne + Contact Precautions + Eye Protection (fit-tested N95 or higher respirator, fluid-resistant gown, gloves, and goggles/face shield)',
      'Positive-pressure Protective Environment (+2.5 Pa) without respiratory PPE'
    ],
    ans: 2,
    expl: 'Nipah virus (Henipavirus, Biosafety Level 4, 40%–75% case fatality) transmits person-to-person in hospitals via respiratory secretions, saliva, and urine; CDC’s Sept 2024 Appendix A update specifies AIIR placement with N95/PAPR, eye protection, gown, and gloves.',
    ev: 'E-67'
  },
  {
    id: 'q643',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Most New World hantaviruses (such as Sin Nombre virus in North America) require only Standard Precautions in hospital care. Why did CDC’s September 2024 Appendix A update add distinct enhanced respiratory/isolation precautions specifically for Andes virus?',
    opts: [
      'Andes virus is a bacterial spirochete transmitted by hospital bedbugs',
      'Unlike other hantaviruses, Andes virus (endemic to Argentina and Chile) causes documented person-to-person nosocomial and household transmission of Hantavirus Cardiopulmonary Syndrome, warranting single-room isolation with N95 respiratory, eye, and barrier protection',
      'Andes virus survives standard steam autoclaving at 134 C like prions',
      'Andes virus causes chronic asymptomatic urinary tract colonization in long-term care'
    ],
    ans: 1,
    expl: 'Andes orthohantavirus is unique among hantaviruses in demonstrating repeated person-to-person transmission to healthcare workers and close contacts during the prodromal and cardiopulmonary phases, requiring upgraded respiratory/droplet/AGP N95 precautions in Appendix A.',
    ev: 'E-67'
  },
  {
    id: 'q644',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ophthalmology walk-in clinic evaluates two patients with acute red eye: Patient 1 has explosive bilateral subconjunctival hemorrhage and watery discharge (acute viral hemorrhagic conjunctivitis, Enterovirus 70); Patient 2 has purulent bacterial conjunctivitis started on topical therapy. Compare their CDC Appendix A precautions.',
    opts: [
      'Airborne Precautions for both patients until scleral redness resolves',
      'Contact Precautions (plus thorough virucidal disinfection of slit lamps/chairs and strict hand hygiene) for acute viral/hemorrhagic conjunctivitis; Standard Precautions for bacterial conjunctivitis',
      'Standard Precautions for viral hemorrhagic conjunctivitis; Contact Precautions for 14 days for bacterial conjunctivitis',
      'Droplet Precautions for 5 days for both patients'
    ],
    ans: 1,
    expl: 'Adenoviral and enteroviral acute hemorrhagic conjunctivitis are highly contagious via hands, multi-dose eye drops, and ophthalmic equipment, requiring Contact Precautions for the duration of symptoms, whereas non-gonococcal bacterial conjunctivitis requires Standard Precautions.',
    ev: 'E-68'
  },
  {
    id: 'q645',
    mod: 'm19',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'How does viral clade distinction (Clade I vs Clade IIb) affect regulated medical waste packaging for hospitalized Mpox patients?',
    opts: [
      'Both clades’ waste may be dumped loose into public municipal recycling bins',
      'Clade IIb Mpox waste is generally managed as standard regulated medical waste (UN 3291 / routine infectious stream), whereas Clade I Mpox waste may be subject to stricter Category A (UN 2814) or pre-transport autoclave inactivation requirements under national transport regulations',
      'Clade I waste requires lead-lined radioactive decay drums for 90 days',
      'Clade IIb waste must be neutralized in concentrated hydrofluoric acid'
    ],
    ans: 1,
    expl: 'Historically higher virulence in Clade I Mpox triggers stricter hazardous-materials transport classification (Category A UN 2814 unless inactivated on-site or exempted by competent national authority), whereas Clade IIb medical waste follows standard infectious waste (Category B / RMW) controls.',
    ev: 'E-45'
  },
  {
    id: 'q646',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An agitated, hypersalivating patient admitted to the ICU after an unreported bat bite 6 weeks ago is clinically suspected of furious human Rabies. Which PPE and post-exposure truth should guide the ICU team?',
    opts: [
      'Rabies spreads across corridors via dry airborne droplet nuclei, requiring building evacuation',
      'Apply Standard Precautions plus gown, gloves, mask, and goggles/face shield during suctioning, intubation, or close care because infectious rabies virus is present in saliva, tears, and neural tissue—offering rabies PEP (HRIG + 4-dose vaccine) only if percutaneous bite/sharps or mucous-membrane/open-wound exposure to infectious saliva/CSF/neural tissue occurs',
      'Routine contact with intact skin or urine of a rabies patient requires immediate rabies immunoglobulin for the entire hospital floor',
      'Rabies patients must be placed in +2.5 Pa positive-pressure Protective Environments'
    ],
    ans: 1,
    expl: 'Rabies virus is present in saliva, CSF, tears, and CNS tissue (not blood, urine, or feces); barrier protection covering mucosa and skin prevents exposure during airway/saliva management, and PEP is reserved for true bite, sharps, mucosal, or non-intact skin exposures to infectious fluids/tissues.',
    ev: 'E-67'
  },
  {
    id: 'q647',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Four months after surviving confirmed Ebola virus disease with two negative blood PCRs at discharge, a convalescent patient develops acute unilateral anterior uveitis requiring aqueous humor diagnostic paracentesis. What IPC precaution is essential?',
    opts: [
      'Standard Precautions without eye protection because Ebola clears from every organ within 48 hours of defervescence',
      'Treat intraocular fluid, CSF, semen, amniotic fluid, and breast milk in recent VHF survivors as potentially infectious due to viral persistence in immune-privileged sanctuaries—using full fluid-resistant/VHF-grade barrier, N95, and face-shield precautions during invasive sampling',
      'Perform the paracentesis in the general outpatient waiting chair using reusable cotton towels',
      'Administer live-attenuated measles vaccine into the affected eye before sampling'
    ],
    ans: 1,
    expl: 'Viable Ebola and Marburg viruses can persist for months in immunologically privileged compartments (aqueous/vitreous humor, CNS/CSF, testes/semen, placenta/fetus, breast milk) long after viremia clears, requiring strict high-consequence barrier and specimen biosafety during invasive procedures.',
    ev: 'E-45'
  },
  {
    id: 'q648',
    mod: 'm19',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After a nurse exits an Ebola isolation room into the doffing zone wearing a Powered Air-Purifying Respirator (PAPR) with a reusable blower belt, breathing tube, and disposable hood, how must the PAPR assembly be processed before storage?',
    opts: [
      'Hang the uncleaned blower unit and breathing tube directly inside the clean staff locker room',
      'Submerge the battery-powered electric blower motor into a bucket of 2% chlorine for 60 minutes',
      'Under Trained Observer supervision in the designated warm/decontamination zone, discard single-use hood components into VHF waste and meticulously wipe all exterior surfaces of the reusable blower, belt, and tubing with an EPA-registered VHF/0.5% chlorine-compatible disinfectant per manufacturer IFU before moving to the clean zone',
      'Autoclave the lithium-ion PAPR battery pack at 134 C for 4 minutes'
    ],
    ans: 2,
    expl: 'Reusable PAPR blowers, belts, and corrugated hoses require structured two-stage surface cleaning/disinfection per manufacturer IFU inside the decontamination zone—never immersing electronics or carrying uncleaned hardware into clean staff areas.',
    ev: 'E-45'
  },
  {
    id: 'q649',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To minimize percutaneous and laboratory exposure risks while caring for a critically ill Marburg virus patient in a biocontainment unit, how should diagnostic blood draws and point-of-care electrolyte monitoring be organized?',
    opts: [
      'Draw arterial punctures every 2 hours with non-safety glass syringes and walk uncapped tubes to the main hospital lab',
      'Minimize phlebotomy strictly to clinically essential tests, use safety-engineered needleless/shielded systems via an existing vascular line when possible, and run closed-cartridge point-of-care analyzers inside a dedicated containment biosafety hood/zone',
      'Spin open-top blood tubes on a benchtop centrifuge at the bedside nursing desk',
      'Prohibit all electrolyte and hemoglobin monitoring so zero laboratory tests are ever performed'
    ],
    ans: 1,
    expl: 'Limiting venipuncture frequency, eliminating conventional hollow-bore sharps via safety-engineered systems, and performing essential chemistry/hematology on closed-cartridge analyzers within the containment zone drastically cut sharps and lab-aerosol VHF risk.',
    ev: 'E-45'
  },
  {
    id: 'q650',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU team bathes a Candida auris–colonized patient daily with 2% chlorhexidine gluconate cloths for 7 days and assumes skin carriage is now eradicated, proposing to stop gown-and-glove use. What does clinical evidence show regarding CHG and C. auris?',
    opts: [
      'A single CHG bath achieves 100% permanent sterilization of C. auris across skin, nares, and gut',
      'Patients colonized with C. auris regularly remain colonized on skin (including nares, ears, axilla, and groin) despite routine CHG bathing and rapidly recolonize from endogenous sites; Contact Precautions and EPA List P environmental disinfection remain mandatory',
      'CHG stimulates C. auris to produce beta-lactamase enzymes against meropenem',
      'CHG bathing turns C. auris into harmless Saccharomyces cerevisiae baker’s yeast'
    ],
    ans: 1,
    expl: 'While CHG bathing may modestly reduce skin bioburden as part of bundled ICU care, field investigations show patients often stay colonized with C. auris despite daily CHG; CHG never replaces Contact Precautions or EPA List P disinfection.',
    ev: 'E-44'
  },
  {
    id: 'q651',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An emergency nurse wore gloves, gown, and a surgical mask (without N95 or eye shield) for 10 minutes while taking vital signs on an unintubated patient later diagnosed with Mpox. She had no direct bare-skin contact with lesions. Per CDC guidance, how is her 21-day post-exposure follow-up managed?',
    opts: [
      'Mandatory 21-day home quarantine away from work even if completely asymptomatic',
      'Active symptom and temperature monitoring for 21 days after last exposure (continuing regular clinical work while asymptomatic, with immediate work exclusion and evaluation if fever, prodrome, lymphadenopathy, or rash develops; assess JYNNEOS PEP per risk tier)',
      'Immediate 14-day intravenous cidofovir infusion',
      'No monitoring needed after 48 hours because Mpox incubation never exceeds 2 days'
    ],
    ans: 1,
    expl: 'Asymptomatic healthcare workers exposed to Mpox do NOT require work exclusion during the 21-day incubation period; instead they undergo 21-day symptom/rash surveillance (plus post-exposure JYNNEOS vaccination within 4–14 days when indicated by exposure risk tier) and isolate immediately if any symptoms arise.',
    ev: 'E-45'
  },
  {
    id: 'q652',
    mod: 'm19',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A regional Viral Hemorrhagic Fever isolation ward only has 3.5% (35,000 ppm) liquid sodium hypochlorite in stock and needs 7 liters (7,000 mL) of 0.5% (5,000 ppm) chlorine solution for boot disinfection and hard-surface decontamination. How should EVS mix this batch?',
    opts: [
      '1,000 mL (1 L) of 3.5% bleach + 6,000 mL (6 L) of clean water (1:7 total dilution, i.e., 6 parts water to 1 part bleach)',
      '700 mL of 3.5% bleach + 6,300 mL of clean water (1:10 dilution)',
      '100 mL of 3.5% bleach + 6,900 mL of clean water (1:70 dilution)',
      '3,500 mL of 3.5% bleach + 3,500 mL of clean water (1:2 dilution)'
    ],
    ans: 0,
    expl: 'Using parts water = (% stock / % target) - 1 = (3.5 / 0.5) - 1 = 6 parts water to 1 part 3.5% bleach! For 7,000 mL total: (7,000 x 5,000) / 35,000 = 1,000 mL bleach + 6,000 mL water. Applying a memorized "1:10" rule to 3.5% bleach would yield an under-dosed 3,500 ppm solution!',
    ev: 'E-24'
  },
  {
    id: 'q653',
    mod: 'm19',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does pre-exposure immunization of orthopoxvirus laboratory/response personnel with live, non-replicating Modified Vaccinia Ankara (JYNNEOS) carry zero vaccine-site Contact transmission risk to immunocompromised hospital patients, unlike legacy replication-competent ACAM2000 vaccinia vaccine?',
    opts: [
      'JYNNEOS is a pure synthetic mRNA lipid nanoparticle vaccine containing no viral proteins',
      'JYNNEOS is administered orally in enteric-coated capsules that dissolve in the ileum',
      'Non-replicating Modified Vaccinia Ankara does not produce a Cutaneous "take" pustule or shed infectious vaccinia virus from the injection site, eliminating inadvertent autoinoculation or eczema vaccinatum transmission to patients',
      'ACAM2000 caused airborne smallpox whereas JYNNEOS causes mild varicella'
    ],
    ans: 2,
    expl: 'Replication-competent vaccinia (ACAM2000) creates an infectious vesiculopustular skin lesion requiring semipermeable dressings and exclusion from high-risk immunocompromised patient care until scab separation, whereas non-replicating MVA-BN (JYNNEOS) produces no infectious skin lesion or viral shedding.',
    ev: 'E-67'
  },

  /* ============================== MODULE m20 (q654–q690) ============================== */
  {
    id: 'q654',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the WHO 2019 Tuberculosis Infection Prevention and Control guidelines, controls are structured as a three-tier hierarchy: (1) Administrative controls, (2) Environmental controls, and (3) Respiratory protection. Why are Administrative controls placed at the very top of the hierarchy?',
    opts: [
      'Administrative controls cost zero staff time and replace the need for ventilation or N95 respirators',
      'Early triage, prompt separation, and rapid molecular diagnosis/treatment prevent infectious TB droplet nuclei from ever being generated in shared waiting rooms and open wards—whereas ventilation and N95s only reduce exposure after air is already contaminated',
      'N95 respirators filter 0% of Mycobacterium tuberculosis bacilli larger than 1 micron',
      'Environmental ventilation systems increase TB transmission by warming hospital rooms'
    ],
    ans: 1,
    expl: 'Most nosocomial TB transmission comes from unsuspected, undiagnosed patients coughing in waiting rooms and general wards; Administrative controls reduce generation and exposure at the source, supported secondarily by Environmental (>=12 ACH/GUV) and Respiratory Protection (N95) controls.',
    ev: 'E-72'
  },
  {
    id: 'q655',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A regional referral hospital implements the TB "FAST" administrative strategy across its outpatient department and medical admissions unit. What do the four letters of FAST stand for operationally?',
    opts: [
      'Filter air, Autoclave sputum, Seal windows, Test tuberculin annually',
      'Fluoroquinolone empiricism, Acid-fast staining weekly, Surgical resection, Terminal bleach fogging',
      'Find cases Actively (cough triage surveillance), Separate safely (masks & ventilated isolation), and Treat effectively based on rapid molecular diagnostic & drug-susceptibility testing (e.g., Xpert MTB/RIF Ultra)',
      'Furlough coughing nurses, Assign PAPRs universally, Screen stools, Track BCG scars'
    ],
    ans: 2,
    expl: 'FAST (Find cases Actively by cough surveillance, Separate safely, Treat effectively via rapid molecular TB/rifampicin-resistance testing) collapses diagnostic and treatment delays from weeks down to hours, rapidly rendering TB patients non-infectious.',
    ev: 'E-72'
  },
  {
    id: 'q656',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An elderly diabetic patient admitted with 3 weeks of productive cough, weight loss, and right-upper-lobe infiltrate is managed for 6 days on an open 8-bed medical bay with ceftriaxone for "community-acquired pneumonia" before sputum Xpert MTB/RIF detects rifampicin-susceptible M. tuberculosis (high grade). Which failure occurred, and what follow-up is required?',
    opts: [
      'Failure of administrative cough triage/rapid TB testing at admission; move patient immediately to Airborne Precautions, start HRZE therapy, and initiate a structured TB contact investigation of exposed roommates and unprotected staff',
      'No exposure occurred because ceftriaxone sterilizes Mycobacterium tuberculosis within 6 hours',
      'Administer immediate BCG vaccine to all seven roommates on the open medical bay',
      'Close the hospital radiology department for 14 days of formaldehyde fumigation'
    ],
    ans: 0,
    expl: 'Delayed clinical suspicion on general wards is the classic driver of hospital TB outbreaks; immediate AIIR isolation plus a concentric contact investigation (baseline and 8–10 week window post-exposure IGRA/TST and symptom screening for susceptible contacts) is required.',
    ev: 'E-72'
  },
  {
    id: 'q657',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 42-year-old inpatient with smear-positive, rifampicin-susceptible cavitary pulmonary TB has completed 16 days of supervised daily isoniazid, rifampicin, pyrazinamide, and ethambutol, is now afebrile with markedly reduced cough, and has two negative spontaneous AFB smears collected 4 hours apart today. Can Airborne Precautions be discontinued?',
    opts: [
      'Yes—14 days of HRZE alone clears every pulmonary TB patient regardless of smear results',
      'Yes—two negative smears collected on the same afternoon satisfy CDC criteria',
      'No—all three criteria are required: effective multidrug therapy, clinical improvement, AND 3 consecutive negative AFB sputum smears collected 8–24 hours apart with at least one early-morning specimen',
      'No—Airborne Precautions can never be discontinued until a full 6-month treatment course ends'
    ],
    ans: 2,
    expl: 'CDC Appendix A requires (1) effective therapy, (2) clinical improvement, AND (3) three consecutive negative AFB sputum smears collected at 8-to-24-hour intervals (including >=1 early-morning specimen) before discontinuing Airborne Precautions for suspected/confirmed pulmonary TB.',
    ev: 'E-12'
  },
  {
    id: 'q658',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with pulmonary TB started empirically on standard first-line HRZE has decreasing cough, but Xpert MTB/RIF Ultra returns "MTB detected, Rifampicin resistance DETECTED (rpoB mutation)." Why does this immediately block routine early de-isolation onto an open medical ward?',
    opts: [
      'Standard HRZE is NOT an "effective therapy" regimen against MDR/RR-TB; the patient must remain under strict Airborne Precautions while switched promptly to an effective MDR/RR-TB regimen (e.g., BPaLM/BPaL) with confirmed clinical and microbiologic (smear/culture) response',
      'Rifampicin-resistant TB transmits via intact skin contact rather than airborne droplet nuclei',
      'Rifampicin resistance is always a laboratory artifact caused by plastic sputum cups',
      'MDR-TB bacilli are 20 microns wide and settle onto the floor within 10 centimeters'
    ],
    ans: 0,
    expl: 'De-isolation requires verified EFFECTIVE antimicrobial therapy matching drug susceptibility; leaving an RR/MDR-TB patient on failing first-line therapy or de-isolating prematurely risks catastrophic ward transmission of multidrug-resistant TB.',
    ev: 'E-72'
  },
  {
    id: 'q659',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two patients are diagnosed with extrapulmonary tuberculosis, and both have normal chest CT scans and negative induced sputum Xpert tests: Patient A has a closed cervical tuberculous lymph node; Patient B has an open, copiously draining tuberculous psoas cutaneous sinus tract requiring daily wound irrigation. Compare their CDC Appendix A isolation requirements.',
    opts: [
      'Airborne Precautions for Patient A; Standard Precautions for Patient B',
      'Standard Precautions for Patient A (once active pulmonary/laryngeal TB is excluded); Airborne + Contact Precautions for Patient B until drainage stops/is contained and 3 negative AFB smears or effective exclusion of aerosolization',
      'Droplet Precautions for 5 days for both Patient A and Patient B',
      'Protective Environment (+2.5 Pa) for both patients'
    ],
    ans: 1,
    expl: 'Closed non-pulmonary TB (e.g., non-draining lymphadenitis or TB meningitis) with pulmonary TB ruled out is non-infectious (Standard Precautions), whereas open draining tuberculous abscesses—especially during dressing changes or irrigation—aerosolize M. tuberculosis and require Airborne + Contact Precautions.',
    ev: 'E-12'
  },
  {
    id: 'q660',
    mod: 'm20',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Orthopedic surgeons schedule surgical incision, high-speed power burring, and pulsed-lavage irrigation of Pott disease (tuberculous vertebral osteomyelitis) in a patient with no cough. What operating-room respiratory precaution is mandatory?',
    opts: [
      'Standard surgical face masks suffice because spinal bone cannot generate aerosols',
      'Every team member in the OR must wear a fit-tested NIOSH N95 (preferably FDA-cleared Surgical N95 or PAPR), minimize unnecessary personnel, avoid pulsed high-pressure irrigation if possible, and allow full ACH post-procedure air clearance before unmasked cleaning entry',
      'Reverse the OR ventilation so unfiltered spinal bone aerosols exhaust directly into the surgical recovery bay',
      'Soak the patient’s back in 0.05% chlorine instead of surgical antisepsis'
    ],
    ans: 1,
    expl: 'High-speed bone saws, drills, electrocautery, and pulsed lavage of tuberculous abscesses/bone generate dense infectious M. tuberculosis aerosols documented to cause OR outbreaks among staff wearing surgical masks only.',
    ev: 'E-12'
  },
  {
    id: 'q661',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 50-year-old woman admitted for elective laparoscopic hysterectomy notes on her pre-op history a positive QuantiFERON-TB Gold (IGRA) test from 2 years ago; she has zero cough, fever, or weight loss, and a normal preoperative chest radiograph. Which hospital isolation tier applies?',
    opts: [
      'Airborne Precautions in an AIIR until three bronchoalveolar lavages are AFB-negative',
      'Droplet Precautions until she finishes 3 months of weekly isoniazid-rifapentine',
      'Standard Precautions—latent tuberculosis infection (LTBI) with a normal chest radiograph and no pulmonary/laryngeal symptoms is completely non-infectious',
      'Cancel surgery and place her in a cholera cohort ward'
    ],
    ans: 2,
    expl: 'Patients with latent TB infection (positive IGRA or TST without clinical or radiographic evidence of active TB disease) cannot transmit M. tuberculosis and require only Standard Precautions.',
    ev: 'E-72'
  },
  {
    id: 'q662',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An 11-month-old infant is admitted with newly diagnosed primary hilar TB meningitis/infiltrate without cavitary lung lesions. Although young infants rarely generate forceful infectious cough aerosols themselves, what critical TB IPC trap frequently causes pediatric-ward outbreaks?',
    opts: [
      'Infant disposable diapers aerosolize M. tuberculosis whenever opened',
      'An undiagnosed adult household family member (parent/grandparent) with active cavitary pulmonary TB visiting at the bedside unmasked; place the infant in Airborne Precautions until adult household visitors are clinically/radiographically screened for active pulmonary TB',
      'Breast milk spontaneously generates rifampicin-resistant TB spores',
      'Pediatric stethoscopes transmit latent TB through intact chest skin'
    ],
    ans: 1,
    expl: 'Pediatric TB is a sentinel marker of recent transmission from an infectious adult source contact; CDC Appendix A mandates evaluating visiting household caregivers for active pulmonary TB (requiring chest X-ray/screening exclusion until cleared) to prevent devastating pediatric-ward outbreaks.',
    ev: 'E-12'
  },
  {
    id: 'q663',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient on Airborne Precautions for smear-positive pulmonary TB requires an urgent brain MRI. How must source control and transport be executed?',
    opts: [
      'Place a fit-tested N95 respirator WITH an exhalation valve on the patient, while the transporter wears a surgical mask',
      'Place a well-fitting non-valved medical/surgical face mask on the patient for source control, notify MRI ahead to schedule direct entry without hallway waiting, and have staff wear N95s only if entering the enclosed AIIR or performing AGPs',
      'Have the patient hold their breath while being wheeled rapidly down the corridor without a mask',
      'Wheel a portable negative-pressure tent vented directly into the hospital cafeteria'
    ],
    ans: 1,
    expl: 'During necessary transport outside an AIIR, the infectious TB patient wears a well-fitting non-valved surgical/medical mask to trap large expelled droplets BEFORE they evaporate into airborne droplet nuclei—never an exhalation-valved respirator!',
    ev: 'E-12'
  },
  {
    id: 'q664',
    mod: 'm20',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In which two healthcare scenarios is an N95/FFP2 respirator equipped with a one-way exhalation valve strictly CONTRAINDICATED?',
    opts: [
      'Environmental services sweeping an outdoor parking lot and facilities inspecting a boiler room',
      '(1) Placed on an infectious patient for source control, and (2) worn uncovered by surgical/procedural staff over a sterile surgical field—because unfiltered exhaled respiratory droplets pass directly out through the valve',
      'Worn by a clinician entering a non-surgical TB AIIR when universal source control is not in effect or worn under a PAPR',
      'Worn during qualitative Bitrex fit testing only'
    ],
    ans: 1,
    expl: 'One-way exhalation valves open on expiration, releasing the wearer’s unfiltered breath directly into room air or onto a sterile surgical incision; valved respirators must never be used for patient source control or over sterile fields.',
    ev: 'E-17'
  },
  {
    id: 'q665',
    mod: 'm20',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A rural TB clinic in a warm climate lacks mechanical HVAC negative-pressure rooms and relies on natural wind-driven cross-ventilation. Which room layout and seating arrangement follow WHO natural ventilation principles (>=12 ACH / >=60–160 L/s/patient)?',
    opts: [
      'Keep windows bolted shut, turn on a ceiling fan, and seat the clinician face-to-face 40 cm directly downwind of the coughing patient',
      'Maintain unobstructed cross-ventilation via large open windows/louvers on opposite walls (high ceiling/stack exhaust), verify airflow direction with smoke/incense/ribbon, and position the healthcare worker’s desk UPWIND (or cross-wind) so fresh air flows from clinician -> across patient -> directly outdoors away from walkways',
      'Exhaust clinic windows directly into an enclosed central indoor waiting atrium',
      'Hang heavy floor-to-ceiling vinyl curtains over all open windows to darken the room'
    ],
    ans: 1,
    expl: 'Directional cross-ventilation places the clinician near the clean air inlet (upwind) and the coughing patient near the outdoor exhaust window (downwind), sweeping droplet nuclei directly into unoccupied outdoor air.',
    ev: 'E-14'
  },
  {
    id: 'q666',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During summer heat, staff in a busy TB microscopy/consultation clinic close all windows and doors and turn on a wall-mounted ductless "mini-split" air conditioner. Why does this dramatically spike staff TB infection risk?',
    opts: [
      'Cold air causes M. tuberculosis bacilli to divide every 10 minutes inside room air',
      'Standard ductless split air conditioners cool and recirculate 100% of indoor room air with ZERO outdoor fresh-air exchange or HEPA filtration—concentrating infectious droplet nuclei while creating a false sense of "ventilated" airflow',
      'Freon refrigerant chemically inactivates staff N95 electrostatic filter media',
      'Condensate drain pipes emit airborne rifampicin-resistant mycobacteria'
    ],
    ans: 1,
    expl: 'Wall-mounted split A/C units have only refrigerant lines—no outdoor air duct and no sub-micron HEPA filter; closing windows to keep cool air inside drops fresh-air ACH near zero and turns the room into an airborne transmission chamber unless paired with mechanical exhaust/outdoor makeup air or validated upper-room GUV.',
    ev: 'E-72'
  },
  {
    id: 'q667',
    mod: 'm20',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Where mechanical or natural ventilation cannot consistently achieve >=12 ACH in a crowded ED waiting room or TB ward, WHO 2019 TB IPC guidelines recommend Upper-Room Germicidal Ultraviolet (GUV, 254 nm UV-C) systems. How are upper-room GUV fixtures engineered to protect occupants below?',
    opts: [
      'Unshielded bare 254 nm quartz tubes are hung at 1.5 m eye level so patients receive direct facial UV-C disinfection',
      'Shielded, tightly louvered fixtures are mounted >=2.1 m (7 ft) above the floor to project a horizontal UV-C disinfection zone strictly in the upper room air (paired with gentle vertical air mixing), keeping lower occupied-zone eye and skin 8-hour irradiance below ACGIH/NIOSH safety limits',
      'Blacklight 365 nm UV-A insect-trap bulbs are used because 254 nm UV-C cannot damage DNA',
      'Fixtures operate only for 5 minutes at midnight while rooms are empty'
    ],
    ans: 1,
    expl: 'Direct 254 nm UV-C exposure causes painful photokeratitis ("welder’s flash") and erythema; baffled upper-room GUV confines high-fluence UV-C above >=2.1 m while slow convective/fan air mixing carries droplet nuclei upward into the kill zone continuously during room occupancy, adding the equivalent of 10–20+ ACH.',
    ev: 'E-72'
  },
  {
    id: 'q668',
    mod: 'm20',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An upper-room 254 nm GUV system installed 14 months ago in a TB waiting hall still glows visibly pale blue, yet bioaerosol efficacy drops sharply. Inspection shows a greasy dust film on the quartz lamps, indoor relative humidity at 82%, and all ceiling fans turned off. How do these three factors impair GUV?',
    opts: [
      'Dust/oil blocks short-wavelength 254 nm UV-C (even while visible blue mercury light still shines!), relative humidity >70% hydrates mycobacterial cell envelopes reducing UV susceptibility, and stagnant air fails to circulate lower-room breath into the irradiated upper zone',
      'Dust amplifies UV-C intensity too high, burning out bacilli before they enter the upper room',
      'High humidity converts 254 nm UV-C into gamma radiation',
      'Turning on ceiling fans blows UV photons down onto the floor'
    ],
    ans: 0,
    expl: 'Visible blue light comes from secondary mercury emission lines (405/436 nm), NOT germicidal 254 nm UV-C! Quartz tubes must be powered off/locked out and wiped clean with 70% alcohol on schedule, verified with a calibrated 254 nm UV-C radiometer, and paired with gentle vertical mixing and humidity control.',
    ev: 'E-72'
  },
  {
    id: 'q669',
    mod: 'm20',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Before an electrician climbs a stepladder into the upper-room air zone (>=2.1 m) of a TB clinic to replace a ceiling smoke detector, what mandatory occupational safety step applies to the room’s Upper-Room GUV fixtures?',
    opts: [
      'Wear ordinary clear polycarbonate prescription glasses and leave the GUV lamps energized',
      'De-energize and lock out/tag out the Upper-Room GUV circuit BEFORE anyone’s head or hands enter the upper irradiated zone, as seconds-to-minutes of close direct 254 nm UV-C causes severe corneal photokeratitis and skin burns',
      'Apply SPF 15 cosmetic sunscreen to the forehead and keep working with GUV lamps on',
      'Spray water onto the hot quartz UV-C bulb to cool it down'
    ],
    ans: 1,
    expl: 'Lower-room safety depends strictly on staying below the louvered beam plane; climbing a ladder into the upper zone places eyes centimeters from intense 254 nm UV-C, requiring strict electrical lockout/interlock before any ceiling or lamp maintenance.',
    ev: 'E-72'
  },
  {
    id: 'q670',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the 2019 CDC/NTCA update for Tuberculosis Screening, Testing, and Treatment of Healthcare Personnel, what replaced mandatory routine annual tuberculin skin testing (TST) for asymptomatic workers without known exposure in low-risk healthcare settings?',
    opts: [
      'Monthly chest CT scans for all hospital employees',
      'Baseline individual TB risk assessment + IGRA or TST upon hire (two-step if TST), targeted post-exposure testing after any unprotected exposure, annual TB education, and active encouragement of latent TB treatment—omitting routine serial annual testing unless ongoing risk/state rule applies',
      'Eliminating all baseline hire testing and waiting for staff to develop hemoptysis',
      'Mandatory revaccination with BCG every 5 years'
    ],
    ans: 1,
    expl: 'Routine annual TST/IGRA testing in low-incidence settings generated mostly false-positive conversions; CDC/NTCA 2019 focuses resources on baseline hire screening, treating identified LTBI, post-exposure testing, and annual TB education.',
    ev: 'E-72'
  },
  {
    id: 'q671',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly hired ICU nurse received neonatal BCG vaccination in childhood and has no prior documented TB testing. Which baseline screening test is preferred over the Mantoux tuberculin skin test (TST), and why?',
    opts: [
      'Sputum acid-fast smear only, because BCG causes lifelong cavitary lung lesions',
      'An Interferon-Gamma Release Assay (IGRA, such as QuantiFERON-TB Gold Plus or T-SPOT.TB), because its ESAT-6 and CFP-10 antigens are absent from all Mycobacterium bovis BCG vaccine strains—eliminating false-positive BCG cross-reactions in a single visit',
      'Urine lipoarabinomannan (LAM) dipstick',
      'Two-step Mantoux PPD testing using 10x standard tuberculin strength'
    ],
    ans: 1,
    expl: 'IGRAs measure T-cell interferon-gamma release to RD1-encoded antigens (ESAT-6, CFP-10) deleted from BCG and absent from most non-tuberculous mycobacteria, providing superior specificity in BCG-vaccinated healthcare personnel.',
    ev: 'E-72'
  },
  {
    id: 'q672',
    mod: 'm20',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A pulmonary clinic operates an enclosed negative-pressure sputum induction booth certified at exactly 12 ACH (exhausting through a tested 99.97% HEPA filter). After Patient 1 finishes hypertonic saline nebulization and exits, how many minutes must the booth run empty to achieve 99% airborne contaminant removal before an unmasked technician enters to wipe the chair?',
    opts: [
      '5 minutes',
      '23 minutes (and 35 minutes for 99.9% removal)',
      '69 minutes',
      '138 minutes'
    ],
    ans: 1,
    expl: 'Using CDC Table B.1 formula t = -(ln(1 - 0.99) / 12) x 60 = (4.605 / 12) x 60 = 23 minutes for 99% airborne clearance (and (6.908 / 12) x 60 = 35 minutes for 99.9% clearance) under good mixing.',
    ev: 'E-46'
  },
  {
    id: 'q673',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A pediatric nurse with documented 2-dose MMR vaccination and a positive serum Measles IgG titer prepares to enter an Airborne Isolation room to administer IV fluids to a 3-year-old with confirmed Measles (Rubeola). Does she need to wear a fit-tested N95 respirator?',
    opts: [
      'No—documented Measles IgG positivity confers 100% sterilizing mucosal immunity so no mask is required',
      'No—a standard ASTM Level 1 surgical earloop mask is equivalent to an N95 for immune staff',
      'Yes—CDC Measles Appendix A guidance mandates that ONLY immune healthcare personnel care for measles patients AND that ALL personnel (regardless of documented immunity) wear a fit-tested NIOSH N95 or higher respirator upon entering the room due to rare breakthrough infections and subsequent transmission risk',
      'Only if the child is undergoing endotracheal intubation'
    ],
    ans: 2,
    expl: 'Although assigning only Measles-immune HCP is mandatory, rare vaccine-breakthrough measles cases in exposed immune HCP have occurred and transmitted to vulnerable patients; therefore CDC requires fit-tested N95/PAPR respiratory protection for ALL staff entering a measles room regardless of immunity.',
    ev: 'E-12'
  },
  {
    id: 'q674',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An unimmunized teenager with fever, cough, coryza, Koplik spots, and a maculopapular rash spent 40 minutes in a standard pediatric clinic exam room (unknown/low mechanical ACH, non-AIIR) before Measles was recognized and the patient was transferred. How should that exam room be managed immediately after departure?',
    opts: [
      'Seat the next 6-month-old infant in the exam room immediately after wiping the table with alcohol',
      'Keep the exam room door closed and leave the room strictly vacant for up to 2 hours (or the exact time required for 99.9% clearance if room ACH is verified) before unmasked entry, as infectious measles virus remains suspended in air for up to 2 hours; EVS entering earlier must wear an N95',
      'Leave the exam room door propped wide open into the pediatric waiting room to air it out faster',
      'Seal the exam room permanently for 14 days because measles forms persistent surface spores'
    ],
    ans: 1,
    expl: 'Measles virus remains viable in suspended fine aerosols for up to 2 hours after the infectious patient leaves; non-AIIR clinic rooms with unknown/low ACH must stay closed and vacant for 2 hours before unmasked occupancy.',
    ev: 'E-12'
  },
  {
    id: 'q675',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the CDC Appendix A duration of Airborne Precautions for Measles between (A) an otherwise healthy 7-year-old child and (B) a 7-year-old child receiving intensive induction chemotherapy for acute lymphoblastic leukemia.',
    opts: [
      '4 days after onset of rash in the immunocompetent child (with day of rash onset counted as Day 0), versus the ENTIRE duration of illness in the severely immunocompromised child due to prolonged high-level viral shedding',
      '24 hours after defervescence for both children',
      '21 days after rash onset for the healthy child and 4 days for the leukemic child',
      'Until skin crusts separate completely in both children'
    ],
    ans: 0,
    expl: 'Immunocompetent patients stop shedding infectious measles virus after Day 4 post-rash onset, whereas severely immunocompromised patients shed measles virus for weeks (and may even lack a classic rash) and require Airborne Precautions throughout their entire illness.',
    ev: 'E-12'
  },
  {
    id: 'q676',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A triage clerk with zero documented MMR doses and negative baseline Measles IgG had a 25-minute unmasked exposure to an unrecognized measles patient yesterday (Day 1). Occupational Health administers her first MMR vaccine dose today (within 72 hours). What work-restriction rule applies?',
    opts: [
      'Because MMR was given within 72 hours, she may continue working in the pediatric clinic uninterrupted',
      'She must be excluded from the healthcare facility from Day 5 after first exposure through Day 21 after last exposure—REGARDLESS of receiving post-exposure MMR vaccine or immune globulin',
      'She is excluded only on Day 14 post-exposure if a rash appears',
      'She may work normally if she wears a cloth face covering'
    ],
    ans: 1,
    expl: 'Post-exposure MMR (<72 h) or IG (<6 d) reduces clinical measles risk/severity but is NOT 100% protective and can modify symptoms; CDC mandates excluding non-immune exposed HCP from Day 5 through Day 21 post-exposure even when PEP was administered.',
    ev: 'E-39'
  },
  {
    id: 'q677',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the CDC Appendix A isolation requirements for Herpes Zoster (Varicella-Zoster Virus) in: (1) an immunocompetent adult with localized T8 dermatomal lesions that can be completely covered by a dressing, versus (2) an adult with disseminated zoster (lesions in >=3 dermatomes or beyond primary dermatome).',
    opts: [
      'Airborne + Contact Precautions for both patients until 14 days after discharge',
      'Standard Precautions (with complete watertight/secure lesion covering until all lesions are dry and crusted) for localized zoster in an immunocompetent patient; Airborne + Contact Precautions (assigning only VZV-immune staff) for disseminated zoster until all lesions are dry and crusted',
      'Droplet Precautions for both patients for 5 days of oral valacyclovir',
      'Contact Precautions only (without AIIR) for disseminated zoster'
    ],
    ans: 1,
    expl: 'Disseminated herpes zoster (and any zoster in an immunocompromised patient until dissemination is ruled out) sheds airborne VZV analogous to primary varicella and requires Airborne + Contact Precautions until all lesions crust, whereas localized covered zoster in an immunocompetent host requires Standard Precautions.',
    ev: 'E-12'
  },
  {
    id: 'q678',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A pregnant VZV-seronegative radiology technologist has a prolonged unprotected exposure to a patient with primary Varicella (chickenpox). Because live varicella vaccine is contraindicated in pregnancy, she receives VariZIG (varicella-zoster immune globulin) on Day 4 post-exposure. What exact work-furlough window applies?',
    opts: [
      'No work exclusion is needed because VariZIG provides passive antibody neutralization',
      'Exclude from Day 8 through Day 21 after exposure',
      'Exclude from Day 8 after first exposure through Day 28 after last exposure—because passive immune globulin (VariZIG/IVIG) can prolong the varicella incubation period from 21 days out to 28 days',
      'Exclude immediately from Day 1 through Day 7 only'
    ],
    ans: 2,
    expl: 'Non-immune HCP exposed to varicella are normally furloughed from Day 8 through Day 21 post-exposure, but administration of VariZIG or IVIG extends potential incubation by an extra week, requiring work exclusion from Day 8 through Day 28.',
    ev: 'E-39'
  },
  {
    id: 'q679',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO and CDC respiratory infection guidelines, which set of bedside procedures is consistently classified as high-risk Aerosol-Generating Procedures (AGPs) warranting AIIR/high-ventilation placement, fit-tested N95/PAPR, eye protection, gown, and gloves?',
    opts: [
      'Oral tablet administration, routine blood pressure measurement, urinary catheter insertion, and ECG recording',
      'Endotracheal intubation and extubation, bronchoscopy, open respiratory tract suctioning, sputum induction, cardiopulmonary resuscitation (airway management), non-invasive positive-pressure ventilation (BiPAP/CPAP), and autopsy lung sawing',
      'Subcutaneous insulin injection, peripheral IV cannulation, and abdominal ultrasound',
      'Low-flow nasal cannula oxygen at 2 L/min in a quietly resting patient'
    ],
    ans: 1,
    expl: 'Procedures that mechanically shear airway lining fluid under high velocity or positive pressure (intubation, bronchoscopy, open suctioning, sputum induction, BiPAP/CPAP, manual bag-valve ventilation, airway CPR, autopsy) generate high concentrations of infectious respirable aerosols.',
    ev: 'E-14'
  },
  {
    id: 'q680',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intubated ICU patient with severe avian influenza A(H5N1) pneumonia requires frequent endotracheal suctioning and circuit humidification. Which engineering practice minimizes ICU aerosol expulsion and alveolar derecruitment?',
    opts: [
      'Disconnect the ventilator Y-piece every hour to pass an open sterile suction catheter while spraying saline down the endotracheal tube',
      'Use a closed in-line multi-use endotracheal suction system plus a high-efficiency viral/bacterial expiratory limb filter (HMEF/HEPA) on the ventilator circuit without breaking circuit continuity',
      'Vent the ventilator expiratory port directly onto the ICU nurses’ central charting station',
      'Perform routine daily diagnostic bronchoscopy without neuromuscular blockade so the patient coughs vigorously'
    ],
    ans: 1,
    expl: 'Closed in-line endotracheal suction systems coupled with expiratory-limb viral/HEPA filtration maintain a sealed breathing circuit and prevent explosive cough-driven aerosol dispersion during suctioning.',
    ev: 'E-14'
  },
  {
    id: 'q681',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 58-year-old man returns from visiting relatives and dromedary camel farms on the Arabian Peninsula 6 days ago and presents with 39.4 C fever, bilateral interstitial pneumonia, and acute kidney injury, suspicious for Middle East Respiratory Syndrome coronavirus (MERS-CoV). What precautions are required?',
    opts: [
      'Standard Precautions until bronchoalveolar lavage culture grows bacteria',
      'Droplet Precautions with surgical mask only in a 4-bed pulmonary room',
      'Immediate placement in an Airborne Infection Isolation Room (AIIR) with Airborne + Contact Precautions + Eye Protection (fit-tested N95 or higher respirator, fluid-resistant gown, gloves, and goggles/face shield) plus lower-respiratory tract RT-PCR testing',
      'Contact Precautions only because MERS-CoV spreads exclusively via unpasteurized camel cheese'
    ],
    ans: 2,
    expl: 'MERS-CoV has caused large, high-mortality (~35% CFR) hospital outbreaks via Emergency Department, dialysis, and ICU superspreading; CDC/WHO mandate AIIR placement with N95/PAPR, eye protection, gown, and gloves.',
    ev: 'E-14'
  },
  {
    id: 'q682',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A poultry-culling worker presents with acute hemorrhagic conjunctivitis, high fever, cough, and rapidly progressive bilateral pneumonia after handling sick birds during an influenza A(H5N1) outbreak. Why is eye protection alongside an N95 respirator, gown, and gloves strictly emphasized?',
    opts: [
      'Avian influenza A(H5N1) hemagglutinin binds alpha-2,3 sialic acid receptors abundant on human conjunctival epithelium as well as the lower respiratory tract, making ocular mucosa both a primary portal of entry and an active shedding site',
      'Eye shields prevent fluorescent hospital lights from mutating H5N1 neuraminidase',
      'H5N1 cannot infect the lungs and replicates solely inside human tear ducts',
      'N95 straps only stay tight when anchored onto safety goggles'
    ],
    ans: 0,
    expl: 'Human conjunctival cells express avian-type alpha-2,3-linked sialic acid receptors; H5N1 and H7N7/H7N9 frequently cause viral conjunctivitis and can enter via ocular splashes/aerosols, making tight goggles or a full face shield mandatory alongside N95 + Contact PPE.',
    ev: 'E-14'
  },
  {
    id: 'q683',
    mod: 'm20',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 63-year-old patient on B-cell-depleting CAR-T and rituximab therapy for lymphoma was diagnosed with symptomatic SARS-CoV-2 infection 11 days ago. He has been afebrile for 48 hours with mild residual cough, and a resident asks to clear his isolation today using the standard 10-day mild/moderate rule. Why must IPC decline?',
    opts: [
      'Standard 10-day symptom clearance applies ONLY to immunocompetent patients; moderately to severely immunocompromised hosts (especially B-cell-depleted/transplant patients) can shed replication-competent SARS-CoV-2 for weeks to months and require extended isolation (>=20 days plus a test-based strategy and infectious-disease consultation)',
      'SARS-CoV-2 converts into DNA provirus integrated permanently into chromosome 7',
      'Immunocompromised patients must stay in +2.5 Pa positive-pressure rooms with the door propped open',
      'Only rectal swabs can clear SARS-CoV-2 isolation in oncology wards'
    ],
    ans: 0,
    expl: 'Profound humoral/cellular immunodeficiency impairs viral clearance, leading to prolonged shedding of viable virus and intra-host variant evolution; CDC guidance requires >=20 days plus serial negative antigen/NAAT testing and specialist review before discontinuing precautions.',
    ev: 'E-12'
  },
  {
    id: 'q684',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU respiratory therapist passed a quantitative N95 fit test 5 months ago on a regular-size cup-style Brand X N95. Which two events require an immediate out-of-cycle repeat fit test BEFORE entering an Airborne Isolation room?',
    opts: [
      'Getting a haircut above the collar or changing scrub uniform colors',
      '(1) Supply chain switching the unit from Brand X cup-style to a Brand Y duckbill or flat-fold N95 model, OR (2) significant facial contour change such as >=10% body-weight loss/gain, major dental reconstruction, or facial surgery/scarring',
      'Working a night shift instead of a day shift or drinking hot coffee 1 hour prior',
      'Completing an online hand-hygiene module'
    ],
    ans: 1,
    expl: 'Respirator fit under OSHA 29 CFR 1910.134 / NIOSH guidance is strictly brand-, model-, style-, and size-specific, and must also be repeated immediately whenever weight change, dental work, or facial surgery alters facial seal geometry.',
    ev: 'E-17'
  },
  {
    id: 'q685',
    mod: 'm20',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A physician with a full beard (kept for religious/medical reasons) needs to perform a bronchoscopy on a patient with suspected pulmonary tuberculosis. Can he wear a tight-fitting half-facepiece N95 if he tightens the elastic straps extra firmly?',
    opts: [
      'Yes—tightening straps doubles filtration efficiency even over a thick beard',
      'Yes—coating the beard in petroleum jelly creates an OSHA-compliant airtight seal',
      'No—any facial hair crossing the respirator sealing surface creates high-leakage channels that invalidate tight-fitting N95 protection; he must use a loose-fitting hooded or helmeted Powered Air-Purifying Respirator (PAPR) that does not rely on a facial seal',
      'No—he should wear two ASTM Level 3 surgical masks taped at the cheeks instead'
    ],
    ans: 2,
    expl: 'Hair shafts are far stiffer and wider than 0.3 um aerosol particles and break the elastomeric/filtering-facepiece seal regardless of strap tension; loose-fitting PAPR hoods provide high assigned protection factors (APF 25–1,000) without requiring facial shaving.',
    ev: 'E-17'
  },
  {
    id: 'q686',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the fundamental distinction between an annual Respirator Fit Test and a User Seal Check?',
    opts: [
      'They are synonyms; doing a quick exhale check in the hallway replaces annual saccharin/Portacount fit testing',
      'An annual Fit Test objectively verifies (via qualitative bitter/sweet aerosol or quantitative particle-counting instrument) that a specific respirator model/size seals to the worker’s face, whereas a User Seal Check (positive & negative pressure check) MUST be performed by the wearer EVERY single time the N95 is donned to confirm proper placement before room entry',
      'A User Seal Check is performed only once a year by Occupational Health, while Fit Testing is done inside the TB patient’s room',
      'User Seal Checks apply only to loose-fitting PAPR hoods'
    ],
    ans: 1,
    expl: 'Fit testing selects the right make/model/size annually, while a positive- and negative-pressure User Seal Check on every single donning catches twisted straps, unmolded nosepieces, or shifted positioning prior to entering the hazard zone.',
    ev: 'E-17'
  },
  {
    id: 'q687',
    mod: 'm20',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Over 2 weeks, bronchoalveolar lavage cultures from seven consecutive bronchoscopy patients grow Mycobacterium abscessus (and one grows M. tuberculosis), even though six of the patients have zero clinical infection compatible with mycobacterial disease. Inspection of the bronchoscope and Automated Endoscope Reprocessor (AER) is most likely to uncover which two root causes?',
    opts: [
      'Using sterile single-use biopsy forceps and drying channels with filtered medical air',
      'A loose/uncleaned removable suction/biopsy port cap or torn internal working channel shielding patient mycobacteria from HLD, PLUS cracked or bypassed 0.2-um bacterial water filters allowing tap-water nontuberculous mycobacteria in the final AER rinse',
      'Autoclaving metal mouthpieces at 134 C instead of 121 C',
      'Storing clean dried bronchoscopes vertically in a ventilated cabinet'
    ],
    ans: 1,
    expl: 'Bronchoscopy pseudo-outbreaks and true cross-infections are classically traced to damaged internal working channels, unbrushed/reused biopsy port caps, skipped leak tests, or tap-water nontuberculous mycobacteria recontaminating scopes via failed AER final-rinse filtration.',
    ev: 'E-69'
  },
  {
    id: 'q688',
    mod: 'm20',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an epidemic respiratory surge when all built-in negative-pressure AIIRs are occupied, a hospital deploys portable in-room HEPA air cleaners inside single closed-door rooms (volume = 45 m3). If a portable HEPA unit delivers a verified Clean Air Delivery Rate (CADR) of 360 m3/hour, how many equivalent air changes per hour (eACH) does it add, and where should it be positioned?',
    opts: [
      '0.125 eACH; place directly behind the clinician’s chair blowing air across the patient toward the hallway door',
      '8.0 eACH (360 / 45); position un-obstructed near the patient’s breathing zone/head of bed so air is drawn FROM the clinician -> PAST the patient -> INTO the HEPA intake without blowing directly across one person onto another',
      '405 eACH; place inside a closed wooden closet so motor noise is muffled',
      '8.0 eACH; remove the internal HEPA cartridge monthly and wash it under a garden hose'
    ],
    ans: 1,
    expl: 'Equivalent ACH = Flow (m3/h) / Room Volume (m3) = 360 / 45 = 8.0 eACH (supplementing baseline room HVAC toward >=12 total ACH). Placement must capture patient plume directly without creating high-velocity cross-drafts from patient to staff, and HEPA filters are replaced—never washed.',
    ev: 'E-14'
  },
  {
    id: 'q689',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which front-door emergency-department package fulfills CDC Core Practices for Respiratory Hygiene / Cough Etiquette and early triage separation?',
    opts: [
      'Locking ED entrance doors until febrile coughing patients present a negative outpatient PCR print-out',
      'Multilingual visual signs at entrances, accessible medical masks, facial tissues, no-touch waste receptacles, >=60% ABHR dispensers at reception, immediate masking of coughing patients, and >=1–2 m spatial separation (or dedicated respiratory waiting area)',
      'Handing N95 respirators with exhalation valves to toddlers under 18 months old',
      'Spraying quaternary ammonium mist onto patients as they walk through the revolving door'
    ],
    ans: 1,
    expl: 'Source control and spatial separation at the very first point of facility entry stop respiratory spread in crowded triage lobbies before clinicians ever examine the patient.',
    ev: 'E-13'
  },
  {
    id: 'q690',
    mod: 'm20',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'While auditing PPE doffing at a smear-positive pulmonary TB isolation room (without an anteroom), the IPC lead watches a phlebotomist remove gloves, gown, eye shield, AND her N95 respirator inside the patient’s room beside the trash bin, then open the door and wash her hands in the corridor. What critical sequence error occurred?',
    opts: [
      'She removed her gloves before her gown instead of keeping bloody gloves on to open the door',
      'She removed her N95 respirator INSIDE the Airborne Isolation room while inhaling suspended infectious droplet nuclei; gloves, eye shield, and gown come off inside the doorway, whereas the N95 must stay sealed on until AFTER exiting the AIIR and closing the door, followed by removal by the rear straps and immediate hand hygiene',
      'She failed to snap the front filter cone of the N95 inward before dropping it',
      'No error occurred because all PPE must stay inside the patient’s trash bin'
    ],
    ans: 1,
    expl: 'Suspended M. tuberculosis droplet nuclei fill the air of an AIIR continuously; doffing the N95 before stepping outside and closing the negative-pressure door directly exposes the worker’s unprotected lungs at the last second.',
    ev: 'E-15'
  },

  /* ============================== MODULE m21 (q691–q727) ============================== */
  {
    id: 'q691',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under current ACOG/CDC perinatal Group B Streptococcus (GBS) guidelines, at what gestational age window should universal antenatal screening be performed, and what anatomical swabbing sequence maximizes culture yield?',
    opts: [
      'Swab the lower vagina (introitus) first and then insert the same swab (or dual swabs) through the anal sphincter into the rectum at 36 0/7 to 37 6/7 weeks gestation',
      'Collect a high endocervical swab with a speculum at 24 0/7 to 26 0/7 weeks gestation',
      'Collect an anterior nasal swab and throat swab at 12 0/7 weeks gestation',
      'Perform a sterile suprapubic bladder aspiration at 40 0/7 weeks gestation'
    ],
    ans: 0,
    expl: 'CDC/ACOG recommend universal GBS screening at 36 0/7 to 37 6/7 weeks gestation (providing a valid 5-week window through 41 weeks) using a single combined lower-vaginal then rectal swab without a speculum—never endocervical.',
    ev: 'E-64'
  },
  {
    id: 'q692',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A GBS-colonized parturient arrives in active labor at 39 weeks, receives her loading dose of intravenous Penicillin G (5 million units IV) at 08:15, and delivers precipitously at 09:30 (75 minutes later). Why must the pediatric team apply enhanced early-onset GBS sepsis observation to the newborn?',
    opts: [
      'Penicillin G takes 72 hours to cross the placenta in any measurable concentration',
      'Penicillin G is completely inactive against Streptococcus agalactiae and should have been oral azithromycin',
      'Intrapartum beta-lactam prophylaxis (Penicillin G, ampicillin, or cefazolin) achieves optimal protection against early-onset neonatal GBS disease only when administered >=4 hours prior to delivery',
      'Giving Penicillin G within 2 hours of birth causes neonatal kernicterus'
    ],
    ans: 2,
    expl: 'Adequate intrapartum GBS prophylaxis is defined strictly as >=4 hours of IV Penicillin G, ampicillin, or cefazolin before birth; shorter durations (<4 hours) or non-beta-lactam agents (clindamycin/vancomycin) are considered inadequate for neonatal risk stratification.',
    ev: 'E-64'
  },
  {
    id: 'q693',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which two prenatal histories mandate automatic intrapartum IV GBS antibiotic prophylaxis during labor WITHOUT needing to perform a 36-week rectovaginal GBS screening swab?',
    opts: [
      'Prior delivery of twins and maternal age >=35 years',
      'Maternal history of childhood tonsillectomy and Rh-negative blood type',
      'Gestational diabetes controlled by diet and a breech presentation at 32 weeks',
      '(1) A previous infant affected by invasive GBS disease, OR (2) GBS bacteriuria at any colony count detected during any trimester of the current pregnancy'
    ],
    ans: 3,
    expl: 'GBS bacteriuria at any concentration during the current pregnancy signifies heavy urogenital colonization, and a prior infant with invasive GBS sepsis signals high-risk host/strain susceptibility; both automatically indicate intrapartum IV prophylaxis without re-swabbing at 36 weeks.',
    ev: 'E-64'
  },
  {
    id: 'q694',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A GBS-positive pregnant patient at 38 weeks reports a documented history of severe IgE-mediated anaphylaxis and bronchospasm to amoxicillin. Her antenatal GBS isolate tested resistant to erythromycin and inducible clindamycin resistance positive (D-zone test positive). Which intrapartum IV prophylactic agent is indicated?',
    opts: [
      'Intravenous vancomycin (weight-based dosing), because high-risk anaphylaxis precludes cefazolin and inducible macrolide-lincosamide-streptogramin B (erm) resistance renders clindamycin clinically ineffective',
      'Intravenous cefazolin 2 g, because cephalosporins never cross-react in severe anaphylaxis',
      'Intravenous clindamycin 900 mg q8h despite the positive D-test',
      'Oral nitrofurantoin 100 mg given once at cervical dilation of 6 cm'
    ],
    ans: 0,
    expl: 'In patients at high risk for beta-lactam anaphylaxis, clindamycin may be used ONLY if the GBS isolate is confirmed susceptible to BOTH clindamycin and erythromycin (or erythromycin-resistant with a negative inducible D-test); otherwise IV vancomycin is mandatory.',
    ev: 'E-64'
  },
  {
    id: 'q695',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'For decades, some surgical teams delayed IV cefazolin prophylaxis in cesarean sections until AFTER umbilical cord clamping out of concern for masking neonatal sepsis cultures. What do WHO maternal peripartum guidelines and the 2023 SSI Compendium mandate?',
    opts: [
      'Withhold all IV antibiotics until 6 hours post-cesarean in the recovery ward',
      'Administer 7 days of oral amoxicillin-clavulanate starting after hospital discharge',
      'Administer single-dose IV antibiotic prophylaxis (e.g., cefazolin) 30–60 minutes BEFORE cesarean skin incision—achieving bactericidal tissue levels at incision and cutting maternal endometritis and wound SSI by nearly half without harming neonatal outcomes',
      'Irrigate the peritoneal cavity with gentamicin instead of giving pre-incision IV prophylaxis'
    ],
    ans: 2,
    expl: 'Large randomized trials and WHO maternal IPC guidelines prove that pre-incision IV prophylaxis (30–60 min before skin incision, rather than post-cord clamping) markedly reduces post-cesarean endometritis and incisional SSI without increasing neonatal sepsis workup hazards.',
    ev: 'E-64'
  },
  {
    id: 'q696',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A woman in active labor with ruptured membranes for 9 hours requires an intrapartum cesarean delivery. Alongside pre-incision IV cefazolin (plus azithromycin adjunct per protocol) and CHG-alcohol abdominal skin prep, what mucosal antisepsis step significantly reduces postoperative endometritis?',
    opts: [
      'Flushing the urinary bladder with 0.5% sodium hypochlorite via the Foley catheter',
      'Packing the rectum with dry sterile iodoform gauze during hysterotomy',
      'Spraying 95% denatured ethanol directly onto the cervix prior to incision',
      'Pre-cesarean vaginal cleansing for >=30 seconds using aqueous povidone-iodine (or a low-alcohol chlorhexidine formulation specifically approved for vaginal mucosa) immediately before surgery'
    ],
    ans: 3,
    expl: 'Ascending polymicrobial vaginal flora colonize the lower uterine segment during labor/ROM; WHO and the 2023 SSI Compendium recommend pre-cesarean vaginal antisepsis with povidone-iodine (or mucosa-approved CHG) to cut post-cesarean endometritis.',
    ev: 'E-64'
  },
  {
    id: 'q697',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An obstetric admissions unit routinely shaves every laboring woman’s pubic and perineal hair using disposable safety razors upon arrival "to keep episiotomy and cesarean incisions clean." What does WHO maternal peripartum guidance state?',
    opts: [
      'Routine perineal/pubic shaving prior to vaginal birth or cesarean is NOT recommended—razor micro-abrasions colonize rapidly with skin pathogens and increase surgical-site/perineal infection risk; avoid hair removal or use electric single-use clippers only if hair physically obstructs surgical closure',
      'Shaving should be performed 24 hours BEFORE admission at home using a straight razor so cuts scab over',
      'Depilatory sulfuric acid creams should be applied to the labia during the second stage of labor',
      'Razor shaving is a WHO Core Component 1 indicator of obstetric quality'
    ],
    ans: 0,
    expl: 'WHO explicitly recommends against routine pubic/perineal shaving before vaginal or cesarean delivery because razor micro-lacerations harbor Staphylococcus and Gram-negative bacilli, elevating maternal SSI and discomfort with zero clinical benefit.',
    ev: 'E-64'
  },
  {
    id: 'q698',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient presents at 38 weeks with Prelabor Rupture of Membranes (PROM) prior to active contractions. Why do WHO peripartum guidelines strictly restrict digital vaginal examinations in this setting?',
    opts: [
      'Digital vaginal exams stimulate immediate uterine inversion',
      'Latex exam gloves neutralize endogenous vaginal Lactobacillus hydrogen peroxide',
      'Repeated digital cervical exams mechanically carry cervicovaginal flora across the ruptured fetal membranes into the amniotic cavity—escalating chorioamnionitis, postpartum endometritis, and early-onset neonatal sepsis proportionate to exam count',
      'Sterile speculum visualization carries a 10-fold higher infection rate than hourly digital exams'
    ],
    ans: 2,
    expl: 'Every digital vaginal examination after membrane rupture introduces ascending bacteria into the uterus; clinically unnecessary exams must be avoided (using sterile speculum assessment when needed before active labor and adhering strictly to WHO >=4-hour active-labor intervals).',
    ev: 'E-64'
  },
  {
    id: 'q699',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In primary rural birthing centers and humanitarian maternity tents, WHO’s foundational "Six Cleans" framework prevents both maternal puerperal sepsis and neonatal tetanus (Clostridium tetani). Which list accurately states all Six Cleans?',
    opts: [
      'Clean floors, clean windows, clean curtains, clean shoes, clean clipboards, and clean masks',
      'Clean bathroom, clean pillow, clean thermometer, clean stethoscope, clean wheelchair, and clean stretcher',
      'Clean scalpels, clean sutures, clean urinary catheters, clean IV lines, clean oxygen masks, and clean incubators',
      'Clean hands of the birth attendant, clean perineum, clean delivery surface, clean (sterile) cord-cutting instrument, clean (sterile) cord tie/clamp, and clean cord care'
    ],
    ans: 3,
    expl: 'WHO’s Six Cleans (clean hands, clean perineum, clean delivery surface, sterile cord-cutting blade/scissors, sterile cord tie/clamp, and clean dry cord care—or 7.1% chlorhexidine digluconate cord application where neonatal mortality is high and harmful traditional applications occur) drastically curb puerperal sepsis and neonatal tetanus.',
    ev: 'E-64'
  },
  {
    id: 'q700',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Forty-eight hours after an uncomplicated spontaneous vaginal delivery, a mother readmits in septic shock with severe lower abdominal tenderness and blood/uterine cultures growing Group A Streptococcus (Streptococcus pyogenes, GAS). How should the hospital IPC team treat EVEN A SINGLE postpartum invasive GAS case?',
    opts: [
      'Treat it as a sentinel healthcare-associated event: place patient on Contact + Droplet Precautions for the first 24 hours of effective antibiotic therapy, save the GAS isolate for emm typing/WGS, review delivery contacts, and investigate potential asymptomatic pharyngeal/vaginal/rectal GAS carriage among epidemiological delivery staff if linked or if >=2 cases occur',
      'Log it in the routine annual antibiogram without investigating unless 10 mothers die in one month',
      'Fumigate the Labor & Delivery HVAC ducts because GAS is an environmental waterborne saprophyte',
      'Culture every unopened sterile obstetrical drape pack in Central Sterile Supply'
    ],
    ans: 0,
    expl: 'Group A Streptococcus is NOT normal vaginal flora; postpartum GAS endometritis/toxic shock carries rapid lethality and is classically seeded by droplets or asymptomatic pharyngeal, anal, vaginal, or skin carriage in an attending healthcare worker, making a single case an urgent IPC sentinel trigger.',
    ev: 'E-64'
  },
  {
    id: 'q701',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two mothers delivered 5 days apart in Labor Room 3 develop invasive emm28 Streptococcus pyogenes puerperal endometritis. Throat swabs of all attending midwives, obstetricians, and anesthesiologists are negative, yet a third case occurs the next week. Which anatomical carrier sites were missed in the staff screening?',
    opts: [
      'Hair follicles of the eyebrows and external ear canals only',
      'Subungual toenail beds and dorsum of the feet',
      'Vaginal, perianal/rectal, and non-intact skin/dermatitis lesion sites—which are classic silent "shedder" reservoirs in surgical and obstetric GAS outbreaks even when throat swabs are negative',
      'Clean midstream urine cultures of asymptomatic staff'
    ],
    ans: 2,
    expl: 'Numerous landmark obstetric and surgical GAS outbreaks persisted after negative staff throat cultures until rectal/perianal, vaginal, and chronic skin-lesion swabs identified an asymptomatic carrier shedding GAS during deliveries.',
    ev: 'E-64'
  },
  {
    id: 'q702',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newborn is delivered vaginally to a mother discovered at crowning to have active primary ulcerative genital Herpes Simplex Virus (HSV-2) lesions. Under CDC Appendix A, what inpatient precautions apply to this asymptomatic exposed neonate?',
    opts: [
      'Airborne Precautions in an AIIR for 28 days',
      'Standard Precautions without barriers because the infant currently has intact skin',
      'Droplet Precautions for 24 hours only',
      'Contact Precautions for asymptomatic neonates exposed during vaginal birth to active maternal genital HSV (alongside surface HSV viral swabs/PCR at ~24 hours of life and specialist preemptive evaluation)'
    ],
    ans: 3,
    expl: 'Primary maternal genital HSV at vaginal delivery carries a 30%–50% neonatal transmission risk; CDC Appendix A specifies Contact Precautions for exposed infants delivered vaginally (or by C-section after prolonged ruptured membranes) and for any neonate with mucocutaneous/disseminated HSV.',
    ev: 'E-68'
  },
  {
    id: 'q703',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During which exact maternal onset window around childbirth does maternal primary Varicella (chickenpox) pose the highest risk of severe life-threatening neonatal disseminated varicella—mandating immediate VariZIG administration to the newborn plus Airborne + Contact isolation?',
    opts: [
      'Maternal varicella rash onset from 5 days BEFORE delivery through 2 days AFTER delivery',
      'Maternal varicella occurring at 8 weeks gestation in the first trimester',
      'Maternal localized herpes zoster (shingles) on the shoulder 3 weeks prior to delivery',
      'Maternal varicella vaccination completed 2 years prior to conception'
    ],
    ans: 0,
    expl: 'When maternal varicella rash erupts <=5 days before through 2 days after delivery, transplacental viremia infects the fetus BEFORE maternal protective IgG antibodies have time to develop and cross the placenta, risking severe neonatal varicella; VariZIG + Airborne/Contact precautions (through Day 28) are required.',
    ev: 'E-12'
  },
  {
    id: 'q704',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three healthy mothers on a maternity ward develop acute iatrogenic bacterial meningitis caused by Streptococcus salivarius (oral viridans group streptococci) 18–24 hours after receiving labor epidural analgesia from the same clinician. Which breach of CDC Safe Injection / Spinal Asepsis practices specifically causes this syndrome?',
    opts: [
      'Using 0.5% chlorhexidine-in-alcohol skin prep allowed to dry fully before needle insertion',
      'Performing lumbar/epidural puncture while talking WITHOUT wearing a surgical face mask, allowing oral pharyngeal droplets of viridans streptococci to contaminate the spinal needle or catheter hub (or reusing multi-accessed saline syringes)',
      'Wearing sterile surgical gloves rated to ASTM D3577',
      'Keeping single-dose preservative-free bupivacaine vials strictly one-patient-only'
    ],
    ans: 1,
    expl: 'CDC Isolation Precautions Section IV.H makes wearing a surgical face mask a Category IB strict mandate whenever placing a catheter or injecting material into the spinal canal or subdural/epidural space, specifically to prevent oral viridans streptococcal meningitis clusters.',
    ev: 'E-08'
  },
  {
    id: 'q705',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 24-week-gestation, 640-gram extremely low-birthweight (ELBW) neonate on Day 1 of life requires umbilical catheterization in the NICU. Why must standard adult 2% chlorhexidine gluconate in 70% isopropyl alcohol NOT be applied liberally and left un-rinsed on this infant’s abdomen?',
    opts: [
      'Preterm skin lacks acid mantle pH, causing CHG to turn bright purple',
      'Extreme preterm infants (<28 weeks / <1,000 g in the first weeks of life) have a thin, unkeratinized stratum corneum just 2–3 cell layers thick—risking full-thickness chemical burns, necrosis, and systemic alcohol/CHG absorption unless gestational/chronologic-age NICU protocols (e.g., aqueous antiseptic / gentle sterile saline or water removal of excess) are strictly followed',
      'Chlorhexidine stimulates immediate premature closure of the ductus arteriosus',
      '70% alcohol feeds Candida parapsilosis growth on premature skin'
    ],
    ans: 1,
    expl: 'CDC NICU CLABSI guidance stresses carefully balancing antisepsis efficacy against severe chemical burns in extreme preterms by defining exact gestational/chronologic-age thresholds and wiping off residual antiseptic with sterile water/saline when indicated.',
    ev: 'E-65'
  },
  {
    id: 'q706',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does the CDC Intravascular Catheter Guideline specifically prohibit applying tincture of iodine for skin antisepsis before inserting umbilical arterial or venous catheters in neonates?',
    opts: [
      'Tincture of iodine stains polyurethane catheters opaque so blood return cannot be seen',
      'High transcutaneous absorption of concentrated iodide across neonatal skin suppresses the neonatal thyroid gland (Wolff-Chaikoff effect), causing transient or severe neonatal hypothyroidism and neurodevelopmental risk',
      'Iodine is completely ineffective against Staphylococcus epidermidis',
      'Tincture of iodine reacts with radiant warmers to ignite cotton blankets'
    ],
    ans: 1,
    expl: 'CDC Intravascular Catheter Guidelines state: "Avoid tincture of iodine because of the potential deleterious effect on the neonatal thyroid" (transcutaneous iodide overload causing neonatal hypothyroidism).',
    ev: 'E-63'
  },
  {
    id: 'q707',
    mod: 'm21',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An environmental services vendor proposes using a concentrated phenolic disinfectant (ortho-phenylphenol / ortho-benzyl-para-chlorophenol) to clean infant bassinets, radiant warmers, and closed NICU incubators. Why is this an absolute "Never Event" in neonatal care?',
    opts: [
      'Phenolics craze acrylic incubator walls only without harming infants',
      'Phenolic disinfectants have zero bactericidal activity against Gram-positive cocci',
      'Phenolic residues absorb across newborn skin and inhale inside incubators, displacing bilirubin from albumin and inhibiting hepatic conjugation—causing severe neonatal hyperbilirubinemia and permanent brain-damaging kernicterus',
      'Phenolics convert sterile humidifier water into hydrochloric acid'
    ],
    ans: 2,
    expl: 'Landmark nursery epidemics of severe idiopathic hyperbilirubinemia and fatal kernicterus were traced directly to phenolic disinfectants used on bassinets/mattresses/laundry; phenolics must NEVER be used on nursery bassinets or incubators (and even approved non-phenolic disinfectants on occupied/empty infant equipment must follow strict IFU rinsing/drying).',
    ev: 'E-65'
  },
  {
    id: 'q708',
    mod: 'm21',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'How should closed neonatal incubators be scheduled and handled during deep cleaning and disinfection for long-stay preterm infants in the NICU?',
    opts: [
      'Spray disinfectant aerosol inside the portholes twice daily while the ventilated 800 g infant remains inside',
      'Never clean an incubator until the infant reaches 40 weeks corrected age and discharges home',
      'Transfer the preterm infant into a clean, pre-warmed replacement incubator at scheduled intervals (typically every 5–7 days per manufacturer IFU and weight tier), disassemble removable trays/mattress/fan cover in a dedicated reprocessing area, clean, disinfect with an IFU-approved non-phenolic agent, rinse/air-dry completely, and reassemble',
      'Immerse the entire wired incubator base into a Hubbard hydrotherapy tub'
    ],
    ans: 2,
    expl: 'Spraying volatile disinfectants inside an occupied closed incubator exposes fragile premature lungs and skin to toxic vapors while leaving hidden fan impellers and water reservoirs dirty; scheduled swap-outs into pre-warmed disinfected incubators protect both thermoregulation and sepsis prevention.',
    ev: 'E-65'
  },
  {
    id: 'q709',
    mod: 'm21',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three 26-week preterm infants in humidified double-walled incubators develop fulminant Pseudomonas aeruginosa pneumonia and bacteremia within 5 days. Audit reveals staff refilling warm incubator humidity reservoirs from a plastic jug filled at the nursery tap. What rule was violated?',
    opts: [
      'Incubator humidity chambers must be filled exclusively with 0.9% normal saline',
      'Tap water is safe in incubators if two drops of povidone-iodine are added weekly',
      'ONLY sterile water (single-use sterile containers, never tap water or non-sterile bulk distilled jugs) may be placed into NICU incubator humidifiers, nebulizers, or respiratory humidifiers—and reservoirs must be drained, cleaned/sterilized, and dried on schedule rather than "topped off"',
      'Humidity should be maintained at 99% using ultrasonic room foggers filled with well water'
    ],
    ans: 2,
    expl: 'Incubator humidity chambers operate at 35–37 C—an ideal incubator for tap-water Pseudomonas aeruginosa, Ralstonia, Burkholderia, and Legionella; CDC NICU guidance strictly mandates sterile water only.',
    ev: 'E-65'
  },
  {
    id: 'q710',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During night-shift gavage feedings in a busy NICU pod, a nurse inadvertently administers 15 mL of unpasteurized expressed breast milk labeled for Bed 4 into the nasogastric tube of the infant in Bed 5. After immediate clinical stabilization and parental transparency, why must this misadministration be managed under the hospital’s bloodborne/body-fluid exposure protocol?',
    opts: [
      'Wrong-mother expressed human milk carries documented transmission risk for HIV, Hepatitis B, Hepatitis C, HTLV-I/II, and Cytomegalovirus (CMV in VLBW preterms)—requiring two-identifier/barcode verification to prevent it, and immediate source-mother & recipient evaluation/PEP protocol if an error occurs',
      'Human milk contains ABO isohemagglutinins that cause immediate acute hemolytic transfusion reactions in the stomach',
      'No infectious evaluation is needed because gastric acid in preterm neonates is pH 0.5 and kills all viruses instantly',
      'Only bacterial stool cultures are needed 6 months later'
    ],
    ans: 0,
    expl: 'Expressed human milk is a biologic body fluid capable of transmitting HIV, HBV, HCV, CMV (severe sepsis-like syndrome in <32-wk CMV-seronegative preterms), and bacteria; CDC mandates two-identifier verification (like blood products) and a formal body-fluid exposure response for any milk mix-up.',
    ev: 'E-65'
  },
  {
    id: 'q711',
    mod: 'm21',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An outbreak of Serratia marcescens and Cronobacter sakazakii sepsis strikes four breastmilk-fed NICU neonates. Investigation reveals mothers and nurses rinsing reusable breast-pump flanges, valves, and collection bottles directly in the NICU patient-room handwashing sink and setting them on paper towels beside the faucet to dry. Why is this catastrophic?',
    opts: [
      'Cold tap water curdles milk fat onto polypropylene plastic',
      'Handwashing sink drains and P-traps harbor dense Gram-negative biofilms (Serratia, Pseudomonas, Klebsiella, Cronobacter) that splash directly onto rinsed pump parts and wet countertop towels, inoculating expressed human milk with lethal bacterial loads',
      'Handwashing soap strips immunoglobulin A from the outside of plastic bottles',
      'Stainless-steel sinks demagnetize electronic breast pumps'
    ],
    ans: 1,
    expl: 'Multiple fatal NICU Cronobacter, Pseudomonas, and Serratia outbreaks were traced directly to washing or drying breast-pump collection kits in clinical handwashing sinks; CDC strictly forbids washing feeding or pump equipment directly in sinks.',
    ev: 'E-65'
  },
  {
    id: 'q712',
    mod: 'm21',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which breast-pump collection kit workflow satisfies CDC NICU human-milk safety guidance?',
    opts: [
      'Share one pump flange and tubing set across four mothers per day after wiping with an alcohol prep pad',
      'Provide dedicated single-mother sterile/disposable kits (replaced every 24 h) OR wash disassembled reusable kits in a dedicated clean washbasin (never directly on the sink basin) with detergent + safe water away from patient sinks, sanitize via steam/dishwasher/autoclave per IFU, and air-dry thoroughly on a clean rack outside splash zones',
      'Soak breast-pump flanges in 2.4% glutaraldehyde at the bedside and feed without rinsing',
      'Store wet unwashed breast-pump valves inside a sealed plastic Ziploc bag between pumpings all week'
    ],
    ans: 1,
    expl: 'Single-user dedicated pump kits must either be sterile single-day disposables or disassembled, washed in a dedicated clean basin away from handwashing sinks, thermally sanitized/sterilized, and completely air-dried before storage.',
    ev: 'E-65'
  },
  {
    id: 'q713',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'According to the CDC Guidelines for the Prevention of Intravascular Catheter-Related Infections, what are the maximum recommended dwell durations for neonatal Umbilical Arterial Catheters (UACs) and Umbilical Venous Catheters (UVCs) when uncomplicated?',
    opts: [
      'UAC: <=24 hours; UVC: <=48 hours',
      'UAC: <=14 days; UVC: <=5 days',
      'UAC: <=30 days; UVC: <=60 days',
      'Remove and do not replace UACs as soon as possible and ideally <=5 days; remove and do not replace UVCs as soon as possible and up to <=14 days if managed aseptically (replacing with a PICC if central access is still needed)'
    ],
    ans: 3,
    expl: 'CLABSI and thrombosis hazard climbs steeply after Day 5 for umbilical arterial catheters (<=5 days max) and after Day 14 for umbilical venous catheters (<=14 days max) when aseptic insertion/maintenance is maintained; remove immediately if any sign of CRBSI, vascular insufficiency, or thrombosis appears.',
    ev: 'E-63'
  },
  {
    id: 'q714',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does CDC’s 2020–2024 NICU Staphylococcus aureus guideline address BOTH methicillin-susceptible S. aureus (MSSA) AND MRSA via active surveillance and targeted decolonization during increased incidence/outbreaks, rather than focusing solely on MRSA?',
    opts: [
      'MSSA spontaneously acquires mecA within 2 hours inside premature lungs',
      'In NICU preterm neonates, invasive MSSA infections occur far more frequently than MRSA and cause comparable morbidity and mortality—accounting for the majority of total S. aureus neonatal bacteremias and deaths',
      'Beta-lactam antibiotics are illegal to prescribe in neonatal intensive care units',
      'MSSA cannot be killed by alcohol-based handrubs'
    ],
    ans: 1,
    expl: 'While MRSA requires Contact Precautions, MSSA causes 2.5–3 times more invasive NICU infections than MRSA with equally devastating neonatal mortality; CDC NICU guidance therefore encompasses active surveillance + targeted mupirocin/antiseptic decolonization for invasive S. aureus broadly when burden rises.',
    ev: 'E-65'
  },
  {
    id: 'q715',
    mod: 'm21',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Modern Level IV NICUs increasingly adopt "waterless patient-zone care" (removing sinks from immediate incubator bays or using sterile water for early preterm skin care). What clinical hazard drives this architectural shift?',
    opts: [
      'Preventing preterm neonates from hearing running faucet noise',
      'Eliminating persistent hospital plumbing reservoirs of MDR Pseudomonas aeruginosa, Serratia marcescens, Elizabethkingia, and Stenotrophomonas maltophilia from splashing onto fragile infants, central lines, and respiratory circuits',
      'Conserving municipal water bills by 50%',
      'Replacing all hand hygiene in the NICU with dry talcum powder'
    ],
    ans: 1,
    expl: 'Waterless NICU patient-care protocols (relying on ABHR when hands are not visibly soiled, placing handwashing sinks outside immediate incubator splash zones, and using sterile water/single-use warmed cloths for neonatal bathing) have repeatedly terminated refractory Gram-negative NICU outbreaks.',
    ev: 'E-65'
  },
  {
    id: 'q716',
    mod: 'm21',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A NICU experiences four bloodstream infections with Elizabethkingia meningoseptica and Pseudomonas aeruginosa. Investigation finds nurses thawing frozen syringes and bottles of expressed breast milk by submerging them in shared warm tap-water cups and electric water-bath warmers. What is the required replacement practice?',
    opts: [
      'Add 1% quaternary ammonium to the warm tap-water thawing bath',
      'Microwave frozen breast milk bottles on high power for 90 seconds',
      'Eliminate wet water-bath milk warmers completely; thaw/warm human milk and infant feeds using waterless dry-air or dry thermal-bead warmers (with single-use barrier liners disinfected between feeds) or controlled refrigerator thawing',
      'Boil expressed maternal milk at 100 C for 15 minutes at the bedside'
    ],
    ans: 2,
    expl: 'Warm water baths rapidly grow >10^7 CFU/mL of waterborne Gram-negatives (Pseudomonas, Elizabethkingia, Burkholderia) that wick under bottle screw-caps and contaminate caregivers’ hands; waterless dry milk warmers eliminate this classic NICU sepsis source.',
    ev: 'E-65'
  },
  {
    id: 'q717',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult ward nurse floating to the NICU prepares to remove and re-site a patent, clean, non-tender 24-gauge peripheral IV catheter in a 1,200 g neonate solely because it reached 72 hours of dwell time. What does the CDC Intravascular Catheter Guideline instruct for pediatric and neonatal short PIVs?',
    opts: [
      'Replace neonatal PIVs every 24 hours regardless of vein scarcity',
      'Replace pediatric and neonatal peripheral IV catheters ONLY when clinically indicated (e.g., phlebitis, infiltration/extravasation, occlusion, or infection)—NOT on a routine 72–96 hour clock—while inspecting the site closely every shift/hour',
      'Convert every neonatal PIV into a femoral arterial catheter at 72 hours',
      'Flush blocked neonatal PIVs forcefully with a 1 mL tuberculin syringe until resistance pops'
    ],
    ans: 1,
    expl: 'Because fragile neonatal/pediatric veins are scarce and repeated skin punctures carry independent infection and trauma risk without lowering phlebitis rates, CDC Category IB guidance mandates replacing pediatric PIVs only when clinically indicated.',
    ev: 'E-63'
  },
  {
    id: 'q718',
    mod: 'm21',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Five preterm infants develop severe healthcare-associated adenoviral keratoconjunctivitis 4–7 days after weekly Retinopathy of Prematurity (ROP) screening exams. The consulting ophthalmologist carried one set of metal eyelid specula and scleral depressors in a pocket case, wiping them with a 70% isopropyl alcohol pad between babies. What reprocessing standard was violated?',
    opts: [
      'Eyelid specula and scleral depressors contact ocular mucous membranes (Spaulding Semicritical—prioritized for sterile/autoclaved single-patient sets in NICU!) and non-enveloped Adenovirus resists 70% alcohol wipes; every infant must have a dedicated sterile (steam-autoclaved or single-use sterile) speculum and depressor',
      '95% ethanol pads should have been used instead of 70% isopropyl alcohol',
      'Specula should be rinsed in the NICU room handwashing sink between infants',
      'Topical proparacaine multi-dose bottle tips should touch each infant’s eyelashes directly'
    ],
    ans: 0,
    expl: 'Shared inadequately disinfected ROP eyelid specula/depressors and multi-patient eye drops have caused catastrophic NICU adenovirus and Serratia eye/systemic outbreaks; dedicated sterile autoclaved or single-use sterile ROP instrument packs per infant are mandatory.',
    ev: 'E-59'
  },
  {
    id: 'q719',
    mod: 'm21',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Genetic typing links eight cases of Serratia marcescens bloodstream infection and conjunctivitis in a Level III NICU to squeeze bottles of non-sterile baby shampoo and skin emollient shared across pods, plus a nurse wearing sculpted acrylic fingernail extensions. Which dual policy stops both pathways?',
    opts: [
      'Keep shared bulk lotion bottles if warmed inside incubators, and cover acrylic nails with vinyl gloves',
      'Mandate single-patient small-volume skin-care products (discarded at discharge, never refilled/topped off) AND strictly enforce zero artificial/acrylic/gel fingernails and natural nail tips <1/4 inch (<6 mm) for all NICU healthcare personnel',
      'Autoclave baby shampoo bottles at 134 C weekly',
      'Add gentamicin eye drops into every bottle of baby lotion'
    ],
    ans: 1,
    expl: 'Extrinsically contaminated shared lotions/soaps and subungual Gram-negative/yeast carriage under artificial fingernails (linked directly to fatal NICU Pseudomonas, Serratia, and Klebsiella outbreaks in CDC guidelines) are completely preventable via single-patient products and strict nail rules.',
    ev: 'E-07'
  },
  {
    id: 'q720',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A mother diagnosed at delivery with smear-positive, untreated cavitary drug-susceptible pulmonary tuberculosis gives birth to a healthy-appearing term infant. How are airborne transmission and feeding managed immediately postpartum?',
    opts: [
      'Room mother and unmasked newborn together immediately because maternal colostrum blocks airborne M. tuberculosis',
      'Place mother in an AIIR on multidrug TB therapy; temporarily separate mother and newborn until the mother is on effective therapy, clinically improving/evaluated, and the infant has had congenital/active TB excluded and started on isoniazid preventive therapy—meanwhile feeding the infant mother’s expressed breast milk!',
      'Permanently prohibit mother’s expressed breast milk because M. tuberculosis is primarily milk-borne',
      'Administer live BCG vaccine to the newborn on Day 1 while starting infant isoniazid simultaneously so INH kills the BCG'
    ],
    ans: 1,
    expl: 'Untreated smear-positive cavitary maternal TB infects the newborn via airborne droplet nuclei—NOT via breast milk (absent tuberculous mastitis); temporary airborne separation until both mother (effective therapy/mask) and infant (active TB ruled out + preventive therapy) are protected allows safe feeding of expressed maternal milk.',
    ev: 'E-12'
  },
  {
    id: 'q721',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A postpartum mother develops localized recurrent Herpes Simplex Virus (HSV) vesicles on her right areola and nipple, while her left breast has completely intact, lesion-free skin. What breastfeeding IPC guidance applies?',
    opts: [
      'Direct breastfeeding and feeding expressed milk from the affected right breast must be withheld (pump and discard milk from the right breast to maintain supply) until all breast lesions have completely crusted and healed; she may breastfeed/express from the unaffected left breast provided the right breast lesions are completely covered and strict hand hygiene is performed',
      'Encourage direct nursing on the vesicular right nipple because neonatal saliva neutralizes HSV',
      'Permanently wean the infant onto unpasteurized goat milk',
      'Place the infant in a negative-pressure AIIR for 21 days'
    ],
    ans: 0,
    expl: 'Direct oral contact with active herpetic breast lesions (or milk contaminated across an areolar lesion) causes severe neonatal HSV; covering the affected breast and pumping-to-discard on that side until healed allows safe nursing from the contralateral intact breast.',
    ev: 'E-68'
  },
  {
    id: 'q722',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A mother who is HBsAg-positive and HBeAg-positive delivers a 3,100 g newborn vaginally at 02:00. What exact post-exposure immunoprophylaxis regimen and timing prevent ~90%–95% of perinatal chronic Hepatitis B infections?',
    opts: [
      'Delay vaccination until the 2-month outpatient well-baby visit and avoid breastfeeding',
      'Give HBIG (0.5 mL IM) ONLY within 7 days without Hepatitis B vaccine',
      'Administer BOTH single-antigen Hepatitis B vaccine AND Hepatitis B Immune Globulin (HBIG 0.5 mL IM) into two different anatomical thigh muscles within 12 hours of birth (followed by completion of the vaccine series and post-vaccination HBsAg + anti-HBs testing at 9–12 months)',
      'Perform immediate cesarean hysterectomy and wash the newborn in 0.5% chlorine'
    ],
    ans: 2,
    expl: 'Perinatal HBV transmission carries a ~90% risk of lifelong chronic cirrhosis/HCC risk if untreated; giving BOTH HepB birth-dose vaccine + HBIG at separate IM sites within 12 hours of birth prevents ~95% of infections, and breastfeeding is safe and encouraged once birth immunoprophylaxis is given.',
    ev: 'E-39'
  },
  {
    id: 'q723',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During cesarean delivery, an obstetric resident prepares to deliver the placenta by inserting a gloved hand into the uterine cavity for manual cleavage rather than applying gentle controlled cord traction with uterine massage. What does WHO maternal peripartum IPC guidance warn regarding placental removal method?',
    opts: [
      'Manual uterine removal of the placenta carries a significantly higher rate of postoperative endometritis and blood loss than controlled cord traction; reserve manual extraction strictly for retained/adherent placenta or acute hemorrhage',
      'Manual removal cuts post-cesarean endometritis by 80% compared with cord traction',
      'Placental delivery method has zero relationship with intrauterine bacterial contamination',
      'The placenta should be left inside the uterus for 48 hours after cesarean closure'
    ],
    ans: 0,
    expl: 'Randomized trials synthesized in WHO maternal peripartum guidelines confirm that routine manual placental extraction during cesarean section significantly increases postpartum endometritis compared with controlled cord traction.',
    ev: 'E-64'
  },
  {
    id: 'q724',
    mod: 'm21',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Kangaroo Mother Care (prolonged skin-to-skin contact) reduces preterm neonatal sepsis and mortality by stabilizing thermoregulation and colonizing the infant with protective maternal commensals rather than ICU Gram-negatives. Which IPC safeguards support safe Kangaroo Care in the NICU?',
    opts: [
      'Ban all skin-to-skin contact until the infant weighs >3,500 g',
      'Screen participating parents daily for acute respiratory, enteric, or vesicular/purulent skin infections, ensure parental hand hygiene before and after handling, provide a clean open-front gown/clean chest skin, and secure vascular/respiratory lines aseptically during transfer',
      'Spray the mother’s bare chest with 0.5% sodium hypochlorite immediately before placing the preterm infant',
      'Require parents to wear PB70 Level 4 Ebola coveralls during skin-to-skin holding'
    ],
    ans: 1,
    expl: 'Kangaroo Mother Care is strongly protective against nosocomial sepsis when paired with routine visitor illness screening, parental hand hygiene, clean chest/clothing hygiene, and secure line-handling support.',
    ev: 'E-65'
  },
  {
    id: 'q725',
    mod: 'm21',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three VLBW neonates receiving intravenous lipid emulsions via central lines develop Malassezia pachydermatis / Candida parapsilosis fungemia. Alongside hand-hygiene and nail audits, what maximum replacement interval does the CDC Intravascular Catheter Guideline mandate for IV tubing sets administering lipid emulsions alone?',
    opts: [
      'Replace lipid emulsion IV administration sets within 24 hours of initiating the infusion',
      'Leave lipid emulsion IV tubing connected continuously for 7 full days like crystalloid lines',
      'Replace lipid tubing only once every 14 days when the UVC is removed',
      'Flush old lipid residue back into the multi-use fat-emulsion bottle each morning'
    ],
    ans: 0,
    expl: 'Lipophilic yeasts (Malassezia, Candida parapsilosis) and Gram-negative bacilli multiply rapidly in intravenous fat emulsions; whereas non-blood/non-lipid IV tubing can stay up to 7 days (96h–7d), lipid emulsion tubing MUST be replaced within 24 hours.',
    ev: 'E-63'
  },
  {
    id: 'q726',
    mod: 'm21',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an antenatal ultrasound clinic, a sonographer uses a latex probe sheath over a transvaginal ultrasound probe to measure cervical length, strips off the sheath afterward, and wipes the probe with a low-level quaternary ammonium wipe before putting on a fresh sheath for the next patient. Why is this non-compliant with Spaulding classification?',
    opts: [
      'Latex probe sheaths have a 1%–8% micro-perforation/removal-contamination rate, and endocavity vaginal/rectal probes are Spaulding Semicritical devices contacting mucous membranes—requiring removal of cover, detergent cleaning, AND validated High-Level Disinfection (e.g., automated H2O2 mist, UV-C chamber, or OPA soak per IFU) after EVERY patient',
      'Transvaginal probes are Spaulding Critical devices that must be steam-autoclaved at 134 C for 18 minutes',
      'Quaternary ammonium wipes dissolve piezoelectric crystals only on Thursdays',
      'No disinfection is needed if two condoms are placed over the probe'
    ],
    ans: 0,
    expl: 'Barrier sheaths/condoms do NOT change the Spaulding classification of a semicritical endocavity ultrasound transducer: clean + High-Level Disinfection (active against HPV, HSV, Chlamydia, HIV, HBV, and MDROs) is mandatory between every single patient.',
    ev: 'E-26'
  },
  {
    id: 'q727',
    mod: 'm21',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During neonatal resuscitation readiness checks on a Labor & Delivery radiant warmer, the IPC nurse finds a reusable metal Miller 0 laryngoscope blade and handle sitting unwrapped in an open drawer after having been "wiped with an alcohol pad" following a previous meconium-stained delivery. What reprocessing rule applies?',
    opts: [
      'Laryngoscope blades contact oral/pharyngeal mucous membranes (often blood-tinged) and are Spaulding Semicritical devices requiring cleaning + High-Level Disinfection or steam sterilization (or sterile single-use blades), AND the reusable handle must also be cleaned/disinfected per IFU before packaged clean storage',
      'Alcohol pads achieve full sterilization of laryngoscope blades in 5 seconds',
      'Only adult laryngoscope blades require HLD; neonatal blades are Noncritical',
      'Keep the used laryngoscope blade submerged in a cup of tap water on the warmer shelf'
    ],
    ans: 0,
    expl: 'Multiple fatal neonatal Pseudomonas and Serratia outbreaks in delivery suites and NICUs were traced to inadequately cleaned laryngoscope blades or contaminated blade-hinge/handle crevices; blades require packaged HLD/sterilization (or single-use sterile blades) and handles require validated disinfection.',
    ev: 'E-26'
  },

  /* ============================== MODULE m22 (q728–q764) ============================== */
  {
    id: 'q728',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A volunteer charity donates plush teddy bears, wooden jigsaw puzzles, and hollow squeaky rubber bath ducks for the inpatient pediatric ward’s shared playroom and tub room. How should the IPC lead screen these donations?',
    opts: [
      'Place all three items into the shared playroom provided EVS sprays them with air freshener weekly',
      'Prohibit shared plush/stuffed fabric toys (unless given permanently to a single child and never shared), unsealed porous wood, and hollow water-retaining bath toys (notorious internal Pseudomonas aeruginosa reservoirs); restrict shared playroom toys strictly to hard, non-porous, smooth items cleaned and disinfected between children',
      'Autoclave the rubber bath ducks once a month and keep squeezing bathwater through them',
      'Store plush bears inside Contact Precautions rooms and return them to the playroom bin each evening'
    ],
    ans: 1,
    expl: 'Children mouth toys and shed RSV, rotavirus, norovirus, and MDROs onto shared play items, while hollow squirt bath toys harbor thick internal Pseudomonas biofilms linked to pediatric oncology outbreaks; shared toys must be non-porous, non-water-retaining, and disinfected after use.',
    ev: 'E-71'
  },
  {
    id: 'q729',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which hospitalized pediatric patient may safely attend a supervised group session in the pediatric ward playroom?',
    opts: [
      'A 5-year-old on Contact Precautions for acute Rotavirus diarrhea whose stool has slowed to twice today',
      'A 3-year-old with RSV bronchiolitis who is afebrile on room air',
      'An 8-year-old recovering from laparoscopic appendectomy for non-perforated appendicitis who is afebrile, continent, has dry covered incisions, and has zero respiratory, enteric, or rash symptoms (after hand hygiene)',
      'A 6-year-old on Day 2 of azithromycin for Bordetella pertussis'
    ],
    ans: 2,
    expl: 'Children on ANY Transmission-Based Precautions (Contact, Droplet, or Airborne) or with acute fever, rhinorrhea/cough, vomiting/diarrhea, undiagnosed rash, or uncontained wound drainage must be excluded from shared pediatric playrooms.',
    ev: 'E-71'
  },
  {
    id: 'q730',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the CDC Appendix A isolation requirements for two children infected with Parvovirus B19: Child 1 is a 9-year-old with sickle-cell disease admitted with fever and severe reticulocytopenic transient aplastic crisis; Child 2 is an immunocompetent 6-year-old presenting with the classic "slapped-cheek" lacy reticular rash of fifth disease (erythema infectiosum).',
    opts: [
      'Airborne Precautions for both children for 14 days',
      'Standard Precautions for Child 1; Droplet Precautions for Child 2 until the rash fades',
      'Contact Precautions for Child 1; Airborne Precautions for Child 2',
      'Droplet Precautions for 7 days for Child 1 in transient aplastic crisis (extremely high viremia & respiratory shedding BEFORE antibodies form), versus Standard Precautions ONLY for Child 2 once the immune-mediated fifth-disease rash appears (no longer infectious!)'
    ],
    ans: 3,
    expl: 'Parvovirus B19 infectivity peaks BEFORE immune-complex rash/arthralgia develops: immunocompetent children with fifth-disease rash are no longer contagious (Standard Precautions), whereas patients in transient aplastic crisis shed massive respiratory viral loads and require Droplet Precautions for 7 days!',
    ev: 'E-68'
  },
  {
    id: 'q731',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 7-year-old boy receiving maintenance chemotherapy for acute lymphoblastic leukemia is admitted with chronic pure red-cell aplasia caused by persistent Parvovirus B19 infection. What duration of isolation applies, and what occupational health counsel is important?',
    opts: [
      'Droplet Precautions for the ENTIRE duration of hospitalization (and subsequent readmissions while viremic), plus counseling pregnant non-immune healthcare workers regarding fetal hydrops risk and unit staffing policies',
      'Standard Precautions after 48 hours of packed red blood cell transfusion',
      'Contact Precautions discontinued once hemoglobin exceeds 9.0 g/dL',
      'Airborne Precautions for 5 days of oral oseltamivir'
    ],
    ans: 0,
    expl: 'Immunodeficient patients with chronic Parvovirus B19 infection cannot mount neutralizing IgG and shed virus persistently; CDC Appendix A mandates Droplet Precautions for the entire hospital stay.',
    ev: 'E-68'
  },
  {
    id: 'q732',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 5-month-old infant born with cataracts, sensorineural deafness, and patent ductus arteriosus due to Congenital Rubella Syndrome (CRS) is admitted to the pediatric cardiology ward after PDA device closure. The infant has no rash or fever today. Which CDC Appendix A precaution and duration apply?',
    opts: [
      'Standard Precautions—infants infected in utero stop shedding rubella virus before birth',
      'Droplet Precautions for 7 days post-catheterization only',
      'Contact Precautions until 1 year of age (unless nasopharyngeal AND urine viral cultures performed repeatedly after 3 months of age are negative), assigning only rubella-immune staff because CRS infants shed high titers of rubella virus in urine and respiratory secretions for months',
      'Positive-pressure Protective Environment (+2.5 Pa) only'
    ],
    ans: 2,
    expl: 'Unlike postnatal rubella (Droplet for 7 days post-rash), infants with Congenital Rubella Syndrome excrete high concentrations of rubella virus in urine and nasopharyngeal secretions for up to 12+ months, posing severe teratogenic hazard to non-immune pregnant contacts; Contact Precautions apply until age 1 year.',
    ev: 'E-68'
  },
  {
    id: 'q733',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 14-year-old adolescent with Cystic Fibrosis (CF) chronically colonized with Burkholderia cepacia complex is admitted for an intravenous pulmonary exacerbation tune-up on a ward that also houses two other teenagers with CF (colonized only with MSSA). Which CF-specific IPC rules are mandatory?',
    opts: [
      'Cohort all three teenagers with CF together in a dedicated 3-bed "CF social lounge" room so they can support one another during chest physiotherapy',
      'Place on single-room Contact Precautions, NEVER cohort or allow indoor socializing with any other CF patient, maintain >=6 feet (2 meters) distance from other people with CF in all hallways/clinics, and stagger pulmonary function rooms with full surface/airway disinfection',
      'Apply Standard Precautions unless the B. cepacia isolate also carries vanA',
      'Require B. cepacia patients to wear lead aprons during nebulizer therapy'
    ],
    ans: 1,
    expl: 'Person-to-person transmission of Burkholderia cepacia complex (and epidemic P. aeruginosa / Mycobacterium abscessus strains) among people with CF causes rapid, often fatal necrotizing pneumonia ("cepacia syndrome"); CF Foundation and CDC guidelines mandate Contact Precautions and zero cohorting/mingling among CF patients.',
    ev: 'E-68'
  },
  {
    id: 'q734',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During bedside discharge teaching for a pediatric Cystic Fibrosis patient using a reusable jet nebulizer cup at home and in the hospital, what step is critical after cleaning/disinfecting the nebulizer cup?',
    opts: [
      'Rinse off residual disinfectant using ONLY sterile water (or boiled for 5 minutes and cooled water at home—NEVER untreated tap, bottled drinking, or distilled non-sterile water) and air-dry completely before storing',
      'Rinse under warm bathroom sink tap water and store wet in a sealed plastic bag',
      'Wipe the inside of the nebulizer cup with a used bedside washcloth',
      'Add two drops of lavender essential oil to keep tap-water biofilms fragrant'
    ],
    ans: 0,
    expl: 'Rinsing nebulizer cups with tap water directly inoculates inhaled aerosols with Burkholderia, Pseudomonas aeruginosa, Stenotrophomonas, and nontuberculous mycobacteria (M. abscessus) deep into bronchiectatic lungs; only sterile water may contact semicritical respiratory nebulizers.',
    ev: 'E-68'
  },
  {
    id: 'q735',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An 11-year-old girl 45 days post–renal transplant on tacrolimus and mycophenolate develops a unilateral cluster of painful vesicles confined strictly to the left L2 dermatome (localized Herpes Zoster). Unlike an immunocompetent adult with covered localized shingles, what precautions does CDC Appendix A require for this child?',
    opts: [
      'Standard Precautions as long as a gauze pad covers the L2 thigh vesicles',
      'Droplet Precautions for 48 hours of intravenous acyclovir',
      'Contact Precautions in a standard two-bed pediatric room',
      'Airborne + Contact Precautions (negative-pressure AIIR, VZV-immune staff wearing fit-tested N95, gown, and gloves) until disseminated infection is ruled out AND all lesions are dry and crusted'
    ],
    ans: 3,
    expl: 'In immunocompromised patients (transplant, chemotherapy, high-dose steroids, advanced HIV), localized dermatomal zoster carries high viral shedding and rapid risk of visceral/cutaneous dissemination; CDC Appendix A mandates Airborne + Contact Precautions until dissemination is ruled out and lesions crust.',
    ev: 'E-68'
  },
  {
    id: 'q736',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During peak winter bronchiolitis season, a pediatric ward lacks single rooms for every infant with laboratory-confirmed Respiratory Syncytial Virus (RSV). Under CDC guidance, how is RSV managed safely?',
    opts: [
      'RSV requires negative-pressure AIIRs with PAPR hoods; divert all infants to adult burn units',
      'Apply Contact Precautions (plus mask and eye protection when splash/spray of respiratory secretions is possible per Standard/facility droplet-contact policy), dedicate stethoscopes/pulse oximeters, and if single rooms are full, cohort ONLY infants confirmed by multiplex PCR to have RSV ALONE without co-pathogens (e.g., adenovirus, influenza, SARS-CoV-2) while keeping cribs >=3–6 ft apart',
      'Place RSV-positive infants next to infants with cyanotic congenital heart disease under Standard Precautions',
      'Discontinue Contact Precautions 6 hours after starting nasal saline drops'
    ],
    ans: 1,
    expl: 'RSV transmits heavily via direct hand/fomite inoculation of eyes and nose plus short-range large droplets; Contact Precautions (+ mask/eye protection per secretion risk) and careful multiplex-verified cohorting protect vulnerable preterm/cardiac infants from nosocomial RSV.',
    ev: 'E-12'
  },
  {
    id: 'q737',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A 15-month-old child is hospitalized with severe Adenovirus type 7 pneumonia, conjunctivitis, and watery diarrhea. Which combined CDC Appendix A isolation categories and environmental cleaning priority apply?',
    opts: [
      'Airborne Precautions only, with low-level quaternary ammonium wiping',
      'Standard Precautions once fever drops below 38.0 C',
      'Droplet + Contact Precautions for the duration of illness, paired with chlorine or EPA-registered adenovirucidal surface disinfection because non-enveloped human adenoviruses survive for weeks on dry crib rails and resist standard alcohol/quat wipes',
      'Contact Precautions for 24 hours only'
    ],
    ans: 2,
    expl: 'Adenovirus pneumonia (and disseminated disease/gastroenteritis/conjunctivitis in young children) spreads via both respiratory droplets and hardy environmental fomites/stool, requiring BOTH Droplet and Contact Precautions plus validated virucidal disinfection.',
    ev: 'E-68'
  },
  {
    id: 'q738',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 2-month-old infant admitted with inspiratory whoop, post-tussive emesis, and apnea tests PCR-positive for Bordetella pertussis and starts oral azithromycin today. When may Droplet Precautions safely be discontinued?',
    opts: [
      '24 hours after the first dose of azithromycin',
      'After completing 5 full days of effective macrolide antimicrobial therapy (or 21 days after paroxysmal cough onset if untreated)',
      'Only after three negative nasopharyngeal AFB smears collected 24 hours apart',
      'Immediately once apneic episodes stop on high-flow nasal cannula'
    ],
    ans: 1,
    expl: 'Unlike meningococcal or Hib disease (24 hours of effective therapy), Bordetella pertussis requires 5 full days of effective macrolide (or TMP-SMX) therapy before nasopharyngeal shedding drops enough to discontinue Droplet Precautions.',
    ev: 'E-12'
  },
  {
    id: 'q739',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An unimmunized 3-year-old is intubated in the PICU for acute cherry-red epiglottitis with blood cultures growing Haemophilus influenzae type b (Hib), started on IV ceftriaxone at 18:00 Monday. When can Droplet Precautions be lifted?',
    opts: [
      'At 18:00 Tuesday—after 24 hours of effective IV antimicrobial therapy',
      'Only after 14 full days of IV ceftriaxone and extubation',
      'Never during the hospitalization',
      'Immediately upon endotracheal intubation because the cuff blocks all bacteria'
    ],
    ans: 0,
    expl: 'Both invasive Haemophilus influenzae type b (epiglottitis/meningitis/pneumonia in infants/children) and Neisseria meningitidis require Droplet Precautions until 24 hours after initiation of effective parenteral antimicrobial therapy.',
    ev: 'E-12'
  },
  {
    id: 'q740',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 16-year-old adolescent is hospitalized with unilateral parotid gland tenderness, swelling, and aseptic meningitis confirmed as Mumps. Per CDC Appendix A, which precautions and exact post-parotitis duration apply?',
    opts: [
      'Airborne Precautions for 21 days after parotid swelling resolves',
      'Contact Precautions until serum amylase normalizes',
      'Droplet Precautions until 5 days after the onset of parotid gland swelling (with day of swelling onset counted as Day 0)',
      'Standard Precautions once fever resolves for 24 hours'
    ],
    ans: 2,
    expl: 'Viral shedding in mumps saliva declines sharply after Day 5 of parotitis; CDC updated Appendix A mumps guidance (aligned with ACIP) specifies Droplet Precautions through 5 days after onset of parotid swelling.',
    ev: 'E-12'
  },
  {
    id: 'q741',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A toddler is admitted to the PICU with Enterovirus A71 Hand-Foot-and-Mouth Disease complicated by brainstem rhombencephalitis. Which isolation tier applies, and why must stool/diaper care remain rigorous even after oral ulcers heal?',
    opts: [
      'Droplet Precautions for 24 hours only; enteroviruses are absent from feces',
      'Airborne Precautions with HEPA filtration; enteroviruses only infect alveolar macrophages',
      'Contact Precautions for the duration of hospitalization—non-enveloped enteroviruses shed heavily in stool for weeks and resist low-level alcohol/quaternary ammonium cleaners, requiring soap+water diaper hand hygiene and virucidal surface disinfection',
      'Standard Precautions without gloves'
    ],
    ans: 2,
    expl: 'Enteroviruses (Coxsackievirus, EV-A71, EV-D68 respiratory+contact) shed in respiratory secretions initially and in feces for weeks; Contact Precautions for the duration of illness plus non-enveloped virucidal disinfection prevent PICU outbreaks.',
    ev: 'E-68'
  },
  {
    id: 'q742',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An allogeneic hematopoietic stem cell transplant (HSCT) recipient in profound pre-engraftment neutropenia (ANC <100 cells/uL) is admitted to a Protective Environment (PE) unit to prevent invasive pulmonary aspergillosis. What are the three mandatory CDC HVAC engineering benchmarks for a Protective Environment room?',
    opts: [
      'Negative pressure <= -2.5 Pa, >=6 ACH, and outdoor window exhaust',
      'Neutral pressure (0.0 Pa), >=4 ACH, and split-unit recirculation',
      'Positive air pressure >= +2.5 Pa (+0.01 inch water gauge) relative to the corridor, >=12 air changes per hour (ACH), and incoming supply air filtered through a 99.97% (at >=0.3 um) HEPA filter inside a well-sealed room envelope',
      'Positive pressure >= +25 Pa, >=2 ACH, and UV-A insect screens'
    ],
    ans: 2,
    expl: 'CDC Guidelines for Environmental Infection Control and Isolation Precautions specify >= +2.5 Pa positive pressure, >=12 ACH, central or point-of-use 99.97% HEPA supply filtration, self-closing doors, and sealed ceilings/windows/penetrations to keep ubiquitous outdoor/corridor Aspergillus spores out of allogeneic HSCT rooms.',
    ev: 'E-11'
  },
  {
    id: 'q743',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Engineering dilemma: An allogeneic HSCT patient housed in a positive-pressure (+2.5 Pa) Protective Environment room develops disseminated Herpes Zoster (an airborne pathogen!). Why can the patient NOT remain in a standard positive-pressure PE room opening directly to the corridor, and what CDC-endorsed engineering configuration solves both risks?',
    opts: [
      'Positive room pressure blows airborne VZV virions directly out into the bone-marrow-transplant corridor to infect other severely neutropenic HSCT patients! Transfer the patient into an Airborne Infection Isolation Room (AIIR, negative pressure) equipped with HEPA-filtered supply air / portable in-room HEPA unit—OR use a specialized PE room with a negative-pressure/ventilated anteroom that captures all outflow',
      'Keep the patient in the standard positive-pressure PE room and tape a towel across the bottom door gap',
      'Open the room’s exterior window so corridor pressure equals zero',
      'Turn off all HVAC supply and exhaust fans to the room for 14 days'
    ],
    ans: 0,
    expl: 'Never keep an airborne-infectious patient in an un-anteroomed positive-pressure room! An AIIR prevents corridor exposure, while adding supply/portable 99.97% HEPA filtration (or using an anteroom-buffered dual-mode suite) simultaneously protects the neutropenic patient from Aspergillus.',
    ev: 'E-11'
  },
  {
    id: 'q744',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Relatives bring a lush potted fern and a vase of fresh-cut lilies to cheer up a child on Day +6 after allogeneic umbilical-cord-blood HSCT. Why must both gifts be politely excluded from the Protective Environment unit?',
    opts: [
      'Plant photosynthesis consumes room oxygen needed by neutropenic patients',
      'Potting soil and dried/fresh plant leaves carry up to 10^6 CFU/g of Aspergillus, Fusarium, and Mucorales spores, while stagnant floral vase water grows >10^8 CFU/mL of Pseudomonas aeruginosa, Stenotrophomonas, and Acinetobacter',
      'Flower pollen triggers graft-versus-host disease of the liver',
      'Ceramic flowerpots interfere with electronic infusion pump Wi-Fi signals'
    ],
    ans: 1,
    expl: 'CDC Environmental Infection Control Guidelines prohibit fresh flowers, dried floral arrangements, and potted soil plants in Protective Environments, oncology wards, and burn units—and even staff caring for immunocompromised patients should not handle floral vase water.',
    ev: 'E-11'
  },
  {
    id: 'q745',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An afebrile allogeneic HSCT recipient with severe neutropenia must leave her HEPA-filtered Protective Environment room for an essential high-resolution chest CT on another floor while exterior hospital facade renovation is underway. What respiratory device should the PATIENT wear during corridor/elevator transport?',
    opts: [
      'No mask, so she can breathe corridor air freely',
      'A loose single-ply paper dust mask',
      'A well-fitting NIOSH N95 (or higher) particulate respirator—unlike airborne source-control transport where infectious patients wear surgical masks, here the severely immunocompromised HSCT patient needs particulate filtration to block inhaled environmental Aspergillus conidia (2–3 um) outside the PE zone',
      'A plastic anesthesia face mask disconnected from oxygen'
    ],
    ans: 2,
    expl: 'Notice the crucial directional contrast: an infectious TB patient leaving an AIIR wears a non-valved surgical mask for source control, whereas a non-infectious severely neutropenic allogeneic HSCT patient leaving a Protective Environment wears a tight-fitting N95 particulate respirator to prevent inhaling fungal spores during unavoidable transport.',
    ev: 'E-11'
  },
  {
    id: 'q746',
    mod: 'm22',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During daily engineering verification of a Protective Environment (PE) bone-marrow-transplant room, a visual smoke-trail test held at the bottom crack of the closed room door shows smoke getting sucked INWARD from the hallway into the patient’s room. What does this indicate?',
    opts: [
      'Proper +2.5 Pa positive-pressure operation',
      'Loss or reversal of positive pressure—corridor air and fungal spores are infiltrating INTO the PE room (due to clogged supply HEPA filter, open exhaust damper, or HVAC failure), requiring immediate engineering work-order remediation',
      'Normal diurnal barometric tide requiring no action',
      'Proof that room air changes exceed 30 ACH'
    ],
    ans: 1,
    expl: 'In a positive-pressure PE room (>= +2.5 Pa), air—and test smoke—must flow OUTWARD from the clean patient room into the corridor; inward smoke flow signals dangerous pressure failure (often a loaded supply HEPA filter dropping supply airflow below exhaust airflow).',
    ev: 'E-46'
  },
  {
    id: 'q747',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'While strict restriction of cooked/washed produce has been modernized toward safe food-handling principles, which high-risk foods remain strictly prohibited for profoundly neutropenic HSCT patients due to severe Listeria, Salmonella, Toxoplasma, Cryptosporidium, and mold sepsis risk?',
    opts: [
      'Pasteurized Grade A milk, canned peaches, and well-cooked chicken breast',
      'Autoclaved bottled water and commercially baked white bread',
      'Pasteurized yogurt and peeled washed oranges',
      'Unpasteurized dairy/soft cheeses or unpasteurized juices, raw or undercooked meat/poultry/fish/shellfish/eggs, raw unwashed seed sprouts (alfalfa/mung bean), and mold-ripened blue/veined cheeses or probiotic yeast capsules (Saccharomyces boulardii fungemia!)'
    ],
    ans: 3,
    expl: 'Unpasteurized dairy, raw sprouts, undercooked animal proteins, raw shellfish (Vibrio vulnificus), mold-ripened cheeses, and live yeast probiotics (Saccharomyces fungemia via gut translocation/CVC contamination) pose documented lethal bloodstream hazards in neutropenic/central-line hosts.',
    ev: 'E-73'
  },
  {
    id: 'q748',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three pediatric oncology patients develop necrotic black eschars directly beneath adhesive IV-armboard tape that biopsy as cutaneous Mucormycosis (Rhizopus arrhizus). What classic medical-supply contamination hazard causes hospital clusters of primary cutaneous mucormycosis?',
    opts: [
      'Sterile single-use transparent chlorhexidine IV dressings',
      'Non-sterile porous wooden tongue depressors used as improvised IV arm splints and non-sterile cloth adhesive tape rolls stored loose in pockets/drawers or damp utility rooms',
      'Single-dose preservative-free 0.9% saline flushes',
      'Stainless-steel IV poles wiped with 1,000 ppm bleach'
    ],
    ans: 1,
    expl: 'Porous non-sterile wooden tongue depressors (used as improvised neonatal/pediatric IV splints), Karaya ostomy bags, and non-sterile adhesive/elastic bandages contaminated with environmental Mucorales sporangiospores are classic documented causes of lethal hospital-acquired cutaneous mucormycosis.',
    ev: 'E-71'
  },
  {
    id: 'q749',
    mod: 'm22',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During routine rounds on a pediatric hematology-oncology ward, a nurse spots a brown water-stained acoustic ceiling tile bowing slightly over the hallway nursing station after a pipe leak on the floor above 4 days ago. Why is immediate ICRA containment before tile removal urgent?',
    opts: [
      'Wet cellulose ceiling tiles and gypsum drywall rapidly amplify Stachybotrys, Aspergillus, and Penicillium (>48–72 hours of dampness); pulling down a moldy tile without a Class III/IV floor-to-slab barrier and HEPA negative-air unit releases millions of conidia across the oncology unit',
      'Water-stained tiles conduct static electricity into infusion pumps',
      'Painting white latex paint over the wet stain permanently sterilizes the gypsum core',
      'Acoustic tiles only grow harmless non-pathogenic algae'
    ],
    ans: 0,
    expl: 'Cellulose ceiling tiles and paper-faced drywall remaining wet >48–72 hours become dense fungal spore amplifiers; remediating water-damaged building materials in/near high-risk units requires formal ICRA containment (negative-pressure HEPA enclosure) rather than open pull-down.',
    ev: 'E-46'
  },
  {
    id: 'q750',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do patients with >=30% total body surface area (TBSA) full-thickness thermal burns act as uniquely vulnerable hosts AND high-output environmental amplifiers for Pseudomonas aeruginosa, Acinetobacter baumannii, and MRSA?',
    opts: [
      'Thermal injury sterilizes the gastrointestinal microbiome permanently',
      'Destruction of the epidermis eliminates the primary mechanical/antimicrobial skin barrier while avascular protein-rich eschar, systemic burn-induced immunosuppression, and prolonged invasive lines permit massive bacterial proliferation (>10^5 CFU/g tissue) that heavily contaminates bedding, air during dressing removal, and staff hands/gowns',
      'Silver sulfadiazine cream is a growth medium for Gram-positive spores',
      'Burn patients are maintained at 15 C room temperature, favoring psychrophilic bacteria'
    ],
    ans: 1,
    expl: 'Extensive burn wounds combine loss of intact cutaneous barrier, avascular eschar (poor systemic antibiotic penetration), profound T-cell/neutrophil dysfunction, and copious exudate—warranting dedicated single-patient enclosed burn rooms, Contact/barrier precautions, and dedicated bedside equipment.',
    ev: 'E-71'
  },
  {
    id: 'q751',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Historically, Burn Units immersed patients sequentially in large stainless-steel agitated whirlpool "Hubbard tanks" for eschar debridement. Why did modern Burn IPC largely abandon immersion hydrotherapy tanks in favor of single-patient bedside/trolley shower carts with disposable plastic liners?',
    opts: [
      'Whirlpool agitators, internal plumbing drains, and aerators harbored ineradicable multidrug-resistant Pseudomonas aeruginosa and Acinetobacter biofilms—while bathwater washed patient endogenous fecal/perineal flora across open burn wounds and cross-infected subsequent patients; shower carts require single-use liners + thorough sodium hypochlorite disinfection between EVERY patient',
      'Hubbard tanks cooled burn patients below 32 C within 60 seconds',
      'Warm water neutralizes intravenous vancomycin levels in serum',
      'Stainless-steel tanks caused MRI incompatibility'
    ],
    ans: 0,
    expl: 'Eliminating immersion hydrotherapy tanks (replacing them with bedside wound care or dedicated shower trolleys covered in single-use plastic liners and disinfected with sodium hypochlorite plus water-quality controls/POU filters) cut burn-unit MDR Pseudomonas sepsis dramatically.',
    ev: 'E-71'
  },
  {
    id: 'q752',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a two-nurse major burn dressing change on a 45% TBSA torso and extremity burn, Nurse 1 strips off exudate-soaked outer gauze and debrides loose slough using sterile gloves, then—still wearing the same exudate-covered gloves—reaches onto the sterile setup field to pick up fresh biosynthetic skin dressings. What critical error occurred?',
    opts: [
      'No error occurred as long as the initial pair of gloves was sterile when opened',
      'Dirty "takedown/debridement" and clean "graft/dressing application" phases MUST be strictly separated: after removing soiled dressings and cleaning the wound, staff must doff contaminated gloves (and gown if soiled), perform hand hygiene, and don a fresh pair of sterile gloves with clean sterile instruments before touching clean dressings or donor sites',
      'Clean biosynthetic dressings should be soaked in tap water before application',
      'Nurse 1 should have sprayed 70% alcohol onto her exudate-covered gloves'
    ],
    ans: 1,
    expl: 'Separating contaminated dressing removal from aseptic clean dressing/donor-site care (changing gloves, performing hand hygiene, and using separate sterile instrument trays for soiled eschar vs clean donor/graft sites) prevents autoinoculation and supply contamination.',
    ev: 'E-71'
  },
  {
    id: 'q753',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 55% TBSA burn patient requires central venous access in the Burn ICU; femoral and internal jugular skin overlie partial-thickness burns, leaving one unburned subclavian window. What CLABSI prevention principles apply in major burn care?',
    opts: [
      'Insert central lines directly through necrotic full-thickness eschar whenever convenient and leave them in place for 60 days',
      'Place CVCs as far from open burn wound margins as anatomically feasible (subclavian preferred when unburned; >=5 cm from burn edge if possible) under maximal sterile barriers, inspect daily, use antimicrobial/CHG-impregnated catheters or protocols when rates stay elevated, and remove promptly once non-central access suffices',
      'Apply non-sterile petroleum gauze over CVC insertion hubs',
      'Disconnect CVC hubs twice daily to draw blood onto open gauze pads'
    ],
    ans: 1,
    expl: 'Central lines inserted through or within centimeters of colonized burn eschar carry a 3-to-5-fold higher bacteremia/candidemia rate due to heavy contiguous cutaneous bacterial density migrating down the subcutaneous catheter tract.',
    ev: 'E-71'
  },
  {
    id: 'q754',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a Burn ICU outbreak of Burkholderia cepacia and MRSA wound infections, IPC discovers large 500-gram bulk jars of 1% silver sulfadiazine cream stored in the hallway medication cabinet; nurses carry a jar into a room, scoop cream out with a gloved tongue blade, and return the opened jar to the cabinet for the next patient. How must topical burn agents be dispensed?',
    opts: [
      'Dedicate topical antimicrobial tubes/jars strictly to ONE single patient (labeled at bedside and discarded at discharge) OR have pharmacy/clean-zone staff dispense single-use unit-dose aliquots into sterile cups BEFORE anyone enters the patient room—never returning any item from a burn room back to shared stock',
      'Keep sharing the 500 g bulk jar as long as silver ions are present because silver kills all bacteria instantly',
      'Warm the shared bulk jar to 40 C in a water bath to improve spreadability',
      'Scoop cream using bare washed fingers instead of wooden tongue blades'
    ],
    ans: 0,
    expl: 'Even topical antimicrobial creams (silver sulfadiazine, mafenide) can become extrinsically contaminated on rims and surfaces with resistant Pseudomonas, Burkholderia, MRSA, or fungi when shared across burn rooms; single-patient tubes or pre-aliquoted clean-zone unit doses are mandatory.',
    ev: 'E-71'
  },
  {
    id: 'q755',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Enclosed Burn ICU patient rooms are intentionally heated to 28–33 C (82–91 F) with elevated humidity to blunt hypermetabolic evaporative heat loss in extensively burned patients. What unintended IPC risk does this warm microclimate create?',
    opts: [
      'High ambient heat spontaneously pasteurizes bedrails, eliminating the need for EVS cleaning',
      'Warm humid surfaces accelerate replication of Gram-negative bacilli and Candida on damp equipment while heat stress tempts staff to skip fluid-resistant gowns or touch sweaty masks/faces—requiring ergonomic lightweight breathable PB70 barrier gowns, strict doffing discipline, and frequent surface disinfection',
      'Temperatures above 28 C inactivate N95 electrostatic polypropylene permanently within 2 minutes',
      'Sodium hypochlorite turns solid above 30 C'
    ],
    ans: 1,
    expl: 'Hyperthermic Burn ICU rooms favor environmental persistence/growth of hydrophilic pathogens and create severe staff thermal discomfort that degrades PPE compliance unless workflow duration, breathable compliant PPE, and environmental cleaning are actively managed.',
    ev: 'E-71'
  },
  {
    id: 'q756',
    mod: 'm22',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When human cadaveric skin allografts or porcine xenografts are used for temporary wound coverage in a Burn Operating Room, what microbiology and traceability safeguards are mandatory?',
    opts: [
      'Share leftover thawed cadaveric allograft strips across three different patients in adjacent ORs without recording lot numbers',
      'Procure allografts exclusively from accredited tissue banks with verified donor bloodborne/microbiological screening, maintain validated cryopreservation/refrigeration chains, dedicate thawed tissue strictly to a single recipient, and log graft donor/lot identifiers in the patient’s permanent record for bidirectional biovigilance',
      'Rinse unscreened donor skin in 0.5% bleach for 10 seconds before grafting',
      'Thaw frozen allograft packets in the OR scrub-sink basin'
    ],
    ans: 1,
    expl: 'Human skin allografts are regulated transplanted human tissues capable of transmitting HIV, HBV, HCV, CMV, or bacterial/fungal sepsis if donor screening, cold chain, aseptic thawing, or single-recipient lot tracking fails.',
    ev: 'E-71'
  },
  {
    id: 'q757',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 22-month-old child presents with barking seal-like cough, inspiratory stridor, and hoarseness diagnosed as viral laryngotracheobronchitis (croup) due to Parainfluenza virus type 1. Under CDC Appendix A, which Transmission-Based Precautions apply?',
    opts: [
      'Airborne Precautions in an AIIR',
      'Contact Precautions (plus mask/eye protection per respiratory splash/viral viral-croup Droplet+Contact syndrome protocol) for the duration of illness',
      'Standard Precautions once nebulized racemic epinephrine is completed',
      'Protective Environment (+2.5 Pa) for 7 days'
    ],
    ans: 1,
    expl: 'CDC Appendix A specifies Contact Precautions for confirmed Parainfluenza virus infection in infants and young children (and Contact + Droplet empirically for viral croup prior to specific viral confirmation because influenza/SARS-CoV-2/adenovirus can also cause croup) for the duration of illness.',
    ev: 'E-12'
  },
  {
    id: 'q758',
    mod: 'm22',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Contrast the IPC burden and precautions between classic scabies (~10–15 mites total) in an immunocompetent child versus Crusted (Norwegian) Scabies in a T-cell-deficient transplant or neurology patient.',
    opts: [
      'Both resolve after a single soap shower and require Standard Precautions only',
      'Classic scabies requires Contact Precautions until 24 hours after effective therapy; Crusted scabies harbors MILLIONS of Sarcoptes scabiei mites in hyperkeratotic shedding skin scales—frequently sparking explosive ward-wide outbreaks via brief contact, chairs, and laundry—requiring extended strict Contact Precautions until dermatologic/scrapings clearance, combination oral ivermectin + topical permethrin, sealed hot-cycle laundry, thorough vacuuming/cleaning, and simultaneous prophylactic treatment of exposed staff/roommates',
      'Crusted scabies spreads via airborne droplet nuclei through HVAC ducts across floors',
      'Classic scabies requires incineration of all hospital linens'
    ],
    ans: 1,
    expl: 'Unrecognized Crusted (Norwegian) Scabies is one of the highest-attack-rate nosocomial ectoparasite emergencies because exfoliated skin crusts teem with thousands of mites; 24 hours of single-dose therapy does NOT clear crusted scabies.',
    ev: 'E-12'
  },
  {
    id: 'q759',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An 8-year-old admitted with asthma exacerbation is noticed to have live Pediculus humanus capitis (head lice) and nits at the nape of her neck. An EVS worker asks whether to evacuate the room and fog it with pyrethrin insecticide aerosol spray. What does CDC guidance specify?',
    opts: [
      'Evacuate the pediatric floor and fog all mattresses with organophosphate pesticide',
      'Shave the child’s scalp completely with a surgical razor and place in an AIIR',
      'Place on Contact Precautions until 24 hours after initiating effective pediculicide therapy, seal/launder used pillowcases/bedlinens/hats in hot water (>=54.5 C / 130 F) and high-heat drying, and NEVER spray environmental insecticide fumigants in patient rooms (head lice die off the host within 1–2 days and sprays pose toxic inhalation/asthma hazards!)',
      'Keep in Contact Precautions until every empty white nit shell falls off hair shafts 4 months later'
    ],
    ans: 2,
    expl: 'CDC Appendix A specifies Contact Precautions for pediculosis until 24 hours after effective pediculicide initiation plus hot-cycle laundering of head-contact linens, explicitly advising against toxic environmental insecticide sprays.',
    ev: 'E-12'
  },
  {
    id: 'q760',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 4-year-old sibling arrives to visit his brother on the Pediatric Stem Cell Transplant unit. Screening at the unit desk reveals the visiting 4-year-old is unimmunized against varicella and attended a birthday party 12 days ago with a classmate who broke out in chickenpox the next morning. What must the unit nurse do?',
    opts: [
      'Allow the sibling to visit inside the Protective Environment room as long as he wears a surgical mask and has no fever right now',
      'Deny inpatient unit entry to the susceptible varicella-exposed sibling (from Day 8 through Day 21 post-exposure), because varicella is highly contagious via airborne shedding 1–2 days BEFORE any vesicular rash or fever appears—and offer virtual video visitation instead',
      'Have the sibling wash his hands with CHG soap and enter for 15 minutes only',
      'Give the visiting sibling an N95 with an exhalation valve'
    ],
    ans: 1,
    expl: 'Pediatric sibling visitors frequently incubate community viral infections; because varicella and measles are maximally contagious 24–96 hours BEFORE rash onset, susceptible exposed visitors within the incubation window (Day 8–21 for VZV; Day 5–21 for measles) must be excluded from inpatient units.',
    ev: 'E-71'
  },
  {
    id: 'q761',
    mod: 'm22',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In an infant cardiology bay, a distracted caregiver picks up an infant’s silicone pacifier that fell onto the hospital floor beside the trash can, "cleans" it by sucking on it in her own mouth (or rinsing it briefly in the room handwashing sink), and pops it back into the infant’s mouth. Which pathogens can this transfer, and what is the correct action?',
    opts: [
      'Floor-to-sink-to-mouth pacifier reuse transfers C. difficile, VRE, rotavirus, RSV, Sink-drain Pseudomonas/Enterobacterales, and oral HSV-1/Group A Strep; discard single-patient pacifiers dropped on hospital floors (or replace with a fresh sterile/thermally sanitized pacifier) and never rinse infant items in clinical handwashing sinks',
      'Parental saliva contains lysozyme that sterilizes hospital floor VRE within 3 seconds',
      'Rinsing a pacifier for 10 seconds under warm sink tap water achieves High-Level Disinfection',
      'Wiping a dropped pacifier on a hospital bedsheet removes 100% of viruses'
    ],
    ans: 0,
    expl: 'Hospital floors are heavily contaminated with C. difficile spores, VRE, and MRSA, while handwashing sinks harbor MDR Gram-negatives and oral saliva carries HSV-1/respiratory viruses; dropped hospital pacifiers/nipples must be replaced with clean/sterile units.',
    ev: 'E-71'
  },
  {
    id: 'q762',
    mod: 'm22',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Two severely neutropenic allogeneic HSCT recipients develop disseminated Fusarium solani infection (characteristic targetoid necrotic skin nodules and positive blood cultures—remember Fusarium grows readily in blood cultures unlike Aspergillus!). Environmental sampling recovers matching Fusarium from patient bathroom showerheads and shower-floor drains. Which preventive clinical measure reduces waterborne mold aerosol exposure during profound neutropenia?',
    opts: [
      'Encourage 30-minute steamy hot showers twice daily to clear nasal sinuses',
      'Avoid aerosol-generating showers during profound neutropenia in favor of sterile/safe-water sponge or CHG cloth bathing (or install validated 0.2-um point-of-use shower filters), clean/descale showerheads regularly, and keep central-line dressings strictly waterproof/protected',
      'Pour 70% ethanol down shower drains while patients are showering',
      'Lower hot water heater temperature to 38 C'
    ],
    ans: 1,
    expl: 'Hospital plumbing biofilms, showerheads, and sink/shower drains harbor hyaline molds (Fusarium, Acremonium, Aspergillus); aerosolization during showering or water contact with CVC dressings/skin breaks can cause high-mortality disseminated fusariosis in HSCT patients.',
    ev: 'E-11'
  },
  {
    id: 'q763',
    mod: 'm22',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital administrator asks whether routine positive-pressure HEPA Protective Environment (PE) rooms (>= +2.5 Pa, >=12 ACH HEPA) are mandated by CDC Isolation Guidelines for ALL solid-organ transplant (kidney, liver) recipients and short-duration neutropenic solid-tumor chemotherapy patients. What does CDC guidance actually specify?',
    opts: [
      'Yes—every patient receiving any immunosuppressant or prednisone >5 mg/day must occupy a certified PE room',
      'Protective Environment (PE) rooms are specifically recommended as a core CDC category for ALLOGENEIC hematopoietic stem cell transplant (HSCT) recipients during prolonged profound neutropenia/severe GVHD; routine solid-organ transplant recipients generally do NOT require PE rooms (unless specific lung/heart-lung fungal protocols apply), relying instead on strict Standard Precautions, invasive-device bundles, water/construction ICRA protection, and immunizations',
      'PE rooms are reserved exclusively for patients with smear-positive tuberculosis',
      'Autologous skin-graft burn patients require negative-pressure AIIRs instead of single rooms'
    ],
    ans: 1,
    expl: 'CDC Table 5 specifically designates the Protective Environment (PE) engineering package for allogeneic HSCT recipients (who endure the deepest, longest pre-engraftment neutropenia and GVHD mold risk), conserving scarce certified PE beds while protecting solid-organ recipients via ICRA, water safety, and device bundles.',
    ev: 'E-11'
  },
  {
    id: 'q764',
    mod: 'm22',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an active Burn ICU outbreak of carbapenem-resistant Pseudomonas aeruginosa traced to terminal faucet colonization while plumbing remediation is being engineered, facility engineers install FDA-cleared disposable 0.2-micron point-of-use (POU) membrane water filters on all Burn ICU taps and showers. Which operational pitfalls must EVS and nursing avoid so POU filters remain protective?',
    opts: [
      'Poking a sterile needle through the 0.2-um membrane whenever water pressure slows down',
      'Tracking exact manufacturer expiration/replacement dates (e.g., 14–90 days per model), ensuring sufficient faucet-to-basin clearance so users/pans do not hit the filter outlet (retrograde contamination!), and NEVER wiping the clean outlet tip of the POU filter with the same cloth used to wipe the dirty sink drain',
      'Back-flushing the POU filter under the dirty utility sluice faucet once a week',
      'Using 5.0-micron coarse sediment screens instead of 0.2-micron sterilizing-grade membranes'
    ],
    ans: 1,
    expl: 'Sterilizing-grade <=0.2-um POU faucet/shower filters immediately block waterborne Pseudomonas, Legionella, and NTM during outbreaks, but fail rapidly if left past rated lifespan/clogging or if EVS/clinical staff touch or wipe the clean distal filter nozzle after touching the colonized drain.',
    ev: 'E-71'
  },
  /* ============================== MODULE m23 (q765–q800) ============================== */
  {
    id: 'q765',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do CDC chronic hemodialysis infection-control guidelines mandate a dedicated isolation room, dedicated dialysis machine, and dedicated staff for Hepatitis B surface antigen (HBsAg)-positive patients—an isolation tier NOT required for HIV-positive patients?',
    opts: [
      'HBV is transmitted primarily through airborne droplet nuclei generated by dialysate exhaust vents',
      'HIV virions are completely inactivated by heparin anticoagulants inside extracorporeal bloodlines',
      'HBV crosses intact polysulfone dialyzer membranes into the municipal drain and back-infects upstream RO loops',
      'HBV circulates at extraordinarily high serum titers (10^8–10^9 virions/mL) and remains viable and infectious for >=7 days at room temperature in microscopic, invisible dried blood traces on dialysis chairs, clamps, and machine control panels'
    ],
    ans: 3,
    expl: 'Even when surfaces appear visually clean, HBsAg-positive blood contains up to a billion virions per milliliter and survives >=7 days on dry environmental fomites—making ungloved/gloved hand transfer from chairs, clamps, or machine knobs to another patient\'s vascular access devastatingly efficient without strict physical and staff segregation.',
    ev: 'E-43'
  },
  {
    id: 'q766',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly enrolled chronic outpatient hemodialysis patient tests positive for HBsAg (and negative for anti-HBs). Which complete four-component CDC segregation bundle must be implemented for every dialysis session of this patient?',
    opts: [
      'Dialyze in a separate dedicated HBV isolation room using a dedicated dialysis machine, dedicated single-patient supplies/equipment (BP cuff, clamps, tourniquet), and dedicated staff who do NOT simultaneously care for HBV-susceptible patients on the same shift',
      'Dialyze in any open-bay chair as long as the machine undergoes double citric-acid heat disinfection afterward',
      'Place a yellow privacy curtain around a standard chair while sharing one technician across two HBsAg+ and two unvaccinated patients',
      'Require a negative-pressure airborne infection isolation room (>=12 ACH) and N95 respirators during fistula cannulation'
    ],
    ans: 0,
    expl: 'CDC MMWR RR-5 chronic hemodialysis recommendations mandate all four barriers simultaneously for HBsAg-positive patients: separate dedicated isolation room, dedicated machine, dedicated patient-care items/supplies, and dedicated shift staff who never cross-cover HBV-susceptible patients.',
    ev: 'E-43'
  },
  {
    id: 'q767',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an evening shift at a small outpatient dialysis unit, only one HBsAg-positive patient is scheduled in the HBV isolation room, and staffing ratios require that nurse to care for one additional patient in an adjacent station. Under CDC hemodialysis staffing rules, ONLY which type of second patient may be co-assigned to that nurse during the same shift?',
    opts: [
      'An unvaccinated new-start dialysis patient whose first HBsAg test was negative yesterday',
      'A documented 6-dose HepB vaccine non-responder whose monthly HBsAg test is negative',
      'A patient with documented serologic Hepatitis B immunity (confirmed anti-HBs >=10 mIU/mL)—NEVER an HBV-susceptible patient',
      'Any anti-HCV-positive patient regardless of their anti-HBs antibody status'
    ],
    ans: 2,
    expl: 'Staff caring for HBsAg-positive patients must never care for HBV-susceptible patients during the same shift; if operational constraints require co-assignment across stations, any other patient assigned to that nurse MUST have documented protective HBV immunity (anti-HBs >=10 mIU/mL).',
    ev: 'E-43'
  },
  {
    id: 'q768',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An urgent hospital-discharge transfer arrives on Friday afternoon needing immediate maintenance hemodialysis, but admission HBsAg, total anti-HBc, anti-HBs, and anti-HCV results are still pending. How should the unit safely dialyze this unknown-status patient today?',
    opts: [
      'Place the unknown-status patient directly inside the dedicated HBsAg-positive isolation room on the HBV-dedicated machine',
      'Draw stat baseline viral serologies immediately, dialyze in a separate area/corner station away from HBV-susceptible patients (NOT inside the HBsAg+ room, which could expose a susceptible patient to HBV!) using dedicated supplies and non-susceptible-paired staff, and thoroughly disinfect/hold the machine until HBsAg status is confirmed',
      'Refuse life-sustaining hemodialysis for 72 hours even if serum potassium is 6.4 mmol/L',
      'Dialyze in the middle of unvaccinated patients using shared clamps and tourniquets until Monday lab results arrive'
    ],
    ans: 1,
    expl: 'Placing an HBsAg-unknown patient into the active HBV isolation room risks infecting them if they turn out to be HBV-susceptible, whereas placing them unprotected among susceptible patients risks unit transmission if they are HBsAg-positive; isolating them outside the HBV room with dedicated supplies and terminal machine hold/disinfection until stat HBsAg returns protects both sides.',
    ev: 'E-43'
  },
  {
    id: 'q769',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC chronic hemodialysis serosurveillance schedules, which cohort of maintenance hemodialysis patients MUST undergo routine MONTHLY blood testing for HBsAg?',
    opts: [
      'All HBV-susceptible patients—including unvaccinated patients, patients currently in the middle of completing their HepB vaccine series, and documented vaccine non-responders with anti-HBs <10 mIU/mL',
      'Patients with confirmed natural HBV immunity (anti-HBc positive and anti-HBs >=10 mIU/mL) every 30 days',
      'Vaccinated responder patients whose last annual anti-HBs titer measured 145 mIU/mL',
      'Chronic HBsAg-positive patients already dialyzing inside the HBV isolation room'
    ],
    ans: 0,
    expl: 'Monthly HBsAg screening of every HBV-susceptible patient (unvaccinated, partially vaccinated, and anti-HBs <10 mIU/mL non-responders/waned responders) ensures any occult acute HBV infection is detected rapidly before months of silent open-bay exposure can trigger a unit-wide outbreak.',
    ev: 'E-43'
  },
  {
    id: 'q770',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A maintenance hemodialysis patient completed the high-dose Hepatitis B vaccine series 2 years ago with a post-vaccination anti-HBs titer of 64 mIU/mL. Unlike healthy immunocompetent healthcare workers, how must this dialysis patient\'s anti-HBs immunity be monitored and maintained?',
    opts: [
      'Never recheck anti-HBs again because initial >=10 mIU/mL guarantees lifelong uremic protection without boosters',
      'Recheck anti-HBs every 5 years and start daily oral entecavir if titers fall below 50 mIU/mL',
      'Administer routine monthly HBIG injections regardless of anti-HBs concentration',
      'Test quantitative anti-HBs ANNUALLY in all vaccinated responder dialysis patients, and administer a single HepB vaccine booster dose promptly whenever anti-HBs declines below 10 mIU/mL'
    ],
    ans: 3,
    expl: 'Uremic immune dysfunction impairs memory T- and B-cell recall in ESRD patients, meaning clinical HBV breakthroughs can occur once circulating anti-HBs drops <10 mIU/mL; CDC therefore requires annual anti-HBs monitoring in responder dialysis patients with an immediate booster dose if <10 mIU/mL.',
    ev: 'E-43'
  },
  {
    id: 'q771',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do ACIP and nephrology IPC guidelines recommend initiating Hepatitis B vaccination early in Stage 3–4 chronic kidney disease—and using augmented adult dialysis formulations (e.g., four 40-ug doses at 0, 1, 2, and 6 months or approved adjuvanted schedules) rather than standard three-dose 20-ug regimens once on hemodialysis?',
    opts: [
      'Standard 20-ug vaccine vials contain aluminum adjuvant concentrations that precipitate acute dialyzer clotting',
      'Advanced uremia blunts antigen presentation and T-helper signaling—slashing standard-dose seroconversion to ~50%–60%—whereas early pre-ESRD immunization and higher-antigen/adjuvanted dialysis schedules substantially boost protective anti-HBs >=10 mIU/mL rates',
      'Dialyzer membranes filter recombinant HBsAg protein out of venous blood if less than 40 ug is injected',
      'Standard 20-ug doses cause false-positive monthly HBsAg results for 6 consecutive months'
    ],
    ans: 1,
    expl: 'Seroprotection exceeds 90% in healthy young adults on 20-ug schedules but drops markedly in ESRD; vaccinating before dialysis dependence begins and administering augmented 40-ug 3-/4-dose or CpG-adjuvanted HepB regimens maximizes unit herd immunity (note also: draw monthly HBsAg before—not 1–3 weeks right after—a HepB vaccine dose to avoid transient vaccine antigenemia!).',
    ev: 'E-43'
  },
  {
    id: 'q772',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A new clinic administrator proposes assigning an anti-HCV-positive, HCV-RNA-positive, HBsAg-negative patient to the spare chair inside the HBsAg-positive isolation room—or purchasing dedicated "HCV-only" and "HIV-only" dialysis machines. What does CDC hemodialysis guidance state regarding HCV and HIV isolation?',
    opts: [
      'Place both HCV-positive and HIV-positive patients inside the HBsAg-positive isolation room to consolidate all bloodborne viruses in one space',
      'Build three separate isolation rooms (HBV, HCV, and HIV) and dedicate machines for all three viruses under federal rule',
      'NEVER place an HBsAg-negative patient in an HBV isolation room; patients with HCV or HIV do NOT require dedicated isolation rooms or dedicated dialysis machines—they dialyze safely in the general unit when Standard Precautions, clean-area IV med prep, transducer checks, and strict post-vacancy station disinfection are followed',
      'Refuse outpatient center hemodialysis to HCV-RNA-positive patients until 12 weeks of DAA therapy are completed'
    ],
    ans: 2,
    expl: 'HCV and HIV circulate at far lower titers and are far more fragile environmentally than HBV; CDC explicitly recommends AGAINST dedicated machines or isolation rooms for HCV or HIV (and strictly forbids co-housing HBsAg-negative HCV/HIV patients inside an HBV room), focusing instead on injection safety and station turnover.',
    ev: 'E-43'
  },
  {
    id: 'q773',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Susceptible (anti-HCV-negative) chronic hemodialysis patients undergo routine anti-HCV screening every 6 months. During July semiannual testing, ONE long-term patient with no injection drug use, transfusions, or outside hospitalizations seroconverts from anti-HCV negative to anti-HCV and HCV-RNA positive. How must the IPC team classify and respond to this single seroconversion?',
    opts: [
      'Wait until at least three patients seroconvert in the same quarter before auditing clinic practices',
      'Move the patient into the Hepatitis B room and take no further epidemiologic action',
      'Attribute isolated HCV seroconversions to spontaneous reactivation of occult childhood Epstein-Barr virus',
      'Treat even a SINGLE unexplained new HCV (or HBV) seroconversion in a chronic hemodialysis unit as a sentinel suspected healthcare-associated transmission event—reporting to public health and immediately auditing IV medication prep, multidose vials, station turnover disinfection, and overlapping shift/chair assignments'
    ],
    ans: 3,
    expl: 'CDC Dialysis Safety classifies any newly acquired acute HCV or HBV seroconversion in a maintenance dialysis patient as a potential healthcare-associated outbreak signal demanding immediate root-cause observation of parenteral medication practices, hand hygiene, glove changes, and between-patient chair/machine disinfection.',
    ev: 'E-43'
  },
  {
    id: 'q774',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Vascular access type is the single strongest modifiable determinant of Staphylococcus aureus and Gram-negative bloodstream infection in chronic hemodialysis. Which sequence orders access types from LOWEST to HIGHEST bloodstream infection risk?',
    opts: [
      'Non-tunneled CVC < tunneled cuffed CVC < prosthetic arteriovenous graft (AVG) < native arteriovenous fistula (AVF)',
      'Tunneled cuffed CVC < native AVF < non-tunneled CVC < prosthetic AVG',
      'Native arteriovenous fistula (AVF) < prosthetic arteriovenous graft (AVG) << tunneled cuffed CVC < non-tunneled temporary CVC',
      'Prosthetic AVG < non-tunneled femoral CVC < native AVF < tunneled internal jugular CVC'
    ],
    ans: 2,
    expl: 'Endothelialized native AV fistulas lack foreign intravascular material and carry the lowest bacteremia rate, synthetic AV grafts carry intermediate risk, and central venous hemodialysis catheters carry 7- to 20-fold higher bloodstream infection and endocarditis mortality—driving "Fistula First / Catheter Last" quality metrics.',
    ev: 'E-43'
  },
  {
    id: 'q775',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient dialyzing via a tunneled cuffed right internal jugular hemodialysis catheter arrives for treatment while awaiting AV fistula maturation. Which CDC catheter-access and exit-site bundle reduces dialysis bloodstream infections by >50%?',
    opts: [
      'Surgical masks (or face shield) worn by both staff and patient during hub connection/disconnection, hand hygiene + clean gloves, vigorous "scrub-the-hub" antisepsis with >0.5% alcoholic CHG (or 70% alcohol / 10% povidone-iodine) with full dry time, and CHG dressing or catheter-compatible antimicrobial exit-site ointment (povidone-iodine or bacitracin/gramicidin/polymyxin B)',
      'Leaving catheter hubs open to room air on a non-sterile towel for 3 minutes while priming saline lines',
      'Applying petroleum-jelly mupirocin ointment to every polyurethane catheter regardless of manufacturer chemical-compatibility warnings',
      'Instilling prophylactic systemic vancomycin through the catheter after every routine dialysis session'
    ],
    ans: 0,
    expl: 'CDC\'s Core Hemodialysis CVC Interventions combine hub-scrubbing (>0.5% alcoholic CHG or 70% alcohol), staff+patient masking during open hub manipulation, and CHG dressings or IFU-compatible povidone-iodine / triple-antibiotic exit-site ointment (always checking catheter tubing IFUs because alcohol/glycol/petroleum bases can crack incompatible polyurethane or silicone catheters!).',
    ev: 'E-43'
  },
  {
    id: 'q776',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Ninety minutes into a hemodialysis session, a venous line pressure spike forces blood-tinged fluid up the pressure monitoring line, wetting the external 0.2-micron hydrophobic venous transducer protector filter. What exact two-part CDC safety action is required?',
    opts: [
      'Clamp the pressure line permanently for the rest of the run and wipe the outside plastic housing with alcohol',
      'Replace the wetted external transducer protector IMMEDIATELY and inspect the machine-facing side of the filter; if ANY fluid or blood breached through to the machine side ("strike-through"), remove the dialysis machine from clinical service at the end of that patient\'s treatment so qualified biomedical staff can open and disinfect the internal pressure sensor housing before any subsequent patient uses it',
      'Flush 10 mL of air backward through the wet filter with a non-sterile syringe and keep the machine in normal rotation for Shift 2',
      'Wait until monthly preventive maintenance to check whether dried blood reached the internal pressure transducer'
    ],
    ans: 1,
    expl: 'External hydrophobic transducer protectors guard the machine\'s internal pressure sensor port from patient blood; once wetted they lose air permeability and barrier integrity, and blood strike-through contaminates internal machine tubing—documented in multiple HBV and HCV dialysis outbreaks when machines were returned to service without internal biomedical disinfection.',
    ev: 'E-43'
  },
  {
    id: 'q777',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three patients dialyzed on different machines across Shifts 1 and 2 develop acute Hepatitis C genotype 1b infection within 8 weeks. Direct IPC observation reveals staff carrying vials of epoetin alfa and IV iron on mobile carts from chair to chair and drawing doses on top of running dialysis machines. Which CDC medication-safety rule prevents this transmission pathway?',
    opts: [
      'Warm all parenteral vials in a shared bedside water bath before drawing chairside unit doses',
      'Allow mobile medication carts at patient stations provided technicians wipe vial stoppers with dry gauze',
      'Prepare ALL parenteral medications in a dedicated clean room or centralized clean area physically separated from patient treatment stations, deliver labeled patient-specific syringes one-way to the chair, and NEVER carry vials station-to-station or return used syringes/vials from stations back to the clean prep area',
      'Draw three patients\' epoetin doses into a single 10-mL syringe and change only the needle between venous ports'
    ],
    ans: 2,
    expl: 'Blood contamination of dialysis station surfaces is pervasive and often invisible; preparing IV medications on dialysis machines or mobile chairside carts—or returning vials from a treatment station to the clean med room—repeatedly seeds multidose and single-dose vials with HCV, HBV, and Gram-negative bacteria.',
    ev: 'E-43'
  },
  {
    id: 'q778',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To reduce drug waste, a dialysis unit supervisor asks nurses to combine 0.25-mL residual volumes left inside four preservative-free single-dose epoetin alfa vials to make one full extra dose in the clinic med room, and to draw 10-mL catheter flushes for adjacent chairs from one 1,000-mL saline bag. Why must IPC immediately prohibit both practices?',
    opts: [
      'Preservative-free single-dose vials and common IV saline bags contain ZERO antimicrobial preservatives—entering single-dose vials more than once, pooling leftover contents outside an ISO Class 5 pharmacy hood, or sharing saline bags across patients has caused lethal Serratia/Enterobacter bacteremia and HCV outbreaks',
      'Combining epoetin alfa vials oxidizes recombinant erythropoietin into toxic methemoglobin within 5 minutes',
      'Pooling leftover single-dose vials is safe if refrigerated at 4°C for up to 72 hours between shifts',
      'Common 1,000-mL saline bags may be shared across four chairs if a one-way check valve is attached'
    ],
    ans: 0,
    expl: 'CDC Safe Injection and Hemodialysis Guidelines strictly forbid pooling leftover preservative-free single-dose vials at point of care or using IV saline bags as common-source flush containers for multiple patients; single-dose vials are entered once in a clean area for one patient and any remainder is discarded immediately.',
    ev: 'E-43'
  },
  {
    id: 'q779',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient hemodialysis clinic uses multi-dose vials of unfractionated heparin (containing benzyl alcohol preservative) to anticoagulate multiple patients\' circuits. Which handling protocol is mandatory for multi-dose vials in hemodialysis?',
    opts: [
      'Keep one multi-dose heparin vial taped to each dialysis machine pole for rapid chairside bolus top-ups',
      'Insert a permanent vented plastic spike into the multi-dose heparin vial so staff can draw doses needle-free for 60 days',
      'Reuse the same sterile syringe with a fresh sterile needle when drawing a second dose for the same patient mid-run',
      'Keep and access multi-dose vials EXCLUSIVELY in a dedicated centralized clean medication area away from all patient stations, scrub the septum with 70% alcohol before every entry using BOTH a new sterile needle and new sterile syringe every time, mark a 28-day beyond-use date upon opening, and discard immediately if a vial ever enters a patient station'
    ],
    ans: 3,
    expl: 'Bacteriostatic preservatives do NOT kill bloodborne viruses (HBV, HCV, HIV) and fail if overwhelmed; multi-dose vials used for >1 patient must never leave the dedicated clean medication room, require a brand-new sterile needle AND syringe on every puncture after 70% alcohol septum disinfection, and expire 28 days after first puncture.',
    ev: 'E-43'
  },
  {
    id: 'q780',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a station-turnover audit between Shift 1 and Shift 2, an IPC lead sees a technician disinfecting the dialysis machine screen and hanging fresh sterile bloodlines for the incoming patient while the outgoing Shift 1 patient is still seated in the dialysis chair holding gauze over an oozing AV fistula. What CDC station-turnover rule is being violated?',
    opts: [
      'Technicians must wear sterile surgical gowns before hanging fresh extracorporeal bloodlines',
      'Routine cleaning/disinfection of the dialysis station and setup of clean supplies for the next patient MUST NOT begin until the outgoing patient has achieved complete hemostasis, physically vacated the station, and all used bloodlines/dialyzer have been discarded',
      'Outgoing patients should hold fistula gauze in the waiting room lobby before needles are removed',
      'External machine surfaces require disinfection only once at closing after Shift 3 finishes'
    ],
    ans: 1,
    expl: 'Late fistula re-bleeding, glove contamination during gauze compression, and patient handling routinely re-splatter microscopic blood onto adjacent surfaces and fresh bloodlines; CDC mandates complete patient departure from the station BEFORE cleaning/disinfection begins, and full disinfectant dry time BEFORE bringing in any clean supplies for the next patient.',
    ev: 'E-43'
  },
  {
    id: 'q781',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'After a patient vacates Station 4, the technician notes a 3-cm visible blood drop on the chair armrest alongside routine non-bloody touch surfaces, plus a shared point-of-care blood glucose meter used during the run. Which turnover decontamination procedure meets CDC hemodialysis standards?',
    opts: [
      'Don gloves, wipe up visible blood first with disposable absorbent material, then clean and disinfect the spill site and all external station surfaces (chair, tray, BP cuff, clamps, machine exterior) using an EPA-registered hospital/HBV-active disinfectant or fresh sodium hypochlorite (e.g., 1:100 [500–600 ppm] routine / 1:10 [5,000 ppm] after bulk blood spill cleanup) for full contact time, and thoroughly clean/disinfect the glucometer per IFU between EVERY patient',
      'Spray 70% alcohol mist over the wet blood drop without wiping and immediately seat the next patient',
      'Carry adhesive tape rolls and uncleaned hemostat clamps in scrub pockets from Station 4 to Station 5 to save turnover time',
      'Disinfect only the dialysis machine screen, leaving the vinyl dialysis chair and blood-pressure cuff for weekly housekeeping'
    ],
    ans: 0,
    expl: 'Organic blood proteins inactivate chlorine and quaternary disinfectants unless bulk blood is wiped first; every station surface—including chairs, armrests, side tables, BP cuffs, clamps, and shared glucometers—must be thoroughly cleaned and disinfected for full wet contact time after each patient vacates, and tape rolls must never be shared across patients.',
    ev: 'E-43'
  },
  {
    id: 'q782',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In a unit operating modern single-pass proportioning hemodialysis machines (where spent dialysate flows directly to drain rather than recirculating), when is internal fluid-pathway disinfection required immediately BETWEEN two consecutive patients on the same day rather than on the routine end-of-day schedule?',
    opts: [
      'Never—internal fluid pathways are sealed titanium tubes that cannot contact dialyzer membranes',
      'After every routine session of an anti-HCV-positive patient even when no membrane leak or alarm occurred',
      'Only once per calendar month after routine R2A water cultures return from the reference laboratory',
      'Immediately before another patient is dialyzed whenever a dialyzer blood-leak alarm/rupture contaminates the dialysate pathway (or internal pressure-transducer blood strike-through requires biomedical servicing)—whereas recirculating systems require internal disinfection after every single patient'
    ],
    ans: 3,
    expl: 'In single-pass machines, blood cannot enter upstream clean dialysate pathways during intact runs, so scheduled daily internal thermal/chemical disinfection suffices UNLESS a dialyzer membrane blood leak contaminates the internal hydraulic pathway (or a recirculating tank machine is used).',
    ev: 'E-43'
  },
  {
    id: 'q783',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Safe municipal drinking water may legally contain up to 500 CFU/mL of heterotrophic bacteria and trace chloramines, aluminum, and fluoride without harming healthy people who drink ~14 liters per week. Why must water used to prepare hemodialysis fluid meet far stricter ANSI/AAMI/ISO chemical and microbiological limits?',
    opts: [
      'Dialysis patients drink 100 liters of oral tap water weekly to compensate for ultrafiltration thirst',
      'Dialyzer polysulfone fibers chemically amplify harmless tap fluoride into hydrofluoric acid',
      'Chronic hemodialysis exposes a patient\'s bloodstream directly across a thin semipermeable membrane—bypassing protective gastric acid and selective gut epithelium—to 300–600 liters of dialysate per week (>15,000–30,000 liters/year), allowing trace chemical ions and low-molecular-weight endotoxins to diffuse or backfilter directly into blood',
      'Untreated municipal water freezes solid inside dialysate heaters set to 37°C'
    ],
    ans: 2,
    expl: 'Because hemodialysis patients encounter ~25–40 times more water volume weekly than oral drinkers—separated from blood only by a micron-thin synthetic membrane with zero gastrointestinal barrier—minute concentrations of chloramines, aluminum, copper, fluoride, or bacterial endotoxins rapidly cause fatal hemolysis, encephalopathy, or pyrogenic shock.',
    ev: 'E-56'
  },
  {
    id: 'q784',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under current international ANSI/AAMI/ISO 13959 (ISO 23500-3) standards for standard hemodialysis product water, what are the exact maximum allowable limits AND proactive Action Levels for total viable microbial count and bacterial endotoxin?',
    opts: [
      'Maximum <500 CFU/mL (Action >=250 CFU/mL) and Endotoxin <2.0 EU/mL (Action >=1.0 EU/mL)',
      'Maximum <100 CFU/mL (Action Level >=50 CFU/mL) for viable bacteria and Maximum <0.25 EU/mL (Action Level >=0.125 EU/mL) for bacterial endotoxin',
      'Maximum <1,000 CFU/mL (Action >=500 CFU/mL) and Endotoxin <5.0 EU/mL (Action >=2.5 EU/mL)',
      'Maximum 0 CFU/100 mL sterile USP water for injection and Endotoxin <0.001 EU/mL'
    ],
    ans: 1,
    expl: 'Modern ANSI/AAMI/ISO 13959 / ISO 23500-3 tightened standard dialysis water limits (from legacy AAMI RD52 <200 CFU/mL & <2.0 EU/mL) to <100 CFU/mL bacteria (Action Level >=50 CFU/mL) and <0.25 EU/mL endotoxin (Action Level >=0.125 EU/mL).',
    ev: 'E-56'
  },
  {
    id: 'q785',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Monthly water surveillance from the distal return end of a hemodialysis distribution loop yields 64 CFU/mL viable bacteria on R2A agar and 0.15 EU/mL endotoxin by Limulus Amebocyte Lysate (LAL) assay. Under ANSI/AAMI/ISO 13959 (ISO 23500-3), how must the clinic water-safety team respond?',
    opts: [
      'File the report as normal with no action until next month because <100 CFU/mL and <0.25 EU/mL are not yet exceeded',
      'Pour household bleach directly into patient bicarbonate jugs during active dialysis treatments',
      'Shut down the clinic permanently and replace all municipal street mains before testing again',
      'Initiate immediate corrective action—performing distribution-loop/RO disinfection, inspecting biofilm reservoirs, and prompt repeat sampling—because BOTH 64 CFU/mL (>=50 CFU/mL) and 0.15 EU/mL (>=0.125 EU/mL) exceed the ISO Action Levels designed to arrest biofilm growth before maximum limits are breached'
    ],
    ans: 3,
    expl: 'The ISO Action Level (set at 50% of the maximum limit: >=50 CFU/mL and >=0.125 EU/mL for dialysis water) is specifically engineered as a mandatory early-intervention trigger so facilities disinfect nascent loop biofilms before patients suffer pyrogenic reactions.',
    ev: 'E-56'
  },
  {
    id: 'q786',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How do current ANSI/AAMI/ISO standards (ISO 11663 / ISO 23500-5) distinguish the microbiological and endotoxin ceilings for Conventional Dialysate versus Ultrapure Dialysis Fluid?',
    opts: [
      'Conventional dialysate allows <500 CFU/mL and <2.0 EU/mL, whereas ultrapure fluid allows <50 CFU/mL and <0.5 EU/mL',
      'Conventional dialysate requires <100 CFU/mL viable bacteria and <0.5 EU/mL endotoxin (action levels >=50 CFU/mL & >=0.25 EU/mL), whereas Ultrapure Dialysis Fluid requires <0.1 CFU/mL (<10 CFU/100 mL) viable bacteria and <0.03 EU/mL endotoxin',
      'Conventional dialysate and ultrapure dialysis fluid share identical <100 CFU/mL and <0.25 EU/mL thresholds',
      'Ultrapure dialysis fluid permits up to 10 CFU/mL bacteria provided endotoxin remains <1.0 EU/mL'
    ],
    ans: 1,
    expl: 'Once ISO 13959 water mixes with acid and bicarbonate concentrates inside the dialysis machine, conventional dialysate must remain <100 CFU/mL and <0.5 EU/mL, whereas Ultrapure Dialysis Fluid—produced via machine point-of-use endotoxin-retentive ultrafilters (ETRFs)—must achieve <0.1 CFU/mL and <0.03 EU/mL.',
    ev: 'E-56'
  },
  {
    id: 'q787',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In which modern renal replacement modalities is Ultrapure Dialysis Fluid (<0.1 CFU/mL and <0.03 EU/mL) coupled with validated point-of-use endotoxin-retentive ultrafilters (ETRFs) clinically essential?',
    opts: [
      'High-flux synthetic-membrane hemodialysis (where internal backfiltration drives dialysate across large-pore membranes into blood) and especially online hemodiafiltration (online HDF), where 15–25 L of substitution fluid per session is generated online from dialysate via dual ultrafilters for direct intravenous infusion',
      'Low-flux cellulose-acetate peritoneal dialysis dwells performed manually at home',
      'Continuous positive airway pressure humidifiers in outpatient sleep clinics',
      'External heat-exchanger cooling jackets that never contact the dialyzer membrane'
    ],
    ans: 0,
    expl: 'High-flux membranes permit convective backfiltration of low-molecular-weight endotoxins, and online HDF infuses massive volumes of online-prepared fluid directly into the bloodstream through cascaded sterilizing ultrafilters—making ultrapure feed fluid (<0.1 CFU/mL, <0.03 EU/mL) and strict ETRF replacement schedules life-critical.',
    ev: 'E-56'
  },
  {
    id: 'q788',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Following heavy spring rainfall, a city water utility increases monochloramine dosing. Why are dual Granular Activated Carbon (GAC) tanks in series—with mandatory pre-shift total chlorine testing (<0.1 mg/L)—vital even when the dialysis clinic operates a state-of-the-art Reverse Osmosis (RO) membrane?',
    opts: [
      'Monochloramine dissolves stainless-steel RO pressure housings within 30 minutes of contact',
      'RO membranes reject 100% of chloramines, so carbon tanks are needed only to improve drinking-fountain taste',
      'Uncharged low-molecular-weight monochloramine passes readily THROUGH Reverse Osmosis membranes into dialysate and directly oxidizes patient erythrocytes—causing catastrophic acute intravascular hemolysis, methemoglobinemia, and hyperkalemia unless total chlorine is verified <0.1 mg/L between Worker Tank #1 and Polisher Tank #2 before EVERY patient shift',
      'Chloramine breakthrough causes hypocalcemic tetany without affecting hemoglobin or red blood cells'
    ],
    ans: 2,
    expl: 'Reverse osmosis does NOT reject chloramines! Dual series GAC beds (minimum 10 minutes total empty-bed contact time: 5 min Worker + 5 min Polisher) catalytically split chloramines, and testing total chlorine (<0.1 mg/L [ppm]) after Carbon Tank #1 before EVERY patient shift (and every <=4h) is an unbreakable life-safety check.',
    ev: 'E-56'
  },
  {
    id: 'q789',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At 11:15 AM just prior to Shift 2, the sample port between Primary Worker Carbon Tank #1 and Secondary Polisher Carbon Tank #2 reads 0.30 mg/L total chlorine (exceeding the <0.1 mg/L limit). What immediate step-by-step emergency protocol must staff execute?',
    opts: [
      'Ignore the reading until end-of-week water maintenance because 0.30 mg/L is safe for municipal tap water',
      'Immediately test water from the sample port AFTER Secondary Polisher Carbon Tank #2: if post-Tank #2 total chlorine is >=0.1 mg/L, HALT/DO NOT START dialysis across all connected stations immediately; if post-Tank #2 is <0.1 mg/L, Polisher Tank #2 is temporarily protecting patients while Tank #1 replacement/exhaustion remediation and frequent rechecks proceed',
      'Bypass both carbon tanks using the emergency raw-water valve so Shift 2 starts on time',
      'Inject intravenous methylene blue prophylactically into all Shift 2 patients while continuing routine dialysis'
    ],
    ans: 1,
    expl: 'The two-tank series design provides a safety buffer: breakthrough >=0.1 mg/L after Tank #1 warns that the primary bed is exhausted and mandates immediate testing after Polisher Tank #2 (testing every 30–60 min if <0.1 mg/L while arranging urgent re-bedding, or immediate cessation of dialysis if post-Tank #2 reaches >=0.1 mg/L).',
    ev: 'E-56'
  },
  {
    id: 'q790',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Although Granular Activated Carbon (GAC) beds are indispensable for preventing chloramine-induced hemolysis, what paradoxical microbiological vulnerability do GAC beds create for every component of the water system downstream?',
    opts: [
      'Carbon granules leach heavy-metal silver ions that sterilize downstream R2A culture plates falsely',
      'Activated carbon super-heats water to 42°C, selectively amplifying thermophilic Legionella spores',
      'Carbon beds release free ozone gas that perforates polysulfone dialyzer hollow fibers',
      'By stripping all bacteriostatic municipal chlorine/chloramine residual—while trapping organic nutrients across huge porous carbon surface areas—water exiting the GAC tanks becomes completely unchlorinated and highly permissive to rapid Gram-negative bacterial proliferation and downstream RO/loop biofilm'
    ],
    ans: 3,
    expl: 'Once GAC tanks strip free chlorine and chloramines, downstream water has zero residual disinfectant protection; porous carbon beds amplify heterotrophic bacteria that challenge the RO membrane and colonize downstream loops unless daily water flow and scheduled thermal/chemical RO+loop disinfection are maintained.',
    ev: 'E-56'
  },
  {
    id: 'q791',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do ANSI/AAMI/ISO water standards establish Reverse Osmosis (RO)—monitored continuously via percent salt rejection and permeate conductivity—as the core purification barrier rather than using Deionization (DI) resin tanks alone?',
    opts: [
      'DI resin tanks block 100% of bacteria and lipopolysaccharide endotoxins while passing sodium and chloride',
      'RO membranes remove only uncharged gases like carbon dioxide without rejecting aluminum or fluoride',
      'RO membranes reject >95%–99% of dissolved toxic ions (aluminum, fluoride, copper, zinc, sulfate, nitrate) AND physically block whole bacteria and endotoxins, whereas DI ion-exchange resins DO NOT remove uncharged bacteria or endotoxins (often harboring heavy biofilm) and can dump lethal fluoride/acid upon exhaustion unless guarded by >=1 megohm-cm resistivity alarms and downstream ultrafiltration',
      'DI tanks require zero replacement or resistivity monitoring for up to 10 years'
    ],
    ans: 2,
    expl: 'Deionization exchanges cations/anions for H+ and OH- without physically filtering uncharged microbes or endotoxins, and exhausted DI beds abruptly elute weakly bound fluoride and aluminum—causing historic fatal dialysis outbreaks—so DI may never be used in dialysis without continuous resistivity cutoffs and downstream submicron/endotoxin ultrafiltration.',
    ev: 'E-56'
  },
  {
    id: 'q792',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Biomedical engineers are renovating the purified-water distribution piping supplying 20 chronic hemodialysis stations. Which hydraulic and materials design minimizes Ralstonia, Burkholderia, and Pseudomonas biofilm formation?',
    opts: [
      'A continuous-recirculation closed loop maintaining turbulent flow velocity through smooth inert piping (e.g., PEX, PVDF, or 316L stainless steel) returning directly past every station wall-box with ZERO dead legs or stagnant capped branch stubs',
      'Copper branch pipes with soldered T-junctions and capped 2-meter expansion stubs for future chairs',
      'An open-top vented polyethylene attic storage tank gravity-feeding stagnant water overnight without recirculation',
      'Corrugated flexible rubber hoses laid across warm subfloor heating ducts with dead-end station manifolds'
    ],
    ans: 0,
    expl: 'Dead legs (stagnant blind pipe stubs >1.5–2 pipe diameters), rough joints, copper piping (which leaches hemolytic copper ions if acidic water contacts it!), and uncirculated storage tanks create shear-free zones where Gram-negative biofilms flourish and shield organisms from chemical disinfectants.',
    ev: 'E-56'
  },
  {
    id: 'q793',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On Sunday evening, water technicians perform scheduled chemical disinfection of the Reverse Osmosis unit and product-water distribution loop using peracetic acid / hydrogen peroxide. Which safety verification MUST be performed and logged before Monday\'s 06:00 patient shift begins?',
    opts: [
      'Add sodium thiosulfate tablets directly into patient bloodlines during priming',
      'Verify only that water temperature returned below 37°C without chemical testing',
      'Flush the entire RO and distribution loop thoroughly (including every station outlet/hose) and test with validated low-range residual reagent strips to confirm ZERO/safe-cutoff residual chemical disinfectant (plus normal conductivity/pH) before connecting any dialysis machine to a patient',
      'Skip post-rinse residual testing whenever automated timer valves opened during the night'
    ],
    ans: 2,
    expl: 'Incomplete rinse-out of chemical disinfectants (peracetic acid, hydrogen peroxide, formaldehyde, or sodium hypochlorite) from water loops or dialysate pathways causes catastrophic mass oxidative hemolysis, shock, and cardiac arrest upon dialysis initiation—making pre-shift documented residual-absent verification mandatory.',
    ev: 'E-56'
  },
  {
    id: 'q794',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital microbiology lab plates monthly hemodialysis product-water samples onto 5% sheep blood agar incubated at 37°C for 24 hours and reports "0 CFU/mL" every month—yet LAL endotoxin climbs to 0.42 EU/mL and two patients develop intradialytic rigors. What laboratory error invalidated the bacterial counts?',
    opts: [
      'Water-adapted oligotrophic Gram-negative bacteria are inhibited by rich clinical blood/peptone media and 37°C incubation; ANSI/AAMI/ISO 23500-3 requires culturing dialysis water on nutrient-poor media (Reasoner\'s 2A [R2A] or Tryptone Glucose Extract Agar [TGEA]) incubated at 17–23°C for 7 days (168 hours)',
      'Dialysis water must be cultured anaerobically in thioglycollate broth at 42°C for 48 hours',
      'Sheep blood agar detects only Gram-positive cocci and requires MacConkey agar at 37°C for 18 hours',
      'Water samples must be frozen at -20°C for 72 hours before plating to lyse bacterial capsules'
    ],
    ans: 0,
    expl: 'Standard clinical blood/chocolate/MacConkey plates at 35–37°C for 24–48h miss >90% of stressed, nutrient-starved oligotrophic waterborne rods (Ralstonia, Methylobacterium, Sphingomonas, Burkholderia); ISO 23500-3 mandates low-nutrient R2A or TGEA agar at 17–23°C for 7 full days.',
    ev: 'E-56'
  },
  {
    id: 'q795',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Inside proportioning hemodialysis machines, purified water mixes with concentrated Acid (Component A) and Sodium Bicarbonate (Component B). Why is liquid bicarbonate concentrate a notorious amplification reservoir for Gram-negative bacteria and endotoxin?',
    opts: [
      'Acidic Component A has a pH of 8.4 that nourishes Pseudomonas aeruginosa more rapidly than bicarbonate',
      'Dry sodium bicarbonate powder arrives intrinsically colonized with Hepatitis B virus from salt mines',
      'Bicarbonate concentrate neutralizes reverse osmosis membranes upstream of the carbon tanks',
      'Unlike low-pH acidic Component A (which is bacteriostatic), reconstituted ~8% liquid sodium bicarbonate provides a buffered alkaline-saline medium (~pH 8.0) where halotolerant Gram-negative rods proliferate rapidly if stored >24 hours, topped off in reusable jugs, or run through undisinfected central bicarbonate loops'
    ],
    ans: 3,
    expl: 'Liquid sodium bicarbonate is a classic cause of dialysate endotoxin and Burkholderia/Halomonas/Pseudomonas outbreaks; facilities should prefer sealed single-use online dry-powder bicarbonate cartridges—or else mix liquid bicarbonate with ISO 13959 water, use within <=24 hours, never top off jugs, and disinfect mixing/loop tanks daily.',
    ev: 'E-56'
  },
  {
    id: 'q796',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 63-year-old patient with a mature forearm AV fistula arrives afebrile (36.5°C) feeling well, then abruptly develops shaking chills, rigors, fever to 38.8°C, and BP drop 55 minutes into high-flux hemodialysis. How should the clinical and IPC team manage and investigate this suspected intradialytic pyrogenic reaction?',
    opts: [
      'Assume sterile endotoxin diffusion without drawing blood cultures, administer acetaminophen, and continue running on the same dialysate',
      'Evaluate urgently as clinical sepsis FIRST—drawing peripheral/circuit blood cultures before empiric antibiotics because bacteremia cannot be distinguished clinically from sterile endotoxin—while simultaneously collecting machine dialysate and RO water samples for R2A CFU + LAL endotoxin and pulling the suspect machine if needed',
      'Draw only a monthly HBsAg test and wait 7 days to see if another patient develops chills on that chair',
      'Flush 500 mL of dialysate directly into the venous line to dilute circulating cytokines'
    ],
    ans: 1,
    expl: 'Intradialytic chills + fever >=38.0°C (or >=1°C rise) starting 30–90 min into dialysis in an initially afebrile patient hallmarks either transmembrane endotoxin/peptidoglycan transfer OR acute bloodstream bacterial inoculation; blood cultures must ALWAYS be drawn first before empiric antimicrobials alongside immediate water/dialysate microbiologic/LAL investigation.',
    ev: 'E-56'
  },
  {
    id: 'q797',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Four patients dialyzed via native AV fistulas across two shifts grow Ralstonia pickettii (or Burkholderia cepacia complex) in peripheral blood cultures within 1 week. Because intact synthetic dialyzer membranes physically block whole 0.5–2.0 micron bacteria, which specific breach pathways must the outbreak team investigate immediately?',
    opts: [
      'Extrinsic or intrinsic contamination of parenteral medications/saline flush vials, dialyzer membrane micro-leaks or defective dialyzer reprocessing (reuse), contaminated Hansen dialysate-port couplings/O-rings dripping onto bloodline hubs, or sink/RO water splashing onto medication prep areas',
      'Airborne spread from hallway HVAC supply diffusers across 10 meters of dry air',
      'Dietary potassium intake from cafeteria lunches eaten after dialysis',
      'Passive diffusion of whole intact 2-micron bacilli through undamaged 0.005-micron low-flux membranes'
    ],
    ans: 0,
    expl: 'While small (<5–10 kDa) endotoxin fragments can cross intact high-flux membranes to cause culture-negative pyrogenic reactions, positive blood cultures for waterborne Gram-negatives (Ralstonia, Burkholderia, Stenotrophomonas, Elizabethkingia) prove whole bacteria bypassed or breached the membrane—via IV vials/saline, catheter hub splash, O-ring/port leaks, or faulty dialyzer reuse.',
    ev: 'E-56'
  },
  {
    id: 'q798',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Although most modern centers use single-use dialyzers, a regional clinic that still reprocesses ("reuses") hollow-fiber dialyzers experiences an outbreak of nontuberculous mycobacteria (Mycobacterium chelonae) and Gram-negative bacteremia. Which reprocessing failures classically drive reuse outbreaks—and what rule governs HBsAg-positive patients?',
    opts: [
      'Using sterile 0.2-micron filtered water at 20°C and verifying individual germicide presence in every dialyzer',
      'Labeling dialyzers electronically for single-patient reuse and verifying total cell volume >=80%',
      'Mixing germicides (e.g., peracetic acid or formaldehyde) below validated mycobactericidal concentration, rinsing dialyzers with biofilm-contaminated >100 CFU/mL water, or swapping dialyzers between patients—plus HBsAg-positive patients should use single-use dialyzers (never reprocessed in shared reprocessing rooms!)',
      'Discarding dialyzers after 10 uses when fiber bundle volume remains 92% of baseline'
    ],
    ans: 2,
    expl: 'Waterborne NTM (M. chelonae, M. abscessus) and Burkholderia tolerate sub-potent diluted germicides in colonized reuse water headers and subsequently enter the bloodstream during the next session; CDC strongly discourages reprocessing dialyzers from HBsAg-positive patients to protect staff and prevent cross-contamination.',
    ev: 'E-56'
  },
  {
    id: 'q799',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an investigation of two pyrogenic reactions at Station 9, emergency microbiologic/LAL sampling shows: Post-RO product water = 2 CFU/mL & <0.03 EU/mL; distal loop return water = 6 CFU/mL & 0.04 EU/mL; Stations 1–8 and 10–12 dialysate = <5 CFU/mL & <0.05 EU/mL; Station 9 machine dialysate = 680 CFU/mL & 2.4 EU/mL. Where is the biofilm reservoir located?',
    opts: [
      'Upstream in the municipal water main and primary multimedia sediment filter',
      'Localized downstream of the main water loop at Station 9—specifically the Station 9 wall-box feed hose, quick-disconnect/Hansen coupling, bicarbonate pickup wand, internal machine proportioning pathway, or a failed/expired Station 9 endotoxin-retentive ultrafilter (ETRF)',
      'Inside the Secondary Polisher Granular Activated Carbon tank',
      'Across the entire central Reverse Osmosis membrane array'
    ],
    ans: 1,
    expl: 'Comparing post-RO, distal loop return, and individual machine dialysate spatially isolates contamination: clean post-RO and distal loop return (<10 CFU/mL, <0.05 EU/mL) paired with high counts in a single chair\'s dialysate pinpoints that station\'s drop hose, bicarbonate pickup, internal hydraulic path, or breached machine ultrafilter.',
    ev: 'E-56'
  },
  {
    id: 'q800',
    mod: 'm23',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To establish an integrated chronic hemodialysis IPC surveillance dashboard, which three clinical outpatient NHSN Dialysis Events are tracked monthly per 100 patient-months stratified by vascular access type (AVF, AVG, CVC) alongside water/chlorine engineering logs?',
    opts: [
      'Hospital parking wait times, serum parathyroid hormone levels, and erythropoietin dose per kilogram',
      'Dietary sodium non-adherence, intradialytic muscle cramping, and post-dialysis orthostatic dizziness',
      'Asymptomatic nasal Staphylococcus epidermidis carriage, urine output volume, and dry-weight variance',
      '(1) Intravenous antimicrobial starts, (2) Positive blood cultures, and (3) Pus, redness, or increased swelling at the vascular access site—reviewed monthly alongside HBsAg/anti-HCV seroconversions, pre-shift <0.1 mg/L total chlorine logs, and ISO 13959 water/dialysate CFU & endotoxin trends'
    ],
    ans: 3,
    expl: 'CDC NHSN Dialysis Event Surveillance tracks outpatient IV antimicrobial starts, positive blood cultures (access-related BSI), and local access-site pus/redness/swelling per 100 patient-months by access type—closing the loop between clinical outcomes, vascular access stewardship, viral serosurveillance, and ISO water safety.',
    ev: 'E-43'
  }
);
