/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   LITERATURE_DB — 50 Landmark WHO, CDC/HICPAC, APIC, SHEA/IDSA & ASTM/AAMI/ISO/USP
   Evidence-Based Guidelines & Standards Compendium (Synthesized Original Text)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
LITERATURE_DB.push(
  /* --- WORLD HEALTH ORGANIZATION (WHO), UNICEF & GTFCC --- */
  {
    id: 'lit-01', org: 'WHO', code: 'ISBN 978-92-4-154992-9', year: '2016',
    title: 'WHO Guidelines on Core Components of Infection Prevention and Control Programmes at the National and Acute Health Care Facility Level',
    modules: ['m1', 'm30'], evidence: 'E-01',
    keyTakeaways: 'Defines the 8 foundational Core Components (IPC programme, guidelines, education/training, HAI surveillance, multimodal strategies, monitoring/audit & feedback, workload/staffing/bed occupancy <=1 patient per bed, and built environment/WASH/materials). Strong emphasis on CC5 5-element multimodal implementation.'
  },
  {
    id: 'lit-02', org: 'WHO', code: 'ISBN 978-92-4-151694-5', year: '2019',
    title: 'Minimum Requirements for Infection Prevention and Control Programmes',
    modules: ['m1', 'm26', 'm30'], evidence: 'E-02',
    keyTakeaways: 'Stratifies non-negotiable baseline IPC requirements across National, Primary, Secondary (~1 dedicated IPC focal person per 250 beds), and Tertiary care facilities so resource-constrained clinics establish safe minimum standards before advancing.'
  },
  {
    id: 'lit-03', org: 'WHO', code: 'WHO/HIS/SDS/2018.9', year: '2018',
    title: 'Infection Prevention and Control Assessment Framework (IPCAF) at the Facility Level',
    modules: ['m1', 'm30'], evidence: 'E-49',
    keyTakeaways: 'Structured 800-point diagnostic self-assessment tool scoring 0–100 points per Core Component across 4 maturity tiers: Inadequate (0–200), Basic (201–400), Intermediate (401–600), and Advanced (601–800), including the >=20 L/1,000 patient-days ABHR benchmark.'
  },
  {
    id: 'lit-04', org: 'WHO', code: 'WHA76.11 / ISBN 978-92-4-009692-9', year: '2023–2024',
    title: 'Global Strategy on Infection Prevention and Control & Global Action Plan and Monitoring Framework 2024–2030',
    modules: ['m1', 'm30'], evidence: 'E-03',
    keyTakeaways: 'Sets 8 strategic directions and global 2030 targets so all countries establish active, funded IPC programs integrated with AMR, WASH, patient safety, and health-emergency preparedness.'
  },
  {
    id: 'lit-05', org: 'WHO', code: 'ISBN 978-92-4-159790-6 & WHO/IER/PSP/2010.5', year: '2009–2010',
    title: 'WHO Guidelines on Hand Hygiene in Health Care, Technical Reference Manual & Guide to Local Production of WHO-Recommended Handrub Formulations',
    modules: ['m2'], evidence: 'E-05, E-06',
    keyTakeaways: 'Establishes My 5 Moments observation methodology, 20–30 s ABHR vs 40–60 s handwash durations, Glove Pyramid rules, and exact local production recipes for Formulation I (80% v/v ethanol) and Formulation II (75% v/v isopropanol) with 1.45% glycerol, 0.125% sporicidal H2O2, and mandatory 72-hour bottle quarantine.'
  },
  {
    id: 'lit-06', org: 'WHO', code: 'ISBN 978-92-4-155047-5', year: '2018',
    title: 'WHO Global Guidelines for the Prevention of Surgical Site Infection (2nd Edition)',
    modules: ['m11'], evidence: 'E-33',
    keyTakeaways: '29 evidence-based recommendations across pre-, intra-, and post-operative phases: clippers over razors, alcoholic CHG skin prep, SAP <=120 min pre-incision, normothermia, blood glucose control, wound protectors, and strong recommendation AGAINST continuing antibiotic prophylaxis after incision closure even with surgical drains.'
  },
  {
    id: 'lit-07', org: 'WHO', code: 'ISBN 978-92-4-155017-8', year: '2017',
    title: 'Guidelines for the Prevention and Control of Carbapenem-Resistant Enterobacteriaceae, Acinetobacter baumannii and Pseudomonas aeruginosa in Health Care Facilities',
    modules: ['m17'], evidence: 'E-52',
    keyTakeaways: '8 core recommendations: multimodal IPC, hand hygiene, active rectal/perirectal surveillance cultures for asymptomatic CRE colonization, Contact Precautions, single-room isolation/cohorting, 1,000 ppm hypochlorite environmental cleaning, targeted (epi-driven only) sink/environmental cultures, and audit/feedback.'
  },
  {
    id: 'lit-08', org: 'WHO', code: 'ISBN 978-92-4-006238-2', year: '2022',
    title: 'The WHO AWaRe (Access, Watch, Reserve) Antibiotic Book',
    modules: ['m16'], evidence: 'E-54',
    keyTakeaways: 'Classifies >250 antibiotics into Access (narrow-spectrum low-resistance first-line; global >=60% GPW13 / >=70% UNGA 2030 target), Watch (higher resistance/C. diff potential: 3rd-gen cephalosporins, fluoroquinolones, carbapenems, vancomycin), and Reserve (last-resort MDR agents: colistin, ceftazidime-avibactam, linezolid), while emphasizing zero-antibiotic care for viral syndromes.'
  },
  {
    id: 'lit-09', org: 'WHO', code: 'ISBN 978-92-4-155051-2', year: '2019',
    title: 'WHO Guidelines on Tuberculosis Infection Prevention and Control (2019 Update)',
    modules: ['m20'], evidence: 'E-72',
    keyTakeaways: 'Three-tier TB control hierarchy: (1) Administrative controls (respiratory triage, cough etiquette, prompt isolation, FAST active finding & effective therapy), (2) Environmental controls (natural/mechanical ventilation >=12 ACH, upper-room 254 nm germicidal UV), and (3) Particulate respiratory protection programs.'
  },
  {
    id: 'lit-10', org: 'WHO', code: 'ISBN 978-92-4-004323-7 & 978-92-4-154856-4', year: '2014 / 2022',
    title: 'WHO/UNICEF WASH FIT (2nd Ed., 2022) & WHO Safe Management of Wastes from Health-Care Activities ("Blue Book", 2nd Ed.)',
    modules: ['m12', 'm26'], evidence: 'E-36, E-37',
    keyTakeaways: 'Establishes climate-resilient WASH risk cycles, 0.2–0.5 mg/L drinking-water free chlorine residuals, >=1 toilet per 20 inpatients, 3-bin waste segregation, 3/4 sharps container fill limit, non-burn steam waste treatment, and safe cytotoxic/mercury/anatomical disposal.'
  },
  {
    id: 'lit-11', org: 'WHO', code: 'ISBN 978-92-4-150890-8 & PAHO/WHO Decontamination Manual', year: '2015–2016',
    title: 'WHO Guideline on the Use of Safety-Engineered Syringes & WHO Decontamination and Reprocessing of Medical Devices for Health-Care Facilities',
    modules: ['m2', 'm6', 'm12'], evidence: 'E-09, E-27',
    keyTakeaways: 'Mandates global transition to Reuse Prevention (RUP) and Sharps Injury Prevention (SIP) syringes and standardizes 3-zone unidirectional CSSD design, manual/mechanical cleaning, and 121 C / 134 C steam sterilization quality assurance.'
  },
  {
    id: 'lit-12', org: 'WHO', code: 'ISBN 978-92-4-001131-1', year: '2020',
    title: 'WHO Laboratory Biosafety Manual (4th Edition) & Infectious Substances Shipping Regulations',
    modules: ['m28'], evidence: 'E-47',
    keyTakeaways: 'Replaces rigid BSL numbers alone with evidence-based local risk assessment: Core Requirements (GMPP, handwashing, pipetting aids), Heightened Control Measures (Class II BSCs, sealed centrifuge rotors), Maximum Containment, and IATA/WHO Triple Packaging for UN 2814 (P620) and UN 3373 (P650).'
  },
  {
    id: 'lit-13', org: 'WHO', code: 'ISBN 978-92-4-154936-3 & 978-92-4-159541-4', year: '2007 / 2015',
    title: 'WHO Recommendations for Prevention and Treatment of Maternal Peripartum Infections & Safe Preparation of Powdered Infant Formula',
    modules: ['m18', 'm21'], evidence: 'E-64, E-73',
    keyTakeaways: 'Mandates pre-incision (not post-clamp) IV cesarean prophylaxis, pre-cesarean povidone-iodine/CHG vaginal cleansing, minimal digital vaginal exams, and reconstituting powdered infant formula with water >=70 °C when sterile liquid formula is unavailable to kill Cronobacter sakazakii.'
  },
  {
    id: 'lit-14', org: 'WHO', code: 'GTFCC Technical Note (2019) & WHO/CDS/CSR/APH/2000.3', year: '2000 / 2019 / 2020',
    title: 'WHO/GTFCC Cholera Treatment Structure IPC, WHO Safe Management of a Dead Body & WHO TSE/Prion Infection Control Guidelines',
    modules: ['m18', 'm29'], evidence: 'E-57, E-58, E-66',
    keyTakeaways: 'Defines the 3 cholera chlorine tiers (2% stool/corpses, 0.2% surfaces/cots/PPE, 0.05% emergency hand fallback), VHF double-bagging without washing/autopsy, and WHO 1N NaOH / 20,000 ppm NaOCl + extended autoclave CJD prion protocols.'
  },

  /* --- CDC / HICPAC / NIOSH / USPHS --- */
  {
    id: 'lit-15', org: 'CDC / HICPAC', code: 'HICPAC Core Practices (Updated Nov 2022 / 2024)', year: '2022–2024',
    title: 'CDC Core Infection Prevention and Control Practices for Safe Healthcare Delivery in All Settings',
    modules: ['m1', 'm2', 'm26'], evidence: 'E-04, E-08',
    keyTakeaways: 'Unifies 8 non-negotiable IPC pillars across acute, ambulatory, dental, dialysis, and long-term care: leadership support, competency-based training, patient education, performance monitoring, Standard Precautions (incl. One & Only injection rules), Transmission-Based Precautions, temporary invasive device review, and occupational health.'
  },
  {
    id: 'lit-16', org: 'CDC / HICPAC', code: 'Siegel JD et al. AJIC 2007;35(10 Suppl 2):S65–S164 (Updated Sept 2024)', year: '2007 / 2024',
    title: '2007 Guideline for Isolation Precautions: Preventing Transmission of Infectious Agents in Healthcare Settings (including Appendix A & Table B.1)',
    modules: ['m3', 'm4', 'm19', 'm20', 'm22', 'm27'], evidence: 'E-11, E-12, E-67, E-68',
    keyTakeaways: 'Authoritative reference for Standard, Contact, Droplet, Airborne, and Protective Environment precautions, syndromic empiric triage (Table 2), Appendix A pathogen-by-pathogen isolation durations (updated Sept 2024 with Nipah/Andes), and logarithmic ACH air-clearance times (Table B.1).'
  },
  {
    id: 'lit-17', org: 'CDC / HICPAC', code: 'Boyce JM, Pittet D. MMWR 2002;51(RR-16) & CDC Clean Hands Clinical Safety', year: '2002 / 2024',
    title: 'Guideline for Hand Hygiene in Health-Care Settings',
    modules: ['m2'], evidence: 'E-07',
    keyTakeaways: 'Establishes superiority of 60%–95% alcohol-based handrubs over soap for non-soiled hands, mandatory soap-and-water washing for visible soil/blood, Bacillus anthracis, C. difficile spores, and Norovirus outbreaks, and <1/4 inch (<6 mm) natural nail rule without artificial nails in high-risk units.'
  },
  {
    id: 'lit-18', org: 'CDC / HICPAC', code: 'Rutala WA, Weber DJ. CDC 2008 (Updated May 2019 / July 2024)', year: '2008 / 2024',
    title: 'Guideline for Disinfection and Sterilization in Healthcare Facilities',
    modules: ['m5', 'm6', 'm7', 'm8', 'm25'], evidence: 'E-26, E-27, E-28, E-59',
    keyTakeaways: 'Definitive technical reference on Spaulding Classification, steam sterilization parameters (Table 7), chemical HLDs (glutaraldehyde, OPA cystoscopy contraindication, H2O2, PAA + mandatory MEC testing), low-temp sterilization, phenolic NICU ban, and 5,000 ppm sodium hypochlorite adenovirus tonometer disinfection.'
  },
  {
    id: 'lit-19', org: 'CDC / HICPAC', code: 'Sehulster L, Chinn RY. MMWR 2003;52(RR-10) (Updated July 2019 / 2024)', year: '2003 / 2024',
    title: 'Guidelines for Environmental Infection Control in Health-Care Facilities & CDC/ICAN Global Environmental Cleaning Best Practices',
    modules: ['m5', 'm12', 'm27'], evidence: 'E-22, E-23, E-24, E-38, E-46',
    keyTakeaways: 'Covers HVAC engineering specs (AIIR, PE, OR), Construction ICRA Classes I–IV, Legionella water management, blood spill hypochlorite dilutions (1:100 smooth vs 1:10 large/porous), clean-to-dirty environmental cleaning workflows, and hospital laundry thermal/chemical parameters.'
  },
  {
    id: 'lit-20', org: 'CDC / HICPAC', code: 'O’Grady NP et al. CID 2011;52(9):e162–e193 (Updated 2017)', year: '2011 / 2017',
    title: 'Guidelines for the Prevention of Intravascular Catheter-Related Infections',
    modules: ['m9'], evidence: 'E-31, E-63',
    keyTakeaways: 'Establishes subclavian site preference (IJ in advanced CKD/dialysis), maximal sterile barrier, >0.5% alcoholic CHG, PIV 72–96 h vs clinically indicated rules (<48 h for field lines; midline/PICC if >6 days), arterial transducer q96h replacement, and umbilical arterial (<=5 d) / venous (<=14 d) dwell limits.'
  },
  {
    id: 'lit-21', org: 'CDC / HICPAC', code: 'Gould CV et al. ICHE 2010;31(4):319–326 (Updated June 2019)', year: '2009 / 2019',
    title: 'Guideline for Prevention of Catheter-Associated Urinary Tract Infections (CAUTI)',
    modules: ['m10'], evidence: 'E-32',
    keyTakeaways: 'Defines strict appropriate vs inappropriate indwelling urethral catheter indications, aseptic insertion, closed unobstructed dependent drainage (bag below bladder, off floor), needleless port sampling, and nurse-driven daily removal reminders.'
  },
  {
    id: 'lit-22', org: 'CDC / HICPAC', code: 'CDC LTC PPE Guidance (Updated April 2024) & CMS Memo QSO-24-08-NH', year: '2022–2024',
    title: 'Implementation of Personal Protective Equipment (PPE) Use in Nursing Homes to Prevent Spread of MDROs (Enhanced Barrier Precautions)',
    modules: ['m26'], evidence: 'E-51',
    keyTakeaways: 'Introduces Enhanced Barrier Precautions (EBP): gown and gloves during 8 high-contact care activities for nursing-home residents with targeted MDROs OR chronic wounds/indwelling medical devices regardless of MDRO status, preserving social dining/group participation without room isolation.'
  },
  {
    id: 'lit-23', org: 'CDC / HICPAC', code: 'CDC Hospital AMS Core Elements (2019 Update)', year: '2019',
    title: 'Core Elements of Hospital Antibiotic Stewardship Programs',
    modules: ['m16'], evidence: 'E-55',
    keyTakeaways: 'Specifies the 7 Hospital Core Elements: Leadership Commitment, Accountability, Pharmacy Expertise, Action (priority prospective audit & feedback and/or preauthorization + facility syndrome guidelines & diagnostic stewardship), Tracking (DOT / NHSN AU SAAR), Reporting, and Education.'
  },
  {
    id: 'lit-24', org: 'CDC / HICPAC', code: 'CDC CRE Guidance (2025), Candida auris Guidance (2024) & VHF/Mpox Guidance', year: '2024–2025',
    title: 'CDC Guidance for Control of CRE, Candida auris (EPA List P), Mpox & Viral Hemorrhagic Fevers',
    modules: ['m17', 'm19'], evidence: 'E-44, E-45, E-53',
    keyTakeaways: 'Details CP-CRE screening after international hospitalization (<6 mo), C. auris axilla/groin screening and quaternary-ammonium failure requiring EPA List P/sporicidal agents, Mpox lesion re-epithelialization clearance, and VHF Level 4 PPE + Trained Observer unidirectional doffing.'
  },
  {
    id: 'lit-25', org: 'CDC / HICPAC', code: 'CDC Dental Summary (2016), Dialysis Safety, NICU Guidelines (2020–2024) & CJD (2026)', year: '2016–2026',
    title: 'CDC Specialty IPC Guidelines: Dental Settings, Chronic Hemodialysis, NICU CLABSI/S. aureus, Group B Strep & CJD Prions',
    modules: ['m21', 'm23', 'm24', 'm29'], evidence: 'E-42, E-43, E-57, E-64, E-65',
    keyTakeaways: 'Covers mandatory dental handpiece autoclaving & <=500 CFU/mL DUWL limit, dialysis HBsAg room/machine dedication & transducer checks, NICU preterm skin antisepsis & breastmilk safety, 36–37 wk GBS screening, and CJD neurosurgical prion controls.'
  },
  {
    id: 'lit-26', org: 'CDC / HICPAC', code: 'CDC Stacks 182187 & FDA Duodenoscope Safety Communications', year: '2018–2024',
    title: 'Essential Elements of a Reprocessing Program for Flexible Endoscopes & Supplemental Duodenoscope Measures',
    modules: ['m8'], evidence: 'E-30, E-69',
    keyTakeaways: 'Establishes the 8-step endoscope reprocessing loop, borescope inspection, forced instrument-air channel drying, and FDA transition toward disposable elevator endcaps or single-use duodenoscopes to eliminate CRE elevator-channel biofilm.'
  },

  /* --- SHEA / IDSA / APIC ACUTE-CARE COMPENDIUM (2022–2023 UPDATES) --- */
  {
    id: 'lit-27', org: 'SHEA / IDSA / APIC', code: 'Klompas M et al. ICHE 2022;43(6):687–713 (doi:10.1017/ice.2022.88)', year: '2022',
    title: 'Strategies to Prevent Ventilator-Associated Pneumonia, Ventilator-Associated Events, and Nonventilator Hospital-Acquired Pneumonia in Acute-Care Hospitals: 2022 Update',
    modules: ['m10'], evidence: 'E-34, E-60',
    keyTakeaways: 'Landmark clinical shift: recommends daily mechanical TOOTHBRUSHING WITHOUT routine oral chlorhexidine (oral CHG moved to Not Recommended due to lack of mortality benefit and potential signal of increased ICU mortality), paired SAT+SBT, early mobility, subglottic drainage ETTs, and dedicated NV-HAP prevention.'
  },
  {
    id: 'lit-28', org: 'SHEA / IDSA / APIC', code: 'Buetti N et al. ICHE 2022;43(5):553–569 (doi:10.1017/ice.2022.87)', year: '2022',
    title: 'Strategies to Prevent Central Line-Associated Bloodstream Infections (CLABSI) in Acute-Care Hospitals: 2022 Update',
    modules: ['m9'], evidence: 'E-61',
    keyTakeaways: 'Elevates subclavian site preference in ICU, real-time ultrasound-guided insertion, CHG-containing dressings (>2 mo), daily ICU CHG bathing (>2 mo), and routine non-blood/non-lipid IV administration set replacement at intervals up to 7 days to Essential Practices.'
  },
  {
    id: 'lit-29', org: 'SHEA / IDSA / APIC', code: 'Patel PK et al. ICHE 2023;44(8):1209–1231 (doi:10.1017/ice.2023.137)', year: '2023',
    title: 'Strategies to Prevent Catheter-Associated Urinary Tract Infections (CAUTI) in Acute-Care Hospitals: 2023 Update',
    modules: ['m10', 'm16'], evidence: 'E-61',
    keyTakeaways: 'Prioritizes avoiding catheterization via bladder scanners/external catheters/intermittent straight catheterization, daily electronic/nurse-driven removal prompts, and diagnostic stewardship of urine cultures to stop unnecessary antibiotic treatment of asymptomatic catheter bacteriuria.'
  },
  {
    id: 'lit-30', org: 'SHEA / IDSA / APIC', code: 'Calderwood MS et al. ICHE 2023;44(5):695–720 (doi:10.1017/ice.2023.67)', year: '2023',
    title: 'Strategies to Prevent Surgical Site Infections (SSI) in Acute-Care Hospitals: 2023 Update',
    modules: ['m11'], evidence: 'E-62',
    keyTakeaways: 'Moves combined oral + mechanical bowel prep before elective colorectal surgery, vaginal antisepsis before cesarean delivery, dual alcohol+antiseptic skin prep, postoperative glucose 110–150 mg/dL, and stopping antibiotic prophylaxis at closure into Essential Practices.'
  },
  {
    id: 'lit-31', org: 'SHEA / IDSA / APIC', code: 'Popovich KJ et al. ICHE 2023;44(7):1039–1067 & Kociolek LK et al. ICHE 2023;44(4):527–549', year: '2023',
    title: 'Strategies to Prevent MRSA Transmission/Infection & Clostridioides difficile Infections in Acute-Care Hospitals: 2023 Updates',
    modules: ['m16', 'm17', 'm18'], evidence: 'E-62',
    keyTakeaways: 'Elevates antimicrobial stewardship and targeted/universal ICU CHG bathing + nasal decolonization for MRSA; establishes C. difficile diagnostic stewardship (test ONLY patients with >=3 unexplained unformed stools in 24 h without recent laxatives; zero repeat/cure testing) plus sporicidal cleaning.'
  },
  {
    id: 'lit-32', org: 'SHEA / IDSA / APIC', code: 'Glowicz JB et al. ICHE 2023;44(3):355–376', year: '2023',
    title: 'Strategies to Prevent Healthcare-Associated Infections Through Hand Hygiene: 2022 Update',
    modules: ['m2'], evidence: 'E-05, E-07',
    keyTakeaways: 'Emphasizes healthy skin/fingernail care (preventing irritant dermatitis), ergonomic bedside ABHR dispenser placement within clinical line-of-sight, appropriate glove stewardship (avoiding unnecessary prolonged gloving), and multi-method adherence monitoring.'
  },

  /* --- ASSOCIATION FOR PROFESSIONALS IN INFECTION CONTROL AND EPIDEMIOLOGY (APIC) --- */
  {
    id: 'lit-33', org: 'APIC', code: 'Billings C et al. AJIC 2019;47(6):602–608', year: '2019',
    title: 'APIC Infection Preventionist (IP) Competency Model',
    modules: ['m1', 'm30'], evidence: 'E-04',
    keyTakeaways: 'Places Patient Safety at the core across 4 career stages (Novice, Becoming Proficient, Proficient/CIC, Expert) and 6 domains: Leadership, IPC Operations, IPC Informatics, Quality Improvement, Professional Stewardship, and Research.'
  },
  {
    id: 'lit-34', org: 'APIC', code: 'APIC Public Implementation Guides (apic.org)', year: '2014–2025',
    title: 'APIC Implementation Guides: CLABSI, CAUTI, Endoscope Reprocessing, Hemodialysis, Hand Hygiene & Point-of-Care Testing (2025)',
    modules: ['m8', 'm9', 'm10', 'm23', 'm28'], evidence: 'E-35, E-48',
    keyTakeaways: 'Operationalizes bedside workflow audits, glucometer disinfection after every patient, single-use auto-disabling lancets, hemodialysis station separation, and human-factors implementation tools.'
  },
  {
    id: 'lit-35', org: 'APIC', code: 'APIC / SHEA / CSTE Public Position Papers', year: '2016–2024',
    title: 'APIC Position Papers on Safe Injection, Drug Diversion Prevention, Mandatory HCW Immunization & IP Role in Antimicrobial Stewardship',
    modules: ['m2', 'm15', 'm16'], evidence: 'E-08, E-35, E-39',
    keyTakeaways: 'Highlights controlled-substance tampering/diversion by healthcare staff as a hidden cause of Gram-negative and HCV bloodstream outbreaks, alongside co-leadership of IPC and AMS programs.'
  },

  /* --- ASTM INTERNATIONAL, ANSI/AAMI/ISO, NIOSH, ASHRAE, USP & DHIS2 --- */
  {
    id: 'lit-36', org: 'ASTM / AAMI / ISO / USP', code: 'ASTM F2100 (with F2101, F2299 & F1862)', year: '2023',
    title: 'ASTM F2100 Standard Specification for Performance of Materials Used in Medical Face Masks',
    modules: ['m4'], evidence: 'E-16',
    keyTakeaways: 'Public FDA-recognized 3-tier medical mask barrier matrix: Level 1 (>=95% BFE/PFE, 80 mmHg synthetic blood, Delta P <5.0 mm H2O/cm2), Level 2 (>=98% BFE/PFE, 120 mmHg, Delta P <6.0), and Level 3 (>=98% BFE/PFE, 160 mmHg OR/trauma splash protection, Delta P <6.0), all Class 1 flame spread.'
  },
  {
    id: 'lit-37', org: 'ASTM / AAMI / ISO / USP', code: '42 CFR Part 84 & OSHA 29 CFR 1910.134', year: 'Current',
    title: 'NIOSH Particulate Air-Purifying Respirator Certification (N95 / N99 / P100) & FDA Surgical N95 Clearance',
    modules: ['m3', 'm4', 'm20'], evidence: 'E-17',
    keyTakeaways: 'Certifies N95 filtration >=95% against most-penetrating ~0.3 um charge-neutralized NaCl aerosol at 85 L/min; Surgical N95 adds ASTM F1862 high-velocity arterial blood splash resistance; requires medical clearance, annual qualitative/quantitative fit testing, and every-entry user seal check.'
  },
  {
    id: 'lit-38', org: 'ASTM / AAMI / ISO / USP', code: 'ANSI/AAMI PB70 (with AATCC 42/127, ASTM F1670 & ASTM F1671)', year: '2022',
    title: 'ANSI/AAMI PB70 Liquid Barrier Performance and Classification of Protective Apparel and Drapes',
    modules: ['m4', 'm19'], evidence: 'E-20',
    keyTakeaways: 'Defines 4 gown/drape critical-zone barrier levels: Level 1 (AATCC 42 <=4.5 g), Level 2 (<=1.0 g & AATCC 127 >=20 cm H2O), Level 3 (<=1.0 g & >=50 cm H2O), and Level 4 (surgical gowns passing ASTM F1671 Phi-X174 bacteriophage surrogate viral penetration; surgical drapes passing ASTM F1670 synthetic blood).'
  },
  {
    id: 'lit-39', org: 'ASTM / AAMI / ISO / USP', code: 'ASTM D3577, D3578, D6319, D5250, D5151 & 21 CFR 800.20', year: 'Current',
    title: 'ASTM Medical Glove Specifications & FDA 1,000 mL Water-Leak Pinhole AQL Standards',
    modules: ['m4'], evidence: 'E-18',
    keyTakeaways: 'Specifies tensile strength and FDA Acceptable Quality Limits under ASTM D5151 1,000 mL pinhole testing: sterile surgical gloves (D3577) require stricter AQL <=1.5; patient examination gloves (nitrile D6319, latex D3578, vinyl D5250) require AQL <=2.5.'
  },
  {
    id: 'lit-40', org: 'ASTM / AAMI / ISO / USP', code: 'ASTM D6978', year: 'Current',
    title: 'ASTM D6978 Standard Practice for Assessment of Resistance of Medical Gloves to Permeation by Chemotherapy Drugs',
    modules: ['m4', 'm25'], evidence: 'E-19',
    keyTakeaways: 'Tests medical gloves against a panel of >=9 antineoplastic drugs (incl. carmustine and thiotepa) at body temperature (35 °C) up to 240 min using a strict breakthrough threshold of 0.01 ug/cm2/min (10x stricter than industrial ASTM F739 at 0.1 ug/cm2/min).'
  },
  {
    id: 'lit-41', org: 'ASTM / AAMI / ISO / USP', code: 'ASTM E1174, ASTM E2755 & ASTM E1115', year: 'Current',
    title: 'ASTM In-Vivo Healthcare Personnel Handwash, Handrub & Surgical Hand Scrub Efficacy Test Methods',
    modules: ['m2'], evidence: 'E-10',
    keyTakeaways: 'E1174 evaluates antimicrobial handwashes, E2755 evaluates ABHR under realistic low-soil clinical rub volumes without artificial hand wetting, and E1115 evaluates immediate and 6-hour persistent glove-juice bacterial suppression for surgical scrubs/rubs.'
  },
  {
    id: 'lit-42', org: 'ASTM / AAMI / ISO / USP', code: 'ASTM E1053, ASTM E2197 & EPA Lists K / P / Q', year: 'Current',
    title: 'ASTM Hard-Surface Virucidal & Quantitative Disk Carrier Disinfectant Test Methods & EPA Antimicrobial Lists',
    modules: ['m5', 'm18', 'm19'], evidence: 'E-25, E-44',
    keyTakeaways: 'Evaluates disinfectant log-reduction on non-porous carriers in soil loads; anchors EPA List K (C. difficile sporicidals), EPA List P (Candida auris claims), and EPA List Q (Emerging Viral Pathogens).'
  },
  {
    id: 'lit-43', org: 'ASTM / AAMI / ISO / USP', code: 'ANSI/AAMI ST79, ISO 11140-1, ASTM F88 & ASTM F1929', year: 'Current',
    title: 'Comprehensive Steam Sterilization Quality Assurance & Sterile Barrier Packaging Seal Standards',
    modules: ['m6', 'm7'], evidence: 'E-27, E-29',
    keyTakeaways: 'Defines CSSD zoning, ISO 11140-1 Class 1–6 chemical indicators, Bowie-Dick dynamic air-removal tests, biological indicator quarantine for implants, ASTM F88 pouch seal peel strength, and ASTM F1929 dye-penetration channel-leak detection (>=50 um).'
  },
  {
    id: 'lit-44', org: 'ASTM / AAMI / ISO / USP', code: 'ANSI/AAMI/ISO 13959, ISO 11663 & ISO 23500-3/5', year: 'Current',
    title: 'Water for Hemodialysis and Related Therapies & Quality of Dialysis Fluid Standards',
    modules: ['m23'], evidence: 'E-56',
    keyTakeaways: 'Public regulatory benchmarks: hemodialysis water <100 CFU/mL (action >=50 CFU/mL) and <0.25 EU/mL endotoxin (action >=0.125 EU/mL); conventional dialysate <100 CFU/mL & <0.5 EU/mL; ultrapure dialysis fluid <0.1 CFU/mL & <0.03 EU/mL; total chlorine <0.1 mg/L.'
  },
  {
    id: 'lit-45', org: 'ASTM / AAMI / ISO / USP', code: 'ANSI/ASHRAE/ASHE Standard 170 & ASHRAE Standard 188', year: 'Current',
    title: 'Ventilation of Health Care Facilities & Legionellosis Risk Management for Building Water Systems',
    modules: ['m27'], evidence: 'E-46',
    keyTakeaways: 'Specifies pressure relationships, minimum outdoor & total ACH, filtration (MERV/HEPA), and temperature/humidity across OR, AIIR, PE, bronchoscopy, and CSSD spaces, alongside multi-disciplinary hospital Water Management Programs to control Legionella.'
  },
  {
    id: 'lit-46', org: 'ASTM / AAMI / ISO / USP', code: 'USP General Chapters <797> & <800> / NIOSH Hazardous Drug Guidance', year: '2023',
    title: 'Pharmaceutical Compounding — Sterile Preparations (<797>) & Hazardous Drugs Handling in Healthcare Settings (<800>)',
    modules: ['m25'], evidence: 'E-70',
    keyTakeaways: 'Public regulatory framework requiring ISO Class 5 primary airflow hoods inside positive-pressure cleanrooms for non-hazardous sterile compounding vs externally vented negative-pressure containment secondary rooms, CSTDs, and ASTM D6978 double-gloving for hazardous antineoplastics.'
  },
  {
    id: 'lit-47', org: 'ASTM / AAMI / ISO / USP', code: 'AAO / ASCRS / ASORN OICS TASS Task Force Guidelines', year: '2017–2018',
    title: 'Guidelines for the Cleaning and Sterilization of Intraocular Surgical Instruments & Ophthalmic Tonometer Disinfection',
    modules: ['m25'], evidence: 'E-59',
    keyTakeaways: 'Prevents Toxic Anterior Segment Syndrome (TASS) by mandating immediate sterile distilled/deionized water flushing of phaco/I&A lumens, avoiding routine enzymatic detergent residue and shared general ultrasonic baths, and enforcing 5,000 ppm bleach + thorough rinse on reusable tonometers.'
  },
  {
    id: 'lit-48', org: 'CDC / HICPAC', code: 'USPHS / CDC / NTCA Occupational Health & PEP Guidelines', year: '2013–2025',
    title: 'Occupational Exposure Management for HIV, HBV, HCV & Healthcare Personnel Tuberculosis Screening',
    modules: ['m15', 'm20'], evidence: 'E-39, E-72',
    keyTakeaways: 'Establishes urgent <=72 h 3-drug HIV PEP x 28 days, anti-HBs >=10 mIU/mL responder immunity & HBIG matrix, 3–6 week HCV RNA early detection, Day 5–21 Measles / Day 8–21 Varicella furloughs, and baseline IGRA/TST + symptom TB screening.'
  },
  {
    id: 'lit-49', org: 'WHO', code: 'DHIS2 Core Web API Specification (v2.36–v2.41+)', year: 'Current',
    title: 'DHIS2 Aggregate Health Management Information System (HMIS) dataValueSets JSON & Flat CSV Interoperability Standard',
    modules: ['m30'], evidence: 'E-74',
    keyTakeaways: 'Defines official national reporting schemas (dataSet, completeDate, period YYYYMM/YYYYQn, orgUnit, dataValues[] and 10-column positional CSV) enabling zero-PHI IPC training indicators to flow out of isolated spreadsheets into national health ministries.'
  },
  {
    id: 'lit-50', org: 'ASTM / AAMI / ISO / USP', code: 'W3C Web Cryptography API, NIST SP 800-132 & OWASP CSV Injection Defense', year: 'Current',
    title: 'Offline Healthcare Data Security: Authenticated Encryption (PBKDF2 + AES-256-GCM) & Spreadsheet Formula-Injection Neutralization',
    modules: ['m30'], evidence: 'E-75',
    keyTakeaways: 'Grounds the toolkit’s zero-dependency security controls: 210,000-iteration PBKDF2-HMAC-SHA256 + AES-256-GCM authenticated encryption over file://, strict recursive zero-PHI allowlists, untrusted-backup overwrite safeguards, and OWASP formula-trigger neutralization.'
  }
);
