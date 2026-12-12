/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   Quiz Bank 02 — Extended Deep-Dive (q31..q280, 250 questions across m1..m8)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
QUIZ_QUESTIONS.push(
  {
    id: 'q31',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'In the 2019 APIC Infection Preventionist (IP) Competency Model, which six future-oriented professional domains surround the central core of Patient Safety?',
    opts: [
      'Hospital Licensing, Revenue Cycle Auditing, Supply Contracting, Risk Litigation, Public Relations, and Facilities Maintenance',
      'Leadership, Professional Stewardship, Quality Improvement, IPC Operations, IPC Informatics, and Research',
      'Microbiology Bench Testing, Antibiotic Prescribing, Surgical Scrubbing, Waste Incineration, HVAC Balancing, and Payroll',
      'Standard Precautions, Contact Isolation, Handwashing Audits, Autoclave Repair, Vaccine Cold Chain, and Bed Control'
    ],
    ans: 1,
    expl: 'The 2019 APIC IP Competency Model organizes professional growth across Novice, Proficient, Expert, and Leader stages around Patient Safety via 6 domains: Leadership, Professional Stewardship, Quality Improvement, IPC Operations, IPC Informatics, and Research.',
    ev: 'E-04'
  },
  {
    id: 'q32',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO Core Component 7 (Workload, Staffing and Bed Occupancy), what are the WHO-recommended facility benchmarks for dedicated IPC staffing, bed occupancy, and spatial bed separation?',
    opts: [
      'At least 1 full-time trained IP per <=250 acute beds (higher in high-acuity care), strictly 1 patient per bed, and >=1 meter between bed edges',
      'At least 1 part-time IP per 1,000 acute beds, up to 2 pediatric patients per standard bed during surges, and >=0.3 meters between bed frames',
      'One regional IP shared across 5 district hospitals, 120% baseline ward occupancy, and floor mattresses permitted outside isolation rooms',
      'Staffing determined solely by annual surgical volume, with >=3 meters between all general ward beds and zero dedicated IPC FTE requirement'
    ],
    ans: 0,
    expl: 'WHO Core Component 7 recommends at least one full-time specifically trained IPC professional per <=250 beds (moving toward 1:100 in high-acuity centers), bed occupancy never exceeding standard capacity (one patient per bed), and >1 meter spacing between beds to curb cross-transmission.',
    ev: 'E-01, E-02'
  },
  {
    id: 'q33',
    mod: 'm1',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three intubated ICU patients in adjacent bays develop multidrug-resistant Pseudomonas aeruginosa pneumonia within 10 days. Handwashing sinks sit 0.6 meters from clean airway carts. In the chain of infection, what role do the sink P-trap biofilms play?',
    opts: [
      'Susceptible host factor driven primarily by mechanical ventilator barotrauma',
      'Portal of entry into the sterile lower respiratory tract during endotracheal suctioning',
      'Persistent environmental reservoir dispersing contaminated droplets onto clean supplies via faucet splash',
      'Endogenous commensal flora originating exclusively from the patients’ pre-admission nasal cavities'
    ],
    ans: 2,
    expl: 'Hospital sink drains and P-traps harbor persistent Gram-negative biofilms (Pseudomonas, Klebsiella, Acinetobacter) that act as an exogenous environmental reservoir; water hitting the strainer splashes droplets up to 1–2 meters onto nearby airway or medication prep surfaces.',
    ev: 'E-04, E-38'
  },
  {
    id: 'q34',
    mod: 'm1',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with an uncontained draining sacral pressure ulcer colonized with MRSA shares an uncleaned blood pressure cuff with a postoperative neighbor who has a fresh midline surgical incision. How are the portals of exit and entry best mapped?',
    opts: [
      'Portal of exit is the blood pressure cuff bladder; portal of entry is the nurse’s intact forearm skin',
      'Portal of exit is the colonized patient’s respiratory tract; portal of entry is the neighbor’s intact kneecap',
      'Portal of exit is the neighbor’s surgical incision; portal of entry is the first patient’s sacral wound exudate',
      'Portal of exit is purulent drainage from the sacral ulcer; indirect vehicle is the cuff; portal of entry is the non-intact surgical incision'
    ],
    ans: 3,
    expl: 'In the classic six-link chain of infection, wound exudate serves as the portal of exit from the colonized human reservoir, the shared uncleaned cuff acts as an indirect vehicle (fomite) mode of transmission, and the neighbor’s surgical incision provides the portal of entry.',
    ev: 'E-04, E-11'
  },
  {
    id: 'q35',
    mod: 'm1',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an oncology transplant ward caring for profoundly neutropenic patients receiving myeloablative chemotherapy, why do IPC programs concentrate immediate operational effort on breaking the "mode of transmission" link?',
    opts: [
      'Neutropenic patients cannot shed healthcare-associated pathogens from mucosal or skin reservoirs',
      'Host immunosuppression is therapeutically unavoidable in the short term, making hand hygiene, aseptic technique, environmental cleaning, and air filtration the fastest modifiable barriers',
      'Antimicrobial prophylaxis completely eradicates hospital reservoirs of molds, yeasts, and carbapenemase-producing rods',
      'Portals of entry such as central venous catheters and mucosal ulcerations can be permanently eliminated during stem-cell engraftment'
    ],
    ans: 1,
    expl: 'When host susceptibility (severe neutropenia, prematurity, extensive burns) and necessary invasive portals cannot be immediately reversed, interrupting transmission via hand hygiene, PPE, PE air filtration, and disinfection provides the most rapid and reliable protection.',
    ev: 'E-04, E-11'
  },
  {
    id: 'q36',
    mod: 'm1',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a ward cluster of carbapenem-resistant Enterobacterales (CRE), only 2 patients have clinical bloodstream infections while 9 roommates have positive rectal screening swabs without fever or leukocytosis. What epidemiological concept does this illustrate?',
    opts: [
      'Laboratory false-positivity caused by rectal swab cross-reactivity with normal anaerobes',
      'Propagated airborne transmission requiring urgent negative-pressure room conversion',
      'The colonization "iceberg" phenomenon, where asymptomatic colonized carriers outnumber clinical cases yet drive silent onward transmission',
      'Eradication of the infectious reservoir once systemic meropenem therapy resolves clinical bacteremia'
    ],
    ans: 2,
    expl: 'Clinical MDRO infections represent only the visible tip of the epidemiological iceberg; asymptomatic gut or skin colonization forms the largest inpatient reservoir and transmits organisms via hands and shared equipment unless Contact Precautions and targeted screening are applied.',
    ev: 'E-04, E-52, E-53'
  },
  {
    id: 'q37',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'According to WHO Core Component 1 (IPC Programmes), which organizational feature is essential for an effective acute-care facility IPC programme rather than an informal ad-hoc committee?',
    opts: [
      'Placing the IPC programme under facility housekeeping with zero direct reporting line to hospital executive leadership',
      'Assigning IPC duties solely as an uncompensated extra task for junior ward nurses without dedicated hours',
      'Maintaining a dedicated, trained IPC team supported by senior leadership authority, multidisciplinary IPC committee backing, annual objectives, and a protected budget',
      'Outsourcing all infection control decisions to external pharmaceutical sales representatives once per year'
    ],
    ans: 2,
    expl: 'WHO Core Component 1 requires acute-care facilities to establish a dedicated, trained IPC team with clear executive mandate, multidisciplinary committee governance, defined annual goals, microbiological lab access, and a dedicated budget.',
    ev: 'E-01'
  },
  {
    id: 'q38',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'A district hospital downloads a 300-page international IPC manual and emails the PDF to staff, yet ward practices remain unchanged. Under WHO Core Component 2 (IPC Guidelines), what critical implementation step was skipped?',
    opts: [
      'Requiring every clinician to memorize verbatim regulatory citation numbers prior to shift handover',
      'Adapting evidence-based guidelines to local resources and workflows into concise, actionable facility SOPs co-developed with frontline users and paired with training',
      'Replacing international guidelines with informal unit traditions established independently by each shift supervisor',
      'Restricting access to standard operating procedures to department heads to prevent unauthorized external sharing'
    ],
    ans: 1,
    expl: 'WHO Core Component 2 stresses that evidence-based national/international guidelines must be locally adapted into practical facility SOPs aligned with available supplies, stakeholder input, frontline training, and routine implementation monitoring.',
    ev: 'E-01'
  },
  {
    id: 'q39',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical', 'evs', 'cssd'],
    bank: 'extended',
    q: 'Under WHO Core Component 3 (IPC Education and Training) and CDC Core Practices, which training strategy achieves the strongest sustained frontline competency?',
    opts: [
      'A single mandatory slide lecture delivered only to physicians during hospital orientation',
      'Job-specific, participatory bedside simulation and return-demonstration training for all cadres (clinical, EVS, CSSD, ancillary) at hire, periodically, and when workflows change',
      'Distributing written punitive warning memos whenever quarterly infection rates rise above baseline',
      'Exempting contracted environmental services and sterile processing technicians from formal IPC competency checks'
    ],
    ans: 1,
    expl: 'WHO CC3 and CDC Core Practice 2 require role-tailored, practical, participatory training (simulations, return demonstrations, bedside coaching) covering ALL healthcare personnel—including EVS, CSSD, and support staff—upon hire and at regular intervals.',
    ev: 'E-01, E-04'
  },
  {
    id: 'q40',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'A tertiary hospital collects monthly counts of positive blood cultures in a locked spreadsheet reviewed only once a year by administration. Why does this fail WHO Core Component 4 (HAI Surveillance)?',
    opts: [
      'Surveillance data must apply standardized case definitions with risk-adjusted denominators, reliable microbiology/AMR linkage, and timely actionable feedback to frontline units and leadership',
      'WHO Core Component 4 prohibits tracking laboratory bloodstream isolates and restricts surveillance to surgical wound photos',
      'Surveillance databases must publish patient names and bed numbers on public hallway bulletin boards daily',
      'Valid HAI surveillance requires culturing every asymptomatic hospital employee’s anterior nares every Monday morning'
    ],
    ans: 0,
    expl: 'Passive, unshared raw lab counts neither adjust for device/patient-days nor guide prevention; WHO CC4 requires active surveillance using standardized definitions, microbiology/AMR data quality, outbreak early-warning thresholds, and timely feedback to clinical teams.',
    ev: 'E-01, E-39'
  },
  {
    id: 'q41',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'An inpatient ward conducts three mandatory hand hygiene workshops, yet observed compliance stays stuck at 34%. Walkrounds reveal empty wall dispensers, broken sinks, and zero bedside ABHR bottles. Under WHO Core Component 5, which multimodal element is missing?',
    opts: [
      'Element 2 ("Teach it" — academic classroom instruction and written post-tests)',
      'Element 1 ("Build it" — system change ensuring continuous point-of-care availability of ABHR, safe water, soap, and single-use towels)',
      'Element 4 ("Sell it" — decorative hallway posters changed every calendar quarter)',
      'Disciplinary fining of nurses who fail unannounced hand hygiene spot checks'
    ],
    ans: 1,
    expl: 'Training cannot overcome broken infrastructure; in WHO CC5 multimodal strategies, Element 1 (System Change / "Build it") guarantees reliable point-of-care access to ABHR, clean running water, soap, and PPE so safe behavior is the easiest default action.',
    ev: 'E-01, E-05'
  },
  {
    id: 'q42',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'During central line insertion in the ICU, a junior nurse speaks up to pause the procedure when the resident’s sterile glove brushes an unsterile IV pump, and the attending physician thanks the nurse and opens a fresh pair of gloves. Which WHO CC5 multimodal element does this exemplify?',
    opts: [
      'Supply chain procurement standardization under group purchasing contracts',
      'Retrospective administrative coding of central venous catheter billing modifiers',
      'Safety climate and culture change ("Live it"), featuring psychological safety, peer empowerment, and visible clinical role-modeling',
      'Passive environmental microbiological air settle-plate sampling'
    ],
    ans: 2,
    expl: 'The fifth element of WHO’s multimodal strategy ("Live it" — Institutional Safety Climate and Culture Change) empowers any team member regardless of hierarchy to stop the line for breaches without fear of retaliation, reinforced by senior clinical champions.',
    ev: 'E-01, E-04'
  },
  {
    id: 'q43',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital director proposes docking staff wages whenever a ward’s monthly hand hygiene audit drops below 80% or reports a CLABSI. Based on WHO Core Component 6 (Monitoring, Audit and Feedback), why should the IPC Lead oppose this policy?',
    opts: [
      'WHO recommends auditing hand hygiene only once every five years to conserve observer time',
      'Punitive sanctions drive covert compliance gaming, symptom/infection under-reporting, and hostility toward auditors rather than transparent learning and system improvement',
      'Financial penalties are allowed for physicians and surgeons but prohibited for nursing personnel',
      'Process audits have no statistical correlation with healthcare-associated infection rates'
    ],
    ans: 1,
    expl: 'WHO Core Component 6 explicitly specifies that IPC monitoring, audit, and feedback must operate in a blame-free, non-punitive learning culture; tying audits to pay cuts or punishment corrupts data validity and suppresses early outbreak reporting.',
    ev: 'E-01, E-05'
  },
  {
    id: 'q44',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'evs', 'clinical'],
    bank: 'extended',
    q: 'Under WHO Core Component 8 (Built Environment, Materials and Equipment for IPC) and WHO Minimum Requirements, what WASH infrastructure standard applies to inpatient acute-care wards?',
    opts: [
      'Safe continuous water supply, functional hand hygiene stations at all points of care, and at least 1 functional soap-and-water sink per 10 beds (plus dedicated sinks in isolation/service rooms)',
      'One shared handwashing basin with a cloth roller towel at the main hospital entrance serving up to 100 inpatient beds',
      'Alcohol handrub only, eliminating all plumbed running-water sinks from isolation rooms, delivery suites, and soiled utility rooms',
      'Non-potable untreated borewell water piped directly to neonatal and burn unit faucets provided chlorine tablets are stored in pharmacy'
    ],
    ans: 0,
    expl: 'WHO CC8 requires continuous safe water, point-of-care ABHR, functional handwashing stations with soap and single-use towels at >=1 sink per 10 inpatient beds (and inside every isolation/high-risk room), clean/dirty workflow separation, adequate ventilation, and safe waste/sanitation facilities.',
    ev: 'E-01, E-02, E-36'
  },
  {
    id: 'q45',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'How do the 2019 WHO Minimum Requirements for IPC Programmes tailor Core Component 1 and Core Component 4 specifically for Primary Health Care (outpatient/clinic) facilities?',
    opts: [
      'Primary care clinics must employ two full-time board-certified hospital epidemiologists and run daily ICU ventilator surveillance',
      'Primary care facilities are completely exempt from IPC guidelines, triage separation, and sterile injection audits',
      'Primary care facilities require at least a trained part-time IPC focal point (link person) supported by district/national IPC teams; routine HAI surveillance is not mandatory as a minimum requirement, though outbreak detection/reporting applies',
      'Primary care clinics must maintain negative-pressure airborne isolation suites with 15 ACH for every examination room'
    ],
    ans: 2,
    expl: 'WHO Minimum Requirements (2019) stratify expectations pragmatically by facility tier: Primary care clinics must have a trained IPC link person/focal point, core SOPs (hand hygiene, safe injection, decontamination, triage, WASH), and basic monitoring, without requiring complex inpatient HAI surveillance.',
    ev: 'E-02'
  },
  {
    id: 'q46',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the 2019 WHO Minimum Requirements for IPC Programmes, what distinguishes a Secondary Health Care hospital’s baseline mandate from a Primary Care clinic?',
    opts: [
      'Secondary hospitals require a dedicated trained IPC focal point (1 per <=250 beds) with ring-fenced time/budget, a functional IPC committee, clean/dirty reprocessing separation, and priority HAI surveillance per national plans',
      'Secondary hospitals need no microbiological culture access or surgical site infection tracking unless bed count exceeds 1,500',
      'Secondary hospitals may substitute reusable cloth surgical drapes washed in cold tap water without sterilization',
      'Secondary hospitals only need an IPC focal point during declared international viral hemorrhagic fever emergencies'
    ],
    ans: 0,
    expl: 'At the Secondary facility level, WHO Minimum Requirements mandate a dedicated trained IPC professional (1:250 beds), multidisciplinary IPC committee, locally adapted SOPs including sepsis/SSI/isolation, dedicated decontamination spaces, and structured HAI surveillance aligned with national priorities.',
    ev: 'E-02'
  },
  {
    id: 'q47',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'When auditing a 600-bed national Tertiary Referral Hospital against the 2019 WHO Minimum Requirements for IPC Programmes, which Core Component 4 & 6 capability is mandatory at baseline?',
    opts: [
      'Relying exclusively on self-reported annual clinician surveys without laboratory verification',
      'Active facility-based HAI and antimicrobial resistance (AMR) surveillance (including high-risk units like ICU/neonatal/surgical) backed by quality-assured microbiology laboratory services and regular feedback',
      'Deferring all surveillance until the facility achieves an IPCAF score of 800 out of 800',
      'Tracking hand hygiene soap purchases once every three years as the sole IPC quality indicator'
    ],
    ans: 1,
    expl: 'Tertiary acute-care facilities manage complex invasive devices, transplants, and referrals; WHO Minimum Requirements require a full-time multidisciplinary IPC team, dedicated budget, reliable microbiology lab support, and active HAI + AMR surveillance with timely feedback.',
    ev: 'E-02'
  },
  {
    id: 'q48',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital administrator argues that once their facility satisfies the 2019 WHO Minimum Requirements, no further investment toward the 2016 WHO Core Components is needed. How should the IPC Lead clarify the relationship between these two WHO documents?',
    opts: [
      'The 2019 Minimum Requirements permanently repealed and replaced the 2016 WHO Core Components guidelines',
      'Minimum Requirements represent the non-negotiable baseline starting point ("safety floor") that every facility must have in place while progressively advancing toward full, sustained implementation of all 8 Core Components',
      'Minimum Requirements apply only to veterinary clinics, whereas Core Components apply to human hospitals',
      'Facilities meeting Minimum Requirements automatically receive WHO Advanced IPCAF certification (>600 points)'
    ],
    ans: 1,
    expl: 'WHO explicitly defines the 2019 Minimum Requirements as the initial operational stepping-stone ("must-have" baseline) to protect patients and workers immediately, from which facilities step up incrementally through Basic, Intermediate, and Advanced Core Component maturity.',
    ev: 'E-01, E-02, E-49'
  },
  {
    id: 'q49',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Adopted by the World Health Assembly (WHA76/WHA77), what is the overarching vision and framework of the WHO Global Strategy on IPC (2023) and Global Action Plan and Monitoring Framework (2024–2030)?',
    opts: [
      'Eliminating all hospital admissions for infectious diseases by 2028 through universal prophylactic antibiotic distribution',
      'Organizing national and facility progress across 8 Strategic Directions so that by 2030 everyone accessing or providing healthcare is safe from associated infections',
      'Replacing facility-level IPC teams with centralized artificial-intelligence camera surveillance in capital cities only',
      'Restricting IPC standards to high-income surgical hospitals while exempting fragile, conflict, and resource-limited settings'
    ],
    ans: 1,
    expl: 'The WHO Global Strategy on IPC (2023) and 2024–2030 Global Action Plan establish 8 Strategic Directions (political commitment, active programmes, integration across health systems/AMR/emergencies, IPC knowledge, data/surveillance, advocacy, research, collaboration) toward safe care for all by 2030.',
    ev: 'E-03'
  },
  {
    id: 'q50',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Within the WHO Global Strategy on IPC (2023–2030), why is Strategic Direction 3 ("IPC Integration and Alignment") critical for hospital committees?',
    opts: [
      'It merges IPC operationally with antimicrobial stewardship (AMR), patient safety, WASH, occupational health, and health emergency preparedness rather than isolating IPC in a vertical silo',
      'It requires merging the hospital sterile processing department directly into the dietary kitchen space',
      'It transfers clinical isolation authority from infection preventionists to external insurance adjusters',
      'It eliminates Transmission-Based Precautions in favor of universal prophylactic systemic antifungals'
    ],
    ans: 0,
    expl: 'WHO Strategic Direction 3 emphasizes embedding IPC across antimicrobial resistance (AMR) national action plans, WASH FIT quality improvement, patient and health-worker safety, maternal/neonatal care, and epidemic readiness.',
    ev: 'E-03, E-35, E-36'
  },
  {
    id: 'q51',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'Under CDC Core Infection Prevention and Control Practices (Section 1: Leadership Support), what concrete governance authority must senior healthcare facility leadership grant to the IPC program?',
    opts: [
      'Advisory-only commentary without authority to halt unsafe sterilization or construction activities',
      'Explicit executive empowerment, sufficient qualified staffing and resources, and institutional authority to implement IPC interventions, stop unsafe practices, and enforce outbreak controls',
      'Exclusive responsibility for purchasing all clinical pharmaceuticals and negotiating nursing union contracts',
      'Delegation of accountability so senior executives bear zero responsibility for healthcare-associated infection outcomes'
    ],
    ans: 1,
    expl: 'CDC Core Practice 1 emphasizes that visible senior leadership commitment must provide protected resources, trained IPC personnel, and clear organizational authority to enact preventive measures, halt hazardous breaches (e.g., failed sterilizers or uncontained ICRA dust), and hold units accountable.',
    ev: 'E-04'
  },
  {
    id: 'q52',
    mod: 'm1',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'According to CDC Core IPC Practices (Sections 2 & 3), when must healthcare personnel competency be verified, and how should patients and caregivers be engaged?',
    opts: [
      'Verify HCP competency only once at initial graduation; discourage patients from questioning clinicians about handwashing to preserve trust',
      'Assess job-specific IPC competency upon hire, at least annually, and whenever new equipment/protocols are introduced; educate patients and families in plain language on how to help prevent infections',
      'Test HCP via written true/false quizzes every five years without observing practical device or PPE skills',
      'Train patients and family visitors to perform high-level chemical disinfection of bedside semicritical equipment'
    ],
    ans: 1,
    expl: 'CDC Core Practices 2 and 3 require job-specific training plus return-demonstration competency audits upon hire, regularly (e.g., annually), and before deploying new devices/processes, alongside clear patient/family education on hand hygiene, respiratory etiquette, and catheter/wound care.',
    ev: 'E-04'
  },
  {
    id: 'q53',
    mod: 'm1',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'CDC Core IPC Practice 7 elevates which daily clinical habit to a universal cross-setting standard across acute hospitals, outpatient surgery, dialysis, and long-term care?',
    opts: [
      'Administering daily low-dose oral ciprofloxacin while any indwelling catheter or tube remains in situ',
      'Sending weekly routine surveillance cultures from the tips and hubs of all asymptomatic indwelling catheters',
      'Inserting invasive medical devices only when strictly indicated, maintaining aseptic insertion/maintenance, and reviewing clinical necessity daily for prompt removal',
      'Exchanging all central venous, arterial, and urinary catheters over a guidewire every 72 hours on a fixed calendar schedule'
    ],
    ans: 2,
    expl: 'Because dwell time is the single strongest modifiable risk factor for device-associated infections (CLABSI, CAUTI, VAE), CDC Core Practice 7 mandates strict insertion indications, evidence-based aseptic care, and daily necessity assessment with immediate removal when no longer essential.',
    ev: 'E-04, E-31, E-32'
  },
  {
    id: 'q54',
    mod: 'm1',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A pediatric nurse develops acute fever, myalgias, and cough during influenza season but works a 12-hour NICU shift because sick days trigger automatic attendance demerits. Three preterm infants subsequently develop nosocomial influenza. Which CDC Core Practice failed at the policy level?',
    opts: [
      'CDC Core Practice 8 (Occupational Health) — facilities must maintain ACIP immunizations and non-punitive sick-leave/work-exclusion policies so symptomatic staff do not work while infectious',
      'CDC Core Practice 5f (Reprocessing of Reusable Medical Equipment) — failure to autoclave infant stethoscopes',
      'CDC Core Practice 3 (Patient and Family Education) — failure to post visitor age restrictions in the lobby',
      'CDC Core Practice 7 (Invasive Medical Devices) — failure to remove umbilical venous lines before day 14'
    ],
    ans: 0,
    expl: 'Presenteeism (working while acutely ill with transmissible respiratory, gastrointestinal, or mucocutaneous infections) causes devastating healthcare outbreaks. CDC Core Practice 8 mandates ACIP-recommended HCP vaccinations, exposure PEP, and non-punitive sick leave / clear work-exclusion rules.',
    ev: 'E-04, E-39'
  },
  {
    id: 'q55',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient transferred from a ventilator-capable skilled nursing facility is confirmed colonized with Candida auris. Why must the IPC and EVS teams immediately replace routine quaternary ammonium ("quat") surface wipes in that room with an EPA List P (or EPA List K sporicidal / 5,000 ppm sodium hypochlorite) disinfectant?',
    opts: [
      'Quaternary ammonium compounds vaporize at room temperature and trigger acute bronchospasm in colonized fungal carriers',
      'Standard quaternary ammonium disinfectants have unreliable/poor activity against Candida auris, allowing the multidrug-resistant yeast to persist on bedrails, glucometers, and mobile equipment and drive prolonged outbreaks',
      'Quaternary ammonium wipes permanently bleach pulse oximeter sensors and vinyl mattress covers upon contact',
      'Candida auris forms obligate airborne endospores that can only be inactivated by ultraviolet-C ceiling lamps'
    ],
    ans: 1,
    expl: 'CDC warns that standard quaternary ammonium compounds (QACs) alone are ineffective against Candida auris, which survives for weeks on dry plastic/metal surfaces and shared equipment (e.g., axillary thermometers, BP cuffs, glucometers). Facilities must use an EPA List P agent (or EPA List K sporicidal / 5,000 ppm chlorine) plus Contact Precautions for the entire inpatient stay.',
    ev: 'E-44'
  },
  {
    id: 'q56',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'In the 2019 APIC IP Competency Model, which behavior best distinguishes an IP operating at the "Expert / Leader" stage from one at the "Novice" stage?',
    opts: [
      'Accurately applying NHSN surveillance definitions to routine ward catheter-associated urinary tract cases with mentor review',
      'Demonstrating proper PPE donning, hand hygiene observation, and daily isolation rounding on assigned medical wards',
      'Synthesizing multi-facility epidemiological risk assessments, mentoring IPC teams, influencing executive/health-system policy, and translating implementation research into sustainable system redesign',
      'Completing basic orientation modules on Spaulding classification and standard sodium hypochlorite dilution math'
    ],
    ans: 2,
    expl: 'Novice IPs focus on mastering foundational rules, surveillance definitions, and daily rounding under guidance, whereas Proficient, Expert, and Leader IPs progressively lead complex outbreaks, mentor peers, shape executive governance, and drive cross-system quality and research.',
    ev: 'E-04'
  },
  {
    id: 'q57',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital migrates to a new electronic health record (EHR), and automated monthly central line-day counts suddenly double because patients with two lumens are counted as two separate device-days per calendar day. Addressing this defect falls primarily under which APIC IP Competency Domain?',
    opts: [
      'IPC Informatics — validating automated surveillance logic, electronic denominator extraction rules, data integrity, and interoperable reporting standards',
      'Environmental Hygiene Operations — recalibrating fluorescent gel audit denominators across housekeeping shifts',
      'Occupational Health Administration — auditing staff post-vaccination hepatitis B surface antibody titers',
      'Clinical Microbiology Bench Operations — validating matrix-assisted laser desorption ionization (MALDI-TOF) spectra'
    ],
    ans: 0,
    expl: 'Under NHSN rules, a patient with one or more central lines counts as ONE central line-day per calendar day (not per lumen). Validating electronic denominator queries, data pipelines, and reporting standards (such as NHSN or DHIS2) is a core pillar of the APIC IPC Informatics domain.',
    ev: 'E-04, E-39, E-74'
  },
  {
    id: 'q58',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A vendor pitches an expensive automated chemical fogging robot to hospital executives while basic manual detergent cleaning and bedside ABHR refills remain underfunded. Advising leadership to fund validated core practices first reflects which APIC Competency Domain?',
    opts: [
      'Professional Stewardship — exercising fiscal responsibility, ethical advocacy, and evidence-based resource allocation that prioritizes proven patient-safety impact over unvalidated commercial claims',
      'Diagnostic Stewardship — restricting laboratory urine cultures solely to catheterized surgical patients',
      'Antimicrobial Formulary Restriction — requiring prior infectious-disease sign-off for parenteral colistin',
      'Human Resources Compliance — scheduling annual respirator fit-testing appointments for night-shift staff'
    ],
    ans: 0,
    expl: 'APIC’s Professional Stewardship domain encompasses ethical accountability, resource stewardship, and rigorous evaluation of cost-effectiveness so scarce facility budgets secure foundational, high-evidence protections (WASH, ABHR, manual cleaning, core bundles) before costly adjuncts.',
    ev: 'E-04, E-22'
  },
  {
    id: 'q59',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Before adopting a novel antiseptic-coated catheter based on a single vendor-sponsored before-and-after study of 18 patients, the IP critiques the lack of a control group, unmeasured hand hygiene surges, and regression to the mean. Which APIC Competency Domain is being applied?',
    opts: [
      'Research — critically appraising study methodology, bias, confounding, and statistical/clinical significance to guide evidence-based practice translation',
      'IPC Operations — performing daily mechanical pressure-differential checks outside airborne isolation rooms',
      'Leadership — delivering executive board presentations on annual accreditation readiness timelines',
      'IPC Informatics — configuring automated CSV exports for national health management information systems'
    ],
    ans: 0,
    expl: 'The APIC Research domain equips IPs to critically appraise scientific literature (evaluating sample size, study design, Hawthorne/secular confounding, and generalizability) and conduct rigorous practice-focused investigations.',
    ev: 'E-04, E-50'
  },
  {
    id: 'q60',
    mod: 'm1',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A 300-bed hospital completes its baseline WHO Infection Prevention and Control Assessment Framework (IPCAF) self-assessment and achieves a total score of 345 out of 800 (with CC5 Multimodal Strategies scoring 25/100 and CC7 Workload/Staffing scoring 30/100). How is this facility classified and what should follow?',
    opts: [
      'Inadequate level (0–200); close inpatient surgical wards immediately until re-accredited by the Ministry of Health',
      'Intermediate level (401–600); maintain current operations and repeat the IPCAF audit in three years',
      'Advanced level (601–800); transition resources away from basic hand hygiene toward genomic sequencing',
      'Basic level (201–400); some IPC aspects exist but implementation is inconsistent — develop a targeted 12-month multimodal improvement plan addressing lowest-scoring components'
    ],
    ans: 3,
    expl: 'On the 800-point WHO IPCAF scale (100 points per Core Component), 345 falls in the Basic tier (201–400: some elements present, not sufficiently implemented). WHO recommends translating component gaps into a prioritized, time-bound multimodal action plan and re-auditing annually.',
    ev: 'E-01, E-49'
  },
  {
    id: 'q61',
    mod: 'm1',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'When maintaining offline digital IPC training logs, return-demonstration competency summaries, and ward policy alignment notes on shared tablet or laptop devices, which data-governance rule protects privacy and regulatory compliance?',
    opts: [
      'Record full employee national ID numbers, home phone numbers, and patient medical record numbers inside free-text audit notes',
      'Enforce strict zero-PHI data minimization by recording only aggregate counts, anonymous role tracks, and ward/facility codes without personal names, staff IDs, or patient identifiers',
      'Upload raw patient line-lists to public cloud spreadsheets so night-shift staff can view isolation histories from personal phones',
      'Disable backup checksums and passphrase encryption so exported JSON files can be edited freely in word processors'
    ],
    ans: 1,
    expl: 'Excluding Protected Health Information (PHI) and personal HR identifiers (names, MRNs, employee IDs) from training and aggregate quality tools eliminates breach exposure on shared offline devices while preserving valid role- and ward-level competency metrics.',
    ev: 'E-40, E-41, E-75'
  },
  {
    id: 'q62',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the WHO "My 5 Moments for Hand Hygiene" conceptual model, which set of items belongs inside the "Patient Zone" rather than the wider "Healthcare Area"?',
    opts: [
      'The ward medication preparation counter, shared resuscitation crash cart, and corridor door handle',
      'The central nursing station computer keyboard, pneumatic tube canister, and clean linen cupboard',
      'The patient’s intact skin and gown, bedrails, bedside table, call button, and dedicated IV infusion tubing',
      'A multi-patient portable bladder scanner stored in the utility alcove between bedside exams'
    ],
    ans: 2,
    expl: 'WHO defines the Patient Zone as the patient plus all inanimate surfaces temporarily and exclusively dedicated to that patient (bed frame/rails, linens, bedside table, call bell, dedicated monitor/IV lines), which rapidly become colonized by that patient’s own flora.',
    ev: 'E-05'
  },
  {
    id: 'q63',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A physician enters a single room, silences a beeping dedicated bedside infusion pump, leans on the footrail while speaking to the awake patient without touching the patient, and walks out to the corridor. Which WHO Hand Hygiene Moment applies upon leaving?',
    opts: [
      'No hand hygiene indication applies because zero direct skin-to-skin contact with the patient occurred',
      'Moment 5 — After touching patient surroundings, required upon exiting the patient zone even without patient contact',
      'Moment 2 — Before a clean/aseptic procedure, triggered by silencing the electronic pump keypad',
      'Moment 3 — After body fluid exposure risk, triggered whenever entering an occupied inpatient room'
    ],
    ans: 1,
    expl: 'Touching dedicated surfaces inside the patient zone (infusion pump, bedrail, overbed table) without touching the patient contaminates hands with the patient’s shed flora; WHO Moment 5 mandates hand hygiene upon leaving the patient zone before touching anything in the healthcare area.',
    ev: 'E-05'
  },
  {
    id: 'q64',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A nurse performs ABHR upon entering a bedside bay (Moment 1), helps the patient sit upright on the mattress, and then prepares to hub-scrub and flush the patient’s PICC line. What hand hygiene action is required before opening and handling the sterile syringe?',
    opts: [
      'Perform ABHR again right before accessing the PICC line to satisfy Moment 2 (Before clean/aseptic procedure)',
      'Proceed directly to hub scrubbing because hands remained strictly inside the same patient’s colonized zone',
      'Don clean non-sterile exam gloves immediately without repeating ABHR since Moment 1 was already completed',
      'Wipe bare fingertips with the alcohol prep pad intended for the needleless connector septum'
    ],
    ans: 0,
    expl: 'Helping the patient sit up transfers the patient’s own skin flora (e.g., S. aureus, coagulase-negative staphylococci) onto the nurse’s hands; WHO Moment 2 requires repeating hand hygiene immediately before any clean/aseptic task to prevent inoculating the patient’s own flora into a sterile portal.',
    ev: 'E-05'
  },
  {
    id: 'q65',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While wearing exam gloves for a single bedbound patient, a nurse empties the indwelling urinary catheter drainage bag into a measuring jug and next plans to reposition the same patient’s oxygen nasal cannula. What is the correct sequence?',
    opts: [
      'Keep the same gloves on while adjusting the cannula, then doff gloves and perform hand hygiene before leaving the room',
      'Wipe the gloved fingers with an alcohol swab before touching the patient’s face and nasal prongs',
      'Pull a second pair of clean exam gloves over the soiled pair to adjust the cannula rapidly',
      'Remove the gloves immediately after emptying the urine bag, perform hand hygiene (Moment 3), and then adjust the nasal cannula'
    ],
    ans: 3,
    expl: 'WHO Moment 3 (Immediately after body fluid exposure risk) occurs INSIDE the patient zone: gloves must be removed and hand hygiene performed immediately after handling urine/secretions and BEFORE touching the patient’s clean body sites (preventing fecal/urinary Gram-negative inoculation of the airway).',
    ev: 'E-05, E-06'
  },
  {
    id: 'q66',
    mod: 'm2',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the WHO Hand Hygiene Technical Reference Manual (2009), what sample size and session structure are recommended for valid direct ward hand hygiene compliance audits?',
    opts: [
      'Continuous 8-hour covert video shifts capturing at least 20 opportunities per hospital per year',
      'Discrete ~20-minute observation sessions (+/-10 min) accumulating at least 200 opportunities per unit or professional category per observation period, with trained observers validated for concordance',
      'Five-minute hallway doorway glances counting only physicians who use soap-and-water sinks',
      'Annual self-administered staff questionnaires asking clinicians to estimate their own percentage compliance'
    ],
    ans: 1,
    expl: 'WHO specifies focused ~20-minute observation sessions (minimizing observer fatigue and Hawthorne drift) and collecting at least 200 opportunities per unit/stratum per period so confidence intervals are narrow enough to detect meaningful compliance changes.',
    ev: 'E-05'
  },
  {
    id: 'q67',
    mod: 'm2',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'An IPC auditor conducts two hand hygiene observation sessions on Surgical Ward B: Session 1 records 4 actions out of 5 opportunities (80.0%), and Session 2 records 16 actions out of 45 opportunities (35.6%). What is Ward B’s true WHO compliance rate across both sessions?',
    opts: [
      '57.8%, calculated by averaging the two session percentages equally',
      '40.0%, calculated by pooling total actions divided by total opportunities: (4 + 16) / (5 + 45) = 20 / 50',
      '80.0%, using the highest single-session peak achieved during daytime rounds',
      '35.6%, discarding any observation session that recorded fewer than 10 opportunities'
    ],
    ans: 1,
    expl: 'Never average percentages across unequal denominators; WHO compliance is always calculated by summing total observed hand hygiene actions divided by total observed opportunities: (4 + 16) / (5 + 45) = 20 / 50 = 40.0%.',
    ev: 'E-05, E-50'
  },
  {
    id: 'q68',
    mod: 'm2',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Direct observers report 92% hand hygiene compliance on a 30-bed medical unit, yet pharmacy dispensing logs show the unit consumed only 24 Liters of ABHR across 3,000 patient-days last quarter. How should the IPC Lead interpret these two findings?',
    opts: [
      'ABHR consumption is 8.0 L per 1,000 patient-days — far below the WHO >=20 L per 1,000 patient-days minimum target, indicating strong Hawthorne observation bias during overt audits',
      'ABHR consumption equals 80 L per 1,000 patient-days, confirming exceptional 24-hour adherence across all shifts',
      'Pharmacy ABHR volume cannot be compared against patient-days because soap usage replaces alcohol on medical wards',
      'An 8.0 L per 1,000 patient-days rate exceeds the WHO Advanced IPCAF benchmark of 5 L per 1,000 patient-days'
    ],
    ans: 0,
    expl: 'Consumption = (24 L / 3,000 patient-days) x 1,000 = 8.0 L per 1,000 patient-days (at 3 mL per rub, <3 rubs per patient-day!). WHO sets >=20 L per 1,000 patient-days as a key facility benchmark (IPCAF); high observed % paired with low ABHR volume diagnoses severe Hawthorne reactivity.',
    ev: 'E-05, E-06, E-49'
  },
  {
    id: 'q69',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'In the WHO Guide to Local Production of Alcohol-Based Handrub (2010), what are the exact final volume-in-volume (% v/v) concentrations of all three ingredients in WHO Formulation I and WHO Formulation II?',
    opts: [
      'Formulation I: Ethanol 70% v/v + Glycerol 2.5% v/v; Formulation II: Isopropanol 70% v/v + Chlorhexidine 0.5% v/v',
      'Formulation I: Ethanol 85% v/v + Aloe 1.0% v/v + H2O2 0.5% v/v; Formulation II: Isopropanol 80% v/v + Glycerol 2.0% v/v',
      'Formulation I: Ethanol 80% v/v + Glycerol 1.45% v/v + H2O2 0.125% v/v; Formulation II: Isopropanol 75% v/v + Glycerol 1.45% v/v + H2O2 0.125% v/v',
      'Formulation I: Ethanol 60% v/v + Glycerol 0.5% v/v + H2O2 3.0% v/v; Formulation II: Isopropanol 60% v/v + Glycerol 0.5% v/v + H2O2 3.0% v/v'
    ],
    ans: 2,
    expl: 'WHO local production specifies two reference formulations: Formulation I contains Ethanol 80% v/v, Glycerol 1.45% v/v (humectant), and Hydrogen Peroxide 0.125% v/v; Formulation II contains Isopropyl alcohol 75% v/v, Glycerol 1.45% v/v, and Hydrogen Peroxide 0.125% v/v.',
    ev: 'E-06'
  },
  {
    id: 'q70',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'A hospital pharmacy prepares a 10-Liter (10,000 mL) batch of WHO ABHR Formulation I using 96% ethanol stock, 3% hydrogen peroxide, 98% glycerol, and sterile distilled/boiled-cooled water. What exact component volumes are mixed?',
    opts: [
      '8,000 mL of 96% ethanol + 125 mL of 3% H2O2 + 145 mL of 98% glycerol + 1,730 mL water',
      '8,333 mL of 96% ethanol + 417 mL of 3% H2O2 + 145 mL of 98% glycerol + water to bring total volume to 10,000 mL (~1,105 mL)',
      '7,515 mL of 96% ethanol + 417 mL of 3% H2O2 + 290 mL of 98% glycerol + 1,778 mL water',
      '9,600 mL of 96% ethanol + 300 mL of 3% H2O2 + 100 mL of 98% glycerol + zero added water'
    ],
    ans: 1,
    expl: 'To achieve 80% v/v ethanol in 10,000 mL from 96% stock: (80 / 96) x 10,000 = 8,333 mL; for 0.125% v/v H2O2 from 3% stock: (0.125 / 3) x 10,000 = 417 mL; plus 145 mL of 98% glycerol, topped up to the 10,000 mL graduation mark with sterile distilled or boiled/cooled water.',
    ev: 'E-06'
  },
  {
    id: 'q71',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'When compounding a 10-Liter (10,000 mL) batch of WHO ABHR Formulation II from 99.8% isopropyl alcohol stock, 3% hydrogen peroxide, and 98% glycerol, how much 99.8% isopropanol stock is required?',
    opts: [
      '7,515 mL of 99.8% isopropyl alcohol (yielding final 75% v/v isopropanol)',
      '8,333 mL of 99.8% isopropyl alcohol (yielding final 83.2% v/v isopropanol)',
      '7,000 mL of 99.8% isopropyl alcohol (yielding final 69.9% v/v isopropanol)',
      '6,012 mL of 99.8% isopropyl alcohol (yielding final 60.0% v/v isopropanol)'
    ],
    ans: 0,
    expl: 'WHO Formulation II targets 75% v/v isopropanol: (75 / 99.8) x 10,000 mL = 7,515 mL of 99.8% isopropyl alcohol, combined with 417 mL of 3% H2O2, 145 mL of 98% glycerol, and sterile/boiled-cooled water up to 10,000 mL.',
    ev: 'E-06'
  },
  {
    id: 'q72',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'Why does the WHO Local Production Guide add 0.125% v/v hydrogen peroxide to ABHR batches AND mandate quarantining capped dispensing bottles for 72 hours before ward distribution?',
    opts: [
      'To oxidize glycerol into an emollient gel polymer that increases dispenser viscosity',
      'To provide sustained 6-hour residual sporicidal activity on clinicians’ skin after handrubbing',
      'To bleach colored impurities out of recycled high-density polyethylene pump containers',
      'To inactivate contaminating bacterial endospores (e.g., Bacillus or Clostridium spp.) potentially present in bulk alcohol raw stock or reused bottles; H2O2 at 0.125% is NOT an active skin antiseptic'
    ],
    ans: 3,
    expl: 'Alcohols are not sporicidal and rare outbreaks of Bacillus cereus pseudo-bacteremia/infection have occurred from spore-contaminated bulk alcohol; 0.125% H2O2 acting over a 72-hour quarantine eliminates spores inside the sealed bottles before clinical release.',
    ev: 'E-06'
  },
  {
    id: 'q73',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'Which pre-release quality-control check and fire-safety limit are mandated by the WHO Guide to Local Production of ABHR for hospital pharmacies?',
    opts: [
      'Verify final alcohol strength via temperature-calibrated alcoholmeter within +/-5% of target concentration (75%–85% for Formulation I), and limit standard pharmacy-room production batches to <=50 Liters away from flames/sparks',
      'Test batch potency solely by lighting a 5 mL sample in an open porcelain dish to confirm blue-flame combustion',
      'Accept alcoholmeter readings down to 45% v/v and store up to 2,000 Liters inside general inpatient linen closets',
      'Boil the finished alcohol mixture at 100°C for 10 minutes to verify sterility before filling ward bottles'
    ],
    ans: 0,
    expl: 'WHO mandates pre-release alcoholmeter testing on every batch (acceptance +/-5% of target: 75%–85% v/v for Ethanol 80%; 70%–80% v/v for Isopropanol 75%). Because flashpoints are low (~17.5°C Formulation I, ~12°C Formulation II), central non-specialized rooms are capped at <=50 L per batch.',
    ev: 'E-06'
  },
  {
    id: 'q74',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ICU inspection, a housekeeper refills half-empty wall-mounted liquid soap reservoirs by pouring fresh soap from a bulk jug directly on top ("topping off"). Why do CDC and WHO strictly forbid this practice?',
    opts: [
      'Mixing two lot numbers of liquid soap neutralizes surfactant foaming power and clogs nozzle springs',
      'Refillable bulk-topped liquid soap reservoirs develop extrinsic Gram-negative biofilms (Serratia marcescens, Burkholderia cepacia, Pseudomonas aeruginosa) that colonize staff hands and cause fatal ward outbreaks',
      'Fresh soap increases the pH of older soap above 12.0, causing immediate alkaline burns on intact skin',
      'Topping off is forbidden for alcohol handrubs but encouraged for non-medicated liquid handwash soaps'
    ],
    ans: 1,
    expl: 'Topping off partially empty liquid soap dispensers perpetuates extrinsic bacterial contamination; facilities should use sealed disposable soap cartridges or completely empty, wash, thoroughly disinfect/clean, and air-dry reusable bottles before refilling.',
    ev: 'E-06, E-07'
  },
  {
    id: 'q75',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a busy phlebotomy round, a technician wears a single pair of nitrile exam gloves across four consecutive patients while rubbing ABHR over the gloved hands between beds. Why does WHO strictly prohibit disinfecting medical gloves for reuse?',
    opts: [
      'ABHR reacts with nitrile butadiene rubber to release toxic hydrogen cyanide vapors at room temperature',
      'Alcohol degrades elastomer barrier integrity (increasing pinhole leaks), fails to reliably decontaminate glove folds, and causes contaminated glove cuffs/doffing to transmit MDROs',
      'Rubbing gloves with ABHR is acceptable for nitrile gloves under ASTM D6319 provided contact lasts 60 seconds',
      'Glove disinfection is permitted for non-isolated ward patients and restricted only in Contact Precaution rooms'
    ],
    ans: 1,
    expl: 'Under WHO Hand Hygiene Guidelines and the Glove Pyramid, medical examination gloves are strictly single-use; applying ABHR to worn gloves degrades material tensile/pinhole integrity, leaves microbes in glove creases, and skips post-doffing hand hygiene.',
    ev: 'E-06, E-18'
  },
  {
    id: 'q76',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'UV-fluorescent handrub training audits consistently identify which anatomical regions as the most frequently missed areas when staff dispense an insufficient (<1.5 mL) volume or rush the 6-step WHO handrub technique?',
    opts: [
      'The center of the palms and volar wrist creases exclusively',
      'Thumbs, fingertips/subungual spaces, interdigital finger webs, and the dorsum of fingers',
      'Mid-forearms proximal to the elbow crease during routine non-surgical ward care',
      'Thenar eminences alone while thumbs and fingernails achieve 100% coverage'
    ],
    ans: 1,
    expl: 'Dispensing a full palmful (typically 2–3 mL so hands stay wet for 20–30 s) and executing all 6 WHO rotational steps specifically targets the most commonly missed zones: thumbs, fingertips/subungual crevices (highest bacterial density), interdigital webs, and finger backs.',
    ev: 'E-06'
  },
  {
    id: 'q77',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Several ward nurses report dry, fissured, erythematous hands and blame the hospital’s glycerol-containing ABHR, prompting them to switch to soap-and-water washing after every patient. Which behavioral adjustment should Occupational Health and IPC teach?',
    opts: [
      'Wash hands with hot water and chlorhexidine scrub before every ABHR application to seal skin pores',
      'Eliminate glycerol humectants from ABHR and scrub hands with stiff surgical nail brushes twice per shift',
      'Prefer ABHR over frequent soap-and-water washing (ABHR with humectants is better tolerated), avoid washing with soap immediately before/after ABHR, use cool/tepid water, pat dry gently, and let hands dry completely before gloving',
      'Apply petroleum-based mineral oil lotion immediately before donning natural rubber latex surgical gloves'
    ],
    ans: 2,
    expl: 'Detergent handwashing strips intercellular epidermal lipids far more than humectant-containing ABHR. Combining soap-and-water right before/after ABHR, using hot water, and gloving wet hands drive irritant contact dermatitis (and petroleum lotions degrade latex gloves!).',
    ev: 'E-06, E-07'
  },
  {
    id: 'q78',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Besides visible hand soiling, before eating, after using the restroom, and after caring for C. difficile patients, in which clinical scenarios do CDC guidelines prioritize soap-and-water handwashing over ABHR?',
    opts: [
      'After caring for patients with methicillin-resistant Staphylococcus aureus (MRSA) or vancomycin-resistant Enterococcus (VRE)',
      'Before inserting peripheral intravenous catheters or administering intramuscular vaccines',
      'Suspected or proven exposure to Bacillus anthracis spores, and during institutional outbreaks of non-enveloped enteric viruses such as Norovirus',
      'After touching intact skin of patients with active pulmonary tuberculosis or seasonal influenza A'
    ],
    ans: 2,
    expl: 'Alcohol lacks sporicidal activity against Bacillus anthracis and has reduced efficacy against non-enveloped viruses (norovirus, enteroviruses, hepatitis A) compared with lipid-enveloped viruses; mechanical friction and rinsing with soap and water is preferred during norovirus outbreaks and mandatory for spore exposures.',
    ev: 'E-07, E-12'
  },
  {
    id: 'q79',
    mod: 'm2',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'Why did ASTM Committee E35 establish ASTM E2755 specifically for evaluating healthcare personnel alcohol-based handrubs alongside legacy ASTM E1174?',
    opts: [
      'ASTM E1174 uses a large wet bacterial broth volume (4.5–5 mL) suited for lathering handwashes, whereas ASTM E2755 contaminates dry hands with a concentrated 0.2 mL Serratia marcescens / S. aureus inoculum so waterless ABHR is tested at realistic ward volumes without water dilution',
      'ASTM E2755 tests handrubs exclusively on stainless-steel coupons rather than human volunteer hands',
      'ASTM E1174 evaluates chemotherapy permeation whereas ASTM E2755 evaluates surgical mask breathability',
      'ASTM E2755 requires submerging volunteer hands in boiling saline for 60 seconds prior to sampling'
    ],
    ans: 0,
    expl: 'In ASTM E1174, wetting hands with 5 mL of broth diluted waterless ABHR doses and artificially prolonged drying times. ASTM E2755 applies a low-volume (0.2 mL) high-titer inoculum that dries quickly without soil/water carryover, accurately testing ABHR at clinical 1.5–3 mL doses.',
    ev: 'E-10'
  },
  {
    id: 'q80',
    mod: 'm2',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which standard test method evaluates Surgical Hand Scrub formulations on volunteer subjects across 5 days (11 scrubs) using the "Glove Juice" sampling technique to measure both immediate log reduction and 6-hour persistent suppression inside surgical gloves?',
    opts: [
      'ASTM E1053 (nonporous hard-surface virucidal carrier assay)',
      'ASTM E1115 (standard test method for evaluation of surgical hand scrub formulations)',
      'ASTM F1671 (bacteriophage penetration resistance of protective barrier materials)',
      'ASTM D5151 (water-leak pinhole testing of sterile surgical rubber gloves)'
    ],
    ans: 1,
    expl: 'ASTM E1115 specifies the clinical "Glove Juice" protocol in which sterile sampling fluid with neutralizer is instilled into oversized surgical gloves worn by subjects immediately and 6 hours post-scrub on Days 1, 2, and 5 to quantify immediate and persistent/cumulative resident flora reduction.',
    ev: 'E-10'
  },
  {
    id: 'q81',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An operating room updates its preoperative surgical hand preparation SOP in line with WHO and CDC guidelines. Which practice regarding surgical nail brushes and waterless surgical ABHR is evidence-based?',
    opts: [
      'Scrub palms, forearms, and knuckles vigorously for 10 minutes with a stiff reusable nylon brush before every procedure',
      'Eliminate abrasive skin brushes (which damage stratum corneum and increase bacterial shedding); clean under fingernails once with a single-use nail pick under running water, and perform either a 2–5 min antimicrobial scrub or a validated multi-application surgical ABHR on dry hands up to the elbows',
      'Perform surgical ABHR directly over visibly blood-stained hands without washing first',
      'Hold hands downward below waist level during surgical rinsing so water drains off the fingertips'
    ],
    ans: 1,
    expl: 'Abrasive surgical scrub brushes cause micro-excoriations that increase skin bacterial counts and shedding. WHO and CDC recommend cleaning subungual spaces under running water with a nail cleaner (no skin brushes), keeping hands above elbows, and allowing surgical ABHR to dry completely before gloving.',
    ev: 'E-06, E-07'
  },
  {
    id: 'q82',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During surgical hand preparation with an alcohol-based surgical handrub (or chlorhexidine-alcohol formulation), why must the surgeon wait until hands and forearms are completely air-dry before donning ASTM D3577 sterile surgical gloves?',
    opts: [
      'Residual wet alcohol pools inside an occlusive glove, causing intense chemical irritation, slippery donning tears, and accelerated micro-perforation of natural rubber latex or polyisoprene',
      'Air-drying for 5 minutes is required to convert isopropyl alcohol into sporicidal peracetic acid',
      'Wet alcohol inactivates the sterile talcum cornstarch powder coated inside modern surgical gloves',
      'Donning gloves onto wet alcohol is recommended by WHO to lubricate tight wrist cuffs'
    ],
    ans: 0,
    expl: 'Incomplete drying before surgical gloving traps liquid alcohol under occlusion (causing severe irritant dermatitis), compromises bacterial kill time, makes donning difficult (increasing cuff tears), and elevates intraoperative glove perforation rates.',
    ev: 'E-06, E-07, E-18'
  },
  {
    id: 'q83',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In an outpatient endoscopy clinic, an anesthetist injects IV propofol through a Y-port with a one-way check valve located 90 cm upstream from the patient’s cannula, then changes ONLY the needle on that syringe to draw more propofol from a vial for the next patient. Six patients contract Hepatitis C. Why did contamination occur?',
    opts: [
      'Hepatitis C virions diffused backward as an airborne vapor through the room air-conditioning grille',
      'Negative pressure/fluid turbulence contaminates IV tubing, ports, and connected syringe barrels even upstream of check valves and without visible blood; changing the needle leaves infectious virus inside the syringe barrel',
      'Propofol lipid emulsion spontaneously generates viral RNA if stored above 22°C for 4 hours',
      'One-way check valves guarantee zero backflow only when flushed with 5 mL of heparinized saline'
    ],
    ans: 1,
    expl: 'Landmark CDC outbreak investigations proved that once a syringe is connected to ANY port of a patient’s IV administration set—regardless of distance, absence of visible blood, or check valves—the entire syringe-tubing assembly is contaminated. Never reuse a syringe or re-enter a vial with a used syringe.',
    ev: 'E-08'
  },
  {
    id: 'q84',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a supply shortage of 10 mL saline ampoules, a clinic nurse opens a 250 mL single-dose preservative-free 0.9% sodium chloride vial in the morning and draws sterile flushes from it for eight consecutive outpatients using new needles and syringes each time. Does this comply with CDC Safe Injection Practices?',
    opts: [
      'Yes, provided the rubber stopper is scrubbed for 15 seconds with 70% alcohol before each new sterile needle entry',
      'Yes, as long as the single-dose container is discarded at the end of the 8-hour clinic shift',
      'No — single-dose (single-use) vials lack antimicrobial preservatives and are approved for ONE patient during ONE procedure only; leftover contents must be discarded and never pooled or shared across patients (unless repackaged in pharmacy under USP <797> ISO Class 5 conditions)',
      'Yes, if a vented hydrophobic 0.22-micron dispensing pin is left inserted in the vial stopper all day'
    ],
    ans: 2,
    expl: 'Single-dose vials and ampoules contain no bacteriostatic preservative; extrinsic contamination during ward entry multiplies rapidly into lethal high-titer sepsis outbreaks (e.g., S. aureus, Klebsiella, Serratia). Outside qualified pharmacy ISO Class 5 repackaging, single-dose vials are strictly one-patient-only.',
    ev: 'E-08, E-70'
  },
  {
    id: 'q85',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A nurse brings an opened, properly dated multi-dose vial of lidocaine onto the bedside procedure tray inside a patient’s treatment cubicle, draws one dose with a sterile needle/syringe, and returns the vial to the central medication refrigerator. What action is required now?',
    opts: [
      'Keep using the multi-dose vial for up to 28 days since a sterile needle and syringe were used',
      'Wipe the exterior glass bottle with 70% alcohol and return it to shared clinic stock',
      'Discard the multi-dose vial immediately (or dedicate it exclusively to that single patient if policy permits), because any multi-dose vial that enters an immediate patient treatment area cannot return to multi-patient stock',
      'Autoclave the multi-dose lidocaine vial at 121°C for 15 minutes before using it on the next patient'
    ],
    ans: 2,
    expl: 'CDC Safe Injection Practices mandate keeping multi-dose vials in a dedicated clean medication preparation area away from patient zones and sinks, dating them on first puncture for <=28 days (unless IFU states otherwise), and NEVER returning a vial that entered an immediate patient care area to shared stock.',
    ev: 'E-08'
  },
  {
    id: 'q86',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In a busy emergency observation bay, staff hang a 1,000 mL IV bag of normal saline at the clean nurses’ desk and spike it with a dispensing port to withdraw 10 mL catheter flushes for multiple patients throughout the shift. How do CDC and APIC classify this practice?',
    opts: [
      'Acceptable cost-saving practice provided the IV bag resides outside immediate patient cubicles and is changed every 24 hours',
      'Strictly prohibited "common-source IV bag" breach — bags or bottles of IV solution must NEVER be used as a common supply source for multiple patients',
      'Permitted for non-isolated emergency patients as long as needleless Luer-activated split-septum valves are scrubbed',
      'Acceptable if an inline 5-micron particulate filter is attached between the IV bag and the withdrawal port'
    ],
    ans: 1,
    expl: 'Using IV solution bags or bottles as a common-source reservoir to prepare flushes or diluents for multiple patients is a classic high-mortality breach linked to bloodstream outbreaks of HCV, HBV, Malaria, and Gram-negative rods; IV bags are strictly single-patient containers.',
    ev: 'E-08'
  },
  {
    id: 'q87',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before piercing the rubber septum of a medication vial or needleless IV connector, which disinfection practice is required under CDC and APIC Safe Injection guidelines?',
    opts: [
      'No disinfection is needed when popping the plastic dust cap off a brand-new factory-sealed vial',
      'Wipe the septum with cotton balls pre-soaked inside a refillable tabletop jar of benzalkonium chloride',
      'Scrub the vial septum with a sterile/clean 70% alcohol pad using friction and allow it to dry completely before needle insertion (plastic dust caps only prevent dust, not sterility!)',
      'Spray the vial top from 20 cm with diluted 500 ppm sodium hypochlorite immediately before puncture'
    ],
    ans: 2,
    expl: 'Flip-off plastic dust caps on new vials protect against dust during shipping but do NOT guarantee sterility of the underlying rubber stopper! Every vial septum must be scrubbed with 70% alcohol and allowed to dry prior to entry; jars of wet cotton balls and benzalkonium chloride harbor Pseudomonas/Burkholderia.',
    ev: 'E-08'
  },
  {
    id: 'q88',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the WHO Guideline on the Use of Safety-Engineered Syringes for Intramuscular, Intradermal and Subcutaneous Injections (2015/2016), how do Reuse-Prevention (RUP) and Sharps-Injury-Protection (SIP) mechanisms differ?',
    opts: [
      'RUP features physically block plunger withdrawal/second use (e.g., plunger break/clip or auto-disable) to protect PATIENTS from syringe reuse, whereas SIP features shield or retract the needle after injection to protect HEALTH WORKERS from needlesticks (WHO recommends syringes combining both)',
      'RUP syringes are reusable glass syringes designed for steam autoclaving, whereas SIP syringes are jet injectors without needles',
      'RUP devices apply exclusively to central venous line flushing, whereas SIP devices apply exclusively to oral medication syringes',
      'RUP mechanisms release chlorhexidine inside the barrel to sterilize blood, allowing safe three-patient reuse'
    ],
    ans: 0,
    expl: 'WHO distinguishes patient-protection RUP features (plunger locks/breaks after a single injection so the syringe cannot be drawn up again) from health-worker SIP features (sliding sleeve, hinged shield, or retractable needle preventing percutaneous injury), recommending procurement of safety syringes offering both.',
    ev: 'E-09'
  },
  {
    id: 'q89',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On an inpatient medical ward, a nurse unscrews the used pen needle from an insulin pen after injecting Patient A, screws on a sterile single-use pen needle, and prepares to inject Patient B with the same insulin pen. Why must the IPC nurse intervene immediately?',
    opts: [
      'Insulin pens require 30 minutes of refrigeration between patients to stabilize zinc-insulin crystals',
      'Insulin pens and multi-dose cartridge pens are strictly ONE-PATIENT-ONLY devices; biologic fluid and red blood cells aspirate backward into the insulin cartridge during injection even when the needle is changed',
      'Sharing an insulin pen is safe if the rubber cartridge membrane is wiped for 30 seconds with 0.55% OPA',
      'Only patients known to be HIV- or Hepatitis B-positive require dedicated individual insulin pens'
    ],
    ans: 1,
    expl: 'Pressure equalization as the thumb releases the plunger draws microscopic blood and tissue fluid back through the hollow needle into the insulin pen cartridge; changing the needle cannot prevent transmitting HBV, HCV, or HIV to subsequent patients. Insulin pens are strictly single-patient-only.',
    ev: 'E-08'
  },
  {
    id: 'q90',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An assisted-living and outpatient diabetes clinic conducts 60 capillary blood glucose checks per day. Which combination of fingerstick and glucometer rules prevents healthcare-associated Hepatitis B outbreaks?',
    opts: [
      'Use a spring-loaded multi-patient lancing pen with a fresh lancet tip per resident and wipe the glucometer at shift end',
      'Use ONLY single-use auto-disabling lancets that permanently retract after one puncture, change gloves and perform hand hygiene between every patient, and dedicate glucometers to individual patients (or clean and disinfect the shared meter with an IFU-validated EPA HBV/HCV/HIV disinfectant after EVERY patient)',
      'Use sterile hypodermic IV needles manually for fingersticks and rinse the glucometer strip port under tap water',
      'Share spring-loaded lancing pens only among patients who tested HBsAg-negative on admission screening'
    ],
    ans: 1,
    expl: 'CDC and APIC Safe Injection/POCT guidance mandate single-use auto-disabling lancets (multi-patient lancing pens contaminate the end-cap with blood micro-droplets) and cleaning + disinfecting any shared blood glucose meter after EVERY single patient use per manufacturer IFU.',
    ev: 'E-08, E-48'
  },
  {
    id: 'q91',
    mod: 'm2',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To "get ahead" before a busy 7:00 AM surgical list, a ward nurse spikes five IV bags and draws up 25 unlabeled syringes of IV medications at 11:00 PM on an open ward counter near a handwashing sink. What IPC hazard does this create?',
    opts: [
      'Pre-spiking and batch-drawing parenteral syringes hours ahead outside an ISO Class 5 cleanroom invites extrinsic bacterial proliferation (especially sink-splash Gram-negatives) and medication errors; bedside sterile prep is for immediate administration only',
      'Spiked IV bags maintain guaranteed sterility for 72 hours on open ward counters as long as foil covers the port',
      'Drawing syringes 8 hours early improves patient safety by allowing dissolved micro-bubbles to degas overnight',
      'Only lipid emulsions require immediate use, whereas aqueous electrolyte syringes may be batched 24 hours ahead on wards'
    ],
    ans: 0,
    expl: 'Ward counters lack ISO Class 5 unidirectional HEPA air and sit vulnerable to sink splash and hand contamination; batch-preparing syringes or spiking IV bags hours ahead outside pharmacy cleanrooms allows trace bacteria (e.g., Enterobacter, Klebsiella, Serratia) to multiply to endotoxic levels.',
    ev: 'E-08, E-38, E-70'
  },
  {
    id: 'q92',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Immediately after completing venipuncture or intramuscular injection at the bedside, which sharps-handling practice is mandated to prevent percutaneous injuries?',
    opts: [
      'Recap the contaminated needle using both hands carefully before walking down the hallway to the utility room',
      'Bend or snap the steel needle hub against the bedside rail so the syringe cannot be reused',
      'Activate the safety-engineered SIP mechanism (using a single hand) and discard the intact needle-syringe unit immediately into a point-of-use rigid puncture-resistant sharps container without recapping (using a one-handed scoop or mechanical holder ONLY if clinical anesthesia/dentistry makes recapping unavoidable)',
      'Detach the bare contaminated needle with hemostats and drop the plastic syringe barrel into general black trash'
    ],
    ans: 2,
    expl: 'Two-handed recapping, manual needle removal, and walking with exposed sharps are leading triggers of occupational HBV/HCV/HIV needlesticks; sharps must go intact immediately into a point-of-use puncture-proof container (never >3/4 full).',
    ev: 'E-08, E-09, E-37, E-39'
  },
  {
    id: 'q93',
    mod: 'm2',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'When equipping handwashing sinks inside ICUs, isolation rooms, and clinical procedure areas, why are single-use disposable paper towels strongly preferred over reusable hanging cloth towels or high-velocity jet air dryers?',
    opts: [
      'Paper towels chemically neutralize residual chlorine in hospital tap water within 2 seconds',
      'Shared cloth towels rapidly become heavily colonized fomites, while high-velocity warm/jet air dryers disperse residual water droplets and microbial aerosols meters across clinical care zones; single-use paper towels dry quickly and physically remove residual bacteria',
      'Jet air dryers lower relative room humidity below 10%, causing static electricity sparks near oxygen outlets',
      'Reusable terry-cloth hand towels are acceptable in ICUs if changed once every 24 hours'
    ],
    ans: 1,
    expl: 'Thorough drying is integral to handwashing because wet hands transfer microbes far more readily than dry hands; single-use disposable paper towels provide rapid friction drying without recontaminating hands (unlike shared cloth towels) or dispersing bioaerosols into clinical zones (unlike jet air dryers).',
    ev: 'E-06, E-38'
  },
  {
    id: 'q94',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 19-year-old university student arrives in emergency triage with abrupt high fever, neck stiffness, photophobia, and a spreading petechial rash (suspected Neisseria meningitidis meningitis). Before lumbar puncture or blood culture results return, which empirical precautions and duration apply?',
    opts: [
      'Wait for cerebrospinal fluid Gram stain confirmation before initiating isolation to avoid alarming family members',
      'Initiate Airborne Precautions in a negative-pressure AIIR for 14 days of intravenous ceftriaxone therapy',
      'Initiate empirical Droplet Precautions immediately (single room + medical mask on entry; add eye/face protection for airway suction/intubation) and maintain until 24 hours after starting effective antimicrobial therapy',
      'Initiate Contact Precautions only until petechial skin lesions completely fade over 7 to 10 days'
    ],
    ans: 2,
    expl: 'CDC Isolation Guidelines mandate initiating Transmission-Based Precautions empirically by clinical syndrome at triage without waiting for lab confirmation. Suspected meningococcal sepsis/meningitis requires immediate Droplet Precautions discontinued 24 hours after initiating effective therapy (plus PEP evaluation for unprotected close exposures).',
    ev: 'E-11, E-12'
  },
  {
    id: 'q95',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An unvaccinated 7-year-old child presents to the outpatient clinic with fever and generalized crops of pruritic macules, papules, and fluid-filled vesicles on the face and trunk (suspected Varicella). What isolation tier, room, and clearance endpoint are required?',
    opts: [
      'Airborne + Contact + Standard Precautions in a negative-pressure AIIR (N95 + gown + gloves; immune staff preferred) until ALL lesions have dried and crusted',
      'Droplet + Standard Precautions in a standard single room until 4 days after onset of the first vesicular crop',
      'Contact Precautions alone until oral acyclovir has been administered for 48 consecutive hours',
      'Airborne Precautions alone without gown or gloves because varicella-zoster virus is absent from vesicle fluid'
    ],
    ans: 0,
    expl: 'Varicella (chickenpox) spreads both by airborne droplet nuclei from respiratory/lesion aerosols and by direct contact with high-titer vesicular fluid; CDC Appendix A mandates Airborne + Contact Precautions in an AIIR until all lesions are dry and crusted (or until no new non-crusted lesions appear for 24 h in breakthroughs).',
    ev: 'E-11, E-12, E-17'
  },
  {
    id: 'q96',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two adult inpatients develop painful unilateral T6 dermatomal vesicular herpes zoster (shingles): Patient X is healthy post-appendectomy with lesions fully covered by a dressing, while Patient Y is receiving induction chemotherapy for acute leukemia. How do CDC Appendix A isolation requirements differ?',
    opts: [
      'Both Patient X and Patient Y require Standard Precautions only as long as gauze covers the T6 dermatome',
      'Patient X requires Standard Precautions (lesions completely covered), whereas immunocompromised Patient Y requires Airborne + Contact Precautions until disseminated infection is ruled out and all lesions are dry and crusted',
      'Patient X requires Airborne Precautions for 21 days, whereas Patient Y requires Droplet Precautions for 5 days',
      'Both patients require Protective Environment positive-pressure isolation to prevent secondary varicella pneumonia'
    ],
    ans: 1,
    expl: 'Under CDC Appendix A, localized zoster in an immunocompetent patient with completely contained/covered lesions requires Standard Precautions, whereas localized zoster in an immunocompromised patient carries high risk of visceral/cutaneous dissemination and viral shedding—requiring empirical Airborne + Contact Precautions until dissemination is ruled out and lesions crust.',
    ev: 'E-12, E-68'
  },
  {
    id: 'q97',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the WHO 2019 Tuberculosis IPC Guidelines, what does the administrative triage strategy acronym "FAST" stand for in preventing nosocomial TB transmission from unsuspected cases in crowded waiting areas and wards?',
    opts: [
      'Filter Air, Sterilize Tools, Audit Staff, and Track Contacts',
      'Fluoroquinolone empiric therapy, Acid-fast staining, Sputum pooling, and Tuberculin skin testing',
      'Face-shielding, Anteroom lock, Negative-pressure verification, and Terminal UV disinfection',
      'Find cases Actively (cough triage & rapid molecular diagnostics), Separate safely (mask & isolate), and Treat effectively (prompt susceptibility-guided anti-TB therapy)'
    ],
    ans: 3,
    expl: 'Most healthcare TB transmission comes from unrecognized pulmonary TB cases waiting in general wards or OPDs. WHO’s administrative FAST strategy prioritizes active cough screening at entry, rapid molecular testing (e.g., Xpert MTB/RIF), immediate respiratory separation, and rapid effective therapy which swiftly reduces infectiousness.',
    ev: 'E-13, E-72'
  },
  {
    id: 'q98',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An elderly inpatient who completed 10 days of IV ceftriaxone develops 5 episodes of watery, unformed diarrhea over 12 hours. The stool Clostridioides difficile toxin/NAAT result will take 18 hours. What must the ward team do right now?',
    opts: [
      'Keep the patient in a 4-bed bay on Standard Precautions until the laboratory confirms C. difficile toxin',
      'Administer loperamide to stop stool output and perform a repeat stool test in 72 hours',
      'Initiate empirical Contact Precautions immediately (single room with dedicated toilet/commode, gown + gloves, soap-and-water handwashing, and sporicidal environmental cleaning) while awaiting the test',
      'Place the patient into a negative-pressure AIIR with N95 respirators because C. difficile spores travel via HVAC ducts'
    ],
    ans: 2,
    expl: 'CDC Syndromic/Empiric Precautions and the 2023 SHEA/IDSA/APIC C. difficile Compendium recommend immediate preemptive Contact Precautions (+ soap-and-water hand hygiene and sporicidal disinfection) at onset of unexplained acute diarrhea (>=3 unformed stools in 24 h without laxatives) rather than waiting for lab confirmation.',
    ev: 'E-11, E-12, E-62'
  },
  {
    id: 'q99',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC Core Practices (Section 5e: Minimizing Potential Exposures) and Respiratory Hygiene/Cough Etiquette, which bundle of engineering and administrative supplies must be positioned at hospital entrances, emergency triage desks, and outpatient waiting rooms?',
    opts: [
      'Multilingual visual cough alerts, tissues with no-touch waste receptacles, accessible ABHR dispensers, medical masks for symptomatic patients, and >=1 meter (>3 feet) spatial separation for coughing arrivals',
      'Fit-tested NIOSH N95 respirators handed to every arriving visitor without user seal training',
      'Open refillable basins of 0.5% sodium hypochlorite for patient hand immersion before registration',
      'Portable ultraviolet-C wands waved over outpatient chairs while patients remain seated'
    ],
    ans: 0,
    expl: 'Source control begins at the facility front door: CDC Respiratory Hygiene/Cough Etiquette combines visual signage, tissues, no-touch bins, ABHR, medical masks offered to patients with respiratory symptoms, and spatial separation (or rapid fast-track into an exam room) at reception.',
    ev: 'E-13'
  },
  {
    id: 'q100',
    mod: 'm3',
    tracks: ['all', 'ipc_lead', 'clinical', 'evs'],
    bank: 'extended',
    q: 'According to CDC Environmental and Isolation Guidelines, which set of engineering parameters defines a compliant Airborne Infection Isolation Room (AIIR) in a newly constructed or renovated hospital wing?',
    opts: [
      'Positive pressure >= +5.0 Pa, >=6 ACH recirculated directly into the shared ward return plenum, and louvered door grilles',
      'Negative pressure >= 2.5 Pa (0.01 inch water gauge) inward airflow verified daily when occupied, >=12 ACH (>=6 ACH in existing older structures), self-closing door kept shut, and direct outdoor exhaust (or 99.97% HEPA filtration if recirculated)',
      'Neutral 0.0 Pa pressure differential, >=2 ACH natural infiltration, and an open corridor door curtain',
      'Negative pressure >= 25 Pa achieved by opening an exterior window directly onto an adjacent pediatric courtyard'
    ],
    ans: 1,
    expl: 'Compliant AIIRs maintain continuous inward negative pressure (>=2.5 Pa differential checked daily via electronic manometer or flutter/smoke indicator when occupied), >=12 ACH in new/renovated rooms (>=6 ACH existing), closed doors except entry/exit, and safe outdoor exhaust (>=25 ft from air intakes) or certified HEPA discharge.',
    ev: 'E-11, E-46'
  },
  {
    id: 'q101',
    mod: 'm3',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An infectious smear-positive pulmonary TB patient is discharged from an older AIIR verified at 6 Air Changes per Hour (ACH), whereas a newer AIIR next door runs at 12 ACH. Per CDC Table B.1, how long must staff wait (or continue wearing an N95) for 99.9% airborne contaminant clearance in the 6 ACH room versus the 12 ACH room?',
    opts: [
      '69 minutes at 6 ACH versus 35 minutes at 12 ACH (and 46 min vs 23 min for 99% removal)',
      '15 minutes at 6 ACH versus 8 minutes at 12 ACH regardless of room mixing efficiency',
      '180 minutes at 6 ACH versus 90 minutes at 12 ACH before terminal mopping may begin',
      'Zero minutes once the patient exits, provided EVS sprays disinfectant mist into the air'
    ],
    ans: 0,
    expl: 'Airborne clearance scales inversely with ACH: CDC Table B.1 specifies 46 minutes (99%) and 69 minutes (99.9%) at 6 ACH, halved to 23 minutes (99%) and 35 minutes (99.9%) at 12 ACH. EVS staff entering before clearance finishes must wear a fit-tested N95 respirator.',
    ev: 'E-11, E-46'
  },
  {
    id: 'q102',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with suspected cavitary tuberculosis arrives at a rural hospital whose sole negative-pressure AIIR is already occupied by a confirmed measles case. What interim containment protocol should be enacted immediately?',
    opts: [
      'Cohort the suspected TB patient into the same AIIR alongside the confirmed measles patient since both require Airborne Precautions',
      'Keep the patient in the open emergency bay behind a cloth curtain while staff wear ASTM Level 1 surgical masks',
      'Place a surgical/medical mask on the patient, isolate in a single room with the door closed (deploying a portable room HEPA air cleaner or safe directional outdoor exhaust if available), require fit-tested N95s for entering staff, and expedite transfer to a facility with an available AIIR',
      'Fit a valved industrial N95 respirator onto the patient and allow free ambulation in the courtyard'
    ],
    ans: 2,
    expl: 'Never cohort two patients with different airborne diseases (TB and measles cross-infect!). When an AIIR is temporarily unavailable, mask the patient, use a closed single room supplemented by portable HEPA filtration (or safe outdoor exhaust away from people/intakes), enforce N95 use for staff, and transfer promptly.',
    ev: 'E-11, E-14, E-72'
  },
  {
    id: 'q103',
    mod: 'm3',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'In resource-limited facilities relying on natural or mixed-mode ventilation for epidemic/airborne respiratory wards (WHO 2009/2014/2019 guidance), what minimum hourly average ventilation rate and airflow direction are targeted?',
    opts: [
      'At least 160 L/s/patient for airborne precaution wards (60 L/s/patient for general wards), with clean air flowing FROM staff work zones ACROSS the patient bed and directly OUTDOORS away from walkways',
      'At least 5 L/s/patient with ceiling fans recirculating air inside tightly shuttered rooms',
      'Airflow directed from the infectious patient’s window inward past the central nursing desk into the main hospital hallway',
      'Natural ventilation is prohibited in all healthcare settings regardless of climate or exhaust geometry'
    ],
    ans: 0,
    expl: 'WHO natural-ventilation IPC guidance recommends >=160 L/s/patient hourly average airflow for airborne precaution rooms (>=60 L/s/patient in general wards/OPDs) coupled with strict directional control—clinicians stand upwind so air moves from clean zone -> HCW -> patient -> unrestricted outdoor exhaust.',
    ev: 'E-14, E-72'
  },
  {
    id: 'q104',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Where must a clinician don and user-seal-check a NIOSH N95 respirator when preparing to care for a patient in an Airborne Infection Isolation Room (AIIR) that has an anteroom?',
    opts: [
      'Enter the patient room holding one’s breath, pick up an N95 from the bedside cart, and mold the nosepiece beside the bed',
      'Don the N95 and perform positive/negative user seal checks BEFORE entering the patient room (in the clean corridor or positive/buffered anteroom), keeping the AIIR door closed',
      'Wear the same N95 continuously through the hospital cafeteria and rest lounge between morning and afternoon rounds',
      'Perform the user seal check only during annual Occupational Health fit-testing and skip it before room entry'
    ],
    ans: 1,
    expl: 'Respirators must be donned and user-seal-checked BEFORE crossing into the contaminated AIIR airspace (and never stored open inside the contaminated patient room where the inner cup becomes seeded with pathogens). A user seal check is mandatory at EVERY donning.',
    ev: 'E-11, E-15, E-17'
  },
  {
    id: 'q105',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient on Airborne Precautions for smear-positive pulmonary tuberculosis requires medically essential CT imaging that cannot be performed portably. How should respiratory source control on the PATIENT be managed during corridor transport?',
    opts: [
      'Place a tight-fitting NIOSH N95 respirator (with or without exhalation valve) onto the dyspneic patient',
      'Have the patient wear a clean medical/surgical mask covering nose and mouth during transport, notify CT ahead of time to eliminate waiting-room dwell time, and follow a direct low-traffic route',
      'Cover the patient’s head completely with an impermeable plastic biohazard sheet during elevator transit',
      'Transport the patient unmasked as long as both orderly staff wear powered air-purifying respirators (PAPRs)'
    ],
    ans: 1,
    expl: 'CDC strictly states: place a surgical/medical mask—NOT an N95 respirator—on an airborne-isolated patient during transport! Medical masks trap large wet respiratory droplets right at the mouth BEFORE they evaporate into tiny airborne droplet nuclei, without imposing dangerous inspiratory resistance on ill patients.',
    ev: 'E-11, E-12'
  },
  {
    id: 'q106',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A nurse and orderly prepare to wheel a patient on Contact Precautions for carbapenem-resistant Klebsiella (CRE) down the main hallway and elevator to ultrasound. How should the transporting staff handle their own PPE?',
    opts: [
      'Keep the isolation gown and gloves worn inside the room on throughout the hallway so staff are ready at arrival, using gloved fingers to press elevator buttons',
      'Doff used isolation gown and gloves and perform hand hygiene BEFORE leaving the patient room, wipe wheelchair push-handles, push the clean-covered patient through hallways with clean bare hands, and carry clean PPE to don at the destination if direct patient handling is needed',
      'Wear double gloves in the room and peel off only the left glove to open corridor doors during transit',
      'Have the patient wear an isolation gown backward over their face while staff remain in soiled contact gowns'
    ],
    ans: 1,
    expl: 'Wearing used isolation gowns and gloves into hospital corridors and elevators contaminates doorplates, call buttons, and handrails across the facility! Staff must remove contaminated PPE and clean hands before leaving the isolation room, clean transport touchpoints, and don fresh PPE at the destination.',
    ev: 'E-11, E-15'
  },
  {
    id: 'q107',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient isolated for disseminated herpes zoster (Airborne + Contact Precautions) must undergo urgent neurosurgical MRI. Which preparation on the patient is required before leaving the AIIR?',
    opts: [
      'Place a medical mask on the patient AND cover all cutaneous vesicular lesions with clean dry dressings plus a clean patient gown and clean sheet over the stretcher',
      'Leave weeping skin vesicles uncovered so air movement dries the scabs during stretcher transport',
      'Spray the patient’s hospital blanket with 5,000 ppm sodium hypochlorite immediately before wheeling out',
      'Cancel urgent neurological imaging until every skin lesion crusts completely in 10 to 14 days'
    ],
    ans: 0,
    expl: 'Medically urgent care is never withheld due to isolation status; instead, source-contain ALL portals of exit before leaving the AIIR—a surgical mask over the nose/mouth blocks respiratory shedding while clean dressings, a fresh gown, and a clean sheet contain infectious vesicular fluid.',
    ev: 'E-11, E-12'
  },
  {
    id: 'q108',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A family member brings a bouquet of fresh lilies and dried decorative grasses to cheer up an allogeneic hematopoietic stem-cell transplant (HSCT) recipient housed in a Protective Environment (PE) unit. Why must ward policy exclude these items?',
    opts: [
      'Pollen fragrance interferes with electronic differential air-pressure sensors mounted outside PE doors',
      'Soil, vase water, and dried/fresh plant surfaces carry heavy loads of Aspergillus, Fusarium, and hydrophilic Gram-negative bacilli (Pseudomonas, Stenotrophomonas) that cause fatal invasive disease in profoundly neutropenic hosts',
      'Flowers consume room oxygen at night and drop the air-change rate below 12 ACH',
      'Potted plants are allowed in PE rooms if watered daily with 0.05% chlorinated drinking water'
    ],
    ans: 1,
    expl: 'CDC Protective Environment guidelines prohibit fresh flowers, dried plants, potted soil, and carpeting in HSCT units (and forbid immunosuppressed staff from handling vases) because plant matter and standing vase water are rich reservoirs of invasive molds (Aspergillus) and waterborne Gram-negatives.',
    ev: 'E-11, E-46, E-71'
  },
  {
    id: 'q109',
    mod: 'm3',
    tracks: ['all', 'ipc_lead', 'clinical'],
    bank: 'extended',
    q: 'An allogeneic stem-cell transplant recipient in severe neutropenia develops disseminated varicella-zoster infection (requiring BOTH protection from environmental Aspergillus AND containment of airborne VZV!). How do CDC guidelines resolve this airflow conflict?',
    opts: [
      'Keep the patient in a standard positive-pressure PE room with the hallway door open so Aspergillus stays out',
      'Use an AIIR equipped with an anteroom (e.g., positive-pressure PE room exhausting via HEPA or an anteroom buffered so VZV cannot escape to the corridor while incoming air is 99.97% HEPA-filtered), or use a negative-pressure AIIR fitted with portable/supply HEPA filtration and keep doors strictly closed',
      'Alternate the room HVAC fan between positive pressure during daytime hours and negative pressure overnight',
      'Place the patient in an open 6-bed oncology bay and surround the bed with plastic shower curtains'
    ],
    ans: 1,
    expl: 'Never push airborne VZV or TB directly out into an oncology hallway via an unbuffered positive-pressure PE room! CDC specifies using an anteroom-buffered isolation suite (preventing corridor escape while supplying HEPA-filtered air) or an AIIR with supply/portable HEPA filtration.',
    ev: 'E-11, E-46'
  },
  {
    id: 'q110',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a bed crunch, bed management proposes cohorting Patient A (colonized with KPC-producing Klebsiella pneumoniae) into a two-bed room with Patient B (colonized with NDM-producing Escherichia coli) since "both are on Contact Precautions for CRE." Why must IPC reject this cohorting request?',
    opts: [
      'CRE patients may only be cohorted in rooms of four or more beds with negative-pressure exhaust',
      'KPC (Class A serine carbapenemase, susceptible to ceftazidime-avibactam) and NDM (Class B metallo-beta-lactamase, resistant to ceftazidime-avibactam) reside on mobile plasmids; cohorting discordant carbapenemase mechanisms risks horizontal gene transfer creating pan-drug-resistant co-producers',
      'Escherichia coli spreads exclusively via airborne droplet nuclei whereas Klebsiella spreads via droplets',
      'Cohort placement is permissible across any different bacterial genera as long as privacy curtains stay drawn'
    ],
    ans: 1,
    expl: 'WHO and CDC CRE guidelines strictly warn against cohorting patients carrying different MDRO species or different carbapenemase genes (KPC, NDM, VIM, OXA-48, IMP), because mobile plasmids jump readily between Enterobacterales, stripping patients of remaining last-line beta-lactam/inhibitor options.',
    ev: 'E-11, E-52, E-53'
  },
  {
    id: 'q111',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two adolescents with Cystic Fibrosis (CF) are admitted to the pediatric pulmonary floor; one has respiratory colonization with Burkholderia cepacia complex. What room-placement and social interaction rule is mandatory under CDC Appendix A and CF IPC guidance?',
    opts: [
      'Cohort both CF adolescents together so respiratory therapists can batch nebulizer treatments efficiently',
      'House each CF patient in a separate single room on Contact (+ Droplet per CF guidance) Precautions and NEVER allow patients with CF (especially with B. cepacia) to share rooms, playrooms, or close social spaces with other CF patients',
      'Allow shared lounge visits provided both teenagers wipe their hands with 70% alcohol before playing board games',
      'Place only the non-colonized CF patient into an Airborne Infection Isolation Room'
    ],
    ans: 1,
    expl: 'Person-to-person transmission of Burkholderia cepacia complex and mucoid MDR Pseudomonas aeruginosa among people with Cystic Fibrosis triggers rapid necrotizing "cepacia syndrome" decline and transplant exclusion; CF patients must never be cohorted together.',
    ev: 'E-11, E-68'
  },
  {
    id: 'q112',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During winter surge triage, two adults present simultaneously with high fever, myalgias, and acute cough. Rapid multiplex viral PCR results are still pending. Why is placing both patients together in a shared two-bed cohort room BEFORE laboratory confirmation hazardous?',
    opts: [
      'Cohort rooms cannot receive portable chest radiographs until multiplex PCR panels finish',
      'Clinically identical influenza-like illness may represent discordant pathogens (e.g., Influenza A in one patient and SARS-CoV-2, RSV, or Tuberculosis in the other), causing nosocomial superinfection between roommates',
      'Multiplex PCR swabs yield false-negative results whenever two febrile patients share room air',
      'CDC requires cohorting strictly by patient age bracket rather than microbiological etiology'
    ],
    ans: 1,
    expl: 'Syndromic presentation overlaps broadly across respiratory viruses and mycobacteria; CDC advises cohorting ONLY patients confirmed by laboratory testing to have the SAME pathogen (and without conflicting co-infections or severe immunocompromise).',
    ev: 'E-11, E-13, E-14'
  },
  {
    id: 'q113',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a large hospital outbreak of confirmed Norovirus, four laboratory-confirmed, otherwise immunocompetent patients are cohorted into a dedicated 4-bed bay with dedicated nursing staff. How must PPE and hand hygiene be practiced when moving directly from Bed 1 to Bed 2 inside that cohort room?',
    opts: [
      'Wear the same gown and gloves continuously across Beds 1, 2, 3, and 4 since all four patients share the exact same virus',
      'Remove soiled gloves and gown after Bed 1, perform hand hygiene (soap and water preferred during norovirus outbreaks), and don a fresh gown and fresh gloves BEFORE touching Bed 2 or its dedicated patient zone',
      'Change only the outer pair of gloves between beds while keeping the same fluid-stained gown on for the entire 12-hour shift',
      'Perform ABHR over gloved hands between beds and wash bare hands only when exiting to the main corridor'
    ],
    ans: 1,
    expl: 'Even inside a single-organism cohort bay, patients carry distinct gut/skin commensals and unscreened secondary MDROs (e.g., ESBL, VRE, C. diff). Each bed remains a separate WHO Patient Zone: staff must doff PPE, perform hand hygiene, and don fresh PPE between every patient in the cohort!',
    ev: 'E-05, E-11, E-12, E-52'
  },
  {
    id: 'q114',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What are the CDC room-ventilation, door, and entry-PPE requirements for standard Droplet Precautions (e.g., uncomplicated seasonal Influenza or Mumps without aerosol-generating procedures)?',
    opts: [
      'Negative-pressure AIIR at >=12 ACH, door locked shut, and fit-tested PAPR upon crossing the threshold',
      'Single room preferred; special air handling and negative ventilation are NOT required, the door may remain open, and staff don a medical/surgical mask upon room entry (adding eye protection if close splash/spray is anticipated)',
      'Positive-pressure room at +5 Pa with surgical shoe covers and sterile gloves required at entry',
      'Open multi-bed ward with beds placed 30 cm apart and masks required only when standing within 0.5 meters'
    ],
    ans: 1,
    expl: 'Large respiratory droplets settle rapidly rather than remaining suspended across long ventilation runs; CDC Droplet Precautions prioritize a single room (or >=3 ft / >1 m separation + curtain), require no negative-pressure HVAC, allow the door to stay open, and mandate a medical mask upon entry.',
    ev: 'E-11, E-12'
  },
  {
    id: 'q115',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the CDC Appendix A isolation categories and antibiotic-linked clearance durations for (1) Pertussis (Bordetella pertussis) versus (2) Invasive Group A Streptococcus (Streptococcus pyogenes) necrotizing soft-tissue infection with uncontained wound drainage:',
    opts: [
      'Pertussis: Airborne for 14 days of therapy; Group A Strep: Contact only for 10 days of therapy',
      'Pertussis: Droplet until 24 hours of macrolide therapy; Group A Strep: Standard Precautions once debrided',
      'Pertussis: Droplet until 5 days after initiating effective macrolide therapy (or 21 days from cough onset if untreated); Major-wound Group A Strep: Droplet + Contact until 24 hours after initiating effective antimicrobial therapy (assuming drainage can then be contained)',
      'Both conditions require Droplet Precautions for exactly 72 hours of intravenous beta-lactam therapy'
    ],
    ans: 2,
    expl: 'Pertussis requires full 5 days of effective azithromycin/macrolide therapy before discontinuing Droplet Precautions, whereas invasive Group A Strep pneumonia/scarlet fever clears Droplet at 24 hours of effective therapy (major uncontained GAS wounds require BOTH Droplet + Contact for the first 24 hours!).',
    ev: 'E-12'
  },
  {
    id: 'q116',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC Appendix A high-consequence bacterial precautions, how are (1) Pneumonic Plague (Yersinia pestis) versus Bubonic Plague without cough, and (2) Pharyngeal Diphtheria (Corynebacterium diphtheriae) isolated and cleared?',
    opts: [
      'Pneumonic plague: Droplet until 48 hours of effective antimicrobial therapy (bubonic plague without respiratory symptoms = Standard Precautions); Pharyngeal diphtheria: Droplet until antimicrobial therapy is COMPLETED and 2 cultures taken >=24 hours apart are negative',
      'Both pneumonic and bubonic plague require Airborne isolation for 21 days; diphtheria clears after 24 hours on penicillin',
      'Pneumonic plague requires Contact Precautions only; pharyngeal diphtheria requires Airborne Precautions for 7 days',
      'Bubonic plague requires Ebola-level Level 4 coveralls; pharyngeal diphtheria requires Standard Precautions'
    ],
    ans: 0,
    expl: 'CDC Appendix A specifies Droplet Precautions for pneumonic plague until 48 hours of effective therapy (bubonic plague without cough/pneumonia spreads via fleas, not person-to-person droplets -> Standard), while pharyngeal diphtheria requires Droplet until off antibiotics AND 2 negative cultures >=24 h apart.',
    ev: 'E-67'
  },
  {
    id: 'q117',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient isolated on Droplet Precautions for confirmed Influenza A deteriorates acutely into hypoxemic respiratory failure requiring endotracheal intubation and open airway suctioning. How must IPC precautions change for the intubation procedure?',
    opts: [
      'Maintain routine Droplet Precautions with an ASTM Level 1 earloop mask and keep the room door wide open',
      'Upgrade to Airborne/AGP precautions for the procedure: limit room personnel to essential operators, perform inside an AIIR (or closed single room with portable HEPA), and require fit-tested NIOSH N95 (or PAPR), eye protection/face shield, gown, and gloves',
      'Have the intubating clinician hold their breath during laryngoscopy instead of changing respiratory PPE',
      'Administer nebulized albuterol in the hallway first to reduce bronchial secretions before laryngoscopy'
    ],
    ans: 1,
    expl: 'WHO and CDC acute respiratory infection guidelines identify endotracheal intubation, bronchoscopy, open suctioning, cardiopulmonary resuscitation, and sputum induction as high-risk Aerosol-Generating Procedures (AGPs) that generate fine respirable aerosols even from "droplet" pathogens, requiring N95/PAPR + eye + gown + gloves in a closed/AIIR space.',
    ev: 'E-12, E-14'
  },
  {
    id: 'q118',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A pediatric inpatient ward admits an infant with confirmed Adenovirus pneumonia and conjunctivitis. Why does CDC Appendix A specify COMBINED Droplet + Contact Precautions rather than Droplet Precautions alone?',
    opts: [
      'Adenovirus is a lipid-enveloped virus inactivated within seconds on dry plastic surfaces',
      'Non-enveloped Adenovirus sheds heavily in respiratory and ocular secretions AND survives for prolonged periods (days to weeks) on environmental surfaces, ophthalmic equipment, and hands, transmitting via both droplets and fomite/hand contact',
      'Combined Droplet + Contact Precautions allow healthcare workers to omit eye protection during suctioning',
      'Contact Precautions are added only if the infant simultaneously tests positive for Methicillin-resistant S. aureus'
    ],
    ans: 1,
    expl: 'Because non-enveloped Adenovirus resists drying and standard alcohols while spreading through both respiratory droplets and contaminated hands/surfaces/tonometers, CDC Appendix A mandates Droplet + Contact Precautions for the duration of illness (plus virucidal disinfection).',
    ev: 'E-12, E-59'
  },
  {
    id: 'q119',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC Appendix A, why does a 9-year-old child with sickle-cell disease admitted in Parvovirus B19 transient aplastic crisis require Droplet Precautions for 7 days, whereas an immunocompetent classmate presenting with classic "slapped-cheek" erythema infectiosum rash requires Standard Precautions only?',
    opts: [
      'Sickle-cell hemoglobin mutations convert Parvovirus B19 from a bloodborne virus into a spore-forming bacterium',
      'In normal erythema infectiosum, peak viral shedding ends BEFORE the immune-mediated rash/arthralgia appears (no longer contagious!), whereas patients in transient aplastic crisis have massive ongoing viremia and respiratory shedding BEFORE antibodies clear the virus',
      'Healthy children with slapped-cheek rash require Airborne Precautions for 4 days just like Measles',
      'Transient aplastic crisis requires Contact Precautions only because Parvovirus B19 sheds exclusively in stool'
    ],
    ans: 1,
    expl: 'Parvovirus B19 epidemiology is a classic IPC board pearl: immunocompetent fifth-disease patients are no longer infectious once the immune-complex rash appears (Standard Precautions), whereas patients in aplastic crisis (7 days) or chronic immunodeficient B19 infection (duration of stay) shed massive respiratory viral loads requiring Droplet Precautions (and excluding pregnant non-immune staff if feasible).',
    ev: 'E-68'
  },
  {
    id: 'q120',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How do isolation tier and duration differ between postnatal acute Rubella in an adult versus Congenital Rubella Syndrome in a newborn infant (CDC Appendix A)?',
    opts: [
      'Postnatal Rubella requires Droplet Precautions for 7 days after rash onset; Congenital Rubella requires Contact Precautions during any admission until 1 year of age (unless nasopharyngeal and urine cultures after 3 months of age are repeatedly negative)',
      'Both postnatal and congenital rubella require Airborne Precautions for 4 days after rash onset',
      'Postnatal Rubella requires Standard Precautions; Congenital Rubella requires Droplet Precautions for 48 hours',
      'Congenital Rubella requires no isolation once maternal IgG antibodies cross the placenta at birth'
    ],
    ans: 0,
    expl: 'Acute postnatal rubella spreads via droplets for 7 days post-rash (only rubella-immune, non-pregnant staff should care for either group!), whereas infants with Congenital Rubella excrete high concentrations of virus in urine and nasopharyngeal secretions for many months, requiring Contact Precautions up to age 1 year.',
    ev: 'E-12, E-68'
  },
  {
    id: 'q121',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An elderly immunocompromised nursing-home transfer presents with thick hyperkeratotic scaly plaques over palms, soles, and scalp confirmed by skin scraping as Crusted (Norwegian) Scabies rather than classic scabies. How does IPC management escalate?',
    opts: [
      'Discontinue Contact Precautions 24 hours after a single topical permethrin application just like classic scabies',
      'Maintain strict Contact Precautions (long-sleeve gown + gloves for ALL entry and linen handling) BEYOND 24 hours until repeat dermatologic/microscopic evaluation confirms mite eradication, contain and hot-launder (>=71°C x 25 min) all textiles daily, and thoroughly clean/vacuum shed hyperkeratotic scales',
      'Place the patient in a positive-pressure room because Sarcoptes scabiei mites fly between beds via air vents',
      'Treat only the index patient while withholding prophylactic evaluation from exposed roommates and staff'
    ],
    ans: 1,
    expl: 'Classic scabies carries only ~10–15 mites per host (cleared for Contact isolation 24 h post-treatment), whereas Crusted Scabies carries millions of mites shedding inside contagious skin crusts on floors, chairs, and linens—frequently triggering explosive hospital outbreaks unless prolonged isolation, multi-dose oral/topical therapy, contact prophylaxis, and hot laundering are enforced.',
    ev: 'E-12, E-38'
  },
  {
    id: 'q122',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In a skilled nursing facility (long-term care), an alert, mobile resident has an indwelling suprapubic urinary catheter and a chronic stage 3 pressure ulcer with no acute uncontained diarrhea. Under CDC Enhanced Barrier Precautions (EBP, updated 2024), how should PPE and resident activities be managed?',
    opts: [
      'Confine the resident strictly to their bedroom 24 hours a day and cancel physical therapy gym sessions',
      'Require staff to don gown and gloves ONLY during the 8 high-contact resident care activities (dressing, bathing, transferring, hygiene, changing linens, toileting/briefs, device care, wound care), while allowing the resident to participate freely in communal dining and group activities',
      'Apply Standard Precautions without gown use until a wound swab grows a pan-resistant organism',
      'Require full Contact Precautions upon crossing the bedroom threshold even to hand the resident a newspaper'
    ],
    ans: 1,
    expl: 'CDC Enhanced Barrier Precautions (for nursing homes, NOT acute-care hospitals!) protect residents from silent MDRO spread during the 8 high-contact care tasks for ANY resident with an indwelling medical device, chronic wound, or targeted MDRO—while preserving psychosocial well-being by avoiding room confinement.',
    ev: 'E-51'
  },
  {
    id: 'q123',
    mod: 'm3',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An acute-care surgical ward admits a patient who underwent orthopedic fixation at a hospital outside the country 3 months ago. No microbiology records accompany the patient. Under CDC CRE Control Guidance, what admission protocol is indicated?',
    opts: [
      'Manage on routine Standard Precautions and order cultures only if postoperative fever develops',
      'Place the patient on preemptive Contact Precautions on admission AND collect rectal/perirectal screening swabs for carbapenemase-producing organisms (CRE / C. auris per risk)',
      'Administer empirical intravenous meropenem and colistin for 5 days to decolonize the gastrointestinal tract',
      'Place the patient in a negative-pressure AIIR until three sputum smears are negative for NDM-1'
    ],
    ans: 1,
    expl: 'Overnight hospitalization or invasive procedures outside the country (or in high-burden LTACH/vSNF settings) within the preceding 6–12 months is a major risk factor for unrecognized NDM/OXA-48 CRE and C. auris; CDC recommends preemptive Contact isolation plus admission colonization screening and mandatory inter-facility transfer communication.',
    ev: 'E-44, E-53'
  },
  {
    id: 'q124',
    mod: 'm3',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During morning vital-sign rounds, a nursing assistant wheels a single electronic blood-pressure cuff and axillary thermometer cart directly from a VRE Contact Precaution room to three non-isolated rooms without wiping the cuff or probe base. Which CDC Isolation rule prevents this vector pathway?',
    opts: [
      'Dedicate disposable or reusable noncritical patient-care equipment (stethoscope, BP cuff, thermometer) exclusively to the Contact Isolation room—or, if sharing is unavoidable, thoroughly clean and disinfect every item with an approved hospital disinfectant BEFORE removing it from the room',
      'Slip a paper towel inside the blood-pressure cuff instead of disinfecting shared multi-patient cuffs',
      'Disinfect the shared vital-signs rolling stand once per week on Sunday night shift',
      'Take blood pressures over top of the nurse’s soiled isolation gown sleeve to shield the cuff fabric'
    ],
    ans: 0,
    expl: 'Shared noncritical items (BP cuffs, stethoscopes, pulse oximeters, bladder scanners, glucometers) act as mobile bridges carrying VRE, MRSA, C. diff, and C. auris out of Contact rooms; CDC mandates single-patient dedicated equipment or strict IFU cleaning and disinfection before leaving the room.',
    ev: 'E-11, E-26, E-34'
  },
  {
    id: 'q125',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Under ASTM F2100-23a, which complete set of performance thresholds distinguishes a Level 2 medical face mask from a Level 1 medical face mask?',
    opts: [
      'Level 2 requires BFE >=98%, sub-micron PFE (0.1 um) >=98%, synthetic blood resistance 120 mmHg, and differential pressure (Delta P) <6.0 mm H2O/cm² (vs >=95%, >=95%, 80 mmHg, and <5.0 mm H2O/cm² for Level 1); both require Class 1 flammability',
      'Level 2 requires BFE >=99.97% at 85 L/min, synthetic blood resistance 200 mmHg, and Class 3 flammability',
      'Level 2 and Level 1 have identical 95% filtration, differing only in earloop elastic tensile strength',
      'Level 2 requires Delta P >10.0 mm H2O/cm² so high breathing resistance confirms thicker meltblown media'
    ],
    ans: 0,
    expl: 'ASTM F2100 specifies five metrics across Levels 1, 2, and 3: BFE (F2101) >=95% / >=98% / >=98%; PFE at 0.1 um (F2299) >=95% / >=98% / >=98%; Synthetic blood resistance (F1862) 80 / 120 / 160 mmHg; Breathability Delta P <5.0 / <6.0 / <6.0 mm H2O/cm² (lower Delta P = easier breathing); and 16 CFR 1610 Class 1 flame spread.',
    ev: 'E-16'
  },
  {
    id: 'q126',
    mod: 'm4',
    tracks: ['all', 'ipc_lead', 'cssd'],
    bank: 'extended',
    q: 'How do the aerosol challenge particles in ASTM F2101 (Bacterial Filtration Efficiency) and ASTM F2299 (Sub-Micron Particulate Filtration Efficiency) differ when testing medical face mask materials?',
    opts: [
      'ASTM F2101 uses 10-micron fungal conidia, whereas ASTM F2299 uses 5-micron sodium chloride crystals',
      'ASTM F2101 challenges mask media with a biological aerosol of Staphylococcus aureus (mean droplet size ~3.0 microns), whereas ASTM F2299 challenges media with monodisperse 0.1-micron polystyrene latex spheres',
      'ASTM F2101 tests liquid bacteriophage Phi-X174 under 2 psi hydrostatic pressure, whereas ASTM F2299 tests dry talc',
      'Both standards use identical 0.3-micron dioctyl phthalate oil droplets at 85 Liters per minute'
    ],
    ans: 1,
    expl: 'ASTM F2101 measures BFE using viable Staphylococcus aureus droplets (~3.0 um mean particle size collected on a 6-stage Andersen cascade impactor), while ASTM F2299 measures inert sub-micron PFE using 0.1 um latex spheres counted via optical particle counters.',
    ev: 'E-16'
  },
  {
    id: 'q127',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An orthopedic trauma team prepares for high-speed oscillating bone sawing and pulsatile irrigation during open femoral fracture fixation. Under ASTM F2100 / ASTM F1862, why is an ASTM Level 3 surgical mask (plus eye/face shield) selected over an ASTM Level 1 mask?',
    opts: [
      'Level 1 masks are non-sterile earloop masks prohibited inside operating suites due to lint shedding',
      'High-pressure arterial jets and orthopedic power tools generate fluid velocities matching ASTM F1862 testing at 160 mmHg (Level 3), which would strike through an 80 mmHg (Level 1) barrier',
      'Level 3 masks provide an airtight NIOSH-certified respiratory seal against surgical bone-cement fumes',
      'Level 3 masks contain silver-zeolite coatings that neutralize Hepatitis B virions on contact'
    ],
    ans: 1,
    expl: 'ASTM F1862 projects 2 mL of synthetic blood horizontally at surface tensions matching human blood: 80 mmHg (Level 1) suits low-fluid venous/ward tasks, 120 mmHg (Level 2) suits moderate arterial/endoscopic splash, and 160 mmHg (Level 3) protects against high-velocity orthopedic, trauma, and cardiovascular splashes.',
    ev: 'E-16, E-21'
  },
  {
    id: 'q128',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does ASTM F2100 require all medical face masks (Levels 1, 2, and 3) to achieve Class 1 ("normal flammability") performance under 16 CFR Part 1610?',
    opts: [
      'So used surgical masks can be autoclaved safely at 134°C for five reuse cycles without melting',
      'Because Operating Rooms contain oxygen-enriched micro-environments alongside electrosurgical cautery and surgical lasers, requiring mask fabrics with slow flame-spread times (>=3.5 seconds) to reduce catastrophic surgical airway/facial fires',
      'To certify that masks block carbon monoxide inhalation during hospital fire evacuations',
      'Class 1 indicates the mask fabric is completely fireproof when exposed to an open Bunsen burner flame'
    ],
    ans: 1,
    expl: 'Under 16 CFR Part 1610, Class 1 textiles exhibit slow flame spread without rapid flash-burn; FDA and ASTM require Class 1 rating on all surgical/medical masks to mitigate ignition risk near electrocautery, lasers, and supplemental oxygen in perioperative care.',
    ev: 'E-16'
  },
  {
    id: 'q129',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under US federal respirator regulations (NIOSH 42 CFR Part 84), what do the letter prefixes (N, R, P) and numerical ratings (95, 99, 100) signify when comparing an N95 with a P100 particulate respirator?',
    opts: [
      'N = Nasal-only fit and P = Powered hood; 95 and 100 denote maximum minutes of continuous wear',
      'N = Not resistant to oil aerosols (>=95% filtration of ~0.3 um NaCl challenge at 85 L/min), R = Somewhat resistant to oil (up to 8 h), and P100 = Strongly resistant / Oil-Proof filtering >=99.97% of worst-case dioctyl phthalate (DOP) oil particles',
      'N95 filters particles >=95 microns in diameter, whereas P100 filters gases and anesthetic vapors',
      'N95 is certified for single-patient home use, whereas P100 is certified for underwater oxygen supply'
    ],
    ans: 1,
    expl: 'NIOSH 42 CFR Part 84 classifies non-powered air-purifying particulate filters by oil degradation resistance (N = Not resistant to oil; R = Resistant to oil; P = oil-Proof) and worst-case 85 L/min filtration efficiency at the ~0.3 um aerodynamic mass median diameter (95 = >=95%, 99 = >=99%, 100 = >=99.97%). Neither filters chemical gases/vapors!',
    ev: 'E-17'
  },
  {
    id: 'q130',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A trainee asks: "If an individual measles or coronavirus virion is ~0.10–0.12 microns wide and NIOSH tests N95 respirators at ~0.3 microns, won’t 0.1-micron virions pass straight through an N95 like mosquitoes through a chain-link fence?" Which aerosol-physics principle corrects this misconception?',
    opts: [
      'Nonwoven electret respirator media are NOT flat sieves: particles >0.5 um are captured by inertial impaction/interception while ultra-fine particles <=0.1 um undergo erratic Brownian diffusion and electrostatic attraction, making ~0.3 um the hardest Most-Penetrating Particle Size (MPPS) — so efficiency at 0.1 um is actually HIGHER than at 0.3 um (plus respiratory virions travel inside larger mucoprotein droplet nuclei)',
      'Virions swell to 10 microns immediately upon touching human nasal humidity inside the respirator cup',
      'Standard N95s indeed fail below 0.3 microns unless coated externally with povidone-iodine spray',
      'NIOSH measures 0.3 millimeters rather than 0.3 micrometers during sodium chloride challenge testing'
    ],
    ans: 0,
    expl: 'Respirator filtration is not a simple mesh strainer! Combining mechanical interception, inertial impaction, Brownian motion diffusion (stronger as particles get smaller below 0.1 um!), and electrostatic charge capture creates a minimum-efficiency saddle around ~0.3 um (MPPS). Passing >=95% at 0.3 um guarantees even higher capture both above AND below 0.3 um.',
    ev: 'E-17'
  },
  {
    id: 'q131',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A thoracic surgeon performs an open decortication on a patient with active multidrug-resistant pulmonary tuberculosis. Which respiratory protective device satisfies BOTH airborne inhalation protection and arterial blood-splash protection inside the sterile field?',
    opts: [
      'An industrial NIOSH N95 respirator equipped with a central plastic exhalation valve',
      'An ASTM F2100 Level 3 surgical tie-on mask worn snugly over surgical tape',
      'A Surgical N95 respirator holding dual NIOSH 42 CFR Part 84 N95 approval AND FDA clearance (21 CFR 878.4040) for ASTM F1862 fluid resistance and flammability (without an unfiltered exhalation valve), paired with eye protection',
      'A standard NIOSH N95 covered by a wet saline gauze pad tied across the outer dome'
    ],
    ans: 2,
    expl: 'Standard industrial N95s are not tested for arterial blood strikethrough (ASTM F1862) or OR flammability. When BOTH airborne pathogens and surgical splash/sterile-field hazards coexist, clinicians require a dual-certified Surgical N95 (or a standard unvalved N95 protected behind an appropriate full face shield outside sterile-field constraints).',
    ev: 'E-16, E-17'
  },
  {
    id: 'q132',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why must a particulate respirator (N95, FFP2, or elastomeric half-mask) equipped with an unfiltered one-way exhalation valve NEVER be worn by surgical team members over an open incision OR placed on an infectious TB/Measles patient during transport?',
    opts: [
      'Exhalation valves jam shut whenever room relative humidity exceeds 40%, causing hypercapnia',
      'During expiration, the one-way rubber flap opens and vents the wearer’s unfiltered respiratory droplets directly outward, contaminating sterile surgical wounds and defeating source control on infectious patients',
      'Valved respirators cannot undergo quantitative PortaCount fit-testing under OSHA 1910.134',
      'Exhalation valves reduce inward inhalation filtration efficiency from 95% down to 60%'
    ],
    ans: 1,
    expl: 'Unfiltered exhalation valves protect ONLY the wearer during inhalation while exhausting raw, unfiltered breath outward during exhalation—making them unacceptable over sterile fields (SSI risk) and unacceptable as source control on infectious patients.',
    ev: 'E-11, E-17'
  },
  {
    id: 'q133',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under OSHA Respiratory Protection Standard (29 CFR 1910.134) and CDC/NIOSH guidance, what sequence and triggers govern tight-fitting N95 respirator medical clearance and fit testing?',
    opts: [
      'Fit test once at career entry only; medical evaluation is required only for workers over age 60',
      'Complete medical evaluation clearance BEFORE initial fit testing; perform Qualitative (Bitrex/Saccharin) or Quantitative (minimum fit factor >=100) fit testing before first use, at least ANNUALLY thereafter, and whenever respirator make/model/size changes or facial anatomy changes (e.g., significant weight change, dental work, facial surgery/scarring)',
      'Allow staff to self-select any N95 size off the shelf as long as the metal nose clip bends smoothly',
      'Perform qualitative banana-oil (isoamyl acetate) vapor testing on standard particulate N95 filtering facepieces'
    ],
    ans: 1,
    expl: 'OSHA 29 CFR 1910.134 mandates medical clearance prior to fit testing, model/size-specific QLFT (saccharin or Bitrex aerosol—not isoamyl acetate, which requires organic vapor cartridges!) or QNFT (fit factor >=100 for half-masks) initially, annually, and after any physical facial or model change.',
    ev: 'E-15, E-17'
  },
  {
    id: 'q134',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An emergency physician with a full beard needs to intubate a patient with suspected laryngeal tuberculosis. How does facial hair affect tight-fitting N95 respirators, and what respiratory protection alternative is appropriate?',
    opts: [
      'Tighten the N95 elastic straps twice around the crown and apply petroleum jelly over the beard',
      'Facial hair crossing the respirator sealing surface creates high-leakage micro-channels that invalidate tight-fitting N95/elastomeric protection; the clinician must use a loose-fitting hooded or helmeted Powered Air-Purifying Respirator (PAPR) with HEPA filtration',
      'Wear an ASTM Level 3 tie-on surgical mask underneath the N95 to bridge the beard fibers',
      'Facial hair under 2 cm has zero measurable effect on quantitative N95 fit factors'
    ],
    ans: 1,
    expl: 'Even a few days of stubble along the facepiece sealing perimeter increases inward leakage manifold and prohibits tight-fitting respirator fit-testing; workers who cannot be clean-shaven along the seal zone (for medical or religious reasons) should use a loose-fitting hooded PAPR.',
    ev: 'E-17'
  },
  {
    id: 'q135',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the operational difference between a formal Respirator Fit Test and a User Seal Check?',
    opts: [
      'They are interchangeable terms; passing a 5-second doorway seal check satisfies annual fit-testing',
      'A Fit Test is a formal annual/model-specific qualification using challenge agents or particle instruments to verify a specific respirator model/size fits the worker’s face; a User Seal Check is a rapid positive- and negative-pressure check performed by the wearer EVERY SINGLE TIME the respirator is donned to confirm proper placement before entry',
      'A User Seal Check requires spraying saccharin mist inside the patient’s isolation room before each shift',
      'Once an employee passes a quantitative Fit Test in January, User Seal Checks are unnecessary for 12 months'
    ],
    ans: 1,
    expl: 'A Fit Test selects the right make, model, and size for a worker’s facial geometry; a User Seal Check verifies at EVERY donning that the straps are positioned properly, the nosepiece is molded with fingertips of both hands (never pinched with one hand!), and no gross perimeter leak exists.',
    ev: 'E-17'
  },
  {
    id: 'q136',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'While Powered Air-Purifying Respirators (PAPRs) with loose-fitting hoods provide high assigned protection factors (APF 25) without facial fit-testing, which operational caveats must IPC and OR teams address before deploying PAPRs?',
    opts: [
      'PAPRs supply bottled compressed oxygen, making them safe inside oxygen-deficient confined tanks',
      'PAPRs require pre-use blower/flow-indicator/battery checks, prevent conventional acoustic stethoscope use, require strict post-use surface/tubing disinfection protocols, and vent unfiltered exhaled air downward out of loose hoods (posing potential sterile-field contamination risk unless shrouded/approved)',
      'PAPR HEPA filters must be washed in enzymatic detergent and steam-autoclaved at 132°C after every patient',
      'PAPRs eliminate the need for eye protection only when separate splash goggles are worn underneath the hood'
    ],
    ans: 1,
    expl: 'PAPR blowers pull ambient room air through 99.97% HEPA cartridges (never for oxygen-deficient atmospheres!), create blower noise/hood barriers against stethoscopes, require trained doffing + component disinfection, and blow positive air out beneath loose cowls—requiring multidisciplinary OR/sterile-field risk evaluation.',
    ev: 'E-17, E-45'
  },
  {
    id: 'q137',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Under FDA 21 CFR 800.20 and ASTM medical glove specifications, how does the maximum Acceptable Quality Limit (AQL) for pinhole defects compare between sterile surgical rubber gloves (ASTM D3577) and patient examination gloves (ASTM D3578 latex, D6319 nitrile, D5250 vinyl)?',
    opts: [
      'Sterile surgical gloves require a stricter AQL of 1.5, whereas patient examination gloves require an AQL of 2.5 (lower AQL = fewer allowable pinhole defects per statistical lot sample)',
      'Sterile surgical gloves allow an AQL of 4.0, whereas nitrile examination gloves require an AQL of 0.5',
      'Both surgical and examination gloves share an AQL of 0.0 (100% destructive testing of every glove manufactured)',
      'Higher AQL numbers denote thicker cuff gauge and superior resistance to suture-needle puncture'
    ],
    ans: 0,
    expl: 'In statistical quality sampling, a LOWER Acceptable Quality Limit (AQL) enforces tighter barrier quality: FDA 21 CFR 800.20 and ASTM D3577 enforce AQL 1.5 for sterile surgical gloves (entering sterile body cavities) versus AQL 2.5 for non-sterile/sterile patient examination gloves (D3578/D6319/D5250).',
    ev: 'E-18'
  },
  {
    id: 'q138',
    mod: 'm4',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How does ASTM D5151-19 physically detect barrier pinholes when qualifying medical surgical and examination glove lots?',
    opts: [
      'Inflating each glove to 5 atmospheres with compressed helium inside a mass-spectrometer vacuum chamber',
      'Mounting each sample glove vertically on a mandrel, filling it with 1,000 mL of room-temperature water, and visually inspecting for water droplets emerging over 2 minutes',
      'Swabbing gloved hands with Serratia marcescens broth after 30 minutes of simulated keyboard typing',
      'Measuring electrical capacitance across dry gloves placed onto a copper hand phantom'
    ],
    ans: 1,
    expl: 'ASTM D5151 (Standard Test Method for Detection of Holes in Medical Gloves) suspends gloves on a circular hollow cylinder filled with 1,000 mL of water (15–30°C) and checks immediately and after 2 minutes for visible water leakage.',
    ev: 'E-18'
  },
  {
    id: 'q139',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A purchasing officer proposes replacing all nitrile examination gloves (ASTM D6319) across the emergency department and ICU with lower-cost poly(vinyl chloride) (vinyl — ASTM D5250) examination gloves. Why should the IPC committee reject hospital-wide substitution?',
    opts: [
      'Vinyl gloves trigger severe Type I IgE anaphylactic shock in latex-sensitized healthcare workers',
      'Although new vinyl gloves pass static AQL 2.5 testing out of the box, non-elastic PVC lacks cross-linked polymer memory—stretching, snagging, and developing high in-use micro-leakage rates (and rapid chemical permeation) during clinical manipulation; vinyl suits only brief, low-risk tasks without blood/body-fluid or hazardous drug contact',
      'Vinyl gloves dissolve instantaneously upon touching normal 0.9% sodium chloride saline flushes',
      'ASTM D5250 vinyl gloves are classified as reusable utility gloves intended exclusively for CSSD sink scrubbing'
    ],
    ans: 1,
    expl: 'Unlike elastic cross-linked nitrile (ASTM D6319) or latex (ASTM D3578) which snap back to seal around tiny stresses, rigid plasticized PVC (ASTM D5250) deforms permanently when flexed, losing cuff fit and suffering substantially higher in-use barrier failure rates during high-exposure blood/fluid care.',
    ev: 'E-18, E-19'
  },
  {
    id: 'q140',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why have FDA regulations and hospital IPC policies eliminated powdered natural rubber latex surgical and examination gloves from clinical care?',
    opts: [
      'Cornstarch powder absorbs ambient moisture and causes autoclave sterilizer drains to rust',
      'Cornstarch donning powder binds soluble Hevea brasiliensis latex proteins—aerosolizing respiratory IgE allergens upon snapping/doffing—and induces postoperative peritoneal adhesions, wound granulomas, and delayed healing while interfering with PCR/enzyme assays',
      'Powdered gloves fail the ASTM D5151 1,000 mL water-leak test at twice the rate of vinyl gloves',
      'Powdered latex gloves are restricted only in radiology suites due to X-ray artifact shadows'
    ],
    ans: 1,
    expl: 'FDA banned powdered surgeon’s gloves, powdered patient examination gloves, and absorbable powder for lubricating surgeon’s gloves (21 CFR 878/880) because aerosolized latex-protein-laden powder drives occupational asthma/anaphylaxis and causes severe surgical tissue granulomas and adhesions.',
    ev: 'E-18'
  },
  {
    id: 'q141',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When compounding or administering intravenous antineoplastic chemotherapy drugs under USP <800> and NIOSH hazardous-drug guidance, which gloving practice is mandatory?',
    opts: [
      'Wear a single pair of standard powdered latex exam gloves for the entire 4-hour compounding session',
      'Wear TWO pairs (double gloves) of powder-free gloves tested and cleared under ASTM D6978 (inner under cuff, outer over gown cuff), inspecting before use and changing every 30 minutes (or immediately if torn, punctured, or visibly contaminated)',
      'Wear heavy flocked-cotton dishwashing gloves rinsed with 70% ethanol between chemotherapy bags',
      'Wear thin poly(vinyl chloride) ASTM D5250 gloves because PVC repels cyclophosphamide and carmustine'
    ],
    ans: 1,
    expl: 'Cytotoxic agents permeate standard thin exam gloves (especially vinyl and non-rated latex/nitrile). USP <800> and NIOSH mandate double ASTM D6978-tested chemotherapy gloves (inner glove under the impermeable gown cuff, outer glove over the cuff) replaced at <=30-minute intervals or immediately upon spill/damage.',
    ev: 'E-19, E-70'
  },
  {
    id: 'q142',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Emergency department decontamination staff respond to an overdose patient whose clothing is heavily contaminated with unknown illicit fentanyl/carfentanil powder and liquid. Which NIOSH glove specification applies?',
    opts: [
      'Powder-free nitrile gloves certified against fentanyl/chemotherapy permeation under ASTM D6978 (0.01 ug/cm²/min breakthrough limit), avoiding hand sanitizers containing alcohol on skin that may have contacted opioids (wash skin with soap and water instead!)',
      'Standard ASTM D5250 vinyl gloves paired with 80% ethanol handrub rubbed vigorously into exposed skin',
      'Woven cotton inspection liners worn underneath open-back polyethylene food-service gloves',
      'No gloves are needed because synthetic opioids have molecular weights above 5,000 Daltons'
    ],
    ans: 0,
    expl: 'NIOSH specifically utilizes the ultra-strict ASTM D6978 permeation standard (0.01 ug/cm²/min) to qualify nitrile gloves for fentanyl/analog protection, and warns NEVER to apply alcohol-based handrubs to opioid-contaminated skin because alcohol enhances transdermal drug absorption—wash immediately with soap and water!',
    ev: 'E-07, E-19'
  },
  {
    id: 'q143',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In ANSI/AAMI PB70:2022 liquid barrier classification for protective gowns and drapes, how are Levels 1, 2, and 3 differentiated using AATCC 42 (Water Impact Penetration) and AATCC 127 (Hydrostatic Pressure)?',
    opts: [
      'Level 1: AATCC 42 <=4.5 g (no AATCC 127 requirement); Level 2: AATCC 42 <=1.0 g AND AATCC 127 >=20 cm H2O; Level 3: AATCC 42 <=1.0 g AND AATCC 127 >=50 cm H2O',
      'Level 1: ASTM F1671 pass; Level 2: AATCC 127 >=100 cm H2O; Level 3: AATCC 127 >=200 cm H2O',
      'Levels 1, 2, and 3 all use synthetic blood at 80, 120, and 160 mmHg identical to ASTM F2100 face masks',
      'Level 1 resists pressurized steam, Level 2 resists ethylene oxide, and Level 3 resists radiation'
    ],
    ans: 0,
    expl: 'ANSI/AAMI PB70 Levels 1–3 rely on water-challenge tests across critical zones including seams: Level 1 requires AATCC 42 spray impact <=4.5 g; Level 2 tightens AATCC 42 to <=1.0 g and adds AATCC 127 hydrostatic resistance >=20 cm H2O; Level 3 requires AATCC 42 <=1.0 g and AATCC 127 >=50 cm H2O (while Level 4 steps up to viral Phi-X174 ASTM F1671).',
    ev: 'E-20'
  },
  {
    id: 'q144',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does ASTM F3352 (Standard Specification for Isolation Gowns) define "critical zones" differently from ASTM F2407 (Surgical Gowns) regarding the BACK of the garment?',
    opts: [
      'Surgical gowns have zero barrier material on the sleeves, whereas isolation gowns leave the chest uncovered',
      'On a surgical gown (ASTM F2407), the sterile critical zone covers the front chest and sleeves from wrist to above the elbow (the back may be non-protective for thermal comfort), whereas an isolation gown (ASTM F3352) requires the ENTIRE garment—including seams and full wrap-around back coverage—to meet its claimed ANSI/AAMI PB70 barrier level',
      'Isolation gowns are tested only at the collar ribbon, whereas surgical gowns are tested only at the hemline',
      'ASTM F3352 permits leaving neck and waist ties unfastened during Contact Precaution care'
    ],
    ans: 1,
    expl: 'Surgeons face a sterile field from the front (so surgical gown backs may be breathable non-barrier fabric), whereas ward clinicians turn, bend, and lift patients in close quarters—so ASTM F3352 requires full-circumference (front, sleeves, seams, and overlapping tied back) barrier compliance.',
    ev: 'E-20'
  },
  {
    id: 'q145',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward physician enters a Contact Isolation room for a draining MRSA surgical wound wearing a white long-sleeved polyester-cotton clinic lab coat buttoned over street clothes instead of donning a disposable/reusable isolation gown, then wears that lab coat to five subsequent rooms. What two IPC principles were violated?',
    opts: [
      'Clinic lab coats are ANSI/AAMI PB70 Level 4 barriers reserved exclusively for Ebola treatment centers',
      'Everyday cloth lab coats and uniform scrubs are NOT fluid-resistant PPE barriers, and wearing the same garment out of a Contact Isolation room turns sleeves/cuffs into a multi-room MDRO vector (OSHA 29 CFR 1910.1030 / CDC Isolation)',
      'Lab coats are acceptable Contact Isolation PPE provided the physician rolls the sleeves above the elbows',
      'Only short-sleeved lab coats transmit MRSA, whereas long-sleeved coats repel Staphylococci electrostatically'
    ],
    ans: 1,
    expl: 'Standard woven lab coats and uniforms lack ANSI/AAMI PB70 barrier protection and must never substitute for single-encounter isolation gowns, which are donned upon entry and discarded/laundered BEFORE leaving the Contact room.',
    ev: 'E-15, E-20'
  },
  {
    id: 'q146',
    mod: 'm4',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During open endotracheal suctioning of a ventilated patient, a respiratory therapist wears a surgical mask and their own everyday prescription eyeglasses without side shields or goggles. Why does this violate CDC Eye/Face Protection standards?',
    opts: [
      'Prescription eyeglass lenses magnify droplets and focus ultraviolet ward lighting onto the cornea',
      'Everyday prescription eyeglasses and contact lenses leave wide top, bottom, and lateral gaps allowing respiratory/blood splashes and sprays to strike the conjunctival mucosa; dedicated wrap-around goggles or a chin-length face shield (paired with a mask/respirator) are mandatory',
      'Wearing a face shield alone without a surgical mask or respirator underneath provides complete respiratory droplet protection',
      'Conjunctival mucous membranes lack viral or bacterial receptors and cannot serve as a portal of entry'
    ],
    ans: 1,
    expl: 'Conjunctivae are prime portals of entry for HBV, HCV, HIV, HSV, Adenovirus, Influenza, and SARS-CoV-2. CDC Core Practice 5d states personal eyeglasses NEVER substitute for indirect-vented/wrap-around goggles or full face shields, and a face shield alone never replaces a mask/respirator.',
    ev: 'E-21'
  },
  {
    id: 'q147',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When reusable polycarbonate safety goggles or face shields are used during splash-generating procedures, how must they be handled upon completion of care?',
    opts: [
      'Tuck the used goggles directly into a scrub pocket and wipe them on a dry cotton sleeve before the next case',
      'Remove from the back headband/earpieces without touching the contaminated front lens, clean visible soil while wearing clean gloves, disinfect all inner and outer surfaces using an EPA-registered hospital disinfectant per manufacturer IFU (respecting full wet contact time), rinse/air-dry if required to prevent eye irritation, and store in a clean area',
      'Run thin polycarbonate face shields through a 134°C prevacuum steam autoclave for 15 minutes',
      'Spray the front of the shield with 0.5% chlorine while the clinician is still wearing it on their face'
    ],
    ans: 1,
    expl: 'Reusable eye/face shields become heavily contaminated on the front visor; CDC requires removing them safely by the strap/earpieces, cleaning and disinfecting with clean gloves per IFU after use, rinsing chemical residue if needed to protect eyes/anti-fog coatings, and storing dry in a clean location.',
    ev: 'E-15, E-21'
  },
  {
    id: 'q148',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the CDC-recommended PPE DONNING sequence before entering an isolation room requiring gown, respiratory protection, eye protection, and gloves?',
    opts: [
      'Gloves first -> Gown -> Eye protection -> Mask/Respirator -> Hand hygiene over gloves',
      'Hand hygiene -> Gown (fasten neck and waist ties fully) -> Mask or N95 Respirator (perform user seal check) -> Goggles or Face Shield -> Gloves (extending cuffs completely OVER the isolation gown wrist cuffs)',
      'Mask/Respirator -> Gloves -> Gown (sleeves pulled over glove cuffs) -> Goggles -> Hand hygiene',
      'Gown -> Gloves -> Hand hygiene -> Goggles -> Mask/Respirator'
    ],
    ans: 1,
    expl: 'Clean hands come first; donning the gown, then mask/respirator, then eye protection, and donning gloves LAST pulled securely OVER the gown’s wrist cuffs ensures zero exposed wrist skin and prevents clean respiratory/facial straps from touching soiled gloves.',
    ev: 'E-15'
  },
  {
    id: 'q149',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a bedside return-demonstration audit, a clinician dons standard short-cuff exam gloves first and then pulls the knit cuffs of an isolation gown down over the outside of the gloves, leaving a 2 cm strip of bare wrist skin when reaching forward. Why is this a critical PPE error?',
    opts: [
      'Knit cuffs worn over gloves are preferred by CDC because cotton absorbs stray sweat droplets',
      'Knit cuffs are NOT liquid barriers—wearing gown cuffs outside gloves or leaving a wrist gap wicks body fluids onto skin and prevents peeling gloves cleanly over/with the gown sleeve during doffing',
      'Wrist exposure only matters during Ebola care and is irrelevant for MRSA, VRE, or C. difficile',
      'Rubber bands should be wrapped tightly around bare wrists to seal short exam gloves'
    ],
    ans: 1,
    expl: 'Knitted gown cuffs are porous and rapidly wick contaminated fluids onto wrist skin; glove cuffs must ALWAYS overlap completely over the outside of the isolation gown wrist cuffs.',
    ev: 'E-15, E-20'
  },
  {
    id: 'q150',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In CDC’s two acceptable PPE DOFFING sequences ("Example 1: Gloves first" vs "Example 2: Gown and gloves together"), which fundamental contamination-control rules govern removal?',
    opts: [
      'Snap soiled gloves briskly to shake off droplets, pull the gown upward over the head, then remove mask by pinching the front nosepiece',
      'Remove the MOST contaminated PPE first (gloves first via glove-in-glove peel, OR break-away gown + gloves peeled inside-out together in one bundle away from the body), followed by goggles/face shield from the back, mask/respirator by straps (outside AIIR if airborne), and immediate hand hygiene (plus hand hygiene immediately if hands touch anything contaminated mid-doffing)',
      'Remove the N95 respirator and goggles first using soiled gloved fingers so the clinician can see clearly while untying the gown',
      'Wash gloved hands under the patient’s bathroom tap, hang the disposable gown on a door hook for reuse, and exit'
    ],
    ans: 1,
    expl: 'Gloves and the front/sleeves of the gown carry the heaviest microbial load and must NEVER touch facial PPE! Whether using Sequence 1 (gloves -> eye -> gown -> mask/N95 -> HH) or Sequence 2 (breakaway gown+gloves together -> eye -> mask/N95 -> HH), peel slowly inside-out away from the body and clean hands immediately.',
    ev: 'E-15'
  },
  {
    id: 'q151',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Fluorescent-lotion simulation studies of routine hospital PPE removal show skin/clothing self-contamination in 30%–50% of uncoached trials. Which two specific hand movements account for the majority of these self-contaminations?',
    opts: [
      'Performing 25 seconds of ABHR after doffing and dropping PPE gently into a foot-pedal bin',
      'Hooking a bare ungloved thumb onto the contaminated OUTSIDE cuff of the second glove (instead of sliding fingers UNDER the clean inner cuff) and grasping the contaminated front surface of goggles/masks/gowns',
      'Untying waist ribbons behind the back after performing hand hygiene between steps',
      'Closing the AIIR door gently with a clean paper towel before removing respirator straps'
    ],
    ans: 1,
    expl: 'When removing the second glove, touching its soiled exterior transfers inoculum directly to the bare wrist; clinicians must slide ungloved fingers UNDER the inside cuff of the second glove to invert it cleanly, and handle eye/respiratory gear strictly by rear straps.',
    ev: 'E-15'
  },
  {
    id: 'q152',
    mod: 'm4',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a declared supply crisis/contingency shortage of NIOSH N95 respirators, why do CDC/NIOSH crisis strategies favor "Extended Use" over repeated "Limited Reuse," and when must an N95 be discarded immediately regardless of shortage?',
    opts: [
      'Extended use means sharing one N95 across two nurses on opposite shifts after spraying it with ethanol',
      'Extended use (wearing the SAME N95 continuously across cohorted patients without removing/touching it) avoids repeated hand-to-face contact with a contaminated respirator dome during repeated reuse donnings; however, any N95 MUST be discarded immediately after an aerosol-generating procedure (AGP), blood/body-fluid contamination, exiting a Contact-isolated co-infected room, or structural/seal damage',
      'Limited reuse allows storing used N95s together inside sealed airtight plastic zip-bags where moisture preserves charge',
      'Spraying N95 electret filters with 70% isopropyl alcohol restores filtration for up to 20 shifts'
    ],
    ans: 1,
    expl: 'Repeatedly donning a contaminated N95 carries high contact-transfer risk (and sealing wet N95s in plastic bags breeds mold/bacteria, while alcohol destroys electret electrostatic charge!). Even under crisis extended use, discard immediately after AGPs, visible splash, Contact-pathogen exposure, or degraded fit.',
    ev: 'E-15, E-17'
  },
  {
    id: 'q153',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which complete PPE ensemble is specified by CDC and WHO guidance for clinically unstable patients with confirmed Filovirus Viral Hemorrhagic Fever (Ebola or Marburg) exhibiting vomiting, diarrhea, or hemorrhage?',
    opts: [
      'Standard ASTM Level 1 gown, single pair of latex exam gloves, surgical earloop mask, and open clogs',
      'Zero skin exposure ensemble: fluid- and viral-impermeable ANSI/AAMI PB70 Level 4 (ASTM F1671) gown or coverall, PAPR with full hood/shroud (or fit-tested N95 + full face shield + surgical hood covering head/neck), DOUBLE extended-cuff nitrile gloves (inner under cuff, outer over cuff), waterproof boot/shoe covers, and waterproof apron',
      'Positive-pressure scuba breathing apparatus with bare forearms washed in 0.05% chlorine after care',
      'Reusable woven cotton coveralls paired with leather welding gloves and personal eyeglasses'
    ],
    ans: 1,
    expl: 'Wet-phase Ebola and Marburg patients shed extreme viral loads in vomit, stool, and blood; CDC/WHO require complete skin and mucosal coverage using ASTM F1671 / PB70 Level 4 barriers, PAPR or N95+shield+hood, double extended-cuff nitrile gloves, waterproof boots, and an impermeable apron.',
    ev: 'E-20, E-45'
  },
  {
    id: 'q154',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During Viral Hemorrhagic Fever (Ebola/Marburg) care, what exact protocol does the dedicated "Trained Observer" enforce in the unidirectional PPE doffing zone?',
    opts: [
      'The observer stands inside the hot patient room without PPE to time how fast staff strip off coveralls',
      'Using a written, facility-drilled checklist, the Trained Observer (wearing designated observer PPE) reads aloud and visually verifies each single step one at a time, inspects PPE for visible tears/contamination before start, prevents rushing, and ensures outer and inner gloved hands are disinfected with ABHR or 0.5%/approved virucide BETWEEN EVERY SINGLE removal step',
      'The observer sprays the clinician from head to toe with high-pressure 2% chlorine hose mist prior to unzipping',
      'Staff doff VHF coveralls silently from memory in pairs while watching themselves in a hallway window'
    ],
    ans: 1,
    expl: 'Exhausted clinicians removing blood/vomit-contaminated VHF ensembles face lethal self-contamination risk (and overhead chlorine spraying causes inhalation toxicity and splashes virus into eyes!). Mandatory slow, checklist-read buddy doffing with Trained Observer guidance and inter-step glove disinfection is lifesaving.',
    ev: 'E-45'
  },
  {
    id: 'q155',
    mod: 'm4',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During an environmental walkround, the IPC nurse finds open cardboard boxes of nitrile exam gloves and surgical masks resting directly on the wet porcelain ledge of an inpatient handwashing sink. Why must these boxes be discarded and relocated?',
    opts: [
      'Porcelain ledges cool nitrile gloves below 20°C and increase ASTM D6978 permeation thickness',
      'Sink faucet splash contaminates open glove/mask boxes within 1–2 meters with multidrug-resistant Gram-negative bacilli (Pseudomonas, Klebsiella, Acinetobacter) and degrades paper/meltblown barrier integrity; clean PPE must be mounted in dry, clean wall dispensers away from sinks and patient splash zones',
      'Open PPE boxes should be stored on the floor underneath the sink cabinet to stay dry',
      'Wet masks filter 10% better because water droplets swell polypropylene fibers'
    ],
    ans: 1,
    expl: 'Moisture ruins mask electrostatic/fluid resistance ("strikethrough") and sink-drain splash seeds open glove/mask boxes with Gram-negative pathogens before staff even put them on! Clean PPE must be stored off floors in clean, dry dispensers >=1–2 meters or shielded from sinks.',
    ev: 'E-15, E-16, E-38'
  },
  {
    id: 'q156',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An environmental services (EVS) technician enters an occupied medical-surgical inpatient room for routine daily cleaning. Which spatial sequence correctly applies CDC and WHO/ICAN clean-to-dirty and top-to-bottom principles?',
    opts: [
      'Clean general low-touch perimeter surfaces first, progress top-to-bottom across the high-touch patient zone (overbed light, IV pole, bedrails, call bell), clean the bathroom last (sink before toilet), and finish with the floor from farthest corner toward the doorway',
      'Clean the patient toilet bowl first so chlorine fumes can disinfect the bathroom air while wiping the bedrails and infusion pump',
      'Mop the entire room and bathroom floor first to settle dust, then wipe bedrails and overbed tables with the remaining damp cloth',
      'Start at the waste bin and bedside commode to remove the heaviest bioburden first, then use the same cloth on the monitor screen'
    ],
    ans: 0,
    expl: 'Moving strictly from cleaner to dirtier zones and higher to lower surfaces prevents dragging fecal/floor bioburden onto patient-contact equipment, while gravitational dust/droplets fall onto surfaces not yet cleaned. Bathrooms—and specifically toilets/commodes—are always cleaned last with dedicated cloths and mop heads.',
    ev: 'E-22'
  },
  {
    id: 'q157',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward nurse wipes a shared glucometer docking station with an EPA-registered disinfectant wipe whose label specifies a 3-minute wet contact time. Because of dry HVAC airflow, the surface visibly dries in 45 seconds, and the nurse immediately places the next patient\'s blood tube rack on it. What is the IPC consequence and required corrective action?',
    opts: [
      'Rapid air-drying accelerates biocidal protein denaturation, so 45 seconds achieves full label efficacy',
      'The nurse should wipe the surface dry with a sterile gauze pad at 30 seconds to polish away dead microbes',
      'Premature drying halts chemical biocidal action before validated log-reduction occurs; staff must apply additional fresh wipe(s) as needed so the surface remains visibly wet for the full 3-minute label contact time before air-drying',
      'Spraying sterile saline over the dried disinfectant reactivates full virucidal potency without using another disinfectant wipe'
    ],
    ans: 2,
    expl: 'Disinfectant registration claims require continuous liquid-phase contact for the full label dwell time. If low humidity or airflow dries a surface early, biocidal kinetics stop prematurely and hardy pathogens (HBV, norovirus, Acinetobacter) survive; re-wetting with fresh disinfectant is mandatory.',
    ev: 'E-22'
  },
  {
    id: 'q158',
    mod: 'm5',
    tracks: ['all', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A district hospital receives bottles of liquid sodium hypochlorite labeled 3.5% available chlorine (35,000 ppm) instead of 5.0%. How should the EVS supervisor prepare 10 liters (10,000 mL) of a 0.5% (5,000 ppm) chlorine solution for high-risk body-fluid spill disinfection?',
    opts: [
      'Mix 1,000 mL of 3.5% bleach with 9,000 mL of water (1:10 total volume), because all liquid bleach bottles use the 1:9 ratio',
      'Mix 350 mL of 3.5% bleach with 9,650 mL of boiling water to boost free hypochlorous acid activity',
      'Mix 286 mL of 3.5% bleach with 9,714 mL of cool clean water',
      'Mix 1,429 mL (1 part) of 3.5% bleach with 8,571 mL (6 parts) of cool clean water to achieve 10,000 mL at 5,000 ppm'
    ],
    ans: 3,
    expl: 'Using parts water = (% concentrate / % desired) - 1 = (3.5 / 0.5) - 1 = 6 parts water to 1 part 3.5% bleach. For 10,000 mL total: 10,000 / 7 = 1,428.6 mL (~1,429 mL) of 3.5% bleach + 8,571.4 mL (~8,571 mL) cool water. Using a 5% 1:9 recipe on 3.5% stock under-doses the batch to 3,500 ppm!',
    ev: 'E-24'
  },
  {
    id: 'q159',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To prepare 5 liters (5,000 mL) of a 1,000 ppm (0.1%) sodium hypochlorite working solution for routine isolation-room disinfection from 5.0% (50,000 ppm) liquid household/hospital bleach, what exact volumes of bleach and cool clean water are required?',
    opts: [
      '500 mL of 5.0% bleach + 4,500 mL of water',
      '100 mL of 5.0% bleach + 4,900 mL of cool clean water (1 part bleach to 49 parts water)',
      '50 mL of 5.0% bleach + 4,950 mL of water',
      '250 mL of 5.0% bleach + 4,750 mL of water'
    ],
    ans: 1,
    expl: 'Stock mL = (totalMl x targetPpm) / stockPpm = (5,000 x 1,000) / 50,000 = 100 mL of 5.0% bleach plus 4,900 mL of cool water (parts water = [5.0 / 0.1] - 1 = 49 parts water : 1 part bleach). Note that 500 mL + 4,500 mL yields 5,000 ppm (0.5%), whereas 50 mL + 4,950 mL yields 500 ppm (0.05%).',
    ev: 'E-24'
  },
  {
    id: 'q160',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Using 3.5% (35,000 ppm) liquid sodium hypochlorite, how much bleach and cool clean water are needed to prepare exactly 1 liter (1,000 mL) of a 500 ppm (0.05%) general low-risk surface disinfection solution?',
    opts: [
      '10.0 mL of 3.5% bleach + 990.0 mL of water',
      '28.6 mL of 3.5% bleach + 971.4 mL of water',
      '14.3 mL of 3.5% bleach + 985.7 mL of cool clean water (1 part bleach to 69 parts water)',
      '50.0 mL of 3.5% bleach + 950.0 mL of water'
    ],
    ans: 2,
    expl: 'Stock mL = (1,000 mL x 500 ppm) / 35,000 ppm = 14.3 mL of 3.5% bleach + 985.7 mL water, corresponding to (3.5 / 0.05) - 1 = 69 parts water per 1 part 3.5% bleach. (28.6 mL per liter produces 1,000 ppm; 10 mL per liter only works for 5.0% stock.)',
    ev: 'E-24'
  },
  {
    id: 'q161',
    mod: 'm5',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A cholera treatment unit prepares 10 liters of 0.5% (5,000 ppm) chlorine solution from dry granular High-Test Hypochlorite (HTH, calcium hypochlorite at 70% available chlorine = 700,000 ppm). What mass of 70% HTH powder is required, and what mixing precaution is critical?',
    opts: [
      '71.4 g of 70% HTH powder (7.1 g/L) dissolved in 10 L of cool water in a plastic bucket outdoors/in well-ventilated space wearing heavy-duty gloves, apron, mask, and eye protection, adding powder slowly to water (never small splash of water onto bulk dry HTH!)',
      '7.1 g of 70% HTH powder dissolved in 10 L of hot 60°C water inside a sealed stainless-steel drum',
      '50.0 g of 70% HTH powder mixed with liquid detergent and ammonia in a closed janitorial closet',
      '142.9 g of 70% HTH powder dissolved in 10 L of water and stored uncovered for 7 days'
    ],
    ans: 0,
    expl: 'Grams HTH = (10,000 mL x 5,000 ppm) / 700,000 ppm = 71.4 g per 10 L (7.1 g/L, ~5 level tablespoons). Dry 70% HTH is a powerful oxidizer: adding tiny amounts of water or organics to bulk dry HTH causes violent exothermic chlorine gas release or fire! Always add measured powder to full cool water in non-metallic containers.',
    ev: 'E-24, E-44'
  },
  {
    id: 'q162',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'When preparing 20 liters of a 0.1% (1,000 ppm) chlorine solution from 70% HTH calcium hypochlorite granules, how many grams of HTH are needed and how should the white chalky sediment at the bottom of the mixing tank be handled?',
    opts: [
      '14.3 g total; vigorously shake the sediment back into suspension immediately before spraying onto electronics',
      '71.4 g total; neutralize the white sediment by pouring hydrochloric acid into the bucket',
      '20.0 g total; strain the solution through cotton gauze soaked in quaternary ammonium',
      '28.6 g total (1.4 g/L); allow undissolved inert calcium salts to settle for ~30 minutes and decant the clear supernatant working solution so chalky residue does not clog dispensers or coat surfaces'
    ],
    ans: 3,
    expl: 'At 1,000 ppm, grams = (20,000 mL x 1,000 ppm) / 700,000 ppm = 28.6 g for 20 L (1.4 g/L). Commercial HTH contains ~30% insoluble calcium hydroxide/carbonate carrier; letting it settle and decanting the clear liquid preserves full active free chlorine without leaving white crusty deposits or clogging taps.',
    ev: 'E-24'
  },
  {
    id: 'q163',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An outbreak sanitation protocol specifies a 2,000 ppm (0.2%) chlorine wash for heavily soiled nonporous latrine slabs after physical scrubbing. How many grams of 70% HTH powder are required per 10-liter bucket?',
    opts: [
      '14.3 g per 10 L (1.4 g/L)',
      '28.6 g per 10 L (2.9 g/L)',
      '71.4 g per 10 L (7.1 g/L)',
      '200.0 g per 10 L (20.0 g/L)'
    ],
    ans: 1,
    expl: 'Grams HTH = (10,000 mL x 2,000 ppm) / 700,000 ppm = 28.57 g (~28.6 g per 10 L, or 2.9 g/L). By comparison, 14.3 g/10 L gives 1,000 ppm and 71.4 g/10 L gives 5,000 ppm.',
    ev: 'E-24'
  },
  {
    id: 'q164',
    mod: 'm5',
    tracks: ['clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Neuropathology requires an extreme 20,000 ppm (2.0% available chlorine) sodium hypochlorite solution for 60-minute surface decontamination after suspected Creutzfeldt-Jakob Disease (CJD) prion tissue exposure. Using 5.0% (50,000 ppm) liquid bleach, how is 1 liter (1,000 mL) prepared, and what post-treatment step is mandatory on stainless steel?',
    opts: [
      'Mix 20 mL of 5.0% bleach + 980 mL of water and leave dried bleach crystals permanently on the stainless steel table',
      'Mix 200 mL of 5.0% bleach + 800 mL of water and wipe off after 1 minute',
      'Mix 400 mL of 5.0% bleach + 600 mL of cool water (1 part bleach : 1.5 parts water), keep wet for 60 minutes after cleaning, then thoroughly rinse with water because 20,000 ppm severely pits and corrodes stainless steel',
      'Use 70% isopropyl alcohol instead because prions are lipid-enveloped viruses inactivated in 15 seconds'
    ],
    ans: 2,
    expl: 'Prions are misfolded proteins completely resistant to alcohol, aldehydes (which fix and stabilize infectivity!), and routine disinfectants. Preparing 20,000 ppm requires (1,000 x 20,000) / 50,000 = 400 mL of 5% bleach + 600 mL water for 1 hour, followed by copious water rinsing to prevent catastrophic chloride pitting of metal.',
    ev: 'E-24, E-58'
  },
  {
    id: 'q165',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward stocks effervescent NaDCC (sodium dichloroisocyanurate) tablets labeled "1.67 g tablet yielding 1,000 mg (1 g) available chlorine." How many tablets are needed to make 10 liters of 1,000 ppm solution versus 10 liters of 5,000 ppm solution, and what chemical advantage does NaDCC offer over liquid bleach?',
    opts: [
      '10 tablets for 10 L at 1,000 ppm (1 tab/L) and 50 tablets for 10 L at 5,000 ppm (5 tabs/L); NaDCC dissolves to a mildly acidic pH (~6.0) where ~50% stays in a bound reserve equilibrium, giving superior biocidal stability in organic soil, longer dry shelf life, and lower metal corrosion than alkaline liquid NaOCl',
      '6 tablets for 10 L at 1,000 ppm because 1.67 g equals 1,670 mg of active chlorine per tablet',
      '1 tablet for 10 L at 1,000 ppm and 5 tablets for 10 L at 5,000 ppm',
      'NaDCC tablets must be crushed into 70% ethanol rather than water to release hypochlorous acid'
    ],
    ans: 0,
    expl: 'Always calculate NaDCC from active available chlorine (1,000 mg/tab), NEVER gross tablet weight (1.67 g salt)! Needed mg = (ppm x L): 1,000 ppm x 10 L = 10,000 mg = 10 tablets; 5,000 ppm x 10 L = 50,000 mg = 50 tablets. At pH ~6, almost all free chlorine exists as potent undissociated HOCl rather than weak OCl- ion.',
    ev: 'E-24, E-58'
  },
  {
    id: 'q166',
    mod: 'm5',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An isolation unit has smaller NaDCC tablets labeled "500 mg available chlorine per tablet" (0.84 g gross tablet weight). How many tablets must be dissolved in 4 liters (4,000 mL) of cool water to obtain a 2,000 ppm (0.2%) chlorine solution?',
    opts: [
      '4 tablets',
      '8 tablets',
      '10 tablets',
      '16 tablets'
    ],
    ans: 3,
    expl: 'Total active chlorine needed = (2,000 mg/L x 4 L) = 8,000 mg available chlorine. Dividing 8,000 mg by 500 mg active chlorine per tablet = 16 tablets.',
    ev: 'E-24'
  },
  {
    id: 'q167',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How do CDC bloodborne-pathogen spill protocols differentiate chlorine dilution strategies between tiny blood drops (<10 mL) and large blood spills (>=10 mL or concentrated lab culture spills), and why should bulk liquid blood be absorbed BEFORE final disinfection?',
    opts: [
      'Small drops use 20,000 ppm bleach for 60 minutes, whereas large pools require only 100 ppm soap water',
      'After gloved absorption of visible fluid and detergent cleaning, small <10 mL spots may be disinfected with 1:100 bleach (500–615 ppm), whereas large >=10 mL spills require flooding/initial decontamination or post-absorption application of freshly diluted 1:10 bleach (5,000 ppm); absorbing bulk blood with disposable towels prevents massive organic quenching of free chlorine and reduces toxic chloramine gas evolution',
      'Pouring undiluted 5% bleach directly onto a 300 mL blood puddle and immediately mopping with a cotton string mop sterilizes the floor in 10 seconds',
      'All blood spills must be left untouched for 4 hours to clot before EVS arrives'
    ],
    ans: 1,
    expl: 'Serum proteins and hemoglobin rapidly consume free available chlorine and react with nitrogenous compounds to release irritating chloramines. Containing/absorbing bulk liquid blood with disposable paper towels into biohazard waste, cleaning organic residue, and applying fresh 5,000 ppm (1:10) chlorine for full contact time ensures reliable HBV/HCV/HIV inactivation.',
    ev: 'E-23, E-44'
  },
  {
    id: 'q168',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A glass vacutainer tube filled with HIV-positive blood shatters on the phlebotomy room floor. After donning utility/nitrile gloves, gown, and eye/face splash protection, how must the broken blood-soaked glass fragments be removed?',
    opts: [
      'Carefully pick up the largest shards with double-gloved fingers and place them into a yellow plastic biohazard bag',
      'Sweep the glass vigorously across the room with a dry bristle broom into a regular dustpan',
      'Never touch broken glass directly with hands (even gloved); retrieve all shards using mechanical forceps, tongs, a brush-and-dustpan dedicated to spills, or two pieces of stiff cardboard, and discard them directly into a rigid puncture-resistant sharps container before disinfecting the spill site with 5,000 ppm chlorine',
      'Leave the shards submerged under 70% alcohol until glass dissolves'
    ],
    ans: 2,
    expl: 'OSHA/CDC bloodborne pathogen standards strictly forbid picking up contaminated broken glass by hand—glass slices easily through latex, nitrile, and even utility gloves, causing high-inoculum percutaneous bloodborne exposure! Mechanical retrieval straight into a sharps container is mandatory.',
    ev: 'E-23, E-44'
  },
  {
    id: 'q169',
    mod: 'm5',
    tracks: ['all', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An EVS worker wants to remove stubborn lime scale and disinfect a patient toilet faster by pouring hydrochloric-acid descaler and ammonia-based window cleaner directly into a bucket of 0.5% sodium hypochlorite bleach. Why must this be stopped immediately?',
    opts: [
      'Acid + hypochlorite liberates lethal elemental chlorine gas (Cl2), and ammonia/amines + hypochlorite liberate toxic chloramine vapors (NH2Cl/NCl3), causing acute chemical pneumonitis, bronchospasm, and asphyxiation; bleach must ONLY be diluted in cool plain water',
      'Mixing acid and ammonia with bleach freezes the bucket solid at room temperature',
      'The mixture turns bright purple and stains porcelain blue without releasing any fumes',
      'Acid stabilizes sodium hypochlorite so it lasts 6 months without losing ppm'
    ],
    ans: 0,
    expl: 'Hypochlorite chemical incompatibilities are among the top causes of hospital occupational inhalation injuries! Acids drive the equilibrium HOCl + H+ + Cl- -> Cl2 (yellow-green toxic gas) + H2O, while ammonia produces volatile chloramines. Never mix bleach with acids, ammonia, quats, or hot water.',
    ev: 'E-24, E-44, E-58'
  },
  {
    id: 'q170',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an outbreak audit, the IPC lead discovers EVS staff soaking folded 100% cotton terry-cloth rags inside open buckets of quaternary ammonium ("quat") disinfectant all morning. Laboratory titration of liquid squeezed from the cotton rag shows active quat has dropped from 800 ppm to 180 ppm. What explains this failure?',
    opts: [
      'Cotton fibers release natural catalase enzymes that split quaternary ammonium into oxygen and water',
      'Sunlight converted the quat into sodium hypochlorite inside the plastic bucket',
      'Cotton rags only absorb water molecules and repel positively charged disinfectant ions',
      'Quat cotton-binding: positively charged (cationic) quaternary ammonium molecules electrostatically bind irreversibly to negatively charged (anionic) cellulose fibers in cotton rags and string mops, stripping 50–80% of active biocide out of solution onto the cloth rather than delivering it to surfaces'
    ],
    ans: 3,
    expl: 'Cellulose/cotton inactivation ("quat binding") is a classic IPC pitfall documented by CDC and ECDC that has caused healthcare outbreaks when sub-lethal quat levels permitted Gram-negative survival. Quats must only be applied with validated low-linting synthetic/microfiber or non-woven polypropylene/polyester wipes.',
    ev: 'E-25'
  },
  {
    id: 'q171',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU experiences ongoing transmission of multidrug-resistant Candida auris despite high compliance with routine quaternary ammonium (benzalkonium/didecyldimethylammonium chloride) surface wipes. Which environmental change is essential to halt transmission?',
    opts: [
      'Double the concentration of pure quaternary ammonium in cotton mop buckets and shorten contact time to 30 seconds',
      'Immediately replace quaternary ammonium products—which have poor/unreliable fungicidal efficacy against C. auris—with an EPA List P (or validated sporicidal/List K) disinfectant such as freshly diluted sodium hypochlorite (1,000–5,000 ppm), NaDCC, or hydrogen peroxide/peracetic acid, observing full wet contact time on all shared equipment and room surfaces',
      'Switch exclusively to dry microfiber dusting without liquid chemicals because C. auris grows on water',
      'Use 0.05% chlorhexidine gluconate spray on bedrails and IV pumps once weekly'
    ],
    ans: 1,
    expl: 'CDC and WHO warn explicitly that routine hospital quaternary ammonium disinfectants (with or without low-level alcohol) fail to kill Candida auris biofilms and persistent dry-surface cells! Facilities must switch to EPA List P C. auris-validated products or sporicidal chlorine/H2O2-PAA regimens.',
    ev: 'E-25'
  },
  {
    id: 'q172',
    mod: 'm5',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do CDC guidelines strictly prohibit using phenolic environmental disinfectants to clean infant bassinets, incubators, and mattresses inside neonatal intensive care units (NICUs) and newborn nurseries?',
    opts: [
      'Phenolics rapidly dissolve acrylic incubator walls into toxic cyanide gas',
      'Phenolics selectively promote overgrowth of Mycobacterium tuberculosis on plastic surfaces',
      'Residual phenolic films absorbed percutaneously or inhaled by neonates cause unconjugated hyperbilirubinemia and potentially fatal kernicterus (bilirubin encephalopathy), even when surfaces are rinsed with water',
      'Phenolics freeze below 32°C inside warmed neonatal incubators'
    ],
    ans: 2,
    expl: 'Historic nursery outbreaks proved that phenolic disinfectants (e.g., ortho-phenylphenol, ortho-benzyl-para-chlorophenol) leave persistent toxic residues on porous/plastic infant surfaces that overwhelm immature neonatal hepatic glucuronidation, triggering severe hyperbilirubinemia and neurotoxic kernicterus.',
    ev: 'E-25'
  },
  {
    id: 'q173',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To save money, a clinic pours leftover liquid from nearly empty disinfectant wipe canisters into new refill rolls ("topping off") without washing, drying, or sterilizing the reusable plastic dispenser buckets. Which nosocomial outbreak pathogen group classically proliferates in topped-off quat/benzalkonium or chlorhexidine dispensers?',
    opts: [
      'Intrinsically biocide-tolerant Gram-negative bacilli—especially Burkholderia cepacia complex, Pseudomonas aeruginosa, Achromobacter xylosoxidans, and Serratia marcescens—which form heavy biofilms inside refillable dispensers and contaminate every patient surface wiped!',
      'Prions and Creutzfeldt-Jakob fibrils multiplying exponentially in water',
      'Obligate intracellular Chlamydia trachomatis replicating on dry polyethylene lids',
      'Measles morbillivirus dividing inside quaternary ammonium foam'
    ],
    ans: 0,
    expl: 'Intrinsic efflux pumps and outer-membrane porin adaptations allow B. cepacia, Achromobacter, and Serratia to survive and grow inside aged/diluted quats and aqueous chlorhexidine! Dispenser buckets must either be single-use disposable or fully emptied, washed, thermally/chemically reprocessed, and completely dried before refilling.',
    ev: 'E-22, E-25'
  },
  {
    id: 'q174',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An IPC program introduces CDC-recommended invisible UV-fluorescent targeting gel dots on 12 standardized high-touch objects (bedrails, call button, IV pump, bathroom grab bar, toilet flush handle, light switch) prior to terminal discharge cleaning. What exactly does a post-cleaning UV blacklight check validate?',
    opts: [
      'Exact log10 colony-forming unit (CFU) kill of MRSA and C. difficile spores on the bedrail',
      'Whether the disinfectant bottle contained at least 5,000 ppm free available chlorine',
      'Whether airborne HEPA air changes per hour (ACH) removed viral aerosols from the room',
      'Objective physical wiping thoroughness (mechanical friction applied to high-touch surfaces)—not chemical lethality or sterility—providing immediate, non-punitive visual coaching feedback to EVS staff'
    ],
    ans: 3,
    expl: 'Fluorescent gel auditing measures the physical process of cleaning (whether a cloth actually wiped the targeted high-touch surface with sufficient friction to remove the dried marker), which routinely exposes missed HTOs (>50% missed at baseline vs >85–90% cleaned after structured feedback!) that visual inspection ("looks clean") completely misses.',
    ev: 'E-22, E-25'
  },
  {
    id: 'q175',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'When interpreting Adenosine Triphosphate (ATP) bioluminescence luminometer swabs (reported in Relative Light Units, RLUs) during hospital cleaning audits, which technical limitation must the IPC lead understand?',
    opts: [
      'ATP meters detect exclusively live multidrug-resistant bacteria and ignore human cells or food spills',
      'ATP measures total residual organic matter (live OR already-killed microbes, blood, skin squames, food/drink) rather than viable pathogen CFUs, and residual oxidizing disinfectants (bleach, hydrogen peroxide) can chemically quench or distort the firefly luciferase reaction—making ATP a rapid cleanliness process audit tool rather than a microbiological sterility test',
      'ATP swabs automatically identify whether an isolate carries the blaKPC carbapenemase gene within 15 seconds',
      'A reading of 0 RLU proves a surgical instrument is sterile and ready for brain surgery'
    ],
    ans: 1,
    expl: 'ATP bioluminescence quantifies total biological organic residue (ATP + luciferin/luciferase -> light), not viable infectious colony counts! Bleaches and peroxides can interfere with RLU readings, and brand-specific RLU scales are non-interchangeable across manufacturers.',
    ev: 'E-22, E-25'
  },
  {
    id: 'q176',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Hospital laundry staff wash reusable split-fiber polyester/polyamide microfiber cleaning cloths using heavy chlorine bleach and liquid cationic fabric softener, then leave damp cloths stacked overnight in plastic bins. Why does this ruin cleaning performance and create an IPC hazard?',
    opts: [
      'Fabric softener dissolves polyester cloths completely into liquid lint during spin cycles',
      'Microfiber cloths must never be washed in warm water and should only be shaken outdoors between patient rooms',
      'High bleach/alkali degrades fine split microfibers while cationic fabric softeners coat and clog microscopic capillary grooves (destroying soil-trapping and electrostatic pickup), and storing laundered cloths damp breeds Gram-negative bacilli and Bacillus cereus spores',
      'Chlorine bleach magnetizes polyamide fibers so they stick permanently to stainless steel bedframes'
    ],
    ans: 2,
    expl: 'Split microfiber relies on millions of wedge-shaped microscopic channels and van der Waals attraction to lift >95% of surface soil. Fabric softeners coat every fiber with hydrophobic wax/quats, bleach embrittles polyamide, and damp storage causes massive bacterial/fungal amplification—cloths must be thermally washed without softener and dried completely.',
    ev: 'E-22'
  },
  {
    id: 'q177',
    mod: 'm5',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do modern WHO/CDC hospital housekeeping programs replace single-bucket string mops with a "charge-bucket / no-double-dipping" flat microfiber mop system?',
    opts: [
      'Re-immersing ("double-dipping") a used mop back into a shared disinfectant bucket rapidly loads the solution with organic soil, neutralizes biocide, and turns the mop water into a 10^5–10^7 CFU/mL Gram-negative/enterococcal suspension painted across subsequent patient rooms; pre-moistened one-pad-per-room pads eliminate bucket cross-contamination',
      'String mops evaporate floor water too quickly to achieve 10-second drying times',
      'Flat microfiber mops never require laundering and can be used across 25 isolation rooms continuously',
      'Single-bucket string mops remove 99.9999% of spores even after mopping 15 rooms with brown water'
    ],
    ans: 0,
    expl: 'Classic outbreak studies demonstrated that after mopping just 2–3 rooms with a single-bucket re-dipped mop, disinfectant activity plummets and bacterial counts surge, seeding Pseudomonas, Acinetobacter, and VRE room-to-room! Pre-saturated single-room microfiber pads (never re-dipped into clean solution) eliminate this vector.',
    ev: 'E-22'
  },
  {
    id: 'q178',
    mod: 'm5',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the IPC rationale for folding a clean microfiber cloth in half twice to create 8 distinct wiping faces (4 per side) while cleaning a patient room?',
    opts: [
      'Folding creates an insulating thermal pad so the technician can pick up hot autoclave trays',
      'Using all 8 faces simultaneously on the toilet seat saves laundry detergent',
      'An 8-ply cloth prevents ultraviolet light from degrading quaternary ammonium inside the fibers',
      'Unfolding to a fresh, unused quadrant for each distinct surface/equipment group prevents wiping soil and pathogens just lifted from one high-touch object back onto the next surface, and once all clean faces are used (or visibly soiled), the cloth is retired to laundry'
    ],
    ans: 3,
    expl: 'Wiping an entire room with a bunched-up rag simply redistributes ("transfers") bacteria from one surface to the next! Systematic 8-face quadrant folding ensures every critical surface meets a fresh clean wiping face saturated with active disinfectant.',
    ev: 'E-22'
  },
  {
    id: 'q179',
    mod: 'm5',
    tracks: ['ipc_lead', 'evs', 'cssd'],
    bank: 'extended',
    q: 'When evaluating commercial surface disinfectant dossiers, why is passing ASTM E1053 (hard nonporous carrier virucidal test in the presence of organic soil) far more clinically meaningful than a clean aqueous suspension test, and why do small non-enveloped viruses represent the tougher benchmark?',
    opts: [
      'Enveloped viruses like HIV and influenza have thick peptidoglycan spore coats that survive bleach better than poliovirus',
      'ASTM E1053 challenges the disinfectant against virus dried onto an inanimate surface with proteinaceous soil (mimicking real dried respiratory/fecal droplets), and small non-enveloped hydrophilic viruses (norovirus/caliciviruses, enteroviruses, parvoviruses) lack a fragile lipid envelope—making their dense protein capsids far more resistant to alcohols and quats than enveloped HIV, HBV, or SARS-CoV-2',
      'Suspension tests dry viruses onto porous wooden blocks for 14 days at 121°C',
      'ASTM E1053 tests only surgical hand-scrub foam persistence under sterile latex gloves'
    ],
    ans: 1,
    expl: 'Microbes dried in mucin/serum films onto hard surfaces are substantially harder to penetrate and inactivate than planktonic microbes floating in clean test-tube water! In the Spaulding resistance hierarchy, small non-enveloped viruses require potent virucides (hypochlorite, accelerated H2O2, PAA), whereas fragile lipid-enveloped viruses succumb rapidly to 70% alcohol or quats.',
    ev: 'E-58'
  },
  {
    id: 'q180',
    mod: 'm5',
    tracks: ['ipc_lead', 'evs', 'cssd'],
    bank: 'extended',
    q: 'What standardized methodology does ASTM E2197 establish for quantitative assessment of hospital surface disinfectants?',
    opts: [
      'Airborne bacteriophage filtration efficiency across N95 respirator meltblown polypropylene',
      'Dye-penetration leak testing of heat-sealed CSSD sterilization pouches',
      'A single unified quantitative brushed stainless-steel disk carrier protocol—incorporating a standardized tripartite organic soil load (bovine serum albumin, tryptone, mucin) and tiny realistic micro-volumes of disinfectant—to measure exact log10 reductions simultaneously against bacteria, mycobacteria, fungi, viruses, and bacterial spores',
      'Measuring floor slip-resistance friction coefficients after waxing hospital corridors'
    ],
    ans: 2,
    expl: 'Developed by Sattar and colleagues and adopted internationally, ASTM E2197 eliminated misleading liquid-excess suspension claims by drying realistic tripartite soil + test inoculum onto 1-cm brushed steel disks and applying small realistic volumes of liquid chemical germicide before neutralization and quantitative recovery.',
    ev: 'E-58'
  },
  {
    id: 'q181',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'After discharging a patient with Clostridioides difficile colitis, the ward manager asks whether wheeling a mobile UV-C robot into the room for 15 minutes allows EVS to skip manual scrubbing and 5,000 ppm sporicidal wiping so the bed can be turned over faster. What is the correct IPC ruling?',
    opts: [
      'No—no-touch technologies (UV-C irradiation or hydrogen peroxide vapor) are strictly ADJUNCTS after thorough manual cleaning and sporicidal disinfection, never replacements! UV-C cannot penetrate visible/microscopic organic soil or fecal smears and suffers steep inverse-square drop-off in shadowed undersides of bedrails, call cords, and bathrooms',
      'Yes—UV-C penetrates 5 mm through dried stool, mattresses, and closed bathroom doors without manual wiping',
      'Yes—as long as the room is sprayed with lavender air freshener afterward',
      'Skip both manual cleaning and UV-C if the incoming patient is receiving intravenous vancomycin'
    ],
    ans: 0,
    expl: 'CDC/SHEA guidelines emphasize that UV-C and HPV systems supplement—never substitute for—physical removal of organic soil and manual sporicidal disinfection (EPA List K / 5,000 ppm chlorine), plus changing privacy curtains and discarding open disposable room supplies.',
    ev: 'E-22, E-25'
  },
  {
    id: 'q182',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why is 70% ethyl or isopropyl alcohol suitable for wiping small clean noncritical clinical items (e.g., medication vial rubber septa, stethoscope diaphragms after cleaning) yet unsuitable as a primary environmental disinfectant for large ward surfaces and blood-soiled equipment?',
    opts: [
      '70% alcohol takes 4 hours to evaporate and leaves thick sticky films on floors',
      'Alcohol selectively kills Clostridioides difficile spores while sparing MRSA and influenza',
      'Alcohol reacts with stainless steel to produce hydrofluoric acid',
      'Alcohol lacks sporicidal activity, coagulates and fixes blood/proteinaceous soil tightly onto surfaces (shielding embedded pathogens), evaporates too rapidly on large areas to maintain contact time, poses vapor flammability risk when sprayed in volume, and swells/cracks rubber tubing, lens cements, and plastics over repeated exposure'
    ],
    ans: 3,
    expl: 'Protein fixation + rapid volatility + zero sporicidal efficacy + fire risk make 70% alcohol inappropriate for large environmental surfaces or visibly soiled items, though its rapid bactericidal/mycobactericidal/enveloped-virucidal action after cleaning is ideal for small nonporous clinical touchpoints.',
    ev: 'E-22, E-25'
  },
  {
    id: 'q183',
    mod: 'm5',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a VRE outbreak investigation, surface cultures grow vancomycin-resistant Enterococcus from shared rolling vital-signs carts, reusable blood-pressure cuffs, and portable bladder-scanner consoles. Nurses thought EVS cleaned them, while EVS reports policy forbids touching plugged-in clinical electronics. How must this "orphan equipment" gap be resolved?',
    opts: [
      'Stop taking blood pressures on VRE patients to avoid contaminating rolling carts',
      'Establish an explicit written Cleaning Responsibility Matrix assigning exact owner (clinical staff between EVERY patient use + EVS or clinical during daily/terminal clean), approved device-compatible wipes, and clean/ready tagging for every shared noncritical mobile device—and dedicate single-patient cuffs/stethoscopes in Contact Precaution rooms',
      'Wrap vital-signs monitors permanently in perforated cloth surgical towels',
      'Autoclave electronic infusion pumps at 134°C between patients'
    ],
    ans: 1,
    expl: 'Shared mobile noncritical equipment ("orphan devices" where nurses and EVS each assume the other cleans it) is one of the commonest hidden vectors in hospital outbreaks! Clear written ownership, compatible wipes at point of care, between-patient disinfection, and dedicated isolation-room items close this gap.',
    ev: 'E-22'
  },
  {
    id: 'q184',
    mod: 'm5',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which occupational safety practices are mandatory for EVS personnel handling clinical/general waste bags and mixing chlorine disinfectants during ward housekeeping?',
    opts: [
      'Wear thin single-use food-service polythene gloves, press full waste bags tightly against the chest to squeeze out air, and carry bags slung over the shoulder',
      'Reach barehanded into waste bins to sort out recyclable plastic bottles before tying bags at 100% overflow capacity',
      'Wear puncture/chemical-resistant heavy-duty utility gloves (washed and hung dry daily), fluid-resistant gown/apron, closed impermeable shoes, and eye/face protection when diluting chemicals; seal waste bags at <=3/4 full (~75%) and carry them by the neck held away from legs and torso so hidden improperly discarded needles cannot cause sharps injuries',
      'Double-glove with sterile surgical latex gloves for an entire 12-hour shift without washing hands'
    ],
    ans: 2,
    expl: 'Improperly discarded needles protruding through overfilled trash bags cause severe percutaneous bloodborne exposures to housekeepers when bags brush thighs or chests! Heavy utility gloves, <=3/4 bag fill limit, neck-grip carrying away from the body, and splash eye protection during chemical dilution protect EVS staff.',
    ev: 'E-22, E-44'
  },
  {
    id: 'q185',
    mod: 'm5',
    tracks: ['clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After an emergency laparotomy for perforated gangrenous appendicitis, a surgeon insists the operating room must be locked and left empty ("aired out" as a "septic case") for 3 hours before the next scheduled operation. What do CDC/WHO surgical environmental guidelines state?',
    opts: [
      'Closing or "airing out" an OR after a contaminated/dirty procedure (apart from airborne TB/measles ACH clearance) is scientifically unnecessary; standard thorough between-case turnover cleaning/disinfection of the OR table, straps, anesthesia touchpoints, equipment, splash zones, and visibly soiled floor (~1–1.5 m perimeter or wider as soiled) allows safe immediate reuse once surfaces are dry, followed by comprehensive wall-to-wall wet-vacuum terminal cleaning at the end of the operating day',
      'The OR must be fumigated with vaporized formaldehyde gas for 12 hours after every appendectomy',
      'Only the ceiling tiles need wiping between surgical cases because bacteria rise with warm OR air',
      'Between-case floor mopping is unnecessary unless >2 liters of blood spilled onto the corridor outside'
    ],
    ans: 0,
    expl: 'Special "septic case" room closures waste surgical capacity without reducing SSI rates! Unless an airborne pathogen (e.g., infectious pulmonary TB) requires calculated ACH air clearance, meticulous standard between-case disinfection of all patient-zone/anesthesia touchpoints and soiled floor areas restores full safety.',
    ev: 'E-22'
  },
  {
    id: 'q186',
    mod: 'm5',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During mattress inspection between patients, an EVS technician notices a 4-cm crack and peeling seam in the vinyl/polyurethane fluid-barrier cover of an ICU bed mattress, with dark staining on the inner foam core. What action is required?',
    opts: [
      'Seal the crack with paper surgical tape and wipe the tape with 1,000 ppm chlorine',
      'Flip the mattress upside down and place two clean cotton drawsheets over the stain',
      'Inject 50 mL of glutaraldehyde into the foam core and return the bed to service immediately',
      'Immediately remove the damaged mattress from clinical service for cover/core replacement or condemnation—porous foam soaked with body fluids cannot be reliably disinfected and acts as a persistent multi-patient reservoir for Acinetobacter, Pseudomonas, VRE, and C. auris when compressed under the next patient\'s weight!'
    ],
    ans: 3,
    expl: 'Numerous ICU outbreaks of carbapenem-resistant Acinetobacter, Pseudomonas, and C. auris traced directly to compromised mattress/stretcher covers where body fluids wicked into porous foam and squeezed out onto subsequent patients through microscopic cracks. Taping damaged covers is strictly prohibited!',
    ev: 'E-22, E-25'
  },
  {
    id: 'q187',
    mod: 'm5',
    tracks: ['all', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An IPC auditor wants to verify that freshly mixed morning batches of 1,000 ppm and 5,000 ppm ward chlorine solutions actually contain the target concentration and are stored properly. Which quality-control tool and storage standard are correct?',
    opts: [
      'Use swimming-pool DPD free-chlorine strips (0–10 ppm range) and store solutions in clear glass jars on sunny windowsills for 5 days',
      'Verify each batch with high-range healthcare chlorine test strips calibrated across 500–5,000+ ppm (because 0–10 ppm pool strips instantly bleach white above ~15–50 ppm and give false-zero readings!), and dispense in clean, opaque, closed non-metallic containers labeled with concentration, preparation date/time, and 24-hour discard time',
      'Smell the open bucket—strong pungent chlorine odor guarantees at least 5,000 ppm free available chlorine',
      'Measure solution pH only, since any liquid above pH 11 contains 5,000 ppm chlorine'
    ],
    ans: 1,
    expl: 'A classic field pitfall is dipping a 0–10 ppm drinking-water/pool DPD strip into 1,000–5,000 ppm hospital bleach: high chlorine oxidizes the chromogen colorless ("bleach-out"), tricking staff into thinking no chlorine is present! Dedicated high-range (e.g., 100–1,000–5,000–10,000 ppm) chemical strips, opaque lidded containers (preventing UV photolysis), and 24-hour replacement ensure potency.',
    ev: 'E-24'
  },
  {
    id: 'q188',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An endoscopy unit uses reusable metal mucosal biopsy forceps passed down the working channel of a flexible gastroscope. Because the gastroscope itself undergoes High-Level Disinfection (HLD) as a semicritical device, a technician proposes soaking the reusable biopsy forceps in the same 0.55% ortho-phthalaldehyde HLD bath instead of sending them to CSSD for steam sterilization. How does Spaulding classification rule on this?',
    opts: [
      'Acceptable—accessories passed through a semicritical endoscope inherit the endoscope\'s semicritical classification',
      'Acceptable if the biopsy forceps are rinsed with tap water and wiped with 70% alcohol afterward',
      'Strictly prohibited—mucosal biopsy forceps, polypectomy snares, and sclerotherapy needles breach intact mucous membranes to enter sterile tissue and blood vessels, making them CRITICAL items that MUST be single-use sterile disposable or ultrasonically cleaned and steam-sterilized between every patient!',
      'Low-level disinfection with quaternary ammonium wipes is sufficient because stomach acid kills bacteria'
    ],
    ans: 2,
    expl: 'CDC and WHO endoscopy guidelines highlight biopsy forceps as a classic Spaulding trap: although the parent flexible scope touches intact mucosa (semicritical), biopsy jaws sever mucosa and enter sterile submucosa/capillaries (critical), plus tightly coiled spring shafts trap blood unless ultrasonically cleaned and steam-sterilized (or replaced with sterile single-use forceps).',
    ev: 'E-26'
  },
  {
    id: 'q189',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During an anesthesia cart audit, the IPC nurse sees clinicians send used metal laryngoscope blades to CSSD for high-level disinfection/sterilization, while leaving the reusable knurled laryngoscope battery handles uncleaned in the drawer for the next intubation. Why is this an unsafe breach?',
    opts: [
      'Laryngoscope handles become heavily contaminated with blood and oral secretions both from the intubator\'s soiled gloves and when the used blade folds closed against the handle barrel; both the semicritical blade (minimum HLD or steam sterilization) AND the handle must be cleaned and disinfected/sterilized per manufacturer IFU between every patient!',
      'Only the light bulb tip contacts saliva, so neither blade nor handle requires reprocessing unless visible blood clots are present',
      'Handles should be soaked overnight in 5% bleach with batteries installed',
      'Wrapping the handle in non-sterile paper tape once a month prevents all cross-contamination'
    ],
    ans: 0,
    expl: 'Outbreaks of Pseudomonas, Serratia, and MRSA in ICUs and NICUs have been traced to uncleaned knurled laryngoscope handles (even when blades were sterilized!) because folding the contaminated blade touches the handle and bloody airway gloves grip it before touching IV hubs.',
    ev: 'E-26'
  },
  {
    id: 'q190',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an outpatient dental clinic, the assistant wipes high-speed air-driven dental handpieces externally with 70% isopropyl alcohol gauze between patients rather than autoclaving them, arguing they only touch teeth in the mouth. Why do CDC and WHO mandate heat sterilization of dental handpieces between every patient?',
    opts: [
      'Alcohol dissolves tungsten-carbide dental burs within 30 seconds',
      'External alcohol wiping is fully compliant as long as the water line is flushed for 2 seconds',
      'Dental handpieces only require cold soaking in 2% glutaraldehyde for 5 minutes',
      'When turbine air/water stops spinning inside the mouth, negative-pressure retraction ("suck-back") aspirates patient blood, saliva, and viral/bacterial bioburden deep into internal air/water channels and bearings that surface wipes and chemical immersion cannot reach—making cleaning, IFU lubrication, and steam sterilization between EVERY patient mandatory!'
    ],
    ans: 3,
    expl: 'In vivo dye and viral-marker studies proved internal turbine contamination occurs routinely during dental drilling and is expelled directly into the next patient\'s open gingival/pulpal wounds unless every handpiece undergoes internal cleaning and validated steam sterilization.',
    ev: 'E-26, E-27'
  },
  {
    id: 'q191',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In a properly engineered three-zone Central Sterile Supply Department (CSSD), how must directional airflow, room differential pressures, and staff workflow be configured across Decontamination, Clean Inspection/Assembly/Packaging, and Sterile Storage?',
    opts: [
      'Positive air pressure in Dirty Decontamination pushing moist warm air into Clean Packaging to speed instrument drying',
      'Strict one-way dirty-to-clean workflow separated by physical walls and pass-through washers/hatches, with NEGATIVE air pressure (exhausted outdoors, >=10 ACH) in Dirty Decontamination and POSITIVE air pressure (filtered air, controlled ~18–24°C and <=60–70% RH) in Clean Packaging and Sterile Storage',
      'Natural open-window cross-breeze blowing from the soiled utility dock across sterile peel-pouch racks',
      'Single open room where one technician scrubs bloody instruments beside cooled sterile implant trays'
    ],
    ans: 1,
    expl: 'Negative pressure in Decontamination contains infectious aerosols generated by sinks, brushes, and ultrasonic tanks so airborne droplets never drift into Clean Packaging or Sterile Storage, while positive pressure in Clean/Sterile zones keeps unfiltered corridor air out and one-way pass-through barriers prevent dirty-to-clean crossover.',
    ev: 'E-27, E-57'
  },
  {
    id: 'q192',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a 4-hour orthopedic procedure, the scrub nurse wipes blood off used stainless-steel rongeurs and clamps using sponges soaked in 0.9% normal saline (NaCl), then submerges the tray in normal saline for transport to CSSD. Why must CSSD and IPC stop this immediately?',
    opts: [
      'Chloride ions in 0.9% normal saline (and bleach) attack the passive chromium-oxide layer of surgical stainless steel, causing rapid microscopic pitting corrosion, rust, and stress-corrosion cracking at box locks; scrub staff must wipe instruments ONLY with sterile water during surgery and keep them moist post-case using a towel moistened with water or an approved enzymatic/neutral humectant spray/gel inside a closed puncture-resistant biohazard container',
      'Normal saline is hypertonic and causes surgical steel to expand by 3 mm inside autoclaves',
      'Instruments should instead be baked dry under hot OR surgical lamps so blood forms a protective crust before transport',
      'Soaking instruments in povidone-iodine surgical paint prevents corrosion during transport'
    ],
    ans: 0,
    expl: 'Two cardinal point-of-use rules in AAMI ST79 / WHO CSSD manuals: (1) NEVER let blood/organic soil dry onto instruments (dried fibrin traps bioburden and resists cleaning), and (2) NEVER expose stainless steel to saline (0.9% NaCl), iodophors, or hypochlorite, which pit metal surfaces into un-sterilizable crevices! Use sterile water on the back table and approved humectant foam/damp water towel for closed transport.',
    ev: 'E-57'
  },
  {
    id: 'q193',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A new CSSD technician fills the manual pre-soak sink with steaming hot water at 65°C and adds multi-enzymatic (protease/lipase/amylase) surgical detergent to soak heavily bloodied laparotomy instruments. What dual failure does 65°C water cause?',
    opts: [
      '65°C water freezes lipids into wax crystals while turning stainless steel magnetic',
      'Protease enzymes become hyperactive at 65°C and dissolve titanium forceps handles',
      'Water above ~45–55°C thermally coagulates ("cooks") blood hemoglobin and fibrin proteins tightly onto metal serrations and lumens AND thermally denatures/inactivates the detergent\'s biological enzymes! Initial blood rinse must use cool/lukewarm water (<40–45°C), followed by enzymatic soaking strictly within the manufacturer\'s validated warm range (typically 35–45°C)',
      'Hot water converts neutral enzymatic detergent into 2% glutaraldehyde vapor'
    ],
    ans: 2,
    expl: 'Blood proteins denature and bake onto steel above ~45–50°C (just like cooking egg white), and enzymatic detergents contain fragile protein catalysts inactivated above ~55–60°C. Always pre-rinse gross blood in cool tap/utility water first, then immerse in temperature-monitored enzymatic solution at exact IFU dilution.',
    ev: 'E-57'
  },
  {
    id: 'q194',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When manually brushing serrated hemostats and cannulated suction tips in the CSSD decontamination sink, which technique and brush material are required?',
    opts: [
      'Hold instruments at eye level in open air while scrubbing vigorously with a stiff stainless-steel wire brush to scour baked blood',
      'Blow compressed air through bloody uncleaned lumens at the open sink before immersing in detergent',
      'Use household abrasive scouring powder and reusable natural-bristle wooden toothbrushes',
      'Keep the instrument AND brush completely submerged BELOW the surface of the detergent water while brushing away from the body using properly sized, soft medical-grade nylon/polymer channel and surface brushes (cleaned/disinfected daily or single-use), Wearing fluid-resistant gown, utility gloves, mask, and full face shield/goggles'
    ],
    ans: 3,
    expl: 'Brushing above the waterline flings bloodborne/bacterial micro-droplets meters across the decontamination room! Keeping instruments submerged suppresses aerosols, while nylon brushes remove biofilm without scratching the protective passive chromium-oxide layer (metal wire brushes gouge steel and seed rust!).',
    ev: 'E-57'
  },
  {
    id: 'q195',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Every morning after draining, cleaning, and refilling the CSSD ultrasonic cleaner tank with fresh water and ultrasonic detergent, why MUST the technician run the ultrasonic unit EMPTY with the lid closed for 5–10 minutes ("degassing") before placing instruments inside?',
    opts: [
      'To boil the water up to 100°C before delicate microsurgical instruments enter',
      'Freshly drawn tap/RO water contains dissolved atmospheric gases (O2, N2, CO2) that absorb acoustic energy and cushion cavitation; degassing drives off dissolved gas bubbles so ultrasonic sound waves generate high-energy imploding vacuum micro-bubbles ("cavitation") capable of dislodging soil from open box locks and crevices',
      'To sterilize the stainless-steel ultrasonic lid with ozone gas',
      'To magnetize the piezoelectric transducers so hinged clamps snap shut automatically'
    ],
    ans: 1,
    expl: 'Ultrasonic cleaning works by millions of microscopic vacuum bubbles collapsing ("imploding") on instrument surfaces. Dissolved air in fresh water acts like shock absorbers that ruin implosion force until a 5–10 minute empty degassing cycle expels those gases! Instruments must also be placed with ratchets/box locks OPEN and never overloaded.',
    ev: 'E-57'
  },
  {
    id: 'q196',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How do CSSD quality leads perform a periodic functional check ("foil test") to verify that all piezoelectric transducers in an ultrasonic cleaner are delivering uniform cavitation across the bath?',
    opts: [
      'After degassing an empty bath at operating temperature, suspend strips or a grid of standard household aluminum foil vertically in the tank for the validated test interval (e.g., 1–3 minutes) without touching the bottom; uniform tiny pebbling/pinhole perforations across all zones confirm active cavitation, whereas smooth unpitted patches reveal dead transducers or cold spots',
      'Wrap surgical scissors tightly in 4 layers of aluminum foil during routine patient decontamination cycles',
      'Drop a mercury glass thermometer onto the bottom plate of the running ultrasonic bath',
      'Measure whether the ultrasonic bath turns Type 1 autoclave tape black within 5 minutes'
    ],
    ans: 0,
    expl: 'The aluminum foil erosion test (or commercial sonic cavitation vial indicator) provides a direct visual map of acoustic cavitation energy across top, middle, and bottom zones of the ultrasonic tank, immediately exposing failed transducers before inadequately cleaned hinged instruments reach sterilization.',
    ev: 'E-57'
  },
  {
    id: 'q197',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'What loading rules and thermal-disinfection milestone govern an automated surgical washer-disinfector bridging the Dirty and Clean CSSD zones?',
    opts: [
      'Keep multi-part orthopedic reamers fully assembled with ratchets locked tightly, stack kidney basins nested together upright, and rinse at 25°C',
      'Overstack 3 wire baskets per rack level even if the rotating spray arm clicks against tall forceps',
      'Place flexible fiberoptic gastroscopes into the 93°C surgical instrument thermal cycle to save AER time',
      'Disassemble all multi-component instruments, open hinged ratchets/stopcocks, connect cannulated lumens to dedicated irrigation ports, verify free rotation of all spray arms without shadowing, and confirm completion of the final purified-water thermal disinfection phase (e.g., 90°C for 1–5 min achieving validated A0 >= 600–3,000) before unloading on the Clean side'
    ],
    ans: 3,
    expl: 'Impingement spray arms cannot clean shadowed surfaces inside nested bowls, closed box locks, or un-irrigated lumens, and mineral-free (RO/DI) final rinse water heated to ~90°C achieves validated A0 thermal lethality—rendering instruments safe for ungloved/clean-hand inspection and assembly in the Clean Zone without mineral spotting.',
    ev: 'E-57'
  },
  {
    id: 'q198',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In the Clean Assembly & Packaging zone, a technician finds stiff box locks on Mayo-Hegar needle holders and wants to lubricate them before wrapping for steam sterilization. Which lubricant and hinge position are mandatory?',
    opts: [
      'Dab sterile surgical petroleum jelly (Vaseline) or mineral oil into the joint and lock the ratchet on the third tooth',
      'Spray industrial silicone lubricant into the hinge and clamp the jaws tightly closed inside rubber tip guards',
      'Apply ONLY a surgical-grade, water-soluble, steam-permeable emulsion lubricant ("instrument milk") per IFU—NEVER petroleum/mineral/silicone oils, which coat microbes in a hydrophobic film impenetrable to steam!—and secure instruments with ratchets UNLOCKED/OPEN on stringers so steam contacts the inner joint and thermal expansion does not crack the box lock',
      'Dip stiff hinges in 0.9% normal saline right before sealing the peel pouch'
    ],
    ans: 2,
    expl: 'Oils, grease, and Vaseline create an anhydrous barrier turning wet steam sterilization into ineffective low-temperature dry heat inside the film! Keeping box locks open/unlocked on stringers lets saturated steam reach inside the joint and prevents hairline metal fractures during 134°C thermal expansion.',
    ev: 'E-27, E-57'
  },
  {
    id: 'q199',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does saturated steam at 132–134°C kill bacterial spores in 3–4 minutes whereas dry hot air or superheated steam at the same temperature fails catastrophically, and why are trapped air pockets or non-condensable gases (NCGs) in the steam supply so dangerous?',
    opts: [
      'Steam carries dissolved chlorine ions from city water that chemically bleach spore DNA',
      'Rapid spore coagulation depends on massive latent heat of vaporization + moisture transferred instantly when 97–100% dry saturated steam condenses into micro-films of water on cooler instrument surfaces; trapped air pockets or >3.5% NCGs form insulating gas blankets that block steam contact and prevent condensation even while the wall thermometer still reads 134°C!',
      'Dry air at 134°C sterilizes wrapped surgical trays even faster (in 30 seconds) than saturated steam',
      'Air pockets increase chamber pressure and accelerate Geobacillus spore lysis'
    ],
    ans: 1,
    expl: 'When 1 g of saturated steam condenses onto a cooler instrument, it releases ~515–540 calories of latent heat plus direct moisture that hydrolyzes and coagulates spore proteins! Superheated steam (>100% dry) fails to condense, and residual air/NCGs create cool, dry, unsterilized pockets deep inside packs and lumens.',
    ev: 'E-27'
  },
  {
    id: 'q200',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A CSSD department replaces an aging gravity-displacement autoclave (121°C for 30 min / 132°C for 15 min) with a dynamic-air-removal prevacuum sterilizer (132°C for 4 min / 134°C for 3–4 min). Why is dynamic air removal essential for modern laparoscopic, orthopedic, and complex lumened surgical sets?',
    opts: [
      'Gravity autoclaves rely solely on incoming top steam passively pushing heavier cool air downward out the bottom drain—a slow process easily defeated by blind-ended/narrow lumens and dense wrapped sets; prevacuum sterilizers actively pull sequential vacuum/steam conditioning pulses to evacuate trapped air from deep lumens and porous packs before the 3–4 minute sterilization plateau',
      'Gravity autoclaves operate below 60°C and cannot melt Type 1 chemical indicator ink',
      'Prevacuum autoclaves eliminate the need for prior cleaning or drying cycles',
      'Gravity cycles are safe for heat-labile flexible fiberoptic colonoscopes whereas prevacuum cycles melt them'
    ],
    ans: 0,
    expl: 'Passive gravity air displacement works only when air has an unobstructed downward escape path; complex cannulated orthopedic drills, trocars, and dense porous trays trap air pockets in gravity cycles unless explicitly validated at extended exposure times, making dynamic-air-removal prevacuum standard in surgical CSSDs.',
    ev: 'E-27'
  },
  {
    id: 'q201',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which chamber loading configuration on a steam sterilizer carriage promotes complete air removal, free condensate drainage, and dry sterile packs?',
    opts: [
      'Stack paper-plastic peel pouches flat in tight horizontal piles of 15 pouches and place solid metal kidney basins upright on the bottom shelf to catch dripping water',
      'Tuck sealed paper-plastic peel pouches inside heavy wrapped orthopedic metal containers to keep small screws organized',
      'Place rigid perforated containers flat on shelves (heavy metal sets on lower shelves so condensate never drips onto porous packs below!), stand paper-plastic peel pouches ON EDGE in slotted wire racks facing the same direction (paper-to-plastic), and tilt solid basins/bowls on edge with non-linting absorbent separators so air and condensate drain downward freely',
      'Pack linen surgical gowns tightly until zero finger space remains between packs and touching the hot chamber walls'
    ],
    ans: 2,
    expl: 'Correct carriage loading prevents trapped air pools and wet packs: upright basins collect pools of water like cups (blocking steam!), flat-stacked peel pouches trap air/moisture, pouches placed inside wrapped trays aren\'t validated for steam penetration unless specifically cleared, and packs touching chamber walls scorch or wick condensate.',
    ev: 'E-27, E-29'
  },
  {
    id: 'q202',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At 06:30 before processing the day\'s surgical trays, a CSSD technician runs a daily Bowie-Dick (ISO 11140-1 Type 2) test pack at 134°C for 3.5 minutes. How MUST the chamber be loaded for this test, and what does a pale/yellow unconverted ring in the geometric center of the indicator sheet signify?',
    opts: [
      'Run the Bowie-Dick pack buried inside a full cart of orthopedic implants; a pale center proves Geobacillus spores are dead',
      'Tape the Bowie-Dick sheet onto the outside of the autoclave door; a pale center means the room humidity is below 30%',
      'Run once per month in a hot-air oven at 160°C for 2 hours',
      'Place the Bowie-Dick test pack ALONE in an otherwise completely EMPTY preheated dynamic-air-removal (prevacuum) chamber horizontally on the bottom rack directly over the chamber drain; an incomplete/pale central color change reveals a residual trapped air bubble caused by vacuum pump failure, door gasket/piping air leak, or non-condensable gases in the steam supply—requiring immediate sterilizer lockout!'
    ],
    ans: 3,
    expl: 'As residual air is driven inward by incoming steam during a faulty prevacuum cycle, it concentrates into an insulating bubble at the geometric center of the porous Bowie-Dick challenge pack, preventing steam contact and leaving a classic central unconverted bullseye! Never use that autoclave until engineering fixes the leak/vacuum/steam supply.',
    ev: 'E-27'
  },
  {
    id: 'q203',
    mod: 'm6',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient minor-surgery clinic operates a small tabletop gravity-displacement steam autoclave (no vacuum pump). A visiting inspector asks to see their daily Bowie-Dick air-removal test logs. What is the technically accurate response?',
    opts: [
      'Run two Bowie-Dick packs simultaneously at 121°C for 60 minutes in the gravity unit every morning',
      'Bowie-Dick (Type 2) tests are specifically engineered ONLY to evaluate mechanical air-removal and rapid steam penetration in dynamic-air-removal (prevacuum / steam-flush pressure-pulse) sterilizers; they are NOT applicable to passive gravity-displacement autoclaves, which are instead monitored via physical cycle parameters, internal/external CIs, and routine Geobacillus stearothermophilus BIs!',
      'Soak the Bowie-Dick pack in distilled water first so it works inside a gravity autoclave',
      'Gravity autoclaves do not require any biological or chemical indicators at all'
    ],
    ans: 1,
    expl: 'CDC and AAMI ST79 explicitly note that Bowie-Dick testing applies solely to dynamic-air-removal (prevacuum/SFPP) sterilizers; running a Bowie-Dick 3.5-minute test inside a passive gravity-displacement autoclave is invalid because gravity chambers require 15–30 minutes for downward air displacement.',
    ev: 'E-27'
  },
  {
    id: 'q204',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In the operating room, a scrub nurse opens a sterile-wrapped laparotomy tray: the external autoclave indicator tape (ISO 11140-1 Type 1) displays crisp dark black diagonal stripes, but the internal Type 5 Integrating Chemical Indicator strip placed inside the geometric center of the tray stopped 3 mm short of the "ACCEPT" window. What must the scrub team do?',
    opts: [
      'Immediately declare the entire tray UNSTERILE and contaminated, remove it from the sterile field, change sterile gloves/drapes if contacted, obtain a fresh verified tray, and report the load lot number to CSSD—Type 1 external tape ONLY proves the outside of the pack saw heat/steam (distinguishing processed from unprocessed boxes), whereas internal Type 5 integrating failure proves lethal time-temperature-saturated-steam conditions failed to penetrate inside the tray!',
      'Proceed with surgery because black external Type 1 stripes guarantee 10^-6 sterility assurance inside the pack',
      'Use the top layer of instruments and avoid only the instruments touching the failed Type 5 strip',
      'Wait 5 minutes on the back table to see if room air finishes moving the dark bar into the Accept window'
    ],
    ans: 0,
    expl: 'ISO 11140-1 Type 1 process indicators react within seconds to minimal external heat/steam just to prevent mix-ups between unautoclaved and autoclaved packs! Internal Type 5 Integrating Indicators integrate all three critical steam variables (time, temperature, moisture) correlated to BI lethality—any internal CI failure invalidates the tray immediately.',
    ev: 'E-27, E-29'
  },
  {
    id: 'q205',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a CSSD supply audit, the IPC lead discovers a box of Biological Indicator (BI) spore strips labeled Bacillus atrophaeus (formerly B. subtilis var. niger) sitting beside the high-temperature prevacuum steam sterilizers. Why is this a critical error?',
    opts: [
      'Bacillus atrophaeus is a Biosafety Level 4 hemorrhagic-fever pathogen banned in hospitals',
      'Steam sterilizers require live Mycobacterium tuberculosis cultures inside glass ampoules',
      'Bacillus atrophaeus is the reference spore for ETHYLENE OXIDE (EtO) and DRY HEAT sterilization—it is far less resistant to moist steam heat than Geobacillus stearothermophilus! Steam sterilizers MUST exclusively use Geobacillus stearothermophilus (>=10^5 spores, incubated at 55–60°C) to challenge moist-heat lethality accurately',
      'Both organisms die identically at 45°C in tap water'
    ],
    ans: 2,
    expl: 'Matching the most resistant non-pathogenic reference spore to the sterilization modality is foundational: Geobacillus stearothermophilus challenges Steam, Vaporized H2O2, and Peracetic Acid, whereas Bacillus atrophaeus challenges Ethylene Oxide (EtO) and Dry Heat! Using B. atrophaeus in steam can falsely pass an under-performing steam cycle.',
    ev: 'E-27'
  },
  {
    id: 'q206',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Where inside a loaded steam sterilizer chamber must the Biological Indicator Process Challenge Device (PCD) be positioned, and why must an UNPROCESSED control BI vial from the exact same lot number be incubated concurrently?',
    opts: [
      'Tape the BI PCD high on the rear ceiling near the steam inlet port and discard all unautoclaved vials',
      'Place the BI PCD inside a sealed watertight glass jar filled with mineral oil in the center of the cart',
      'Clip the BI vial outside the autoclave door handle during the cycle',
      'Position the BI PCD flat on the lowest shelf at the front directly over the chamber drain (the coolest, most difficult zone for air evacuation and steam penetration), and incubate an unprocessed positive-control BI vial from the SAME lot number in the same 55–60°C incubator to verify that the spores were viable and the incubator/reader functioned properly (Test = Negative, Control = Positive!)'
    ],
    ans: 3,
    expl: 'The chamber drain at the bottom front is the "cold spot" where air exits last; passing there proves lethality throughout the chamber. If a test BI reads negative WITHOUT a positive control from the same lot turning positive, dead spores (storage heat damage) or a broken incubator could be masking sterilization failure!',
    ev: 'E-27'
  },
  {
    id: 'q207',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An orthopedic surgeon asks CSSD to release a freshly autoclaved tray of titanium locking plates and bone screws immediately after cooling because the Type 1 external tape and internal Type 4 indicator changed color, even though the load\'s Geobacillus stearothermophilus Biological Indicator readout will take another 25 minutes in the rapid fluorescence incubator. What is the mandatory rule for implants?',
    opts: [
      'Release all implants immediately upon cycle completion whenever the paper printout shows 134°C',
      'Hold the load in strict quarantine—EVERY sterilization load containing any implantable device MUST include a Biological Indicator + Type 5 integrating CI inside a PCD and MUST NOT be released until the BI readout is confirmed and documented NEGATIVE (preventing catastrophic prosthetic-joint infections and surgical explantation re-operations!)',
      'Implants only require a BI test on Monday mornings, not in mid-week loads',
      'Wipe the hot titanium screws with 2% chlorhexidine instead of waiting for the BI readout'
    ],
    ans: 1,
    expl: 'Even tiny inocula (<100 CFU) on foreign-body implants cause devastating biofilm infections! CDC and AAMI ST79 mandate BI monitoring of EVERY implant load and strict physical quarantine until negative BI readout (made fast and practical in 20–60 minutes by modern rapid-read enzymatic fluorescence BIs).',
    ev: 'E-27'
  },
  {
    id: 'q208',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an extreme, unscheduled life-or-limb trauma emergency (e.g., ruptured vascular graft / unstable open spine fracture on the OR table with the patient anesthetized and bleeding), no pre-quarantined backup implant exists and waiting for BI incubation would endanger the patient\'s life. Under what strict conditions may an emergency premature implant release occur?',
    opts: [
      'ONLY if physical cycle parameters passed AND a Type 5 Integrating Chemical Indicator inside the implant load PCD reached the "Accept" endpoint, accompanied by a documented Emergency Implant Release Exception form signed by the operating surgeon/OR lead stating the clinical emergency, traceability logging to the patient\'s chart, IPC review, and full completion/documentation of the BI incubation afterward!',
      'Any scheduled elective total knee arthroplasty running 15 minutes behind schedule qualifies for premature unquarantined implant release',
      'Skip both the Type 5 CI and BI altogether during night shifts and sign nothing',
      'Submerge the non-sterile implant in boiling saline for 2 minutes in the OR scrub sink instead'
    ],
    ans: 0,
    expl: 'Premature release is restricted strictly to documented, unforeseen clinical emergencies—NEVER scheduling convenience or inadequate inventory! Passing physical printouts + a Type 5 Integrating CI PCD provides the highest immediate assurance while the BI finishes incubating, with full patient traceability and root-cause IPC review.',
    ev: 'E-27'
  },
  {
    id: 'q209',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Autoclave #2\'s Wednesday afternoon Geobacillus stearothermophilus BI test vial turns POSITIVE (yellow growth + positive fluorescence; unprocessed control also positive), and review reveals no obvious operator loading mistake. What immediate recall and return-to-service actions are mandatory?',
    opts: [
      'Run one more BI vial right away; if that second vial is negative, ignore the first positive BI as a "false lab glitch" and keep using Autoclave #2',
      'Recall only loads from Wednesday afternoon and leave Tuesday\'s loads on OR shelves untouched',
      'Immediately lock Autoclave #2 OUT OF SERVICE, issue an urgent written RECALL impounding and reprocessing ALL unused items sterilized in Autoclave #2 back to the last documented negative BI, notify IPC and surgeons/clinicians if any items from suspect loads were already used on patients (for clinical SSI surveillance), perform biomedical repair/root-cause analysis, and pass 3 consecutive negative BI PCD test runs (plus Bowie-Dick tests if prevacuum) before returning Autoclave #2 to clinical service!',
      'Wipe the exterior of recalled sterile packs with 70% alcohol and return them to Sterile Storage'
    ],
    ans: 2,
    expl: 'Every positive steam BI (other than proved non-Geobacillus lab contamination on Gram stain/subculture) must be treated as a true sterilization failure! All loads since the last negative BI are suspect and must be recalled immediately, patient exposures tracked by IPC, and 3 consecutive post-repair negative BI/Bowie-Dick qualifications completed.',
    ev: 'E-27'
  },
  {
    id: 'q210',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Before unloading a completed prevacuum steam cycle programmed for 134°C for 4 minutes, the CSSD technician inspects the physical sterilizer printout/digital chart and sees the sterilization plateau reached only 130.5°C for 2 minutes 40 seconds before venting, although the external tape turned dark. What is the required action?',
    opts: [
      'Release the load if the morning Bowie-Dick test passed at 06:30',
      'Open one small pouch to check the internal Type 4 strip; if dark, release the rest of the cart',
      'Extend drying in a warming cabinet at 50°C for 30 minutes and send the trays to the OR',
      'Do NOT release the load—quarantine/repack and reprocess every item in a validated sterilizer and place the malfunctioning autoclave out of service for engineering inspection! Physical cycle verification (time, temperature, pressure) is the very first release gate on EVERY load, and failed physical parameters immediately invalidate sterility regardless of tape color'
    ],
    ans: 3,
    expl: 'Parametric verification (confirming and signing the time, minimum sterilization plateau temperature, and pressure printout for EVERY cycle before opening/unloading) catches mechanical drops instantaneously that Type 1–4 CIs may miss.',
    ev: 'E-27'
  },
  {
    id: 'q211',
    mod: 'm6',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An OR circulating nurse opens a cooled wrapped heavy orthopedic surgical set and sees visible beads of water pooled on the inner wrapper and metal retractors ("wet pack"). The surgeon says, "That\'s just sterile condensed steam—use it anyway!" What is the correct IPC rule and underlying mechanism?',
    opts: [
      'Blot the droplets with a sterile laparotomy sponge and proceed with joint replacement',
      'REJECT the entire set as CONTAMINATED—moisture inside or outside a sterilized package after cooling creates continuous liquid capillary pathways ("strikethrough wicking") that draw non-sterile environmental bacteria through porous wraps/filters or container seals onto instruments! Every wet pack must be completely disassembled, re-wrapped in fresh barrier material, and re-sterilized while CSSD investigates root causes (>11 kg/25 lb overweight metal mass, clogged chamber drain strainer, wet boiler steam, or premature unloading onto cold surfaces)',
      'Place the opened wet tray under hot OR lights for 10 minutes until droplets evaporate',
      'Only reject a wet pack if the water droplets smell foul or look brown'
    ],
    ans: 1,
    expl: 'Wet packs are NEVER acceptable for patient use! Once moisture bridges or pools inside sterile barrier packaging during post-cycle cooling/handling, microorganisms wick rapidly across filter/wrap fibers ("strikethrough"), destroying the Sterility Assurance Level (SAL 10^-6). Keeping total instrument set weight <=11 kg (25 lb), using absorbent tray liners, cleaning drain strainers, and proper cooling prevent wet packs.',
    ev: 'E-27, E-29'
  },
  {
    id: 'q212',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Immediately after a steam sterilizer completes its drying phase, how must hot sterilized packs and rigid containers be cooled before handling or shelving in Sterile Storage?',
    opts: [
      'Leave packs undisturbed on the open wire sterilizer carriage in a low-traffic, draft-free clean area (NEVER directly beneath cold air-conditioning diffusers!) for at least 30–60 minutes until visibly cool to ambient room temperature (~24°C), without touching warm packs with bare hands or setting hot packs onto cold solid metal countertops!',
      'Immediately transfer piping-hot packs onto solid stainless-steel sorting tables and stack them 4 high to press out residual steam',
      'Place hot wrapped trays directly in front of a high-velocity portable floor fan blowing from the hallway',
      'Slide hot peel pouches straight into sealed airtight Ziploc plastic dust bags while still at 80°C'
    ],
    ans: 0,
    expl: 'Warm freshly sterilized packs contain residual water vapor: touching them with cooler unsterile hands wicks skin flora inward, setting a hot pack onto a cold solid metal table instantly condenses internal vapor into a wet bottom ("condensation strikethrough"), and blasting cold AC air onto hot wraps triggers rapid internal droplet formation!',
    ev: 'E-27, E-29'
  },
  {
    id: 'q213',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During neurosurgery, the sole specialized Kerrison rongeur accidentally falls onto the OR floor with no sterile duplicate in the hospital. If Immediate-Use Steam Sterilization (IUSS, formerly "flash sterilization") must be invoked, which mandatory safeguards apply?',
    opts: [
      'Rinse the rongeur for 5 seconds under saline at the scrub sink, run unwrapped for 3 minutes, and carry it bare on open sterile tongs down the OR corridor',
      'IUSS may be used routinely every day whenever surgeons schedule back-to-back cataract or arthroscopy cases faster than CSSD turnover',
      'Perform complete manual decontamination (enzymatic cleaning, brushing, rinsing, inspection) first, sterilize inside a dedicated closed rigid IUSS containment device validated for aseptic point-of-use transfer (NEVER carried uncovered!), verify physical parameters + internal Type 5 Integrating CI (plus BI per policy), allow safe cooling to prevent patient tissue burns, use immediately (never store on shelves!), and log the event for IPC root-cause review of instrument inventory!',
      'IUSS is the preferred primary method for sterilizing orthopedic total hip implants and mesh'
    ],
    ans: 2,
    expl: 'Multi-society IUSS guidelines (AORN, APIC, AAMI, CDC) strictly forbid IUSS for implants, scheduling convenience, or bypassing full cleaning! Closed validated IUSS rigid containers eliminate airborne/contact re-contamination during transfer from autoclave to sterile field and require full physical/CI/BI traceability.',
    ev: 'E-27'
  },
  {
    id: 'q214',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Beyond elevated surgical site infection (SSI) rates from skipped cleaning or open-tray recontamination, what direct acute non-infectious injury has repeatedly occurred in operating rooms from improperly managed Immediate-Use Steam Sterilization (IUSS)?',
    opts: [
      'Latex allergy anaphylaxis triggered by steam condensate',
      'Hypothermia when 134°C metal touches surgical drapes',
      'Permanent magnetization of cardiac pacemakers',
      'Severe full-thickness patient thermal burns (corneal, mucosal, skin, or visceral burns) caused when newly "flashed" metal instruments—retaining extreme thermal mass well above 60–90°C despite feeling briefly tolerable through double surgical gloves—were applied directly to patient tissue without validated cooling!'
    ],
    ans: 3,
    expl: 'Dense stainless-steel retractors, specula, and phaco handpieces retain intense heat after 132–134°C IUSS cycles and have caused devastating full-thickness third-degree patient burns when rushed onto tissue without proper cooling or temperature verification!',
    ev: 'E-27'
  },
  {
    id: 'q215',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At 07:15 for an 08:00 spinal fusion, a medical-device sales representative arrives at the OR desk carrying three heavy blue-wrapped "loaner" instrument trays in the trunk of his car from an outside hospital, claiming they were already sterilized yesterday and can go straight onto the sterile back table. What MUST hospital policy dictate?',
    opts: [
      'Accept the external hospital\'s blue wrap onto the sterile field as long as the Type 1 tape has dark stripes',
      'Strictly refuse direct OR entry of externally wrapped vendor trays! All loaner surgical sets must be delivered to CSSD in advance (typically >=24–48 hours pre-op) with manufacturer IFUs to be unwrapped, completely disassembled, decontaminated (cleaned/washed), inspected, weighed (<=11 kg/25 lb per tray), repackaged, steam-sterilized in-house, and BI-quarantined if containing implants!',
      'Run the still-wrapped vendor trays through a 3-minute IUSS cycle without opening or cleaning them',
      'Wipe the blue outer wrap with 1,000 ppm chlorine and place the trays onto the Mayo stand'
    ],
    ans: 1,
    expl: 'Your hospital has zero verification of prior cleaning quality, water purity, BI results, or trunk transport temperature/humidity/crush damage ("strikethrough/pinholes") on outside loaner wraps—and studies repeatedly find dried blood and bone cement hidden inside "clean" loaner cannulas! Mandatory in-house full CSSD decontamination + sterilization + BI implant quarantine is non-negotiable.',
    ev: 'E-26, E-27'
  },
  {
    id: 'q216',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An ophthalmology center investigates an outbreak of sterile postoperative fibrinous anterior-chamber inflammation—Toxic Anterior Segment Syndrome (TASS)—within 24 hours after cataract surgery; intraocular cultures are negative. Which CSSD reprocessing error classically triggers TASS?',
    opts: [
      'Residual heat-stable Gram-negative bacterial endotoxin (lipopolysaccharide from contaminated ultrasonic baths or stagnant autoclave reservoir water), dried viscoelastic gel, or residual enzymatic detergent/preservatives trapped inside narrow ophthalmic irrigation-aspiration cannulas—which survive 134°C steam sterilization as sterile inflammatory toxins if lumens are not flushed immediately post-case with copious sterile/DI water and cleaned strictly per ophthalmic IFU!',
      'Using single-use sterile disposable cannulas on every cataract patient',
      'Quarantining intraocular lenses until biological indicators turn negative',
      'Wearing lint-free synthetic surgical gowns in the eye theater'
    ],
    ans: 0,
    expl: 'Steam sterilization kills live Gram-negative bacteria in ultrasonic/rinse water, but their heat-stable cell-wall endotoxins (LPS) AND residual proteolytic enzymes or dried ophthalmic viscosurgical devices (OVDs) survive 134°C intact—causing blinding non-infectious TASS when injected into the anterior chamber! Ophthalmic instruments require dedicated endotoxin-free sterile/DI lumen flushing and strict IFU adherence.',
    ev: 'E-27, E-57'
  },
  {
    id: 'q217',
    mod: 'm6',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Before assembling a surgical instrument set inside an anodized aluminum rigid sterilization container system, which pre-packaging mechanical checks must the CSSD technician complete on EVERY cycle?',
    opts: [
      'Coat the silicone lid gasket thickly with petroleum jelly so the lid slides easily',
      'Leave yesterday\'s single-use paper microbial filter in the lid if it still looks dry and white',
      'Drill extra 5-mm holes in the container lid if sets weigh 18 kg',
      'Inspect container box and lid for dents/warping, check the perimeter gasket for cracks, brittleness, or gaps, verify filter retention plates seat tightly while installing fresh single-use filters (or inspecting validated reusable PTFE filters within IFU cycle life), confirm latch/tamper-evident lock integrity, and ensure total container + contents weight stays <=11 kg (25 lb)'
    ],
    ans: 3,
    expl: 'A warped rim, nicked gasket, loose filter retention ring, or reused single-use paper filter breaches the rigid container\'s microbial barrier after removal from the autoclave, allowing unsterile room air to bypass the filter directly onto surgical instruments!',
    ev: 'E-27, E-29'
  },
  {
    id: 'q218',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In primary-care and dental clinics using self-contained benchtop steam autoclaves with internal water reservoirs, why must the reservoir be filled exclusively with distilled or deionized water and drained/cleaned regularly rather than continuously topping off recycled tap water?',
    opts: [
      'Tap water boils at 180°C and melts stainless-steel forceps',
      'Distilled water eliminates the need to brush blood off extraction forceps before autoclaving',
      'Tap water deposits calcium/magnesium scale and chloride ions (clogging solenoids, coating heating elements, and pitting steel), while continuously recycling/topping off stagnant reservoir water concentrates heat-stable bacterial biofilms, endotoxins, and organic debris that get nebulized onto "sterile" instruments!',
      'Adding 5% household bleach to the autoclave water reservoir prevents scale buildup'
    ],
    ans: 2,
    expl: 'Benchtop reservoir autoclaves that recycle condensed water or get topped off with tap water accumulate heavy Gram-negative/nontuberculous mycobacterial biofilms (delivering concentrated endotoxins onto instruments) and mineral scale that causes premature solenoid failure and cold spots.',
    ev: 'E-27'
  },
  {
    id: 'q219',
    mod: 'm6',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do routine hospital prevacuum steam cycles (134°C for 3–4 minutes) require special modification or instrument quarantine/incineration when neurosurgical instruments contact brain, dura mater, or posterior-eye tissue of a patient with suspected or confirmed Creutzfeldt-Jakob Disease (CJD)?',
    opts: [
      'CJD prions multiply rapidly inside 134°C steam chambers and spread through hospital ventilation ducts',
      'Infectious prions (PrPSc) lack nucleic acids and possess extreme beta-sheet resistance to standard 3–4 minute steam, aldehydes, EtO, and UV; WHO/CDC CJD protocols mandate single-use disposable instruments (incinerated after use) whenever feasible, or strict moist-quarantine + specialized extended prion inactivation (e.g., prevacuum steam at 134°C for 18 minutes, or 1N NaOH / 20,000 ppm NaOCl immersion combined with autoclaving per WHO tables) BEFORE entering general CSSD streams!',
      'Soaking CJD brain instruments in 2% glutaraldehyde for 20 minutes completely destroys prion infectivity',
      'Standard 70% isopropyl alcohol wipes inactivate CJD prions in 60 seconds'
    ],
    ans: 1,
    expl: 'Iatrogenic CJD transmission via neurosurgical instruments occurred historically because standard 3-minute steam cycles leave residual prion infectivity—and aldehydes (glutaraldehyde/formaldehyde) or drying FIX prion proteins onto steel, making them nearly indestructible! Single-use incineration or WHO-validated extended 134°C 18-minute / NaOH-NaOCl + steam protocols are essential.',
    ev: 'E-26, E-27'
  },
  {
    id: 'q220',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How is High-Level Disinfection (HLD) microbiologically defined in CDC and WHO reprocessing standards, and why is Mycobacterium resistance central to HLD benchmarking?',
    opts: [
      'HLD eliminates ALL viable microorganisms—including vegetative bacteria, lipid and non-lipid viruses, fungi, and resistant Mycobacteria (M. tuberculosis and nontuberculous mycobacteria)—EXCEPT high numbers of bacterial endospores; mycobacteria possess waxy mycolic-acid cell walls making them the hardest vegetative organisms to kill, so passing tuberculocidal/mycobactericidal testing validates broad spectrum short of full sporicidal sterilization',
      'HLD kills 100% of bacterial spores in 2 minutes while sparing enveloped viruses like HIV and HBV',
      'HLD achieves a 10^-6 Sterility Assurance Level identical to prevacuum steam autoclaving, making HLD acceptable for orthopedic joint implants',
      'HLD kills only Gram-positive cocci on intact skin surfaces'
    ],
    ans: 0,
    expl: 'In the microbial resistance pyramid, only prions and bacterial endospores (Bacillus, Clostridioides) exceed waxy-walled Mycobacteria (and certain coccidia/cryptosporidia)! Thus, standard HLD exposure times (8–45 min) reliably destroy all vegetative bacteria, mycobacteria, fungi, and viruses on semicritical mucous-membrane devices, though high spore loads survive unless extended hours-long liquid sterilant cycles are used.',
    ev: 'E-26, E-28'
  },
  {
    id: 'q221',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An endoscopy suite uses >=2.0–2.4% alkaline glutaraldehyde for manual High-Level Disinfection. Why must the technician add the powdered/liquid activator vial before first use, and why does activated glutaraldehyde expire after 14 or 28 days even if zero scopes are soaked in it?',
    opts: [
      'The activator turns glutaraldehyde into sodium hypochlorite, which evaporates in 14 days',
      'Unactivated glutaraldehyde boils at 20°C unless salt is added',
      'Aqueous glutaraldehyde is naturally acidic and non-sporicidal/slowly biocidal during storage; adding alkaline buffer raises pH to 7.5–8.5 ("activation") to expose reactive dialdehyde groups for 20–45 minute HLD at >=20°C, but once alkalinized, glutaraldehyde monomers steadily self-polymerize in solution—causing active dialdehyde concentration to drop irreversibly over 14–28 days even in an unused covered bin!',
      'Activated glutaraldehyde lasts indefinitely for 2 years as long as the bucket stays clear yellow'
    ],
    ans: 2,
    expl: 'Alkaline activation triggers a ticking chemical clock: free glutaraldehyde monomers cross-link with one another (aldol condensation polymerization), steadily depleting biocidal dialdehyde sites over 14 days (or 28 days for surfactant-stabilized formulations)—requiring both strict max-reuse-date discard AND pre-cycle MEC strip testing (>=1.5% active)!',
    ev: 'E-28'
  },
  {
    id: 'q222',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Two reprocessing nurses develop tearing conjunctivitis, nasal mucosal bleeding, contact dermatitis, and new-onset occupational asthma after soaking instruments in open trays of 2.4% glutaraldehyde inside an unventilated storage closet. Which engineering and PPE controls are mandatory for glutaraldehyde HLD?',
    opts: [
      'Wear surgical paper masks (which absorb aldehyde vapor) and thin powdered latex exam gloves in any closed closet',
      'Heat the open glutaraldehyde bath to 45°C on a hotplate to finish cycles faster',
      'Spray ammonia mist into the room air every hour to neutralize aldehyde fumes',
      'Keep HLD immersion basins tightly lidded at all times except during insertion/removal, perform HLD ONLY inside a ducted local-exhaust fume hood or negative-pressure room with >=10 air changes per hour (keeping ambient vapor below the strict 0.05 ppm ceiling limit!), and wear chemical-resistant nitrile or butyl gloves (NEVER thin natural-rubber latex, which glutaraldehyde permeates rapidly!), fluid-resistant gown, and splash goggles/face shield'
    ],
    ans: 3,
    expl: 'Glutaraldehyde is a potent respiratory and dermal sensitizer with an ACGIH ceiling threshold of just 0.05 ppm! Surgical masks offer zero vapor protection, and thin latex exam gloves experience rapid breakthrough—making lidded basins, >=10 ACH / ducted fume-hood capture, and nitrile/butyl PPE mandatory.',
    ev: 'E-28'
  },
  {
    id: 'q223',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How do manual versus Automated Endoscope Reprocessor (AER) HLD exposure parameters differ for 0.55% ortho-phthalaldehyde (OPA), and what immediate quality failure is revealed if grey-black stains appear on an instrument or the technician\'s skin after OPA immersion?',
    opts: [
      'OPA requires 45 minutes at 37°C manually; grey stains prove complete sterilization of bacterial spores',
      'FDA-cleared HLD with 0.55% OPA requires 12 minutes at >=20°C for manual immersion (or 5 minutes ONLY inside a validated AER that actively heats and monitors solution at >=25°C!) with no mixing/activation needed; because OPA chemically cross-links primary amines to form a dark grey-black chromophore, grey staining on an instrument proves residual uncleaned protein soil was left behind during failed manual cleaning (and grey stains on hands prove PPE breach!)',
      'OPA works in 30 seconds at 10°C ice water and bleaches blood bright white',
      'OPA requires adding hydrochloric acid activator before every cycle'
    ],
    ans: 1,
    expl: 'Never apply the 5-minute 25°C AER time to an unheated 20°C manual soaking tub (which requires a full 12 minutes per FDA clearance, or country-specific validated regulatory label)! Moreover, OPA\'s signature grey-black reaction with proteins serves as an unmistakable indicator of residual protein bioburden (inadequate pre-cleaning) and fixes biofilm onto channels if cleaning was skipped.',
    ev: 'E-28'
  },
  {
    id: 'q224',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A 66-year-old man with non-muscle-invasive urothelial bladder carcinoma arrives for his fourth quarterly surveillance flexible cystoscopy. Within 5 minutes of uncomplicated outpatient cystoscopy, he develops generalized urticaria, laryngeal edema, wheezing, and hypotensive anaphylactic shock—even though no IV contrast, latex, or antibiotics were administered. Which HLD error most likely caused this life-threatening reaction?',
    opts: [
      'The flexible cystoscope was reprocessed in 0.55% ortho-phthalaldehyde (OPA), which is STRICTLY CONTRAINDICATED for urological instruments used on patients with a history of bladder cancer because repeated cystoscopies induce IgE-mediated anaphylaxis to trace mucosal-bound OPA residues even after thorough water rinsing!',
      'The cystoscope was sterilized in a Hydrogen Peroxide Gas Plasma chamber using Tyvek pouches',
      'The cystoscope underwent steam sterilization at 134°C for 4 minutes',
      'Sterile water rather than tap water was used for the final rinse'
    ],
    ans: 0,
    expl: 'Multiple published IgE-mediated anaphylaxis clusters in bladder-cancer patients undergoing repeated surveillance cystoscopy led FDA and OPA manufacturers to issue an explicit black-box-level contraindication: NEVER use 0.55% OPA to reprocess cystoscopes or urological instruments for patients with a history of bladder cancer! Use peracetic acid, hydrogen peroxide, or sterilization instead.',
    ev: 'E-28'
  },
  {
    id: 'q225',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A rural clinic runs out of aldehyde HLD and proposes soaking semicritical vaginal specula in ordinary 3% brown-bottle pharmacy topical hydrogen peroxide for 10 minutes. How does IPC evaluate 3% topical peroxide versus dedicated 7.5% stabilized / 2.0% accelerated hydrogen peroxide HLD formulations?',
    opts: [
      'Ordinary 3% pharmacy hydrogen peroxide is an FDA-cleared sporicidal sterilant in 5 minutes',
      'Mixing 3% pharmacy peroxide with 5% household bleach produces safe accelerated HLD',
      'Hydrogen peroxide cannot kill any viruses or bacteria at any concentration',
      'Ordinary 3% topical hydrogen peroxide is NOT an approved HLD for semicritical instruments generally because catalase-producing bacteria (Staphylococci, Mycobacteria, Gram-negatives) and organic blood rapidly decompose unstabilized 3% H2O2 into water and oxygen; validated HLD requires purpose-formulated 7.5% stabilized H2O2 (30 min at 20°C) or 2.0% surfactant/acid-accelerated H2O2 (8 min at 20°C) checked with dedicated MEC strips and verified against brass/copper/zinc device compatibility!'
    ],
    ans: 3,
    expl: 'Dedicated 7.5% stabilized or 2% accelerated H2O2 HLD solutions overcome bacterial catalase defenses, produce zero toxic aldehyde vapors, do not coagulate/fix proteins, and break down cleanly into water and oxygen—whereas unvalidated 3% wound-care peroxide fails mycobactericidal HLD under organic challenge (aside from specific IFU-validated ophthalmic tonometer tip cleaning/disinfection).',
    ev: 'E-28'
  },
  {
    id: 'q226',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why has buffered Peracetic Acid (0.2%–0.35% PAA) largely superseded aldehydes in many Automated Endoscope Reprocessors (AERs) and rapid HLD/liquid chemical sterilant systems?',
    opts: [
      'Peracetic acid cross-links and hardens mucin biofilms onto channels more tightly than glutaraldehyde',
      'Peracetic acid requires no prior manual brushing of endoscopes before AER insertion',
      'Peracetic acid is a rapid, non-protein-fixing oxidizing agent active against bacteria, mycobacteria, viruses, fungi, and bacterial spores even in trace organic residue, and decomposes into environmentally benign acetic acid, oxygen, and water—provided corrosion-inhibited formulations and exact device material compatibility (protecting brass, copper, lead solder, and elastomers) are strictly followed',
      'Peracetic acid solutions remain stable in open trays for 90 days without concentration testing'
    ],
    ans: 2,
    expl: 'Unlike glutaraldehyde and OPA—which cross-link amines and chemically "cement" residual biofilm onto endoscope channels—oxidizing peracetic acid (0.2%–0.35%) strips and destroys microbes rapidly (~5–12 min depending on temp/AER) without aldehyde asthma hazards or toxic disposal.',
    ev: 'E-28'
  },
  {
    id: 'q227',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An endoscopy technician poured fresh 14-day 0.55% OPA into the manual HLD soaking basin 6 days ago. Because 8 days remain on the "14-day expiration" label, the technician skips testing the solution with a Minimum Effective Concentration (MEC) strip today. Why is this a major outbreak risk?',
    opts: [
      'OPA evaporates faster than water, doubling its concentration by Day 6',
      'The 14-day (or 28-day) label is an ABSOLUTE MAXIMUM ceiling, NEVER a guarantee of potency! Every wet cleaned instrument immersed into the bath carries in residual rinse water ("carryover dilution") and trace organic load, frequently diluting active OPA below its 0.3% MEC (or glutaraldehyde below 1.5% MEC) by Day 5–9 during busy clinics—so MEC chemical strips MUST be tested BEFORE EVERY CYCLE (or per strict IFU frequency) and the bath discarded IMMEDIATELY if MEC fails, even on Day 3!',
      'MEC strips only need to be dipped on Day 14 right before pouring the solution down the drain',
      'Adding 200 mL of fresh concentrate to top off a failed bath restores full 14-day sterility'
    ],
    ans: 1,
    expl: 'Documented mycobacterial and Pseudomonas pseudo-outbreaks/infections occurred when high case volume diluted reusable HLD baths below MEC days before the calendar expiration date! Rule: Discard at failed MEC strip OR maximum reuse day limit—WHICHEVER COMES FIRST—and NEVER "top off" an aged bath.',
    ev: 'E-28'
  },
  {
    id: 'q228',
    mod: 'm7',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What quality-control checks must be performed and logged whenever a technician opens a new bottle of chemical Minimum Effective Concentration (MEC) test strips for OPA, glutaraldehyde, or hydrogen peroxide HLD?',
    opts: [
      'Verify the manufacturer expiration date, write the date opened and open-vial discard date (e.g., 60–90 days per IFU) on the bottle, keep the desiccant cap tightly closed against humidity, and run paired Positive Control (undiluted fresh HLD = PASS color) and Negative Control (1:1 water-diluted sub-MEC HLD = FAIL color) strips read at the exact stopwatch second specified in the IFU!',
      'Store unwrapped MEC strips next to the steam sink so moisture pre-activates the dye pad',
      'Read OPA test strips after 15 minutes instead of 90 seconds so weak solutions have time to turn purple',
      'Use universal pH litmus paper instead of brand-specific chemical MEC strips'
    ],
    ans: 0,
    expl: 'MEC strips are precision timed chemical reactions: reading an OPA strip at 3 minutes instead of exact 90 seconds turns a failing <0.3% solution falsely purple ("pass")! Running positive (full strength) and negative (50% diluted) controls on every newly opened bottle proves the strips haven\'t degraded in transit.',
    ev: 'E-28'
  },
  {
    id: 'q229',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During direct observation of manual HLD of a channeled cystoscope in 2.4% glutaraldehyde, the IPC lead spots four procedural errors. Which option describes the ONLY compliant manual HLD immersion technique?',
    opts: [
      'Coil the scope into the tub without flushing channels so clean air protects internal glass fibers',
      'If a second scope finishes cleaning 10 minutes into the first scope\'s 20-minute soak, drop the second scope into the same tub and remove both together when the original timer rings',
      'Verify bath temperature (>=20°C) and passing MEC first, completely submerge the cleaned/dried scope beneath the liquid surface, actively syringe-flush HLD solution through EVERY channel/port until zero air bubbles remain, start the full timer ONLY after the last item is immersed, and restart the entire clock if any additional device is added!',
      'Leave plastic stopcocks closed and floating half-submerged at the top of the liquid'
    ],
    ans: 2,
    expl: 'A single 2-mm trapped air bubble inside a narrow lumen completely shields bacteria beneath it from liquid germicide! Drying excess rinse water before immersion prevents bath dilution, syringe-filling expels every lumen air pocket, thermometer verification confirms >=20°C kinetics, and uninterrupted full timing ensures validated kill.',
    ev: 'E-28'
  },
  {
    id: 'q230',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why is post-HLD rinsing both chemically critical AND microbiologically hazardous if performed incorrectly?',
    opts: [
      'Leaving residual OPA or glutaraldehyde on scopes provides helpful intraluminal antibiotic prophylaxis inside the patient\'s colon',
      'Post-HLD rinse water can be reused across 10 consecutive patients to conserve sterile water bottles',
      'Wiping the outside with dry gauze removes internal channel glutaraldehyde without water flushing',
      'Unrinsed residual glutaraldehyde, OPA, or PAA causes severe acute chemical injuries—bloody chemical colitis mimicking ischemic colitis, corneal ulceration, glossitis, or laryngospasm—requiring copious multi-volume fresh rinses (e.g., 3 separate fresh sterile or 0.1–0.2 um bacteria-filtered water flushes, NEVER reused rinse water!), whereas rinsing in untreated tap water without alcohol/forced-air drying recontaminates devices with Pseudomonas and nontuberculous Mycobacteria!'
    ],
    ans: 3,
    expl: 'Classic "snowstorm/pseudolipomatosis" or hemorrhagic chemical proctocolitis outbreaks occur when residual glutaraldehyde/H2O2/PAA is flushed inadequately from colonoscope channels, while reusing rinse water or using unfiltered tap water without terminal alcohol/air drying causes M. chelonae, M. abscessus, and P. aeruginosa infections!',
    ev: 'E-28'
  },
  {
    id: 'q231',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An ophthalmology clinic experiences an outbreak of Epidemic Keratoconjunctivitis (EKC, caused by non-enveloped Adenovirus types 8, 19, and 37) traced to reusable Goldmann applanation tonometer prisms. Which reprocessing method protects patients from BOTH adenovirus AND chemical corneal burns while respecting prism material limits?',
    opts: [
      'Soak polymethylmethacrylate (PMMA) tonometer prisms continuously for 8 hours in 70% isopropyl alcohol and touch directly to the anesthetized cornea while wet',
      'Immediately wipe clean after every patient, immerse the prism tip for 5–10 minutes in freshly diluted 5,000 ppm (1:10) sodium hypochlorite or 3% hydrogen peroxide strictly per tonometer manufacturer IFU (checking tip daily under magnification for cracks/crazing), then rinse thoroughly with sterile water and dry completely before corneal contact—or use sterile single-use disposable tonometer tips!',
      'Wipe briefly with dry facial tissue between glaucoma patients',
      'Autoclave glued acrylic tonometer prisms at 134°C for 18 minutes'
    ],
    ans: 1,
    expl: 'Non-enveloped Adenovirus survives dried on tonometer tips for weeks and resists brief/uneven alcohol wipes (plus repeated 70% alcohol crazes/cracks acrylic PMMA tips and dissolves glue!). CDC/AAO recommend 5–10 min 5,000 ppm dilute bleach (or IFU-cleared H2O2) followed by meticulous sterile-water rinsing and complete drying (residual peroxide or bleach causes instant painful corneal epithelial sloughing!) or disposable tips.',
    ev: 'E-26, E-28'
  },
  {
    id: 'q232',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'ENT clinics without plumbed AERs often reprocess non-lumened flexible nasopharyngoscopes using validated point-of-care Chlorine Dioxide (ClO2) HLD foam/wipe or immersion systems. What operational safeguards govern ClO2 HLD?',
    opts: [
      'ClO2 must be freshly activated immediately at point of use (mixing sodium chlorite base + acid activator to generate active chlorine dioxide), applied ONLY to non-lumened devices after full pre-cleaning/detergent step, held wet for the exact validated contact time followed by sterile/filtered rinse wipe, and logged with full batch/patient traceability stickers!',
      'ClO2 wipes replace pre-cleaning and penetrate 2-meter biopsied colonoscope suction channels without brushing',
      'Pre-mixed ClO2 foam stays active on an open Mayo stand for 14 days',
      'ClO2 is chemically identical to quaternary ammonium wipes'
    ],
    ans: 0,
    expl: 'Point-of-use multi-wipe or tub Chlorine Dioxide systems provide rapid sporicidal/mycobactericidal HLD for channel-less flexible ENT nasopharyngoscopes and ultrasound probes, but depend entirely on fresh chemical activation, multi-step cleaning -> ClO2 HLD -> sterile rinse sequence, and strict restriction to channel-less devices (unless using a lumen-validated system).',
    ev: 'E-28'
  },
  {
    id: 'q233',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Heat-sensitive polymeric heart-lung tubing and long narrow neurovascular catheters are sterilized in a 100% Ethylene Oxide (EtO) gas sterilizer at 50°C. An urgent surgical request arrives 30 minutes after the EtO exposure cycle finishes, and a staff member asks to pull the plastic catheters out BEFORE the 12-hour heated mechanical aeration phase completes. Why must CSSD refuse unconditionally?',
    opts: [
      'Skipping aeration only makes plastic tubing smell mildly sweet without clinical harm',
      'Aeration is solely intended to warm catheters to 37°C body temperature',
      'Rinsing un-aerated PVC catheters in sterile saline removes 100% of absorbed EtO instantly',
      'Polyvinyl chloride (PVC), polyurethane, and elastomers absorb high concentrations of Ethylene Oxide gas plus toxic byproducts (ethylene chlorohydrin and ethylene glycol); implanting or inserting un-aerated devices causes severe patient chemical burns, tracheal mucosal necrosis/stenosis, intravascular hemolysis, and anaphylaxis—and exposes staff to an OSHA-regulated human carcinogen, mutagen, and reproductive toxin!'
    ],
    ans: 3,
    expl: 'NEVER interrupt or bypass EtO mechanical heated aeration (8–16+ hours at 50–60°C per device IFU)! Absorbed EtO diffuses out of plastics only slowly under heated filtered airflow; ambient benchtop "room airing" both fails to desorb deep polymer residues and releases carcinogenic EtO into CSSD breathing air.',
    ev: 'E-28'
  },
  {
    id: 'q234',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which facility safety engineering, cartridge design, and biological monitoring requirements are mandatory for operating a hospital 100% Ethylene Oxide (EtO) sterilizer?',
    opts: [
      'Operate on an open bench in the Clean Packaging area using externally plumbed multi-cylinder tanks pierced manually with a wrench, monitored weekly with Geobacillus stearothermophilus',
      'Vent EtO chamber exhaust directly into the surgical corridor return-air plenum',
      'House the EtO unit in a dedicated negative-pressure room (>=10 ACH, 100% outdoor exhaust through a catalytic abator/scrubber) equipped with continuous audible/visual ambient EtO leak monitors (OSHA 8-hr PEL <=1.0 ppm!), single-dose cartridges punctured ONLY automatically inside the sealed negative-pressure vacuum chamber, combined sterilizer-aerator chamber transfer, and a Bacillus atrophaeus Biological Indicator in EVERY single EtO load!',
      'Use 100% oxygen carrier gas to accelerate EtO combustion'
    ],
    ans: 2,
    expl: 'Pure EtO is flammable/explosive in air (>3%) and carcinogenic/mutagenic! Modern safety standards mandate single-dose in-chamber vacuum cartridge puncture, single-chamber sterilization + aeration (eliminating manual transfer exposure), catalytic exhaust abatement, continuous 1 ppm room alarms, and Bacillus atrophaeus BI monitoring of every load.',
    ev: 'E-28'
  },
  {
    id: 'q235',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A CSSD technician loads a Hydrogen Peroxide Gas Plasma / Vaporized Hydrogen Peroxide (VH2O2) low-temperature sterilizer with a laparoscopic camera wrapped in synthetic SMS polypropylene, but places a paper surgical count sheet, two cotton 4x4 gauze pads, and a standard kraft-paper/plastic steam peel pouch inside the chamber. Halfway through the cycle, the VH2O2 sterilizer aborts with a "Low H2O2 Pressure / Cycle Cancelled" alarm. Why?',
    opts: [
      'Paper and cotton generate static sparks that ignite nitrogen plasma',
      'Cellulose materials—including ALL paper peel pouches, paper count sheets, cardboard protectors, cotton gauze, linen towels, and wood—are STRICTLY INCOMPATIBLE with VH2O2 / H2O2 gas plasma because porous cellulose avidly absorbs and decomposes vaporized hydrogen peroxide, starving chamber H2O2 concentration below lethal thresholds and aborting or invalidating sterilization!',
      'SMS polypropylene wrap melts at 50°C inside VH2O2 chambers',
      'VH2O2 sterilizers only accept unwrapped wet metal instruments'
    ],
    ans: 1,
    expl: 'The "ZERO CELLULOSE, ZERO LIQUIDS" rule is the cardinal law of VH2O2 / H2O2 gas plasma sterilization! Even a single paper checklist, cotton sponge, or kraft-paper steam pouch acts like a chemical sponge absorbing H2O2 vapor out of the chamber.',
    ev: 'E-28, E-29'
  },
  {
    id: 'q236',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which sterile barrier packaging and Biological Indicator (BI) combination MUST be used when processing heat-sensitive cameras and robotic instruments in a Vaporized Hydrogen Peroxide (VH2O2) / H2O2 Gas Plasma sterilizer?',
    opts: [
      '100% synthetic non-cellulose packaging—specifically spunbonded polyolefin (Tyvek)/film pouches, non-woven 100% polypropylene (SMS) wraps, or VH2O2-validated anodized/polymer rigid containers with synthetic count sheets—monitored with dedicated VH2O2 chemical indicators and Geobacillus stearothermophilus Biological Indicators!',
      'Medical-grade cellulose kraft-paper/polyester steam pouches monitored with Bacillus atrophaeus BIs',
      'Sealed impervious polyethylene trash bags tied with rubber bands',
      'Muslin 140-thread-count woven cotton surgical drapes'
    ],
    ans: 0,
    expl: 'Tyvek (high-density polyethylene fibers) and polypropylene SMS neither absorb nor degrade H2O2 vapor and withstand deep vacuum draw without seal bursting! Note also that Steam CIs will NOT react in VH2O2—you must use purple-to-pink/yellow dedicated VH2O2 CIs plus VH2O2-configured Geobacillus stearothermophilus BIs.',
    ev: 'E-28, E-29'
  },
  {
    id: 'q237',
    mod: 'm7',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does leaving even a few microliters of residual rinse moisture inside a semi-rigid ureteroscope lumen or external sheath cause immediate failure in a Vaporized Hydrogen Peroxide (VH2O2) sterilizer, and what other geometric restriction must CSSD check against the sterilizer IFU?',
    opts: [
      'Water reacts with Tyvek to release chlorine gas',
      'Moisture accelerates VH2O2 cycle completion from 45 minutes down to 5 minutes',
      'VH2O2 penetrates 5-meter coiled wet PVC tubing more deeply than Ethylene Oxide',
      'Under deep prevacuum (~0.5–1 Torr), residual water droplets rapidly evaporate and freeze into solid ice plugs inside narrow lumens—physically blocking H2O2 vapor entry and triggering vacuum/moisture aborts! Every device must be bone-dry (purged with filtered medical air), and CSSD must verify the lumen\'s exact internal diameter (e.g., >=0.7–1.0 mm) and maximum length (e.g., <=310–500 mm, no dead-end lumens unless IFU-cleared) because H2O2 vapor has far lower lumen-diffusion power than steam or EtO!'
    ],
    ans: 3,
    expl: 'Adiabatic evaporative cooling under deep vacuum freezes tiny residual water droplets solid inside narrow channels, sealing trapped bacteria safely behind an ice dam! Strict medical-air lumen drying and checking every scope model against the VH2O2 sterilizer\'s exact validated ID x length table are mandatory.',
    ev: 'E-28'
  },
  {
    id: 'q238',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An operating room uses a tabletop automated liquid chemical sterilization system (0.2% peracetic acid single-use cup at 50–56°C for ~12 minutes followed by 0.2 um bacteria-filtered water rinses) for heat-sensitive cystoscopes and cameras. How may processed devices from this wet liquid system be stored versus used?',
    opts: [
      'Peel-pouch the wet cystoscope after the cycle and store it on Sterile Storage shelves for 6 months',
      'Wrap the scope in SMS polypropylene BEFORE placing it into the liquid peracetic acid bath',
      'Because liquid immersion cannot penetrate sealed sterile-barrier wraps, items emerge unwrapped and wet—intended strictly for "just-in-time" immediate patient use (or short-term aseptic transport inside the system\'s dedicated lidded processing tray per IFU), NEVER for long-term sterile shelf storage!',
      'Dry the cystoscope with non-sterile paper hand towels and hang it in the staff breakroom'
    ],
    ans: 2,
    expl: 'Liquid chemical sterilant processors deliver patient-ready wet unwrapped devices rinsed in 0.2 um filtered water, NOT shelf-stable packaged sterile goods! Once exposed to room air/handling outside the dedicated lidded cassette, sterility cannot be maintained over time.',
    ev: 'E-28'
  },
  {
    id: 'q239',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In regional hospitals operating Low-Temperature Steam Formaldehyde (LTSF, ~2% formaldehyde gas with sub-atmospheric steam at 50–80°C) sterilizers for long narrow heat-sensitive lumens, what critical post-exposure cycle phase and BI organism are required?',
    opts: [
      'No post-exposure flushing is needed because formaldehyde evaporates instantly at 20°C; monitor with Escherichia coli',
      'Automated alternating vacuum and steam-flushing desorption pulses at cycle end to strip toxic/carcinogenic paraformaldehyde polymer residues off plastic surfaces before door unlock, workplace formaldehyde vapor monitoring, and routine Geobacillus stearothermophilus BI PCD testing!',
      'Soaking packaged pouches in water for 4 hours after unloading; monitor with Candida albicans',
      'LTSF cycles can safely sterilize surgical liquids and aqueous eye drops in open bottles'
    ],
    ans: 1,
    expl: 'Formaldehyde is an IARC Group 1 human carcinogen and mucous-membrane irritant that condenses as white paraformaldehyde film if temperature/moisture fluctuates; automated sub-atmospheric steam/air desorption pulses inside the closed LTSF chamber reduce surface residues safely before unloading, verified with EN 866 / ISO 11138-5 Geobacillus stearothermophilus BIs.',
    ev: 'E-28'
  },
  {
    id: 'q240',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Under ISO 11607-1 for terminally sterilized medical devices, what is the critical functional distinction between a "Sterile Barrier System (SBS)" and "Protective Packaging"?',
    opts: [
      'The Sterile Barrier System (SBS—e.g., heat-sealed pouch, SMS wrap, or filtered rigid container) is the minimum validated microbial barrier that permits sterilant penetration, blocks microbial ingress after sterilization, and allows aseptic presentation at the sterile field; Protective Packaging (e.g., an outer plastic dust cover or carton applied AFTER cooling) shields the SBS from physical handling/shipping damage and is NEVER sterile inside!',
      'Protective Packaging is placed inside the autoclave before sterilization, whereas the SBS is a brown cardboard shipping box',
      'An unsealed folded plastic bag counts as a validated ISO 11607 Sterile Barrier System',
      'Both layers may be opened directly onto the sterile Mayo stand by an unsterile circulating nurse'
    ],
    ans: 0,
    expl: 'Confusing an unsterile outer dust cover ("Protective Packaging") with a true inner Sterile Barrier System—or applying an airtight plastic dust cover BEFORE a steam pack has completely cooled (trapping moisture inside!)—causes severe sterile-field breaches.',
    ev: 'E-29'
  },
  {
    id: 'q241',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does ISO 11607-2 require periodic and daily process verification of CSSD rotary heat sealers (temperature, roller pressure, feed speed) coupled with ASTM F88 seal peel-strength testing?',
    opts: [
      'Seals should be fused at 300°C so the plastic melts completely and requires scissors to cut open',
      'A 1-mm wide discontinuous tack-weld seal is stronger than a continuous >=6 mm band seal',
      'Too-cool sealing leaves weak seals (<1.5 N/15 mm) that burst open under prevacuum pressure swings, whereas over-heated sealing scorches/embrittles film causing messy paper-fiber shredding ("delamination/linting") across sterile instruments during OR peel-opening; ASTM F88 tensile peel testing validates uniform, fiber-free peelable seal strength across the full >=6 mm continuous seal track!',
      'Rotary heat sealers can simultaneously seal both paper-plastic steam pouches and Tyvek VH2O2 pouches at identical 195°C settings without melting Tyvek!'
    ],
    ans: 2,
    expl: 'Note that Tyvek (HDPE) melts around ~135°C and seals at ~115–125°C, whereas kraft paper/polyester steam pouches seal at ~175–190°C—running a Tyvek pouch through a 185°C steam heat sealer melts it instantly! Dedicated calibrated sealers and ASTM F88 peel-strength checks ensure strong yet clean fiber-free aseptic opening.',
    ev: 'E-29'
  },
  {
    id: 'q242',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During morning CSSD quality checks on the rotary pouch heat sealer, a technician injects blue surfactant indicator solution into a freshly sealed test pouch according to ASTM F1929. Within 3 seconds, a fine blue line shoots completely across a tiny transverse crease in the 8-mm heat-seal band. What does this result mean?',
    opts: [
      'Normal capillary wicking of healthy paper fibers—proceed with sealing surgical loads',
      'The blue dye proves the internal Type 4 chemical indicator is working properly',
      'Only leaks wider than 5 mm matter because bacteria cannot swim through dry air',
      'SEAL INTEGRITY FAILURE—low-surface-tension ASTM F1929 dye penetration detects open micro-channels >=50 micrometers caused by wrinkles, platen wear, debris, or improper temperature/pressure through which non-sterile air and microbes enter! Immediately quarantine the heat sealer for adjustment/roller maintenance and inspect/re-pouch any pouches sealed since the last passing check'
    ],
    ans: 3,
    expl: 'Visual inspection alone frequently misses fine transverse wrinkles or micro-voids across transparent heat seals; ASTM F1929 wetting-agent dye testing exposes >=50 um leak channels in <=5 seconds before compromised sterile barriers reach Sterile Storage.',
    ev: 'E-29'
  },
  {
    id: 'q243',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which peel-pouch assembly and OR opening practices are required to maintain sterile barrier integrity and aseptic presentation?',
    opts: [
      'Stuff three heavy retractors tightly up to the heat seal, fold the excess inner pouch margin sideways inside the seal track, and cut the pouch end off with unsterile bandage scissors in the OR',
      'Size the pouch so contents occupy <=75% of internal volume with >=2.5 cm (1 inch) clearance around all edges (preventing vacuum burst!), place an internal CI inside, leave a >=2–3 cm external chevron thumb-grip flap outside the continuous >=6 mm seal, and in the OR peel the chevron flaps smoothly back ~halfway without letting the sterile instrument slide across unsterile outer cut edges (NEVER cutting through seals or pushing items through paper)!',
      'Staple the open end of peel pouches twice and cover the staples with masking tape',
      'Seal sharp Metzenbaum scissor tips pointing straight into the chevron peel end without vented tip guards'
    ],
    ans: 1,
    expl: 'Cutting a peel pouch with scissors drags unsterile outer laminate particles across the cut edge onto the instrument as it slides out! Proper <=75% fill sizing, vented tip protection oriented handle-toward-chevron (or per safe-pass OR protocol), >=2.5 cm perimeter margin, and smooth chevron peeling preserve sterility.',
    ev: 'E-29'
  },
  {
    id: 'q244',
    mod: 'm7',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Surgeons request double peel-pouching of delicate micro-vascular clamps to facilitate two-person aseptic handoff onto the sterile field. Which strict alignment and sizing rules govern double peel-pouching (when validated by the pouch manufacturer\'s IFU)?',
    opts: [
      'Select an outer pouch large enough that the sealed inner pouch lies completely FLAT inside WITHOUT folding or rolling any edge over onto itself, and orient PAPER-TO-PAPER and PLASTIC-FILM-TO-PLASTIC-FILM so steam/sterilant penetrates unobstructed through both porous sides while internal CIs remain visible through both clear film windows!',
      'Flip the inner pouch upside down (paper facing plastic film) so neither side can leak air',
      'Fold a too-large inner pouch in half three times so it fits tightly inside a smaller outer pouch',
      'Place a Tyvek pouch inside a cellulose paper pouch for steam sterilization at 134°C'
    ],
    ans: 0,
    expl: 'Two fatal double-pouch errors: (1) Flipping paper-against-plastic traps steam/condensate between two impervious plastic walls on opposite faces, blocking air removal and drying! (2) Folding the inner pouch creates multi-layer dead-air pockets and creases the seal. Always verify pouch IFU validation, keep inner pouch flat, and align paper-to-paper / film-to-film!',
    ev: 'E-29'
  },
  {
    id: 'q245',
    mod: 'm7',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While wrapping a sharp osteotome tray in dual-layer non-woven SMS polypropylene sterilization wrap, how must sharp cutting edges be protected and how must the outer wrap be secured?',
    opts: [
      'Push sharp osteotome blades into pieces of solid non-vented red rubber suction tubing and pin the outer wrap closed with metal safety pins',
      'Wrap osteotomes tightly in aluminum foil inside the tray and tie the outer SMS wrap with elastic rubber bands',
      'Inspect SMS sheets over an illuminated light table for pinholes first, cover sharp tips ONLY with validated sterilant-permeable/perforated vented tip protectors (NEVER airtight unvented caps or tubing that shield tips from steam!), wrap snugly without tenting/tearing, and secure externally ONLY with sterilization indicator tape',
      'Staple the corners of the SMS wrap so surgical trainees cannot open it accidentally'
    ],
    ans: 2,
    expl: 'Unvented rubber/vinyl caps placed tightly over sharp surgical tips create miniature sealed air chambers where steam never reaches the cutting edge—delivering unsterile blades directly into bone! Only perforated/vented medical tip guards and indicator tape (never pins, staples, or tight rubber bands that perforate or tourniquet wraps) are permitted.',
    ev: 'E-29'
  },
  {
    id: 'q246',
    mod: 'm7',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A CSSD clerk labels freshly sealed paper-plastic peel pouches with load number, sterilizer ID, and date using a fine-point ballpoint pen written directly across the center of the porous white medical-grade paper backing. Why must those pouches be unpacked and re-pouched immediately?',
    opts: [
      'Blue ink turns Type 5 internal chemical indicators green',
      'Ballpoint ink weighs too much and throws off the 11 kg weight limit',
      'Labels must be written on the surgical instrument blades with lead pencil instead',
      'Writing on the porous paper/Tyvek backing (or directly onto non-woven SMS wrap) mechanically gouges/perforates microscopic barrier fibers with the pen nib AND allows solvent ink to wick through porous paper onto surgical instruments during steam condensation! Write ONLY with approved non-toxic, non-bleeding indelible sterilization markers on the IMPERMEABLE PLASTIC FILM side OUTSIDE the heat-seal margin (on the chevron/tab) or on external indicator tape/tags!'
    ],
    ans: 3,
    expl: 'Pen tips silently puncture paper/SMS barriers, and non-validated solvent inks leach toxic dyes onto implants and instruments under 134°C steam! Always mark exclusively on the plastic laminate side outside the sealed sterile cavity (or on indicator tape applied to wraps).',
    ev: 'E-29'
  },
  {
    id: 'q247',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An hospital administrator notices CSSD staff tearing open and re-autoclaving hundreds of intact, clean, dry sterile packs every month solely because a stamped "30-Day Expiration" calendar date passed, causing instrument wear and overtime costs. How does modern CDC/AAMI "Event-Related Sterility" policy govern shelf life?',
    opts: [
      'All wrapped packs lose sterility automatically at midnight on Day 30 regardless of storage conditions',
      'Contamination is EVENT-RELATED, not calendar-driven: an intact, properly packaged and sterilized item stored properly remains sterile indefinitely unless a compromising EVENT occurs (e.g., moisture/wetness, dropped on floor, crushed/creased seal, pinhole/tear, unsealed flap, or exceeding a manufacturer-specified polymer material expiry date), combined with strict First-In, First-Out (FIFO) stock rotation and routine package-integrity inspection before every use!',
      'Event-related sterility means dropped or wet packs remain sterile as long as they are under 30 days old',
      'Only unwrapped instruments stored on open wire carts qualify for event-related sterility'
    ],
    ans: 1,
    expl: 'Microbes do not possess calendars—they enter packages only when barrier integrity is physically or moisture-compromised! Transitioning to written Event-Related Sterility policies (while still enforcing FIFO rotation, low-handling closed/clean storage, and honoring any OEM device/polymer expiration date) saves massive waste while Focusing staff vigilance on real physical barrier breaches.',
    ev: 'E-29'
  },
  {
    id: 'q248',
    mod: 'm7',
    tracks: ['cssd', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an IPC environmental inspection of the Sterile Storage room, which shelving clearances ("8–18–2 rule") and microclimate standards must be verified?',
    opts: [
      'Positive air pressure (>=4 ACH), temperature ~18–24°C, relative humidity <=60–70% (preventing mold and moisture wicking), cleanable shelving with a solid bottom barrier shelf >=20–25 cm (8–10 in) above the floor, >=45 cm (18 in) below ceiling/fire sprinkler heads, and >=5 cm (2 in) clear of exterior walls!',
      'Store heavy wrapped orthopedic trays directly on the tiled floor beneath chilled-water plumbing pipes at 85% humidity',
      'Stack sterile peel-pouch bins right up against ceiling fire-sprinkler deflectors to maximize room capacity',
      'Keep windows open to outdoor tropical air so sunlight warms the sterile wraps'
    ],
    ans: 0,
    expl: 'The classic CSSD Sterile Storage clearance standards protect barrier packs from three threats: >=20–25 cm (8–10 in) off the floor + solid bottom shelf prevents floor-mopping splash; >=45 cm (18 in) below ceiling sprinklers ensures fire-suppression spray clearance and avoids ceiling dust/HVAC draft blasts; >=5 cm (2 in) off exterior walls prevents cold-wall condensation!',
    ev: 'E-29'
  },
  {
    id: 'q249',
    mod: 'm7',
    tracks: ['all', 'cssd', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why are brown corrugated outer shipping cardboard cartons strictly BANNED inside Clean CSSD, Sterile Storage, and Operating Room supply cores?',
    opts: [
      'Corrugated cardboard absorbs oxygen from positive-pressure rooms and suffocates staff',
      'Brown cardboard magnetically erases barcode labels on surgical implants',
      'Porous corrugated cardboard flutes accumulate soil, warehouse dust, moisture, cockroach/insect eggs, and massive fungal spore loads (Aspergillus, Mucor, Rhizopus) plus Bacillus spores during freight transit, shed heavy contaminated cellulose lint when cut, and CANNOT be cleaned or disinfected—so supplies must be broken out of outer shipping cartons in an external receiving/breakout area and transferred into clean wipeable bins before entering sterile zones!',
      'Cardboard boxes are allowed inside Sterile Storage if sprayed externally with 70% alcohol'
    ],
    ans: 2,
    expl: 'Fatal postoperative surgical-site and prosthetic Aspergillus/Mucor mold infections have been linked to dusty corrugated shipping cartons brought directly into OR cores and Sterile Storage! Strip outer shipping corrugated boxes in the breakout room before passing inner clean dispenser boxes across the clean line.',
    ev: 'E-29'
  },
  {
    id: 'q250',
    mod: 'm7',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'To cut budget expenses, a hospital department proposes collecting used disposable items labeled "Single-Use Only" (single-use electrophysiology ablation catheters, single-use laparoscopic trocars, and single-use endotracheal tubes), soaking them in enzymatic soap, and running them through hospital VH2O2 or EtO sterilizers in CSSD. What is the WHO/CDC/regulatory position on in-house reuse of Single-Use Devices (SUDs)?',
    opts: [
      'Safe and encouraged for up to 10 uses per catheter as long as external Type 1 VH2O2 tape changes color',
      'Acceptable if the patient is not known to have HIV or hepatitis B',
      'Acceptable if rinsed with 5% bleach before EtO sterilization',
      'Unvalidated in-house hospital reprocessing of critical/semicritical Single-Use Devices is UNSAFE and PROHIBITED: OEM single-use plastics, glued micro-lumens, and balloon shafts are NOT engineered or validated for disassembly, internal biofilm/endotoxin removal, chemical desorption, or mechanical survival—leading to retained blood/biofilm outbreaks, toxic chemical leaching, and catastrophic mechanical tip breakage inside patients (reprocessing is permissible ONLY where national law authorizes regulated third-party/OEM-equivalent validated reprocessors proving SAL 10^-6, pyrogen clearance, and mechanical integrity)!'
    ],
    ans: 3,
    expl: 'Single-use catheters and trocars contain blind glued crevices, micro-lumens, and fragile polymers without cleaning IFUs. Unvalidated hospital re-sterilization leaves baked intraluminal blood/endotoxin (causing bacteremia and pyrogenic shock) and embrittles plastics that fracture inside blood vessels or airways!',
    ev: 'E-26, E-28, E-29'
  },
  {
    id: 'q251',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do flexible gastrointestinal endoscopes possess the narrowest microbiological "margin of safety" of any reusable medical device in healthcare, and what is the mandatory 8-step reprocessing sequence?',
    opts: [
      'A clinical colonoscope carries 10^7–10^10 enteric CFU; manual cleaning achieves ~4 log10 reduction and HLD achieves ~4–6 log10 reduction—leaving almost zero safety buffer if ANY step slips! Every cycle must execute in strict order: (1) Immediate bedside pre-cleaning, (2) Contained biohazard transport, (3) Leak testing, (4) Manual cleaning & channel brushing, (5) Rinsing & visual/cleaning-verification inspection, (6) High-Level Disinfection (or sterilization), (7) Sterile/filtered water rinsing, and (8) 70–90% alcohol flush + forced instrument-air drying & vertical storage',
      'Endoscopes carry <100 bacteria and achieve a 12-log overkill margin in an AER even when bedside wiping and manual brushing are skipped',
      'Leak testing should be performed last after HLD drying so soap does not enter holes',
      'Alcohol flushing is performed before manual brushing to loosen dried blood'
    ],
    ans: 0,
    expl: 'Rutala & Weber highlight that surgical steam sterilization provides a massive >=12-log lethality buffer over low bioburden, whereas flexible GI scopes start at up to 10 billion (10^10) microbes inside long narrow elastomeric channels and rely on ~4 logs of physical cleaning + ~6 logs of HLD—meaning skipping bedside pre-cleaning, brushing, or drying drops total reduction below bioburden and directly causes patient-to-patient transmission!',
    ev: 'E-28, E-30'
  },
  {
    id: 'q252',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Immediately upon withdrawing a gastroscope from a patient in the endoscopy room—BEFORE unplugging the scope from the light source and suction processor—what bedside pre-cleaning actions must the clinical assistant perform?',
    opts: [
      'Unplug the scope dry, coil it in a towel, and let the decontamination technician do all flushing 45 minutes later',
      'Suction 200 mL of 0.55% ortho-phthalaldehyde HLD solution at the patient\'s bedside to start disinfection early',
      'Wipe the insertion tube externally with a lint-free sponge soaked in freshly prepared enzymatic/endoscope detergent, place the distal tip into detergent solution and aspirate through the suction/biopsy channel (alternating air and liquid) until effluent runs visibly clear, and attach the manufacturer\'s air/water channel cleaning adapter valve to flush both air and water lumens before detaching and capping the electrical connector if waterproof-cap required!',
      'Flush 70% isopropyl alcohol through the biopsy channel at the bedside to coagulate mucus'
    ],
    ans: 2,
    expl: 'Bedside pre-cleaning takes <60 seconds while the scope is still powered on the processor pump and removes >90–99% of liquid blood/mucus BEFORE proteins can dry or clot inside sub-millimeter air/water/suction channels! Never use alcohol or aldehyde HLD at the bedside (both fix proteins solid inside uncleaned lumens!).',
    ev: 'E-30'
  },
  {
    id: 'q253',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'How must a contaminated flexible colonoscope be transported from the procedure suite to the endoscope decontamination room?',
    opts: [
      'Carry the scope draped bare over a gloved forearm while opening corridor doors with the other gloved hand',
      'Coil a single endoscope gently (avoiding tight bends that kink internal fiberoptics/PTFE channels) inside a dedicated, closed, leak-proof, puncture-resistant container prominently labeled with a biohazard symbol—with ZERO heavy/sharp accessory instruments placed in the bin and strict physical/color separation from clean transport bins!',
      'Pack three used colonoscopes and metal mouth-gags together inside the same vinyl foam suitcase',
      'Wheel the dirty scope hanging uncovered on a clean endoscope storage IV pole'
    ],
    ans: 1,
    expl: 'Placing a single gently coiled scope per rigid closed biohazard bin prevents corridor drips/environmental contamination, avoids crush/puncture tears to the delicate outer polyurethane bending rubber (which cause leak-test failure!), and eliminates mix-ups between dirty and reprocessed scopes.',
    ev: 'E-30'
  },
  {
    id: 'q254',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In the decontamination sink, why must wet Leak Testing be performed in clear plain water BEFORE adding enzymatic detergent on EVERY reprocessing cycle, and what must the technician do immediately if a steady stream of tiny bubbles escapes from the distal bending rubber?',
    opts: [
      'Add thick foaming detergent first so soap bubbles amplify any pinhole; if leaking, place a piece of waterproof tape over the hole and run a normal AER cycle',
      'Perform leak testing only once a month during biomedical preventive maintenance',
      'Turn off the air-pressure tester immediately underwater so dirty sink water gets sucked inside the scope to cool the camera chip',
      'Detergent foam masks microscopic pinhole bubble streams! Submerge the pressurized scope (with waterproof cap attached) in clean clear water while flexing the distal angulation tip fully in all 4 directions for >=30 seconds; if a leak is detected, ABORT routine reprocessing immediately, keep positive internal air pressure running while lifting out of water (preventing contaminated fluid suck-back!), perform manufacturer\'s damaged-scope surface wipe/containment protocol, tag "FAILED LEAK TEST — OUT OF SERVICE," and send for OEM repair!'
    ],
    ans: 3,
    expl: 'A microscopic tear in the bending sheath or working channel lets infectious patient fluid seep into the un-cleanable internal wire/braid/electronics cavity—creating a permanent hidden reservoir that oozes bacteria back into subsequent patients AND costing thousands in CCD video-chip corrosion if submerged unpressurized!',
    ev: 'E-30'
  },
  {
    id: 'q255',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At 01:30 AM, an emergency upper endoscopy controls a bleeding duodenal ulcer in the ICU. The on-call nurse performs bedside pre-cleaning, places the gastroscope in a closed transport bin, and leaves it uncleaned for 7 hours until day-shift endoscopy staff arrive at 08:30 AM. Why is this >60-minute delay hazardous, and what action is required?',
    opts: [
      'Once >60 minutes elapse between bedside pre-cleaning and full manual cleaning, residual intraluminal blood, mucin, and bacteria dehydrate and cross-link into tenacious "cyclic build-up biofilm" that standard brushing and HLD fail to eradicate; facilities must ensure trained 24/7 reprocessing within <=1 hour (or use sterile single-use scopes overnight), and any delayed scope MUST undergo the manufacturer\'s specific extended delayed-reprocessing pre-soak and repeated cleaning/verification protocol before HLD!',
      'As long as bedside water suction was done, a dirty scope can sit dry in a closed plastic tub for 72 hours with no extra steps',
      'Run the delayed scope twice through the AER without brushing so hot peracetic acid dissolves dried blood clots',
      'Fill the channels with 70% alcohol overnight to keep blood moist until 08:30 AM'
    ],
    ans: 0,
    expl: 'Multi-society guidelines (SGNA, ASGE, AORN, CDC, ESGE) establish a 60-minute maximum window from procedure completion to manual cleaning! Dried organic soil shields embedded microbes into multi-layered cyclic build-up biofilm impenetrable to HLD unless specific IFU extended enzymatic soaking and cleaning verification are executed.',
    ev: 'E-30'
  },
  {
    id: 'q256',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which manual channel-brushing technique in the decontamination sink complies with flexible endoscope IFU standards?',
    opts: [
      'Leave suction and air/water buttons snapped in place, push a brush halfway down the shaft, and pull it straight back once',
      'Use one universal 5-mm colonoscope brush forcibly shoved through narrow 1.2-mm pediatric bronchoscope channels',
      'Detach ALL removable parts (suction valve, air/water valve, biopsy port cap—discarding single-use valves or scrubbing/steam-sterilizing reusable metal valves per IFU), submerge the scope completely in fresh temperature/dilution-verified detergent, pass a clean channel-diameter-matched flexible brush all the way through each brushable channel/port until bristles exit distally, swirl/clean bristles BELOW the waterline before retracting, and repeat (>=3 passes) until ZERO visible debris appears on the bristles!',
      'Scrub internal Teflon channels with twisted stainless-steel pipe cleaners above the sink'
    ],
    ans: 2,
    expl: 'An undersized brush skims past channel walls without friction, whereas an oversized or kinked brush gouges microscopic grooves into the internal PTFE (Teflon) channel liner where permanent biofilm lodges! Cleaning emerging bristles underwater before every pullback prevents aerosol splatter and stops dragging fecal debris backward into the port.',
    ev: 'E-30'
  },
  {
    id: 'q257',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After a screening colonoscopy in which the gastroenterologist did NOT step on the foot pedal for the scope\'s dedicated forward-viewing auxiliary water-jet channel, the technician skips flushing and connecting that auxiliary water-jet port during manual cleaning and AER processing. Why has this exact shortcut caused outbreaks?',
    opts: [
      'Unused channels contain factory nitrogen gas that explodes when exposed to OPA',
      'Intraluminal colonic pressure, suction transients, and capillary action force fecal fluid and bacteria retrograde into the distal opening of "unused" auxiliary water-jet and elevator channels during EVERY insertion! Every single lumen of an endoscope MUST be flushed, cleaned, and HLD-perfused after every procedure regardless of whether that channel was actively used!',
      'Skipping unused channels is recommended by CDC to extend rubber O-ring life',
      'Auxiliary water-jet channels are permanently sealed at the distal tip'
    ],
    ans: 1,
    expl: 'Multiple Pseudomonas, Klebsiella, and Salmonella endoscopy outbreaks traced directly to technicians skipping auxiliary water-jet or exposed elevator channels under the false assumption that "the doctor didn\'t use the water pedal today." If the scope entered the patient, EVERY internal channel is contaminated!',
    ev: 'E-30'
  },
  {
    id: 'q258',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do GI endoscopy IPC guidelines warn strongly against adding concentrated simethicone anti-foaming drops to the endoscopy water bottle and prohibit petroleum/mineral-oil lubricants on insertion tubes?',
    opts: [
      'Simethicone turns water bright blue and obscures colonic polyps',
      'Simethicone evaporates instantly and freezes the biopsy valve shut',
      'Petroleum jelly makes insertion tubes too slippery for gloved fingers to grip',
      'Simethicone contains hydrophobic insoluble polydimethylsiloxane (silicone oil) + sugars/thickeners that leave stubborn white crystalline/oily droplets adhered inside tiny un-brushable air/water channels—resisting enzymatic cleaning, HLD, and forced-air drying to trap bacterial biofilm! Meanwhile, petroleum/mineral-oil lubricants chemically swell, blister, and rupture the scope\'s outer fluoroelastomer bending rubber (use ONLY water-soluble lubricants, and if simethicone is clinically essential, instil lowest concentration 0.5% diluted volume strictly via the brushable biopsy channel per GI society guidance)!'
    ],
    ans: 3,
    expl: 'Borescope studies worldwide uncovered glistening white simethicone droplets harboring Pseudomonas and Klebsiella inside air/water channels that cannot be brushed! Never put simethicone into the un-brushable lens-wash water bottle, and never touch scopes with Vaseline/mineral oil.',
    ev: 'E-30'
  },
  {
    id: 'q259',
    mod: 'm8',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What unique diagnostic safety value does periodic intraluminal inspection with a micro-video optical borescope (~1–2 mm diameter) provide after endoscope cleaning and drying?',
    opts: [
      'Borescopes visualize the hidden interior of working/suction channels—detecting shredded, scratched, buckled, or blistered PTFE (Teflon) channel liners, retained residual moisture droplets, simethicone crystals, biopsy-forceps kinks, corrosion, and brown biofilm plaques that are 100% invisible to external examination and pass standard leak tests!',
      'Borescopes emit lethal gamma radiation that sterilizes spores inside channels in 30 seconds',
      'Borescopes replace manual channel brushing and leak testing',
      'Borescopes determine the Minimum Effective Concentration of peracetic acid in the AER'
    ],
    ans: 0,
    expl: 'Repeated passage of stiff metal biopsy forceps and snares shreds microscopic flaps inside PTFE working channels that pass air-pressure leak tests yet harbor ineradicable MDR Gram-negative biofilm! Scheduled optical borescope inspection catches damaged channel liners early so scopes go out for channel replacement before causing an outbreak.',
    ev: 'E-30'
  },
  {
    id: 'q260',
    mod: 'm8',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An endoscopy unit implements rapid point-of-care cleaning verification testing (measuring residual protein, hemoglobin, carbohydrate, or channel-rinse ATP RLUs) immediately AFTER manual cleaning/rinsing of duodenoscopes and gastroscopes. If a manually cleaned scope exceeds the manufacturer\'s protein or ATP cutoff benchmark, what is the mandatory next step?',
    opts: [
      'Advance the scope straight into the AER anyway and run two consecutive HLD cycles to burn off the extra protein',
      'Flush 50 mL of 70% alcohol through the channel to mask the protein reading and re-swab',
      'STOP—do NOT place the scope into HLD or sterilization! Return the scope immediately to the decontamination sink for complete repeat manual enzymatic cleaning, brushing, and rinsing, and re-test until it passes the cleaning benchmark (and pull the scope for borescope damage check if repeated manual cleaning still fails!)',
      'Release the scope for low-risk outpatient procedures only'
    ],
    ans: 2,
    expl: 'Remember the golden rule: "You cannot high-level disinfect an inadequately cleaned endoscope!" Advancing a protein-positive scope into aldehyde HLD chemically cross-links that residual protein permanently onto the channel wall; failed cleaning verification mandates immediate re-cleaning—and persistent failure signals hidden channel liner damage.',
    ev: 'E-30, E-69'
  },
  {
    id: 'q261',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Between 2012 and 2020, dozens of international outbreaks of carbapenem-resistant Enterobacterales (CRE—Klebsiella pneumoniae, E. coli) and MDR Pseudomonas aeruginosa followed Endoscopic Retrograde Cholangiopancreatography (ERCP) EVEN IN HOSPITALS WHERE STAFF FOLLOWED EVERY REPROCESSING STEP CORRECTLY. Which anatomical feature of side-viewing duodenoscopes caused this failure?',
    opts: [
      'Duodenoscopes are twice as long as colonoscopes so HLD runs out of fluid halfway down',
      'The complex, movable distal metal forceps ELEVATOR mechanism and its microscopic (<50 micrometer) hinge recesses, O-ring seals, and cable channels trap bile, blood, and dense MDR bacterial biofilm in tiny crevices physically narrower than cleaning brush bristles and shielded from turbulent AER fluid jets!',
      'ERCP uses X-ray fluoroscopy that mutates harmless commensals into carbapenemase producers',
      'Duodenoscopes are constructed of porous natural rubber that absorbs stomach acid'
    ],
    ans: 1,
    expl: 'Unlike forward-viewing gastroscopes or colonoscopes, side-viewing ERCP duodenoscopes contain a hinged distal elevator lever used to steer biliary catheters into the ampulla of Vater. Microscopic sub-50-um crevices beneath the elevator cantilever shield CRE biofilm from standard brushes and HLD—causing fatal biliary sepsis even without human protocol breaches!',
    ev: 'E-69, E-30'
  },
  {
    id: 'q262',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When manually cleaning a reusable side-viewing duodenoscope in the decontamination sink, what specialized maneuvers around the distal elevator recess are critical?',
    opts: [
      'Lock the elevator lever tightly in the fully closed upward position throughout soaking, brushing, and AER processing so the wire stays dry',
      'Pry the metal elevator off with surgical hemostats before every wash',
      'Clean the distal tip solely by soaking passively in neutral detergent for 3 minutes without touching the fragile elevator',
      'Actively toggle the elevator control thumb-lever repeatedly through ALL positions—fully raised, mid-angle (~45°), and fully lowered—while meticulously scrubbing both sides, hinge crevices, and underside of the elevator recess using the model-specific ultra-fine elevator micro-brush under lighted magnification, AND flush any unsealed elevator wire channel per exact OEM IFU!'
    ],
    ans: 3,
    expl: 'Leaving the elevator static in either the up or down position hides half of the recessed hinge surface pressed tightly against the housing wall! Repeatedly articulating the elevator through full up, 45° intermediate, and full down angles during both micro-brushing and HLD syringe-flushing (and positioning mid-angle in the AER per IFU) exposes hidden crevices.',
    ev: 'E-69, E-30'
  },
  {
    id: 'q263',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Because standard single-cycle HLD left ~3–5%+ of fixed-endcap duodenoscopes contaminated with high-concern organisms in FDA post-market surveillance studies, what combination of supplemental reprocessing measures AND device-design transition has the US FDA recommended to eliminate ERCP-transmitted CRE?',
    opts: [
      'For legacy fixed-endcap duodenoscopes, implement at least one FDA Supplemental Measure—(1) Microbiological surveillance culturing & quarantine, (2) Ethylene Oxide gas sterilization after cleaning/HLD, (3) Liquid chemical sterilant processing system, or (4) Repeat (double) HLD—AND actively transition inventory away from fixed-endcap models to innovative duodenoscopes featuring DISPOSABLE SINGLE-USE DISTAL ENDCAPS/ELEVATORS or FULLY SINGLE-USE DISPOSABLE DUODENOSCOPES!',
      'Switch from peracetic acid back to 2% glutaraldehyde at room temperature with no design changes',
      'Give every ERCP patient 14 days of prophylactic intravenous colistin instead of modifying duodenoscope reprocessing',
      'Autoclave conventional video duodenoscopes at 134°C for 18 minutes between cases'
    ],
    ans: 0,
    expl: 'FDA\'s landmark safety communications (E-69) established both interim supplemental reprocessing layers (culture-and-hold, EtO, liquid sterilant, or repeat HLD) AND the definitive engineering solution: replacing non-removable distal tips with single-use removable distal elevator caps (allowing wide-open brush access or discarding the elevator!) or fully single-use sterile duodenoscopes for high-risk/CRE patients.',
    ev: 'E-69'
  },
  {
    id: 'q264',
    mod: 'm8',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC/FDA duodenoscope microbiological surveillance culturing ("culture-and-quarantine") protocols, how must a sampled duodenoscope be managed and what culture result triggers immediate outbreak investigation/remedial action?',
    opts: [
      'Return the sampled duodenoscope to clinical ERCP patients immediately while waiting 48 hours for lab plates, and ignore <1,000 CFU/mL of Klebsiella pneumoniae',
      'Swab only the dry external rubber handle with a cotton swab dipped in alcohol',
      'Sample BOTH the distal elevator recess AND instrument channel after complete reprocessing/drying using validated flush-brush-flush extraction with disinfectant neutralizer, QUARANTINE the duodenoscope out of patient use until final 48–72 hour culture results return negative, and treat ANY recovery (>=1 CFU!) of a "high-concern" pathogen (Gram-negative bacilli like Enterobacterales/Pseudomonas/Acinetobacter, Staphylococcus aureus, Enterococcus, or yeasts) as an actionable failure requiring re-cleaning/re-disinfection, repeat negative culture before return to service, and borescope/IPC breach review!',
      'Only positive cultures for Mycobacterium tuberculosis require scope quarantine'
    ],
    ans: 2,
    expl: 'CDC duodenoscope sampling guidance distinguishes low-concern environmental/skin contaminants (e.g., <10–100 CFU coagulase-negative staphylococci/micrococci) from HIGH-CONCERN enteric/mucosal pathogens: even 1 CFU of E. coli, Klebsiella, Pseudomonas, Enterococcus, or S. aureus proves reprocessing failure and mandates immediate quarantine, repeat reprocessing + negative culture clearance!',
    ev: 'E-69, E-30'
  },
  {
    id: 'q265',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An outbreak investigation traces 11 post-bronchoscopy and post-ERCP Pseudomonas aeruginosa infections to an Automated Endoscope Reprocessor (AER) whose cycle printouts all read "PASS." Direct observation reveals the technician hooked up the main biopsy/suction tubing but used the wrong brand adapter (leaving the auxiliary/elevator port unhooked!) on a newly purchased scope model. What two lessons govern AER operation?',
    opts: [
      'AER chamber spray washes inside unhooked 1-mm channels just as well without tubing connectors',
      'First, AERs NEVER replace meticulous manual cleaning/brushing beforehand; second, EVERY scope brand/series requires its exact validated AER channel-connector manifold hooked to EVERY lumen, verified against a laminated visual photo-chart at the AER basin—and if an AER lacks independent individual-channel flow-blockage sensors, an unhooked or kinked adapter prints "CYCLE PASS" while delivering ZERO disinfectant inside that channel!',
      'Universal silicone tape can wrap any mismatched adapter to fit any scope model',
      'Unplugging channel connectors prevents high pressure from stretching scope channels'
    ],
    ans: 1,
    expl: 'Mismatched, omitted, or reversed AER channel connectors are among the single deadliest causes of endoscopy outbreaks worldwide! Whenever a hospital buys or trials a new/loaner endoscope model, IPC + CSSD + Endoscopy + AER vendor MUST verify written adapter validation and post color-coded connection diagrams before first patient use.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q266',
    mod: 'm8',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How can an Automated Endoscope Reprocessor (AER) paradoxically BECOME the point-source amplifier contaminating every clean endoscope at the very end of the cycle, and how is this prevented?',
    opts: [
      'AER heating elements generate spontaneous bacterial spores out of distilled water',
      'Adding household dish soap to the AER prevents biofilm formation inside internal hoses',
      'Leaving the AER lid open filled with rinse water over weekends keeps filters clean',
      'Overdue, clogged, or ruptured internal 0.1–0.2 micrometer bacteria-retentive water-filtration membranes (plus neglected AER thermal/chemical self-disinfection cycles and un-disinfected incoming water pre-filters) allow waterborne nontuberculous Mycobacteria (M. chelonae, M. abscessus, M. mucogenicum), Pseudomonas aeruginosa, and Legionella to colonize internal AER pipes and recontaminate EVERY scope during the terminal water rinse! Strict filter-change schedules, differential pressure/integrity checks, routine AER self-disinfection cycles, and microbiological rinse-water monitoring prevent this'
    ],
    ans: 3,
    expl: 'If the terminal rinse water inside an AER carries Pseudomonas or HLD-resistant Mycobacterium chelonae across a breached 0.2 um membrane, it flushes live pathogens directly into the freshly disinfected endoscope right before unloading! Rigorous preventive maintenance of pre-filters + submicron bacterial filters + scheduled AER self-disinfection is essential.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q267',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After completing HLD and sterile/bacteria-filtered water rinsing, a busy technician shakes a colonoscope briefly, wipes the exterior with a towel, and hangs it in the cabinet WITHOUT flushing 70–90% alcohol or blowing forced medical instrument air through the channels until dry. Why does this cause overnight outbreaks?',
    opts: [
      'Even 1–5 viable Gram-negative bacilli (Pseudomonas aeruginosa, Klebsiella, Acinetobacter, Stenotrophomonas) remaining or introduced in residual channel water droplets multiply exponentially inside dark moist polyurethane lumens at room temperature—reaching 10^6–10^8 CFU/mL biofilm within 12–24 hours! Flushing channels with 70–90% ethyl/isopropyl alcohol (per CDC/regional policy to promote evaporation) followed by >=10 minutes of forced pressure-regulated HEPA-filtered instrument air until completely bone-dry halts bacterial replication!',
      'Wet channels keep rubber flexible and prevent bacteria from attaching',
      'Blowing unfiltered hospital shop-vac air or mouth air into channels is sufficient for drying',
      'Gravity hanging alone completely dries a 2-meter 2.8-mm internal Teflon channel within 15 minutes'
    ],
    ans: 0,
    expl: 'Borescope moisture studies prove that passive vertical hanging alone leaves water droplets clinging inside capillary endoscope channels for >48–72 hours! Active forced pressure-regulated filtered instrument air (>=10 minutes or inside an EN 16442 active channel-purging drying cabinet) + 70–90% alcohol flush (where specified by national/CDC guidelines) is as vital to patient safety as HLD itself.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q268',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which endoscope storage practice is strictly REQUIRED after complete channel drying, and why must the manufacturer\'s padded dark vinyl/plastic carrying "suitcase" NEVER be used to store clean patient-ready endoscopes?',
    opts: [
      'Snap all suction/air-water buttons and the biopsy cap tightly onto the scope so dust cannot enter, then coil it horizontally in a closed desk drawer',
      'Store clean scopes coiled inside the padded foam manufacturer carrying case on the endoscopy cart for quick portability to the ICU',
      'Hang endoscopes VERTICALLY and uncoiled (preventing pooled residual moisture in dependent loops) inside a clean, closed, dust-free ventilated or active HEPA channel-drying cabinet—with ALL valves, biopsy caps, and removable distal caps DETACHED (stored separately in a clean mesh pouch/caddy with the scope) and insertion tips hanging freely without touching the cabinet floor! Padded shipping cases are un-cleanable dark moisture traps strictly for dry transport/factory repair—storing patient-ready scopes in them breeds Pseudomonas and mold!',
      'Hang clean scopes vertically inside the dirty decontamination room next to the leak-test sink'
    ],
    ans: 2,
    expl: 'Storing scopes with valves snapped in seals residual vapor inside channels, coiling scopes horizontally pools micro-droplets at the bottom of each loop, and foam-lined carrying cases cannot be disinfected—contaminating any clean scope placed inside (if a shipping case ever carries a used scope, it is permanently contaminated biohazard packaging!).',
    ev: 'E-30'
  },
  {
    id: 'q269',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'On the endoscopy procedure tower, a reusable plastic water bottle feeds air/water to rinse the distal camera lens during gastroscopy and ERCP. An IPC audit finds staff refilling the bottle with tap water every morning for two weeks without sterilizing the bottle or cap tubing. What grave risk does this pose and what is the mandatory standard?',
    opts: [
      'Tap water only causes harmless mineral spots on the camera lens',
      'Stagnant tap water and biofilm inside unsterilized endoscopy water bottles and connecting tubing inject high concentrations of Pseudomonas aeruginosa, Serratia, and nontuberculous Mycobacteria directly into the GI tract and sterile biliary tree during ERCP (causing fatal ascending cholangitis and bacteremia)! Fill lens-wash bottles EXCLUSIVELY with STERILE WATER, label with date/time opened, and clean + STEAM-STERILIZE (or HLD per IFU) the bottle, cap, and tubing AT LEAST DAILY (or use sterile single-day disposable bottle sets)!',
      'Adding 5 drops of peppermint oil to tap water sterilizes the water bottle for 7 days',
      'Lens-wash water never enters the patient\'s body during endoscopy'
    ],
    ans: 1,
    expl: 'Landmark ERCP Pseudomonas cholangitis outbreaks were solved not in the scope itself, but in the unsterilized tap-water irrigation bottle hanging on the endoscopy cart! Daily steam sterilization (or sterile single-day disposable sets) filled exclusively with sterile water is non-negotiable.',
    ev: 'E-30'
  },
  {
    id: 'q270',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'On Monday morning, a nurse pulls a rarely used pediatric colonoscope from the vertical storage cabinet. Its clean reprocessing tag shows it was last reprocessed and dried 16 days ago, whereas hospital written policy (based on risk assessment and conventional non-channel-purged cabinet validation) sets a 7-day maximum "hang time." What must be done before patient use?',
    opts: [
      'Use it immediately as long as the cabinet door stayed closed over the weekend',
      'Flush 20 mL of sterile saline down the biopsy channel in the procedure room and proceed',
      'Wipe the exterior insertion tube with a quaternary ammonium wipe for 1 minute',
      'Do NOT use on the patient—send the scope back for complete reprocessing (cleaning/HLD/rinse/forced-air drying per facility expired-hang-time protocol) and attach a fresh dated/initialed clean-ready tag! Written hang-time policies (e.g., 5–7 days in standard cabinets, or longer ONLY if validated by active EN 16442 channel-purging cabinet IFU + local IPC risk assessment) and unambiguous clean-vs-dirty tagging prevent use of scopes with uncertain storage history'
    ],
    ans: 3,
    expl: 'Every stored endoscope must carry a verifiable tag linking scope ID, date/time reprocessed, expiration hang-time date, and technician initials—and any scope exceeding facility hang time OR missing its clean tag MUST be treated as contaminated and fully reprocessed before patient contact.',
    ev: 'E-30'
  },
  {
    id: 'q271',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Over a 10-day period, the microbiology laboratory flags 8 bronchoalveolar lavage (BAL) cultures positive for Mycobacterium chelonae / M. abscessus across unrelated outpatients undergoing diagnostic flexible bronchoscopy for lung nodules or chronic cough; none of the patients have fever, cavitary infiltrates, or clinical deterioration. What classic IPC phenomenon is occurring and what action is required?',
    opts: [
      'A classic bronchoscopy PSEUDO-OUTBREAK (false-positive clinical cultures without true patient infection, though immunocompromised hosts remain at severe risk of true invasive disease!): tap-water rinsing, a breached AER 0.2 um water filter, or a contaminated automatic washer/suction valve is seeding live nontuberculous mycobacteria into the bronchoscope lumen and flushing them into every patient\'s BAL specimen! Immediately quarantine suspect bronchoscopes and AERs, alert clinicians NOT to start toxic multi-month antimycobacterial therapy unnecessarily on colonized-specimen patients while monitoring high-risk hosts, culture scopes/AER rinse water, and enforce sterile/submicron-filtered rinse + alcohol/forced-air drying!',
      'Airborne person-to-person spread of Mycobacterium chelonae in the clinic waiting room requiring N95 isolation of all 8 patients',
      'Contaminated blood-agar petri dishes manufactured by the microbiology supplier only',
      'Normal harmless respiratory flora requiring no investigation of bronchoscopy reprocessing'
    ],
    ans: 0,
    expl: 'Flexible bronchoscopes are the #1 cause of healthcare pseudo-outbreaks! Distinguishing a bronchoscope/AER rinse-water pseudo-outbreak early saves dozens of patients from months of hepatotoxic/ototoxic multidrug TB/NTM or antifungal therapy while immediately halting real infection risk to lung-transplant or ICU patients.',
    ev: 'E-30'
  },
  {
    id: 'q272',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Several fatal ICU outbreaks of multidrug-resistant Pseudomonas aeruginosa and Mycobacterium tuberculosis transmitted via flexible bronchoscopes occurred even when AER records looked normal. Inspection of the bronchoscopes revealed a loose, cracked metallic biopsy-port housing and reuse of "single-use" rubber suction valves. Why are bronchoscope ports and valves such critical failure points?',
    opts: [
      'Bronchoscopes have no internal channels, so bacteria only live on the eyepiece',
      'Plastic suction valves sterilize themselves automatically when pressed during suctioning',
      'Damaged, unscrewed, or cracked biopsy-port sleeves/O-rings harbor dark un-cleanable threads shielded from brushes and HLD, while complex elastomeric suction/biopsy caps trap blood and respiratory mucus in tight spring crevices—requiring single-use sterile disposable valves (discarded after EVERY case!) or full disassembly, dedicated valve brushing, and STEAM STERILIZATION of reusable metal valves, plus careful magnified port inspection before every cycle!',
      'Bronchoscopes require only low-level wiping with 70% alcohol because airway cilia clear bacteria'
    ],
    ans: 2,
    expl: 'Landmark NEJM bronchoscopy outbreak reports proved that a loose biopsy-port cap or unsterilized valve sheltered dense P. aeruginosa and M. tuberculosis biofilms right at the hub through which BAL catheters and biopsy forceps pass! Inspect port housings closely, never reuse disposable valves, and steam-sterilize reusable metal valves.',
    ev: 'E-30'
  },
  {
    id: 'q273',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In which clinical scenarios do IPC and respiratory-care societies strongly favor using a sterile SINGLE-USE disposable flexible bronchoscope over a reusable flexible bronchoscope?',
    opts: [
      'Never—single-use bronchoscopes must be soaked in OPA before opening their sterile package',
      'Emergency after-hours/night-shift ICU airway clearances or difficult intubations when certified reprocessing staff are unavailable (preventing >1-hour delayed biofilm drying!), known/suspected prion disease, patients colonized/infected with pan-resistant CRE/XDR Acinetobacter or C. auris, or severely immunocompromised lung-transplant/neutropenic hosts where zero residual channel-biofilm risk is desired!',
      'Reusing a single-use disposable bronchoscope across 3 consecutive beds on the same ICU pod',
      'Only for outpatient nasal speculum exams'
    ],
    ans: 1,
    expl: 'Sterile single-use flexible video bronchoscopes arrive terminally sterilized (SAL 10^-6), completely eliminate cross-patient channel biofilm/pseudo-outbreak risk, and solve the notorious 02:00 AM ICU problem where a reusable bronchoscope sits crusted with purulent sputum until morning!',
    ev: 'E-28, E-30'
  },
  {
    id: 'q274',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an OB/GYN and urology outpatient clinic, clinicians place a disposable latex condom or commercial sterile polyurethane probe cover over every transvaginal and transrectal endocavitary ultrasound transducer, then simply wipe the bare probe with a low-level quaternary ammonium surface wipe after peeling off the cover. Why is this a serious IPC violation?',
    opts: [
      'Quaternary ammonium wipes melt piezoelectric ultrasound crystals in 10 seconds',
      'Low-level wiping is completely compliant whenever a single-use condom cover shows no gross holes to the naked eye',
      'Probe covers actually increase bacterial transmission and should never be used during vaginal ultrasound',
      'Endocavitary ultrasound probes are SEMICRITICAL mucous-membrane devices regardless of sheath use! Commercial probe covers and condoms suffer 1%–8%+ micro-perforation/pinhole leakage rates invisible to the naked eye AND blood/cervicovaginal/rectal secretions routinely contaminate the probe shaft and handle during sheath removal—making BOTH a new single-use probe cover during the exam AND full detergent cleaning + validated HIGH-LEVEL DISINFECTION (HLD) between EVERY patient mandatory!'
    ],
    ans: 3,
    expl: 'CDC, WHO, AIUM, and WFUMB state unequivocally: "A probe cover or condom does NOT change the Spaulding semicritical classification of an endocavitary transducer!" Every transvaginal or transrectal scan requires a barrier sheath during scanning PLUS full gel/soil cleaning and HLD after removing the sheath.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q275',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'High-risk oncogenic Human Papillomavirus (HPV types 16 and 18) is heavily shed in cervical/vaginal and oropharyngeal secretions, survives desiccated on surfaces for days, and contaminates transvaginal ultrasound probes and ENT scopes. What critical disinfectant-selection discovery should guide HLD choice for OB/GYN endocavitary ultrasound probes?',
    opts: [
      'Published native-virion HPV16/18 efficacy studies demonstrated that liquid aldehydes—specifically 0.55% ortho-phthalaldehyde (OPA) and 2.4% glutaraldehyde (as well as quats and ethanol)—exhibit severely limited or negligible virucidal activity against native non-enveloped HPV virions, whereas enclosed automated nebulized/sonicated 35% Hydrogen Peroxide (H2O2) mist systems and validated strong oxidizers (e.g., chlorine dioxide / sodium hypochlorite where probe-IFU compatible) achieve complete >4–5 log10 HPV inactivation!',
      '70% isopropyl alcohol wipes completely destroy HPV16 capsids in 15 seconds',
      'Quaternary ammonium wipes are the gold-standard virucide against native HPV16 and HPV18',
      'OPA kills HPV16 100 times faster than hydrogen peroxide'
    ],
    ans: 0,
    expl: 'Meyers et al. and subsequent clinical studies shocked gynecologic IPC by proving that native non-enveloped HPV16 virions resist both glutaraldehyde and OPA cross-linking! Switching OB/GYN endocavitary probe HLD from aldehydes/quats to probe-validated oxidizing H2O2 mist/vapor chambers or ClO2 systems closes this oncogenic viral gap.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q276',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During transrectal ultrasound (TRUS)-guided prostate biopsy, a reusable channeled stainless-steel needle guide clips onto the side of the transrectal probe to direct an 18-gauge core-biopsy needle across rectal mucosa into the sterile prostate gland. How must that reusable needle-guide attachment be reprocessed?',
    opts: [
      'Leave the metal needle guide clipped onto the ultrasound probe while soaking both together in 0.55% OPA for 12 minutes',
      'Wipe the outside of the needle guide with an alcohol prep pad between prostate biopsy patients',
      'Because a sterile biopsy needle passes directly through the narrow lumen of the needle guide to breach mucosa into sterile vascular prostate tissue, a reusable biopsy needle guide is a CRITICAL Spaulding item—it MUST be detached immediately from the probe, disassembled, scrubbed internally with a dedicated micro-lumen brush/ultrasonic bath, and STEAM-STERILIZED (or replaced with a sterile single-use disposable needle guide!), while the detached probe itself undergoes cleaning + HLD!',
      'Flush the attached needle guide with sterile saline only'
    ],
    ans: 2,
    expl: 'Severe post-TRUS bacteremic sepsis outbreaks of fluoroquinolone-resistant E. coli and Pseudomonas occurred when clinics soaked probes with reusable needle guides still snapped on (trapping bloody fecal plugs inside the narrow guide lumen!) or relied on HLD instead of full detachment, lumen brushing, and steam sterilization.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q277',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Unlike flexible GI endoscopes, Transesophageal Echocardiography (TEE) ultrasound probes carry uninsulated high-frequency electrical wiring right past the patient\'s esophagus immediately posterior to the left atrium, and lack internal suction channels. What specialized safety test and bite-block rule apply to EVERY TEE reprocessing cycle?',
    opts: [
      'Pull the TEE probe out THROUGH the patient\'s teeth before removing the bite block, and test leaks by blowing air into the electrical plug',
      'Always keep the protective oral bite block in place until AFTER the TEE probe is fully withdrawn (preventing patient tooth bites into the polyurethane shaft!), inspect the shaft/distal lens closely for tooth marks or bubbling, and perform a manufacturer-specified ELECTRICAL LEAKAGE CURRENT TEST in conductive solution BEFORE HLD—because even a microscopic pinhole breach risks BOTH lethal cardiac electrical micro-shock/arrhythmia in the esophagus AND internal bacterial ingress (Enterobacter, E. coli, Pseudomonas, Legionella outbreaks)!',
      'Steam-autoclave the entire TEE probe and electronic transducer connector at 134°C',
      'TEE probes are noncritical devices requiring only soap-and-water wiping'
    ],
    ans: 1,
    expl: 'Multi-patient ICU outbreaks of ESBL Klebsiella, Enterobacter cloacae, and Pseudomonas pneumonia/endocarditis traced directly to tiny, visually subtle tooth-scrape defects under torn TEE probe sheaths where oropharyngeal flora hid safe from wipes—while electrical leakage testing also prevents catastrophic intra-esophageal cardiac micro-shock!',
    ev: 'E-28, E-30'
  },
  {
    id: 'q278',
    mod: 'm8',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'International outbreaks of Burkholderia cepacia complex, Paraburkholderia, and Pseudomonas aeruginosa bloodstream and surgical-site infections have repeatedly been traced to ultrasound coupling gel. Which ultrasound gel stewardship rules are mandatory across wards, ICUs, and operating rooms?',
    opts: [
      'Refill ("top off") small bedside squeeze bottles weekly from a 5-liter bulk jug and keep them warm in a 38°C tap-water bath',
      'Non-sterile multi-use gel is acceptable for central venous catheterization as long as skin is prepped with 2% chlorhexidine AFTER wiping off the gel',
      'Microwave multi-use plastic gel bottles for 60 seconds every morning to sterilize Burkholderia',
      'Use ONLY SINGLE-USE STERILE ultrasound gel packets (plus a sterile transducer sheath!) for ALL percutaneous invasive procedures (central/arterial lines, regional nerve blocks, paracentesis/thoracentesis, biopsies), intraoperative scans, mucous-membrane scans, and scans over non-intact skin/fresh surgical dressings; for routine intact-skin scans, NEVER refill/"top off" multi-use bottles, discard on expiration/contamination, and NEVER warm gel bottles in wet water baths (use dry-heat warmers ONLY if clinically essential)!'
    ],
    ans: 3,
    expl: 'Burkholderia cepacia complex intrinsically resists parabens/preservatives inside non-sterile ultrasound gel and thrives in warm water-bath bottle warmers! Applying non-sterile gel to skin right before needle puncture drives live B. cepacia straight through the needle track into the bloodstream.',
    ev: 'E-30'
  },
  {
    id: 'q279',
    mod: 'm8',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When manually soaking an endocavitary or TEE ultrasound probe inside a vertical tube of liquid HLD (where the non-submersible electrical connector cable and sometimes proximal handle sit above the liquid level), what cross-contamination gap frequently occurs and how is it prevented?',
    opts: [
      'Secretions on the clinician\'s gloved scanning hand heavily contaminate the probe HANDLE, strain-relief collar, and proximal cable, which are NOT submerged in open-tube liquid baths—so if only the distal shaft gets HLD, pathogens on the handle recontaminate the next clinician\'s gloves and keyboard! Staff must meticulously clean AND disinfect the entire handle, collar, and cable with IFU-approved virucidal/mycobactericidal wipes (or use enclosed whole-probe H2O2 HLD chambers validated to disinfect both shaft AND handle simultaneously), then store probes covered vertically!',
      'Probe handles never touch gloves during transvaginal ultrasound so they require no wiping',
      'Submerge the unsealed metal multi-pin computer connector plug completely underwater in 2.4% glutaraldehyde',
      'Wrap dirty probe handles permanently in cloth surgical tape for better grip'
    ],
    ans: 0,
    expl: 'Audit studies found >80% of "clean ready" endocavitary probe handles harbored MRSA, enteric Gram-negatives, or HPV DNA when manual soaking tubes only covered the distal shaft while the handle was ignored! Whole-probe HLD (or strict coordinated shaft HLD + handle/cable disinfection) plus clean vertical protective hanging closes this loop.',
    ev: 'E-28, E-30'
  },
  {
    id: 'q280',
    mod: 'm8',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why must every endoscopy, bronchoscopy, TEE, and endocavitary ultrasound unit maintain an unbroken, auditable Patient-to-Device Reprocessing Traceability Log for every single procedure?',
    opts: [
      'Only for hospital billing reimbursement of disposable biopsy forceps',
      'Linking each patient\'s unique medical record number and procedure date/time to the exact scope/probe serial number, leak-test result, manual-cleaning technician ID, AER/basin ID, HLD lot/MEC pass verification, and cycle printout provides both real-time quality gatekeeping AND pinpoint epidemiological lookback—so if an AER filter ruptures, an MEC fails, or a CRE/TB index case is identified, IPC can immediately identify the exact exposed cohort and quarantine the exact offending scope rather than blindly notifying thousands of patients!',
      'Traceability logs are only needed during weeks when a duodenoscope tests positive for Klebsiella',
      'Recording the scope model name ("Olympus colonoscope") without its unique serial number is sufficient for outbreak tracking'
    ],
    ans: 1,
    expl: 'Without serial-number-level scope-to-patient + AER-to-scope traceability, a single reprocessing failure forces a hospital to issue terrifying bloodborne-pathogen lookback letters to every patient scoped in the entire department over months—and leaves IPC blind to which specific serial-numbered scope carries a shredded channel or contaminated elevator!',
    ev: 'E-30, E-69'
  }
);
