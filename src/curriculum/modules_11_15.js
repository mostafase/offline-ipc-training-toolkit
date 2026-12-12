/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   Curriculum Modules 11–15 (m11–m12 Core Essentials; m13–m15 Extended Deep-Dive)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
MODULES.push(
  {
    id: 'm11', num: 11, tier: 'core',
    title: 'Surgical Site Infection (SSI) Prevention & Operating Room Asepsis',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    readMin: 8, extReadMin: 18,
    evidence: ['E-33', 'E-46', 'E-62'],
    summary: 'WHO (2018), CDC/HICPAC (2017), and SHEA/IDSA/APIC (2023) perioperative SSI prevention bundles: pre-incision antibiotic timing & zero post-op continuation, hair clippers, dual alcohol-antiseptic skin prep & fire safety, normothermia, glycemic control, colorectal prep, and OR HVAC/door discipline.',
    sections: [
      {
        heading: '1. Preoperative Preparation: Hair, Bathing, Decolonization & Prophylaxis',
        body: 'Most surgical site infections originate from endogenous flora seeded into the incision while the wound is open in the operating room. Preoperative optimization dramatically lowers inoculum before the scalpel touches skin.',
        bullets: [
          'Preoperative Bathing: Advise patients to shower or bathe with plain soap or antimicrobial soap/CHG at least the night before surgery. [E-33]',
          'Hair Removal: Do NOT remove hair unless it physically interferes with the incision. When necessary, use electric CLIPPERS immediately before surgery (outside the OR if possible) — NEVER use razors, which create microscopic epidermal nicks that multiply SSI risk. [E-33]',
          'Surgical Antibiotic Prophylaxis (SAP): Administer weight-based IV prophylaxis within 60 minutes BEFORE skin incision (within 120 minutes for vancomycin or fluoroquinolones) to achieve bactericidal tissue levels at incision. Re-dose intraoperatively if procedure duration exceeds 2 drug half-lives (e.g., q4h for cefazolin) or blood loss exceeds 1,500 mL. [E-33, E-62]',
          'STOP After Closure: Discontinue prophylactic antibiotics upon surgical incision closure in the OR — even in the presence of surgical drains! Continuing prophylaxis postoperatively does NOT prevent SSIs and drives Clostridioides difficile and antimicrobial resistance. [E-33, E-62]'
        ]
      },
      {
        heading: '2. Intraoperative Skin Antisepsis, Normothermia & Glycemic Control',
        body: 'Every intraoperative physiological and aseptic parameter works synergistically to preserve neutrophil oxidative killing inside surgical tissue:',
        bullets: [
          'Dual-Agent Alcohol Skin Prep: Prepare intact skin with an alcohol-based antiseptic solution containing chlorhexidine gluconate (CHG-alcohol) or iodophor (povidone-iodine-alcohol) unless contraindicated (mucosa, cornea, CNS/inner ear). Allow FULL DRYING TIME (typically >=3 min on hairless skin; prevent pooling in umbilicus/flanks) before draping or electrocautery to prevent catastrophic OR surgical fires! [E-33, E-62]',
          'Perioperative Normothermia: Actively warm surgical patients (forced-air warming blankets, warmed IV fluids) to maintain core temperature >=36.0 °C throughout surgery. Mild hypothermia causes subcutaneous vasoconstriction and impairs leukocyte killing. [E-33]',
          'Perioperative Glycemic Control: Maintain blood glucose <180–200 mg/dL (2023 SHEA Compendium target: 110–150 mg/dL) in BOTH diabetic and non-diabetic surgical patients for the first 24–48 hours. [E-33, E-62]',
          'Tissue Oxygenation & Wound Protectors: Maintain optimal oxygenation/perfusion; use impervious plastic wound-edge protectors in clean-contaminated gastrointestinal and biliary operations, and consider triclosan-coated sutures where available. [E-33, E-62]'
        ]
      },
      {
        heading: '3. Operating Room Ventilation, Attire & Traffic Discipline',
        body: 'Airborne skin squames shed by personnel carry Staphylococcus aureus and coagulase-negative staphylococci directly onto sterile instruments and prosthetic implants.',
        bullets: [
          'Positive-Pressure HVAC: Maintain positive air pressure (>=2.5 Pa) relative to corridors/scrub areas, >=15–20 total air changes per hour (ACH) with >=3–4 outdoor ACH, temperature 20–24 °C (68–75 °F), and relative humidity 20%–60%, supplied from ceiling diffusers and exhausted near floor level. [E-46]',
          'Door & Traffic Discipline: Keep OR doors CLOSED except for essential passage of patient, equipment, and personnel. Every door opening collapses positive-pressure differentials and doubles airborne colony counts. [E-33, E-46]',
          'Surgical Attire & Double-Gloving: Cover all head and facial hair with surgical caps/hoods; wear ASTM F2100 Level 2/3 fluid-resistant surgical masks covering nose and mouth whenever sterile trays are open; double-glove (ASTM D3577) during orthopedic/implant and high-blood-loss procedures and change outer gloves before handling implants or closing fascia. [E-16, E-18, E-62]'
        ]
      }
    ],
    table: {
      headers: ['SSI Bundle Pillar', 'Target Parameter', 'Critical Safety / Stewardship Caveat'],
      rows: [
        ['IV Antibiotic Prophylaxis', '<=60 min pre-incision (<=120 min vanco/FQ)', 'Re-dose >2 half-lives; STOP at incision closure even with drains [E-33]'],
        ['Hair Removal', 'None, or electric clippers only', 'NEVER shave with razors [E-33]'],
        ['Skin Antisepsis', 'Alcohol + CHG (or Alcohol + Iodophor)', 'Prevent pooling & wait full >=3 min dry time before cautery (OR fire risk!) [E-33, E-62]'],
        ['Core Temperature & Glucose', '>=36.0 °C · Glucose 110–150 (<180) mg/dL', 'Applies to both diabetic and non-diabetic patients [E-33, E-62]'],
        ['OR Environment', 'Positive pressure (>=2.5 Pa), >=15–20 ACH', 'Keep OR doors closed; minimize room headcount [E-46]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 11A. Procedure-Specific 2023 SHEA/IDSA/APIC Compendium Interventions',
        body: 'High-stakes procedures require targeted mucosal and colonization protocols beyond universal surgical prep: [E-62, E-64]',
        bullets: [
          'Elective Colorectal Surgery: Combine Preoperative Oral Antimicrobials (e.g., neomycin + erythromycin or metronidazole the day before surgery) WITH Mechanical Bowel Preparation (MBP), plus IV cephalosporin + metronidazole prophylaxis. Mechanical bowel prep ALONE without oral antibiotics is ineffective and not recommended!',
          'Orthopedic Joint Arthroplasty & Cardiothoracic Surgery: Screen for nasal S. aureus (MSSA/MRSA) and decolonize carriers with 5 days of intranasal mupirocin (or preoperative nasal povidone-iodine) + daily CHG washes; add vancomycin alongside cefazolin ONLY for documented MRSA colonization/allergy because vancomycin alone is inferior against MSSA!',
          'Cesarean Delivery: Administer single-dose IV cefazolin 30–60 minutes BEFORE skin incision (not after umbilical cord clamping!) and perform preoperative vaginal cleansing with povidone-iodine or low-alcohol CHG solution, especially after membrane rupture or labor. [E-62, E-64]',
          'Closure Tray Separation: In colorectal and contaminated abdominal surgeries, change contaminated surgical gloves/gowns and switch to a dedicated sterile fascial/skin closure instrument tray before closing.'
        ]
      },
      {
        heading: 'Extended 11B. CDC Surgical Wound Classification (Classes I–IV) & NHSN SSI Depth Tiers',
        body: 'Accurate wound classification stratifies expected baseline SSI risk and anchors surveillance benchmarking: [E-33, E-39]',
        bullets: [
          'Class I (Clean): Uninfected operative wound without inflammation; respiratory, alimentary, genital, and uninfected urinary tracts are NOT entered (e.g., hernia repair, thyroidectomy, total hip replacement).',
          'Class II (Clean-Contaminated): Respiratory, alimentary, genital, or urinary tracts entered under controlled conditions without unusual spillage (e.g., elective cholecystectomy, cesarean section, colectomy without gross spill).',
          'Class III (Contaminated): Open fresh accidental wounds, major break in sterile technique, gross GI spillage, or acute non-purulent inflammation.',
          'Class IV (Dirty-Infected): Old traumatic wounds with devitalized tissue, existing clinical infection, or perforated viscera (pus encountered at incision — treated with therapeutic antibiotics rather than prophylaxis).',
          'NHSN SSI Depth & Surveillance Windows: Superficial Incisional (skin/subcutis, 30-day window), Deep Incisional (fascia/muscle, 30- or 90-day window), and Organ/Space (deep anatomical space/implant, 30- or 90-day window for prosthetic implants, CABG, craniotomy, hernia, breast, spinal fusion).'
        ]
      }
    ],
    extendedTable: {
      headers: ['Antimicrobial Agent', 'Standard Adult IV Dose (<120 kg)', 'Pre-Incision Window', 'Intraoperative Re-Dosing Interval'],
      rows: [
        ['Cefazolin', '2 g IV (3 g if >=120 kg)', 'Within 60 min', 'Every 4 hours [E-33, E-62]'],
        ['Cefoxitin', '2 g IV', 'Within 60 min', 'Every 2 hours [E-33]'],
        ['Metronidazole (with Cefazolin)', '500 mg IV', 'Within 60 min', 'Generally not redosed (<12 h) [E-62]'],
        ['Vancomycin (MRSA / severe beta-lactam allergy)', '15 mg/kg IV slow infusion', 'Within 60–120 min', 'Generally not redosed in normal renal function (<8–12 h) [E-33]'],
        ['Gentamicin (alternative)', '5 mg/kg IV single dose', 'Within 60 min', 'Single dose only [E-33]']
      ]
    },
    literatureNotes: [
      'WHO Global Guidelines for the Prevention of Surgical Site Infection (2nd ed., 2018, ISBN 978-92-4-155047-5): Establishes strong global prohibition against prolonging surgical antibiotic prophylaxis after incision closure, even when surgical drains remain in place. [E-33]',
      'CDC/HICPAC Guideline for the Prevention of Surgical Site Infection (JAMA Surg 2017;152(8):784-791): Harmonizes glycemic target (<200 mg/dL), normothermia, alcohol-based skin antisepsis, and zero post-closure prophylaxis. [E-33]',
      'SHEA/IDSA/APIC Compendium: Strategies to Prevent Surgical Site Infections in Acute-Care Hospitals — 2023 Update (ICHE 2023;44(5):695-720): Elevates combined oral + mechanical colorectal bowel prep, vaginal antisepsis before cesarean delivery, and 110–150 mg/dL glucose target to Essential Practices. [E-62]'
    ],
    sopChecklist: [
      'Embed surgical antibiotic timing, weight-based dosing, 4-hour cefazolin redosing prompt, and automatic post-closure stop into the WHO Surgical Safety Checklist ("Time Out" & "Sign Out"). [E-33]',
      'Remove all razors from preoperative holding areas and operating suites; stock single-use clipper heads. [E-33]',
      'Audit alcohol-antiseptic skin prep application + mandatory 3-minute evaporation timer before surgical draping to prevent OR fires and maximize kill. [E-62]',
      'Log daily OR positive-pressure differential (>=2.5 Pa), temperature, humidity, and door-opening counts during prosthetic implant cases. [E-46]'
    ],
    pitfalls: [
      'Pitfall: Continuing "prophylactic" IV cefazolin for 3–5 days postoperatively until surgical Jackson-Pratt or chest drains are pulled — adds zero SSI protection while causing C. difficile colitis and resistant Gram-negatives. [E-33]',
      'Pitfall: Activating electrocautery before pooled chlorhexidine-alcohol prep in the umbilicus or beneath drapes has fully evaporated — causes devastating operating-room patient burns. [E-62]',
      'Pitfall: Giving vancomycin ALONE for orthopedic/cardiac prophylaxis in MRSA-negative patients — vancomycin has significantly higher MSSA surgical infection rates than cefazolin. [E-62]'
    ]
  },

  {
    id: 'm12', num: 12, tier: 'core',
    title: 'WASH FIT, Healthcare Waste Segregation, Sharps Safety & Hospital Laundry',
    tracks: ['all', 'evs', 'clinical', 'ipc_lead'],
    readMin: 7, extReadMin: 17,
    evidence: ['E-09', 'E-36', 'E-37', 'E-38', 'E-44'],
    summary: 'WHO/UNICEF WASH FIT (2022) risk-based water/sanitation/hygiene standards, WHO healthcare waste segregation & 3/4 sharps container limit, safety-engineered syringes, and thermal vs chemical hospital laundry management (including C. difficile and Candida auris containment).',
    sections: [
      {
        heading: '1. Safe Healthcare Water, Sanitation & WHO/UNICEF WASH FIT (2022)',
        body: 'No IPC program can function without reliable Water, Sanitation, and Hygiene (WASH). WHO/UNICEF WASH FIT (2nd ed., 2022) provides a continuous 5-step risk-based improvement cycle across Water, Sanitation, Health-Care Waste, Hand Hygiene, Environmental Cleaning, and Energy/Management, integrating climate resilience and gender/disability equity. [E-37]',
        bullets: [
          'Safe Hospital Water & Residual Chlorine: Provide piped safe water on-site (>=48 hours emergency storage reserve). Maintain free residual chlorine of 0.2–0.5 mg/L (ppm) at point-of-use taps under routine conditions (pH <8.0, turbidity <5 NTU), raised to 0.5–1.0 mg/L during diarrheal/cholera outbreaks. [E-37, E-58]',
          'Sanitation Standards: Separate, clean, lockable, accessible toilets for patients (male/female/pediatric/wheelchair-accessible) and dedicated staff toilets (minimum >=1 toilet per 20 inpatients), each with functional handwashing stations within 5 meters. [E-37]'
        ]
      },
      {
        heading: '2. Point-of-Generation Waste Segregation & Sharps Safety (WHO Blue Book)',
        body: 'Approximately 85% of healthcare waste is non-hazardous general waste and only ~15% is hazardous (infectious, pathological, sharps, pharmaceutical/cytotoxic, chemical, or radioactive). Mixing streams turns 100% of trash into biohazardous waste, overloading autoclaves/incinerators and injuring waste handlers. [E-36]',
        bullets: [
          'Minimum 3-Bin Point-of-Generation System: (1) Black/Clear = General non-hazardous waste; (2) Yellow/Red = Infectious clinical waste (dripping blood/fluids, isolation swabs/PPE); (3) Rigid Yellow/Red Puncture-Proof Box = Sharps waste. Add dedicated streams for Anatomical/Pathological, Pharmaceutical, Cytotoxic (Purple), and Mercury/Chemical waste. [E-36]',
          'Three-Quarters (3/4) Sharps Fill Rule: Place WHO/ISO-compliant rigid sharps containers within arm’s reach of every injection/phlebotomy point. Seal permanently and replace when THREE-QUARTERS (75%) FULL — never overfill, reach inside, shake down, or decant! [E-36]',
          'Zero Recapping & Safety Syringes: NEVER recap, bend, or manually remove used needles (if an unavoidable clinical scenario such as incremental dental anesthesia requires recapping, use a mechanical sheath holder or strict one-handed scoop technique). Use WHO-recommended Reuse Prevention (RUP) and Sharps Injury Prevention (SIP) syringes. [E-08, E-09, E-36]'
        ]
      },
      {
        heading: '3. Safe Healthcare Laundry & Contaminated Linen Workflow',
        body: 'Soiled hospital textiles harbor 10^6–10^8 CFU/100 cm2 of bacteria, fungi (including Candida auris), viral particles (Mpox, Norovirus), and C. difficile spores, yet cause negligible occupational or patient infection when handled without agitation and laundered properly. [E-38, E-44, E-45]',
        bullets: [
          'Bedside Containment (Zero Shaking!): Roll soiled linen inward gently at the bedside keeping heaviest soil in the center; NEVER shake, flap, count, sort on ward floors, or pre-rinse soiled linen in patient care areas! Bag in leak-proof bags at point of collection. [E-38, E-45]',
          'Thermal vs Low-Temperature Chemical Laundering: Either wash with detergent at >=71 °C (160 °F) for >=25 minutes (thermal disinfection), OR use a validated lower-temperature cycle (22–50 °C) paired with calibrated sodium hypochlorite (50–150 ppm chlorine residual) or activated oxygen/peracetic bleach (essential for sporicidal/C. auris/Mpox kill on heat-sensitive fabrics), followed by souring/neutralization, mechanical drying, and hot ironing. [E-38, E-44]',
          'Clean Linen Protection: Functional separation of Dirty Receiving (negative airflow) and Clean Folding/Storage (positive airflow); wrap or cover clean linen carts during ward transport and store on clean shelves >=15–20 cm off floors and >=45 cm below sprinkler heads. [E-38]'
        ]
      }
    ],
    table: {
      headers: ['Waste / Linen Category', 'Standard Container / Color', 'Safe Treatment & Disposal Method'],
      rows: [
        ['General Non-Hazardous (~85%)', 'Black bag', 'Municipal sanitary landfill / recycling [E-36]'],
        ['Sharps (Needles, Scalpels, Ampules)', 'Yellow/Red rigid puncture-proof box (seal at 3/4 line)', 'Autoclave + shredder, encapsulation in concrete pit, or high-temp incineration [E-36]'],
        ['Infectious Clinical Waste (incl. C. auris / C. diff)', 'Yellow/Red leak-proof biohazard bag (tie at 3/4 full)', 'Pre-vacuum steam autoclave (preferred, zero dioxin) or dual-chamber incineration [E-36, E-44]'],
        ['Cytotoxic / Antineoplastic Drugs', 'Purple / Labeled Cytotoxic rigid container', 'High-temperature rotary/dual-chamber incineration (1,000–1,200 °C) — NEVER autoclave or sewer! [E-36, E-70]'],
        ['Soiled Healthcare Linen', 'Leak-proof bedside laundry bag (never shake!)', 'Hot wash >=71 °C x 25 min OR low-temp + chlorine/peracetic bleach + hot tumble dry [E-38]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 12A. Non-Incineration Waste Technologies vs Small-Scale Incineration Hazards',
        body: 'WHO prioritizes steam-based non-burn waste treatment wherever electricity and water permit to eliminate persistent organic pollutants (dioxins and furans) and mercury emissions: [E-36, E-37]',
        bullets: [
          'Autoclaving / Integrated Steam-Shredders: Saturated steam (121 °C >=30–60 min or 134 °C prevacuum validated with Geobacillus stearothermophilus spore strips placed in the center of simulated waste loads) safely sterilizes infectious waste and sharps. Do NOT autoclave anatomical body parts, volatile chemicals, mercury, or cytotoxic chemotherapy!',
          'Dual-Chamber High-Temperature Incineration: Where incineration is required (pathological waste, CJD prion single-use tools, pharmaceuticals/cytotoxics), secondary combustion chambers must reach >=850 °C (1,100 °C for cytotoxics) with >=2-second gas residence time and flue-gas cleaning; avoid burning PVC plastics or mercury in low-temperature single-drum brick burners.',
          'Resource-Limited Burial Pits: Controlled fenced sharps/ash pits and concrete-lined placenta pits must sit >=30 meters downhill from groundwater wells and >=1.5 meters above the highest seasonal water table.'
        ]
      },
      {
        heading: 'Extended 12B. Managing Candida auris, Mpox & Clostridioides difficile Textiles and Waste',
        body: 'Persistent environmental pathogens require disciplined containment from bedside to laundry dock: [E-38, E-44, E-45]',
        bullets: [
          'Candida auris & C. difficile: Standard hospital laundering (>=71 °C x 25 min or validated chlorine/PAA bleach cycle) effectively decontaminates reusable gowns and bedsheets, provided laundry carts and sorting tables are disinfected with an EPA List P / EPA List K sporicidal agent.',
          'Mpox (Orthopoxvirus): Dry, intact infectious virions embedded in lesion crusts become airborne if bedsheets are shaken or flapped! Wear N95 + eye protection + gown + gloves while gently rolling sheets inward at the bedside; never dry-sweep or vacuum Mpox rooms.'
        ]
      }
    ],
    extendedTable: {
      headers: ['WASH FIT Indicator', 'Minimum Facility Standard (WHO 2022)', 'Verification Method'],
      rows: [
        ['On-Site Water Reserve', '>=48 hours emergency storage capacity', 'Calculate tank volume vs daily bed/outpatient consumption [E-37]'],
        ['Drinking Water Free Chlorine', '0.2–0.5 mg/L routine · 0.5–1.0 mg/L cholera/outbreak', 'Daily DPD colorimetric pool/water tester at distal ward tap [E-37, E-58]'],
        ['Sanitation Ratio', '>=1 usable toilet per 20 inpatients + separate staff/female/accessible', 'Monthly physical inspection of locks, lighting, menstrual bin & soap [E-37]'],
        ['Waste Pit Setback', '>=30 m from water source & >=1.5 m above water table', 'Site survey & fenced lock verification [E-36, E-37]']
      ]
    },
    literatureNotes: [
      'WHO/UNICEF Water and Sanitation for Health Facility Improvement Tool (WASH FIT, 2nd ed., 2022, ISBN 978-92-4-004323-7): Five-step continuous risk assessment and climate-resilient facility improvement framework. [E-37]',
      'WHO Safe Management of Wastes from Health-Care Activities ("Blue Book", 2nd ed., 2014, ISBN 978-92-4-154856-4): Definitive international reference on 3-bin segregation, 3/4 sharps fill limits, dioxin-free steam treatment, and cytotoxic/mercury disposal. [E-36]',
      'WHO Guideline on the Use of Safety-Engineered Syringes (2015) & CDC Environmental Infection Control Laundry Chapter (2003/2019): Basis for RUP/SIP syringe transition and >=71 °C x 25 min thermal laundering. [E-09, E-38]'
    ],
    sopChecklist: [
      'Audit sharps boxes across all wards, phlebotomy carts, ORs, and clinics weekly: zero boxes filled past the 3/4 line and zero recapped needles inside. [E-36]',
      'Test and log free residual chlorine (0.2–0.5 mg/L) at the farthest ward tap every morning using a DPD comparator. [E-37]',
      'Inspect laundry dirty-to-clean physical barrier, negative airflow in sorting area, wash-cycle temperature/chemical dosing logs, and clean cart covers. [E-38]',
      'Verify purple/labeled cytotoxic and brown pharmaceutical waste streams are segregated from yellow autoclave bags and sinks. [E-36]'
    ],
    pitfalls: [
      'Pitfall: Placing yellow biohazard bags at nurses’ desks or bedside tables for coffee cups and paper towels — wastes 5–10x the disposal budget and overloads autoclaves. [E-36]',
      'Pitfall: Shaking soiled bedsheets at the bedside when stripping a room (disperses Mpox crusts, S. aureus squames, and C. auris across the room and onto staff!). [E-38, E-45]',
      'Pitfall: Sending cytotoxic chemotherapy waste or mercury-amalgam teeth into a steam autoclave — vaporizes toxic chemicals without destroying them. [E-36, E-42]'
    ]
  },

  {
    id: 'm13', num: 13, tier: 'extended',
    title: 'HAI Surveillance Definitions, Incidence Density, DUR & Standardized Infection Ratio (SIR)',
    tracks: ['all', 'ipc_lead', 'clinical'],
    readMin: 10, extReadMin: 22,
    evidence: ['E-01', 'E-39', 'E-50'],
    summary: 'WHO Core Component 4 & CDC/NHSN surveillance methodology: active vs passive and prospective vs point-prevalence designs, Hospital-Onset (>=Day 3), Infection Window & Repeat Infection Timeframes, device-associated rates, Device Utilization Ratio (DUR), SIR risk adjustment, and Statistical Process Control (SPC) charts.',
    sections: [
      {
        heading: '1. Surveillance Designs & Standardized Case Attribution Rules',
        body: 'Surveillance is the systematic, ongoing collection, analysis, interpretation, and dissemination of health outcome and process data to those who need to act. Critically, surveillance definitions (CDC/NHSN or WHO) are standardized epidemiological yardsticks — they are NOT bedside clinical treatment criteria! [E-01, E-39]',
        bullets: [
          'Active vs Passive Surveillance: IPC personnel actively review microbiology logs, device-days, imaging, and wards (high sensitivity); asking busy ward clinicians to self-report infections passively misses >50% of HAIs! [E-39]',
          'Targeted Incidence vs Point-Prevalence Survey (PPS): Targeted prospective surveillance focuses resources on high-risk units/devices (ICU CLABSI, CAUTI, VAE; targeted SSIs), whereas a facility-wide PPS counts active HAIs and antimicrobial use on a single day to establish baseline priorities in resource-limited hospitals. [E-01, E-39]',
          'Hospital-Onset (HO) vs Present on Admission (POA): Under NHSN calendar-day rules (where Admission Date = Calendar Day 1), an infection whose first diagnostic element occurs on or after Calendar Day 3 is attributed as Healthcare-Associated / Hospital-Onset (Day 1 or Day 2 = POA). Device-associated attribution (CLABSI/CAUTI) requires the device to be in place >2 consecutive calendar days and on the date of event (or removed the day before!). [E-39]'
        ]
      },
      {
        heading: '2. Core Epidemiological Formulas: Incidence Density, DUR & SSI Rates',
        body: 'Raw infection counts mislead whenever bed occupancy or invasive-device exposure changes. Always pair numerator events with risk-exposure denominators: [E-39, E-50]',
        bullets: [
          'Device-Associated Incidence Density (CLABSI, CAUTI, VAE): Rate = (Number of device-associated HAIs / Total device-days in same unit & period) x 1,000. Example: 3 CLABSIs over 1,500 central-line-days = 2.0 CLABSIs per 1,000 line-days.',
          'Device Utilization Ratio (DUR): DUR = Total device-days / Total patient-days (ranges 0.00 to 1.00). DUR measures extrinsic exposure to the device itself! If a ward removes unnecessary Foleys, device-days drop; the remaining catheters are in the sickest patients, so the CAUTI rate per 1,000 catheter-days may transiently stay flat even though total patient CAUTIs fell — always track BOTH Rate and DUR (plus population rate per 10,000 patient-days)!',
          'Surgical Site Infection (SSI) Cumulative Incidence: SSI Rate (%) = (Number of SSIs for specific operative category / Total number of those operative procedures) x 100.'
        ]
      },
      {
        heading: '3. Standardized Infection Ratio (SIR) & Statistical Process Control',
        body: 'Comparing crude HAI rates across a tertiary burn/transplant hospital and a small community hospital is unfair without risk adjustment: [E-39, E-50]',
        bullets: [
          'Standardized Infection Ratio (SIR): SIR = Observed HAIs / Predicted HAIs (where Predicted HAIs come from multivariable regression models accounting for ICU type, bed size, teaching status, or surgical patient risk factors).',
          'Interpreting SIR: SIR = 1.00 means observed equals predicted; SIR = 0.65 means 35% FEWER infections than predicted; SIR = 1.40 means 40% MORE infections than predicted. NHSN suppresses SIR calculation when Predicted < 1.0 because small denominators make ratios statistically unstable.',
          'Small-Denominator Caution & Feedback: Never compute unweighted averages of ward percentages (always sum numerators and sum denominators first!), flag denominators <50 device-days or <20 procedures as unstable, and suppress small role/ward counts (<5) when sharing broadly to protect staff privacy. [E-40, E-50]'
        ]
      }
    ],
    table: {
      headers: ['Surveillance Metric', 'Exact Formula', 'Primary Clinical Interpretation'],
      rows: [
        ['CLABSI / CAUTI / VAE Rate', '(HAIs / Device-days) × 1,000', 'Intrinsic aseptic insertion & maintenance safety while device is in situ [E-39]'],
        ['Device Utilization Ratio (DUR)', 'Device-days / Patient-days', 'Stewardship of invasive device necessity & prompt removal [E-39]'],
        ['SSI Cumulative Incidence', '(SSIs / Operative procedures) × 100', 'Procedure-stratified perioperative infection risk (%) [E-33, E-39]'],
        ['Standardized Infection Ratio (SIR)', 'Observed HAIs / Predicted HAIs', 'Risk-adjusted performance (<1.0 better than baseline; suppress if Pred <1.0) [E-39, E-50]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 13A. NHSN Infection Window Period (IWP), Repeat Infection Timeframe (RIT) & Secondary BSI Attribution',
        body: 'Preventing double-counting and misclassifying secondary bacteremias as primary CLABSIs requires three strict timeline rules: [E-39]',
        bullets: [
          '7-Day Infection Window Period (IWP): All diagnostic elements required to meet a site-specific NHSN criterion (fever, imaging, positive culture) must fall within a 7-calendar-day window (3 days before, the day of the first positive diagnostic test, and 3 days after).',
          '14-Day Repeat Infection Timeframe (RIT): Once an HAI event is identified, a 14-day RIT locks in (Date of Event = Day 1); no new HAI of the SAME type is reported during those 14 days even if repeat cultures grow additional pathogens (new pathogens are added to the index event).',
          'Primary CLABSI vs Secondary Bloodstream Infection: Before calling a positive blood culture in a patient with a central line a CLABSI, check whether an identical matching organism is causing a site-specific infection elsewhere (e.g., pneumonia, pyelonephritis/UTI, intra-abdominal abscess) within the Secondary BSI Attribution Period (IWP + RIT). Note: Positive blood cultures with common commensals (e.g., S. epidermidis, Corynebacterium, Bacillus) require >=2 separate blood culture draws collected on the same or consecutive calendar days PLUS clinical signs (fever >38.0 °C, chills, or hypotension)!'
        ]
      },
      {
        heading: 'Extended 13B. Reading Statistical Process Control (SPC) Charts (u-Charts, p-Charts & g-Charts)',
        body: 'Month-to-month random noise often tricks committees into over-reacting ("tampering") to common-cause variation while missing true emerging outbreaks: [E-50]',
        bullets: [
          'Chart Selection: Use u-charts (Poisson count per unit exposure) for HAI rates per 1,000 device-days; use p-charts (binomial proportion) for hand hygiene %, bundle compliance %, or SSI %; use g-charts ("days or procedures between rare events") when zero-infection months predominate!',
          'Special-Cause Variation Signals: Investigate immediately when (1) a single point breaches the 3-sigma Upper Control Limit (UCL), (2) 8 consecutive points fall on the same side of the center line (sustained shift), or (3) 6 consecutive points steadily increase or decrease (trend).'
        ]
      }
    ],
    extendedTable: {
      headers: ['Scenario on ICU Monthly Report', 'Observed Pattern', 'Correct Epidemiological Action'],
      rows: [
        ['1 CLABSI in 40 central-line-days (Rate = 25.0)', 'Tiny denominator (<50 device-days)', 'Report raw counts (1 / 40) & review case root cause; do NOT panic over inflated rate [E-50]'],
        ['CAUTI rate flat (2.1 -> 2.2), but DUR dropped 0.60 -> 0.25', '60% fewer total catheter-days & fewer total CAUTIs', 'Celebrate successful Foley removal! Confirm drop via Standardized Utilization Ratio (SUR) & population CAUTI rate per 10,000 pt-days [E-39]'],
        ['Single blood bottle grows S. epidermidis; 2nd set sterile', 'Single common skin commensal', 'Does NOT meet NHSN LCBI criterion — audit blood-culture skin prep contamination rate (target <3%) [E-39]']
      ]
    },
    literatureNotes: [
      'CDC National Healthcare Safety Network (NHSN) Patient Safety Component Manual (annual updates): Canonical definitions for IWP, RIT, HO/POA, LCBI/CLABSI, CAUTI, VAE, SSI, and SIR/SUR. [E-39]',
      'WHO Guidelines on Core Components of IPC Programmes (CC4: HAI Surveillance, 2016) & WHO Protocol for Point Prevalence Surveys of HAI and Antimicrobial Use: Global adaptation for acute hospitals. [E-01]',
      'APIC Competency Domain — IPC Informatics & Epidemiologic Statistics: Application of u/p/g SPC charts and denominator pooling. [E-04, E-50]'
    ],
    sopChecklist: [
      'Validate daily midnight (or fixed-hour) device-day and patient-day denominator collection against manual ward counts at least quarterly (+/- 5% accuracy check). [E-39]',
      'Train clinicians that NHSN surveillance criteria never dictate whether an individual septic patient receives antibiotics. [E-39]',
      'Pool numerators and denominators across months/units before computing summary rates; never average percentages of unequal sample sizes. [E-50]',
      'Present quarterly HAI rates, DUR, hand hygiene adherence, and bundle all-or-none scores visually using SPC run/control charts. [E-01, E-50]'
    ],
    pitfalls: [
      'Pitfall: Counting every lumen of a triple-lumen CVC as "3 central-line-days" — a patient with one or more central lines on a given day contributes MAX ONE (1) central-line-day! [E-39]',
      'Pitfall: Averaging Ward A (100% on 5 observations) and Ward B (50% on 200 observations) as "75% hospital compliance" instead of true pooled compliance (105 / 205 = 51.2%). [E-05, E-50]'
    ]
  },

  {
    id: 'm14', num: 14, tier: 'extended',
    title: 'Healthcare Outbreak Investigation, Epi Curves & Case-Control / Cohort Math',
    tracks: ['all', 'ipc_lead', 'clinical'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-39', 'E-50', 'E-52', 'E-69'],
    summary: 'Systematic CDC/WHO outbreak investigation steps, ruling out pseudo-outbreaks, constructing sensitive vs specific case definitions and line lists, interpreting point-source vs continuous vs propagated epidemic curves, 2×2 Relative Risk & Odds Ratio analytics, and targeted molecular/environmental investigation.',
    sections: [
      {
        heading: '1. Confirming True Outbreaks vs Pseudo-Outbreaks & Immediate Control',
        body: 'An outbreak is an increase in cases above the expected endemic baseline in a defined place and time. Note that even a SINGLE healthcare-associated case of Legionnaires’ disease, invasive Group A Streptococcus, Candida auris, carbapenemase-producing CRE, Measles, Ebola, or postoperative endophthalmitis triggers an immediate outbreak investigation! [E-39, E-52]',
        bullets: [
          'First Rule Out a Pseudo-Outbreak: A cluster of positive laboratory cultures WITHOUT matching clinical infection signs in patients! Classic causes: damaged/contaminated flexible bronchoscope channel seeding BAL specimens with Mycobacterium chelonae/Pseudomonas, contaminated blood-culture skin prep pads (Burkholderia), contaminated laboratory stain/reagent, or a change in lab assay sensitivity. [E-39, E-69]',
          'Act While Investigating: NEVER delay immediate life-saving IPC controls (isolating cases, halting use of a suspect multi-dose vial or duodenoscope, cohorting staff, reinforcing hand hygiene & bleach cleaning) while waiting for statistical p-values or whole-genome sequencing! [E-39, E-52]',
          'Save Clinical & Suspect Product Isolates Immediately: Instruct the microbiology lab on Day 1 to freeze/hold all patient isolates and opened suspect lot vials before routine 7-day discard so strain typing / WGS remains possible. [E-39]'
        ]
      },
      {
        heading: '2. Case Definitions, Line Lists & Epidemic Curves',
        body: 'Structured descriptive epidemiology reveals the reservoir and transmission mode before formal analytic studies even finish: [E-39]',
        bullets: [
          'Case Definition (Person, Place, Time, Clinical/Lab Criteria): Stratify into Confirmed (lab-verified), Probable (typical syndrome linked epidemiologically), and Suspect/Possible (broad sensitive screen for isolation). Never include the hypothesized risk factor inside the case definition!',
          'Line Listing & Synoptic Timeline: Build a row-per-case matrix tracking room/bed moves, procedures, surgeons/therapists, devices, and medication lots (using anonymous case codes C-01, C-02 outside secure clinical records).',
          'Epidemic Curve Shapes (X-axis = onset date/hour at <=1/4 incubation interval; Y-axis = case count): (1) Point-Source = sharp upward spike and rapid tail within 1 incubation period (single contaminated batch/meal); (2) Continuous/Intermittent Common-Source = prolonged plateau or irregular spikes across multiple incubation periods (contaminated sink/heater-cooler/multi-dose vial/colonized surgeon); (3) Propagated = progressively taller waves spaced ~1 incubation period apart (person-to-person spread via hands or air, e.g., Norovirus, Measles, MRSA).'
        ]
      },
      {
        heading: '3. Analytic 2×2 Epidemiology (Cohort RR vs Case-Control OR) & Closure',
        body: 'Test hypotheses quantitatively by comparing exposed and unexposed groups: [E-39, E-50]',
        bullets: [
          'Retrospective Cohort Study (when the entire defined population at risk is enumerable, e.g., all 40 neonates in NICU in November): Compute Attack Rate in Exposed = a / (a + b) and Attack Rate in Unexposed = c / (c + d); Relative Risk (RR) = [a / (a + b)] / [c / (c + d)].',
          'Case-Control Study (when cases are rare across a huge hospital denominator): Select cases and matched uninfected controls from the same at-risk population; compute Odds Ratio (OR) = (a × d) / (b × c).',
          'Targeted Environmental Culturing ONLY: Do NOT swab random walls and floors blindly! Perform environmental/device/water cultures ONLY when guided by epidemiological hypotheses (e.g., duodenoscope elevator channel, ultrasound gel bottle, NICU sink aerator). Declare outbreak termination typically after >=2 full maximum incubation periods with zero new healthcare-onset cases under active surveillance. [E-39, E-52]'
        ]
      }
    ],
    table: {
      headers: ['Epidemic Curve / Study Feature', 'Pattern / Formula', 'Classic Healthcare Outbreak Example'],
      rows: [
        ['Point-Source Curve', 'Sharp single peak within 1 incubation period', 'Contaminated compounded TPN batch or cafeteria foodborne toxin [E-39]'],
        ['Intermittent / Continuous Common-Source', 'Irregular or sustained cases across weeks/months', 'Biofilm in ERCP duodenoscope, contaminated multi-dose saline vial, colonized HCP [E-08, E-69]'],
        ['Propagated Curve', 'Successive waves ~1 incubation period apart', 'Norovirus, SARS-CoV-2, Measles, or uncontained C. auris hand spread [E-12, E-44]'],
        ['Cohort Relative Risk vs Case-Control OR', 'RR = [a/(a+b)] / [c/(c+d)] · OR = (a×d)/(b×c)', 'RR = 8.5 on Exposure X points strongly to causal reservoir [E-39, E-50]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 14A. CDC 10–13 Canonical Outbreak Investigation Steps Adapted to Hospitals',
        body: 'In healthcare facilities, investigation steps frequently run concurrently rather than strictly sequentially: [E-39]',
        bullets: [
          '(1) Verify diagnosis & rule out pseudo-outbreak -> (2) Confirm outbreak existence against endemic baseline -> (3) Alert leadership, lab, clinical director & public health; save lab isolates -> (4) Implement immediate empiric containment (isolation, stop suspect lot/scope) -> (5) Construct working case definition -> (6) Conduct active case-finding & ring/point-prevalence screening -> (7) Build line list & plot epi curve/bed-trace map -> (8) Formulate hypotheses (shadow bedside workflows directly!) -> (9) Test hypotheses analytically (Cohort RR / Case-Control OR) -> (10) Conduct hypothesis-driven environmental/device/WGS lab studies -> (11) Implement permanent system engineering fixes -> (12) Maintain heightened surveillance (>=2 max incubation periods) -> (13) Disseminate final written report & update SOPs.'
        ]
      },
      {
        heading: 'Extended 14B. Whole-Genome Sequencing (WGS) vs Phenotypic Antibiograms',
        body: 'Relying solely on identical antibiotic susceptibility panels can both falsely link unrelated endemic strains and miss plasmid-mediated outbreaks: [E-52, E-53]',
        bullets: [
          'Clonal Outbreak (Single Strain): Core-genome SNP analysis shows near-identical isolates (e.g., <=5–15 SNPs apart depending on species), confirming recent patient-to-patient or point-source transmission.',
          'Plasmid Outbreak ("Horizontal Gene Transfer"): Multiple DIFFERENT bacterial species (Klebsiella pneumoniae, E. coli, Enterobacter cloacae) in the same ICU carry the exact same mobile blaNDM or blaKPC carbapenemase plasmid — often amplified in wet hospital sink drains and P-traps! [E-52, E-53]'
        ]
      }
    ],
    extendedTable: {
      headers: ['2×2 Table Cell', 'Disease + (Cases)', 'Disease − (Non-Cases / Controls)', 'Totals'],
      rows: [
        ['Exposed to Suspect Procedure/Lot (+)', 'a (Exposed Cases)', 'b (Exposed Non-cases)', 'a + b (Total Exposed)'],
        ['Unexposed to Suspect Procedure/Lot (−)', 'c (Unexposed Cases)', 'd (Unexposed Non-cases)', 'c + d (Total Unexposed)'],
        ['Column Totals', 'a + c (Total Cases)', 'b + d (Total Non-cases)', 'N = a + b + c + d']
      ]
    },
    literatureNotes: [
      'CDC Principles of Epidemiology in Public Health Practice (3rd ed.) & CDC HAI Outbreak Investigation Toolkit: Canonical 2x2 cohort/case-control methods and healthcare investigation templates. [E-39]',
      'WHO Guidelines for CRE, CRAB and CRPsA (2017): Recommends environmental cultures ONLY when epidemiologically indicated rather than routine random ward swabbing. [E-52]',
      'CDC/FDA Duodenoscope & Safe Injection Outbreak Investigations: Classic continuous/intermittent common-source healthcare outbreaks solved by workflow observation + molecular typing. [E-08, E-69]'
    ],
    sopChecklist: [
      'Maintain a 24/7 outbreak trigger list (single case of C. auris, CP-CRE, healthcare Legionella, invasive GAS, VHF, Measles, TASS/endophthalmitis, or >=2 linked MDRO/SSI cases). [E-39, E-52]',
      'Establish a standing microbiology laboratory hold protocol so suspect cluster isolates are frozen before routine discard. [E-39]',
      'Observe real-time ward/OR/CSSD practice directly ("gemba walk") during every investigation — written SOPs rarely reveal hidden shortcuts like shared saline bags. [E-08, E-39]',
      'Notify local/national public health authorities and FDA/regulatory med-watch promptly if an intrinsically contaminated commercial product or device defect is suspected. [E-39]'
    ],
    pitfalls: [
      'Pitfall: Placing 6 patients on toxic anti-tuberculous or antifungal therapy for a "bronchoscopy ward outbreak" before checking whether a cracked bronchoscope biopsy channel or tap-water AER rinse caused a pseudo-outbreak! [E-30, E-69]',
      'Pitfall: Swabbing 100 random walls, curtains, and corridors before creating a case definition, line list, or hypothesis — wastes lab capacity and yields uninterpretable skin commensals. [E-52]'
    ]
  },

  {
    id: 'm15', num: 15, tier: 'extended',
    title: 'Occupational Health, Healthcare Worker Immunization, TB Screening & Exposure PEP',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    readMin: 10, extReadMin: 21,
    evidence: ['E-09', 'E-12', 'E-39', 'E-72'],
    summary: 'Protecting healthcare personnel across clinical, EVS, CSSD, and laboratory roles: hierarchy of sharps controls, immediate bloodborne first aid, occupational exposure reporting and discussion of pathogen-specific protocols, mandatory HCW immunizations, and 2019 WHO/CDC TB screening.',
    sections: [
      {
        heading: '1. Bloodborne Pathogen Exposure First Aid & Percutaneous Risk Stratification',
        body: 'Exposure risk depends on the pathogen, route, inoculum and worker immunity. Use risk estimates for teaching and report injuries promptly through your occupational health pathway. [E-39]',
        bullets: [
          'Immediate First Aid (First 60 Seconds): Wash percutaneous punctures and cuts immediately with soap and running water. Flush splashes to nose, mouth, or skin with water; irrigate eyes with copious clean water, sterile 0.9% saline, or sterile irrigant. [E-39]',
          'What NEVER to Do to a Wound: Do NOT squeeze, "milk," or incise the puncture site (increases local inflammation and microvascular hyperemia without removing virus!) and NEVER apply caustic agents such as bleach, alcohol, or undiluted antiseptics into the wound. [E-39]',
          'Urgent 24/7 Confidential Evaluation: Report immediately so source-patient rapid HIV (4th-gen Ag/Ab), HBsAg, and HCV RNA (or anti-HCV with reflex RNA) testing occur without delaying initial HIV PEP! [E-39]'
        ]
      },
      {
        heading: '2. Bloodborne Exposure Assessment (HBV, HCV and HIV)',
        body: 'Management diverges sharply across the three major bloodborne viruses: [E-39]',
        bullets: [
          'HIV: Contact occupational health immediately. The 2025 U.S. Public Health Service occupational guideline specifies follow-up testing and expert consultation for selected high-risk exposures presenting after 72 hours. Use the current local protocol. [E-39]',
          'HBV: Gather the vaccination record, documented vaccine response and source HBsAg status. Occupational health should assess positive or unknown source status using its approved protocol and the current CDC HBV exposure table. [E-39]',
          'HCV: CDC recommends testing and follow-up when indicated after occupational exposure. Antiviral prophylaxis is not recommended. Arrange follow-up through occupational health. [E-39]'
        ]
      },
      {
        heading: '3. Respiratory/Exanthem PEP, Work Restrictions & HCW Immunization / TB Screening',
        body: 'Occupational IPC protects both workers from patients and vulnerable patients from contagious staff ("presenteeism" causes devastating NICU and oncology outbreaks): [E-12, E-39, E-72]',
        bullets: [
          'Mandatory HCW Immunizations: Hepatitis B (3-dose series + post-vaccination anti-HBs titer 1–2 months after final dose confirming >=10 mIU/mL!), MMR (2 doses or IgG), Varicella (2 doses or IgG), Annual Influenza, Tdap (1 adult dose + every pregnancy), Meningococcal (microbiology staff handling N. meningitidis isolates), and COVID-19 per policy. [E-39]',
          'Airborne & Droplet Post-Exposure Furloughs: Susceptible (non-immune) HCW exposed to Measles -> give MMR within 72 h, STILL FURLOUGH FROM WORK Day 5 through Day 21 post-exposure! Susceptible HCW exposed to Varicella -> vaccinate within 3–5 d (VariZIG <=10 d if immunocompromised/pregnant), FURLOUGH Day 8 through Day 21 (through Day 28 if VariZIG given)! N. meningitidis unprotected close airway contact (<3 ft without mask during intubation/suctioning) -> Rifampin x 2d, Ciprofloxacin x 1, or Ceftriaxone IM x 1 within 24 h. Pertussis -> Azithromycin x 5d PEP (mandatory for NICU/OB/oncology staff) or 21-day cough watch. [E-12, E-39]',
          '2019 CDC/NTCA & WHO HCW Tuberculosis Screening: Perform baseline individual TB risk assessment + symptom screen + IGRA or TST upon hire; do NOT perform routine annual serial skin/blood testing in low-risk settings unless an unprotected exposure or ongoing transmission occurs (perform annual TB education + post-exposure testing at baseline & 8–10 weeks). [E-72]'
        ]
      }
    ],
    table: {
      headers: ['Exposure Pathogen', 'Prophylaxis Regimen & Window', 'Mandatory Work Restriction / Follow-Up'],
      rows: [
        ['HIV (Percutaneous / Mucosal)', 'Contact occupational health immediately', 'Use the current approved testing and follow-up protocol [E-39]'],
        ['HBV (Positive or Unknown Source)', 'Confirm vaccination and response records with occupational health', 'Refer to the current CDC HBV exposure table and local policy [E-39]'],
        ['HCV (HCV RNA+ Source)', 'NONE (no IG or antiviral PEP)', 'Test exposed HCP for HCV RNA at 3–6 weeks; refer for curative DAA if + [E-39]'],
        ['Measles (Susceptible HCP)', 'MMR vaccine <=72 h (or IG <=6 d)', 'EXCLUDE from work Day 5 through Day 21 even if PEP given! [E-12, E-39]'],
        ['Varicella / Disseminated Zoster (Susceptible HCP)', 'Varicella vaccine <=3–5 d (VariZIG <=10 d)', 'EXCLUDE Day 8 through Day 21 (Day 8–28 if VariZIG given) [E-12, E-39]'],
        ['Neisseria meningitidis (Unprotected Airway)', 'Cipro 500 mg PO ×1, Ceftriaxone 250 mg IM ×1, or Rifampin ×2d (<=24 h)', 'No restriction if asymptomatic; routine masked care needs NO PEP [E-12, E-39]']
      ]
    },
    extendedSections: [
      {
        heading: 'Extended 15A. Information Needed for HBV Exposure Assessment',
        body: 'Use the CDC HBV exposure table alongside written records and local policy. [E-39]',
        bullets: [
          'Record whether the worker completed a HepB vaccine series and has a documented post-series antibody response.',
          'For a worker without a documented response, record the series history and arrange assessment promptly even when source status is unknown.',
          'Distinguish one completed series from two completed series. Refer prophylaxis and follow-up decisions to occupational health using the current protocol.'
        ]
      },
      {
        heading: 'Extended 15B. Work Restrictions for Acutely Infected Healthcare Personnel (CDC Bolyard 1998 / Updated 2024)',
        body: 'Paid, non-punitive sick-leave policies are an essential structural IPC control: [E-04, E-12, E-39]',
        bullets: [
          'Acute Viral Gastroenteritis / Norovirus / C. diff / Salmonella: Exclude from patient care and food handling until >=48 hours after diarrhea/vomiting resolves.',
          'Group A Streptococcus Pharyngitis or Skin Lesion: Exclude from patient care until 24 hours after initiating effective antimicrobial therapy and symptoms improving.',
          'Active Herpetic Whitlow (HSV on finger): Strictly exclude from ALL direct patient contact until lesion is completely healed and crusted (gloves do NOT reliably contain herpetic whitlow!).',
          'Localized Herpes Zoster in Immunocompetent Staff: Cover lesions completely; RESTRICT from caring for high-risk patients (neonates, pregnant women, HSCT/immunocompromised) until all lesions are dry and crusted; allow care of immunocompetent patients only if lesions stay completely covered.'
        ]
      }
    ],
    extendedTable: {
      headers: ['NIOSH Hierarchy of Sharps Controls', 'Effectiveness', 'Hospital Implementation Example'],
      rows: [
        ['1. Elimination', 'Highest (100% hazard removed)', 'Eliminate unnecessary IM injections (use oral meds) & needleless IV connectors [E-08, E-09]'],
        ['2. Engineering Controls', 'High (built into device)', 'WHO SIP retractable/shielded needles, blunt suture needles, bedside 3/4 sharps boxes [E-09, E-36]'],
        ['3. Work-Practice Controls', 'Moderate (behavior-dependent)', 'Neutral/hands-free sharps passing zone in OR, zero recapping [E-33, E-36]'],
        ['4. Personal Protective Equipment', 'Lowest (barrier only)', 'Double surgical gloves (reduces inner-glove blood volume by >70% on solid suture needle sticks, though cannot stop puncture) [E-18]']
      ]
    },
    literatureNotes: [
      'Read the 2025 U.S. Public Health Service occupational HIV guidance (CDC Stacks 258795), CDC Responding to HBV Exposures Table 1, and CDC HCV occupational exposure guidance (MMWR 2020;69:1–8). [E-39]',
      'CDC Infection Control in Healthcare Personnel: Infrastructure (2019) & Epidemiology/Control of Selected Infections (2022–2024 updates): Work restrictions and post-exposure furlough rules. [E-04, E-39]',
      'WHO Guidelines on Tuberculosis IPC (2019) & CDC/NTCA TB Screening, Testing, and Treatment of U.S. Health Care Personnel (MMWR 2019;68:439-443): Shift from routine annual TST to baseline IGRA/TST + exposure/risk-driven testing. [E-72]'
    ],
    sopChecklist: [
      'Ensure 24/7 immediate access (<1–2 hours on nights/weekends) to starter packs of 3-drug HIV PEP and HBIG in ED/Occupational Health. [E-39]',
      'Audit documented post-vaccination anti-HBs >=10 mIU/mL titers and 2-dose MMR/Varicella immunity records for all clinical, EVS, CSSD, and lab personnel. [E-39]',
      'Eliminate punitive sick-leave penalties during gastroenteritis, influenza/COVID-19, or post-exposure measles/varicella furloughs. [E-04, E-39]',
      'Conduct non-punitive root-cause review of every sharps injury (device type, task, safety-mechanism activation failure) with frontline staff. [E-09, E-39]'
    ],
    pitfalls: [
      'Pitfall: Delaying the first dose of HIV PEP overnight while waiting for a source patient’s HIV test result or written consent — give the first starter dose immediately within 1–2 hours and stop later if the source tests HIV Ag/Ab negative! [E-39]',
      'Pitfall: Allowing a susceptible nurse exposed to Measles to keep working on Day 7 because she received a post-exposure MMR shot within 72 hours — CDC still mandates strict furlough from Day 5 through Day 21! [E-12, E-39]',
      'Pitfall: Squeezing a needlestick puncture or pouring bleach onto the finger — damages host tissue without lowering viral transmission. [E-39]'
    ]
  }
);
