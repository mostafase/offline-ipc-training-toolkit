/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   EXTENDED QUIZ BANK 05B (q931–q1060) — Modules m27 through m30 (130 Questions)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
QUIZ_QUESTIONS.push(
  /* ============================== MODULE m27 (q931–q963) ============================== */
  {
    id: 'q931',
    mod: 'm27',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A regional hospital is commissioning four newly constructed Airborne Infection Isolation Rooms (AIIRs) in its acute respiratory wing. Under CDC and ANSI/ASHRAE/ASHE Standard 170 engineering criteria, which specification set must each new AIIR satisfy before admitting patients?',
    opts: [
      'Positive pressure >= +2.5 Pa relative to the corridor, >=15 total ACH, incoming supply HEPA filtration, and low-wall return grilles recirculating into the ward plenum',
      'Negative pressure >= -2.5 Pa relative to the corridor/anteroom, >=12 total ACH (>=2 outdoor ACH), self-closing door, and 100% direct exhaust outdoors (>=25 ft from intakes) or via certified 99.97% HEPA filtration',
      'Neutral 0.0 Pa pressure differential, >=6 total ACH with operable exterior windows opening onto an adjacent outpatient courtyard, and relative humidity maintained at 65%–75%',
      'Reversible positive/negative pressure controlled by a bedside nurse toggle switch, >=4 total ACH, and MERV-8 exhaust filtration returning air to the central nursing station'
    ],
    ans: 1,
    expl: 'Newly constructed or renovated AIIRs require continuous monitored negative pressure (>= -2.5 Pa / 0.01 in. water gauge), >=12 total ACH (>=6 ACH in existing older AIIRs) with >=2 outdoor ACH, 21–24°C, <=60% RH, self-closing doors, and direct outdoor exhaust away from intakes/windows (or certified 99.97% HEPA filtration if recirculation is unavoidable).',
    ev: 'E-46'
  },
  {
    id: 'q932',
    mod: 'm27',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult hematology unit is opening a Protective Environment (PE) room for allogeneic hematopoietic stem cell transplant (HSCT) recipients experiencing prolonged profound neutropenia. Which combination of HVAC and room-envelope controls is required?',
    opts: [
      'Negative pressure >= -2.5 Pa, >=12 ACH exhausted through activated carbon filters, washable wool bedside rugs, and daily fresh cut flower replacement',
      'Positive pressure >= +1.0 Pa, >=6 ACH filtered through MERV-11 pleated media, openable windows for fresh breeze, and UV-C lamps aimed at the bed',
      'Positive pressure >= +2.5 Pa relative to the corridor, >=12 total ACH (>=2 outdoor ACH) with incoming supply air passing through 99.97% (>=0.3 µm) HEPA filters, well-sealed room surfaces, self-closing door, and zero carpets or live/dried plants',
      'Neutral pressure with portable ultrasonic cool-mist humidifiers filled daily from the bedside tap and positive-pressure corridor exhaust'
    ],
    ans: 2,
    expl: 'Protective Environment rooms shield severely neutropenic allogeneic HSCT recipients from invasive environmental molds (especially Aspergillus) using >= +2.5 Pa positive pressure, >=12 ACH incoming 99.97% HEPA-filtered supply air directed cleanly across the patient toward exhaust grilles, sealed envelopes, self-closing doors, and strict exclusion of plants, dried flowers, and carpeting.',
    ev: 'E-11'
  },
  {
    id: 'q933',
    mod: 'm27',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On Day +11 after an allogeneic bone marrow transplant (absolute neutrophil count 80 cells/µL), a patient develops disseminated herpes zoster with pulmonary involvement requiring both Protective Environment fungal protection and Airborne Isolation containment. How should room airflow be engineered?',
    opts: [
      'Place the patient in a HEPA-supplied PE room equipped with an anteroom — either maintaining the anteroom negative to both corridor and room as an exhausting airlock sink, or positive to both while exhausting the patient room directly outdoors/through HEPA — while entering staff wear fit-tested N95 respirators',
      'Move the patient into a standard negative-pressure medical ward AIIR without supply HEPA filtration so corridor air flows directly across the patient bed',
      'Keep the patient in a standard positive-pressure PE room without an anteroom so varicella-zoster virus vents into the transplant unit hallway while staff wear surgical masks',
      'Alternate the room damper every 2 hours between positive pressure and negative pressure so mold protection and viral containment share equal time'
    ],
    ans: 0,
    expl: 'A standard negative AIIR draws unfiltered corridor Aspergillus spores onto a profoundly neutropenic HSCT recipient, whereas an uncontained positive PE blows airborne VZV/TB into the transplant corridor. CDC specifies a HEPA-supplied PE room paired with an engineered anteroom (negative airlock sink or positive airlock with dedicated outdoor/HEPA room exhaust) plus fit-tested N95s for staff.',
    ev: 'E-11'
  },
  {
    id: 'q934',
    mod: 'm27',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'During schematic design for a new 24-bed intensive care unit, a mechanical contractor proposes installing manual bedside wall switches allowing nurses to flip four corner ICU rooms between negative-pressure AIIR mode and positive-pressure Protective Environment mode on demand. Why do CDC and ASHRAE/FGI standards reject reversible-airflow switches?',
    opts: [
      'Reversible motorized dampers consume three times more electricity than dedicated chilled-water air handlers during summer peaks',
      'HEPA filter media rapidly dissolves if airflow velocity changes direction inside galvanized steel supply plenums',
      'Positive-pressure rooms are prohibited inside intensive care units because mechanical ventilators require sub-atmospheric ambient pressure',
      'Switch-reversible rooms repeatedly cause catastrophic human-error and damper-drift failures — either blowing M. tuberculosis into corridors or sucking Aspergillus spores onto immunocompromised patients — requiring permanently dedicated single-purpose balancing instead'
    ],
    ans: 3,
    expl: 'Manual or switch-reversible pressure rooms have caused repeated nosocomial outbreaks due to incorrect switch selection, unsealed return-vs-exhaust ductwork, and loss of calibrated pressure balance. Healthcare ventilation standards prohibit routine manual reversible-airflow rooms.',
    ev: 'E-46'
  },
  {
    id: 'q935',
    mod: 'm27',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which HVAC operating profile satisfies CDC and ANSI/ASHRAE/ASHE Standard 170 requirements for a general inpatient Operating Room during surgical procedures?',
    opts: [
      'Negative pressure >= -2.5 Pa, >=12 total ACH, ceiling exhaust diffusers directly above the surgical lamp, and relative humidity 65%–80%',
      'Positive pressure >= +2.5 Pa relative to adjacent corridors/scrub areas, >=15–20 total ACH (>=3–4 outdoor ACH), 20–24°C, 20%–60% RH, unidirectional ceiling supply delivering clean air downward over the sterile field to low near-floor wall exhaust/return grilles, and closed doors',
      'Positive pressure >= +0.5 Pa, >=6 total ACH with split wall-mounted ductless mini-split air conditioners recirculating room air horizontally across the incision',
      'Neutral pressure, >=10 total ACH, floor-mounted supply registers blowing upward across surgical drapes toward ceiling return vents, and 15% relative humidity'
    ],
    ans: 1,
    expl: 'Operating rooms require positive pressure (>= +2.5 Pa), >=15 total / >=3 outdoor ACH under CDC (>=20 total / >=4 outdoor ACH under current ASHRAE 170), 20–24°C, 20%–60% RH, ceiling laminar/unidirectional downward supply to low-wall return/exhaust grilles, MERV-14/16 (or HEPA for orthopedic implants), and closed doors to minimize traffic turbulence.',
    ev: 'E-46'
  },
  {
    id: 'q936',
    mod: 'm27',
    tracks: ['cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a humid monsoon week, a chilled-water coil valve fails in Operating Suite 3, driving room relative humidity to 74% for 36 hours with visible moisture beads on ceiling supply diffusers and damp outer nonwoven wraps on stored surgical instrument trays. What immediate IPC and CSSD action is warranted?',
    opts: [
      'Proceed with scheduled arthroplasties after wiping ceiling diffusers with alcohol pads, running portable fans on trays, and logging room humidity hourly',
      'Place calcium chloride desiccant bowls inside the sterile instrument cabinets, prioritize damp-wrapped trays first, and double-glove for implant cases',
      'Keep Operating Suite 3 open for elective clean implant cases while lowering the thermostat to 14°C to prevent further surface moisture condensation',
      'Suspend elective procedures in Suite 3 until HVAC dehumidification restores <=60% RH, inspect ceilings/ducts for mold, and reprocess all damp-exposed packs'
    ],
    ans: 3,
    expl: 'Sustained OR or sterile-storage relative humidity >60% (and especially >70% with visible condensation) compromises porous sterile barrier wraps via moisture wicking ("strikethrough") and fosters rapid mold amplification; affected sterile supplies must be treated as contaminated and reprocessed once HVAC controls are restored.',
    ev: 'E-46'
  },
  {
    id: 'q937',
    mod: 'm27',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When auditing the Central Sterile Supply Department (CSSD) two-zone HVAC balancing report, which pressure and temperature gradient must exist across the pass-through washer-disinfector barrier wall?',
    opts: [
      'Soiled Decontamination maintained at NEGATIVE pressure (-2.5 Pa, >=6–10 ACH, cooler 16–20°C for PPE-clad staff), while Clean Assembly/Packaging and Sterile Storage are maintained at POSITIVE pressure (+2.5 Pa, <=24°C, <=60%–70% RH)',
      'Soiled Decontamination maintained at POSITIVE pressure (+5.0 Pa, 26°C) so warm air pushes detergent steam through pass-through windows into Clean Packaging',
      'Both Soiled Decontamination and Clean Packaging held at identical neutral pressure with open pass-through hatches to equalize humidity',
      'Soiled Decontamination held at positive pressure and Sterile Storage held at negative pressure (-2.5 Pa) to draw dry hallway air across wrapped trays'
    ],
    ans: 0,
    expl: 'CSSD airflow must strictly prevent contaminated aerosols in Soiled Decontamination from migrating into Clean Assembly or Sterile Storage: Decontamination runs at negative pressure (-2.5 Pa, >=6–10 ACH, 16–20°C to reduce heat stress in fluid-resistant PPE), while Clean Packaging and Sterile Storage run at positive pressure (+2.5 Pa, <=24°C, controlled RH).',
    ev: 'E-46'
  },
  {
    id: 'q938',
    mod: 'm27',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with smear-positive cavitary pulmonary tuberculosis is discharged home from an older existing AIIR whose mechanical exhaust is verified at exactly 6 air changes per hour (ACH). According to CDC Table B.1 logarithmic clearance formulas, how long must the closed room remain vacant before Environmental Services enters WITHOUT N95 respiratory protection to perform terminal cleaning?',
    opts: [
      '10 minutes for 99% airborne contaminant removal and 15 minutes for 99.9% removal',
      '23 minutes for 99% airborne contaminant removal and 35 minutes for 99.9% removal',
      '46 minutes for 99% airborne contaminant removal and 69 minutes for 99.9% removal',
      '138 minutes for 99% airborne contaminant removal and 207 minutes for 99.9% removal'
    ],
    ans: 2,
    expl: 'Using CDC Table B.1 [t = -(ln(1 - E/100) / ACH) * 60] at 6 ACH: 99% removal requires -(ln(0.01)/6)*60 = 46 minutes, and 99.9% removal requires -(ln(0.001)/6)*60 = 69 minutes with the door kept closed (staff entering earlier must wear fit-tested N95/PAPR respiratory protection).',
    ev: 'E-46'
  },
  {
    id: 'q939',
    mod: 'm27',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An unvaccinated child with acute measles (rubeola) vacates a renovated Pediatric Emergency Department AIIR certified at 12 ACH. Assuming well-mixed airflow with the door closed, what are the CDC Table B.1 airborne clearance times for 99% and 99.9% removal of infectious droplet nuclei?',
    opts: [
      '12 minutes for 99% removal and 18 minutes for 99.9% removal',
      '23 minutes for 99% removal and 35 minutes for 99.9% removal',
      '35 minutes for 99% removal and 60 minutes for 99.9% removal',
      '46 minutes for 99% removal and 69 minutes for 99.9% removal'
    ],
    ans: 1,
    expl: 'Doubling ventilation from 6 ACH to 12 ACH halves the CDC Table B.1 clearance interval: at 12 ACH, 99% clearance takes -(ln(0.01)/12)*60 = 23 minutes and 99.9% clearance takes -(ln(0.001)/12)*60 = 35 minutes.',
    ev: 'E-46'
  },
  {
    id: 'q940',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Facilities Engineering measures a dedicated negative-pressure bronchoscopy suite at 5.0 m length x 4.0 m width x 3.0 m ceiling height, with a calibrated direct-outdoor exhaust airflow of 900 m³/hour. What is the room’s air change rate (ACH) and CDC Table B.1 time for 99.9% post-procedure aerosol clearance?',
    opts: [
      '9.0 ACH — fails the >=12 ACH bronchoscopy standard and requires 46 minutes for 99.9% clearance',
      '12.0 ACH — meets the bronchoscopy standard and requires 35 minutes for 99.9% clearance',
      '18.0 ACH — exceeds the bronchoscopy standard and requires 15 minutes for 99.9% clearance',
      '15.0 ACH — meets the >=12 ACH negative-pressure bronchoscopy standard and requires 28 minutes for 99.9% clearance (18 minutes for 99%)'
    ],
    ans: 3,
    expl: 'Room volume = 5 x 4 x 3 = 60 m³. ACH = Exhaust Flow / Volume = 900 / 60 = 15.0 ACH (exceeding the >=12 ACH requirement for bronchoscopy suites). At 15 ACH, 99% clearance = -(ln(0.01)/15)*60 = 18 minutes and 99.9% clearance = -(ln(0.001)/15)*60 = 28 minutes.',
    ev: 'E-46'
  },
  {
    id: 'q941',
    mod: 'm27',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'At 07:30 shift handover, the wall-mounted digital differential pressure monitor outside Room 412 — occupied by an intubated patient with multidrug-resistant pulmonary TB — sounds a low-pressure alarm reading 0.0 Pa. What is the correct immediate response?',
    opts: [
      'Confirm AIIR/anteroom doors are latched, check inward airflow at the door gap, call Engineering urgently, and relocate the patient or add portable HEPA filtration if negative pressure is not restored promptly',
      'Mute the audible pressure alarm at the nurses’ station, maintain routine care with closed doors, and log a work order for the scheduled monthly HVAC preventative maintenance inspection',
      'Open the exterior corridor door slightly and position a portable oscillating fan inside the threshold to promote rapid air dilution across the nursing unit hallway',
      'Switch entering staff from N95 respirators to ASTM Level 3 surgical masks until the pressure sensor is recalibrated, as neutral pressure prevents upward aerosol convection'
    ],
    ans: 0,
    expl: 'Loss of >= -2.5 Pa negative pressure in an occupied AIIR often stems from an unlatched anteroom/toilet door, tripped exhaust fan belt, or clogged filter. Staff must keep doors closed, maintain N95 protection, verify directional flow, call Engineering immediately, and relocate the patient to a working AIIR (or add emergency HEPA filtration) if negative pressure is not promptly restored.',
    ev: 'E-11'
  },
  {
    id: 'q942',
    mod: 'm27',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three respiratory therapists and two nearby recovery patients convert their interferon-gamma release assays (IGRAs) 8 weeks after hypertonic saline sputum inductions were performed behind cloth privacy curtains in an open 6-bay outpatient diagnostic room. Which engineering control is mandated for sputum induction and bronchoscopy?',
    opts: [
      'Perform sputum inductions in positive-pressure rooms (>= +2.5 Pa) so induced cough aerosols dilute rapidly into the central corridor',
      'Spray 70% alcohol mist into the air behind the cloth curtain every 5 minutes during nebulization',
      'Conduct sputum induction and bronchoscopy ONLY inside a dedicated negative-pressure room (-2.5 Pa, >=12 ACH exhausted directly outdoors) or a certified local-exhaust sputum-induction booth equipped with 99.97% HEPA filtration, with staff wearing fit-tested N95/PAPR protection',
      'Keep patients seated 1 meter apart in the open bay while staff wear ASTM Level 1 earloop procedure masks'
    ],
    ans: 2,
    expl: 'Sputum induction and bronchoscopy provoke intense coughing of fine 1–5 µm droplet nuclei that pass freely around cloth curtains; CDC mandates negative-pressure rooms (>=12 ACH, outdoor/HEPA exhaust) or certified HEPA local-exhaust booths plus N95/PAPR respiratory protection.',
    ev: 'E-46'
  },
  {
    id: 'q943',
    mod: 'm27',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the CDC/ASHE Construction Infection Control Risk Assessment (ICRA) framework, how is a 3-day project involving removal of vinyl sheet flooring, sanding new drywall patches, and rerouting overhead cable trays above a dropped ceiling classified by Construction Activity Type?',
    opts: [
      'Type A — Non-invasive inspection and visual check with zero dust generation',
      'Type C — Work generating moderate-to-high levels of dust or requiring demolition/removal of fixed building components (floor coverings, ceiling grids, drywall sanding) over more than one work shift',
      'Type B — Small-scale, short-duration maintenance generating minimal dust completed within a single brief access panel opening',
      'Routine housekeeping — Exempt from ICRA review because structural load-bearing concrete columns are not demolished'
    ],
    ans: 1,
    expl: 'ICRA Activity Types progress from Type A (visual inspection, max 1 ceiling tile per 50 sq ft immediately replaced) and Type B (small-scale, short-duration minimal dust with misting) to Type C (sanding walls, removing floor coverings/ceiling tiles/casework, work >1 shift) and Type D (major multi-shift demolition and new construction).',
    ev: 'E-46'
  },
  {
    id: 'q944',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Facilities plans identical Type C drywall-sanding and casework-removal renovations in two locations: Location 1 is an outpatient physical therapy gym (Medium Risk group), and Location 2 is directly adjacent to the Surgical Intensive Care Unit (Highest Risk group). Using the 4x4 ICRA matrix, what precaution classes apply?',
    opts: [
      'Location 1 = Class I (no permit); Location 2 = Class II (sticky mat only)',
      'Location 1 = Class II (no permit); Location 2 = Class II (water misting only)',
      'Location 1 = Class IV; Location 2 = Class I',
      'Location 1 = Class III (signed IPC permit, floor-to-deck barrier, negative HEPA air); Location 2 = Class IV (mandatory signed IPC permit, floor-to-deck airtight barrier, continuous logged negative HEPA air, plus worker anteroom with coveralls/booties)'
    ],
    ans: 3,
    expl: 'In the 4x4 ICRA matrix, Type C work in a Medium Risk area (outpatient PT/radiology/clinics) requires Class III controls + signed IPC permit, whereas Type C work in or adjacent to a Highest Risk area (ICU, OR, NICU, HSCT, burn, CSSD) escalates to full Class IV controls including a mandatory worker anteroom.',
    ev: 'E-46'
  },
  {
    id: 'q945',
    mod: 'm27',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a walkthrough of an active Class IV bathroom demolition on an adult oncology floor, the IPC Lead sees heavy plastic sheeting taped neatly from the vinyl floor up to the suspended acoustic T-bar drop ceiling (2.7 m), while the interstitial utility plenum between the tiles and the structural concrete slab (3.9 m) remains unsealed. Why must work stop immediately?',
    opts: [
      'Suspended acoustic drop ceilings are non-airtight; Aspergillus conidia bypass the plastic wall via the open plenum above the tiles into adjacent oncology rooms, so Class III/IV barriers must seal floor-to-structural-deck',
      'Taping polyethylene sheeting directly to suspended aluminum T-bar grids warps ceiling alignment under negative pressure and violates building fire-sprinkler clearance codes along clinical corridors',
      'Mineral-fiber acoustic ceiling tiles trap and neutralize fungal conidia above 2.5 meters, making full-height structural-slab barriers necessary only during exterior roof demolition',
      'Class IV barriers should leave a 15 cm relief gap beneath the drop ceiling so negative-air HEPA units draw make-up air evenly without collapsing the plastic sheeting'
    ],
    ans: 0,
    expl: 'Stopping dust barriers at a suspended drop ceiling is the classic error behind fatal hospital construction Aspergillus outbreaks: shared interstitial plenums allow fungal spores to drift unimpeded over the partition into patient bays. Class III/IV barriers must seal completely from floor to the structural deck above, with all pipe/conduit penetrations caulked or foamed.',
    ev: 'E-46'
  },
  {
    id: 'q946',
    mod: 'm27',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which combination of worker traffic and debris-removal rules is required for a Class IV renovation zone located down the corridor from the Operating Suite?',
    opts: [
      'Workers keep clean disposable shoe covers on when walking from demolition to surgical corridors and haul plaster rubble in double-lined open-top bins during daytime shifts',
      'Workers unseal the zipper barrier door briefly while rolling covered debris carts out so negative-air HEPA scrubbers maintain stable motor airflow without pressure surges',
      'Cap internal HVAC returns, maintain logged >= -2.5 Pa negative HEPA exhaust, route staff through an anteroom to doff coveralls/booties onto walk-off mats, and move rubble in gasketed damp-wiped carts',
      'Vent enclosed debris chutes into the adjacent service stairwell under neutral pressure and mist corridor floors twice per shift following broom sweeping'
    ],
    ans: 2,
    expl: 'Class IV ICRA containment seals internal HVAC returns, maintains continuous monitored >= -2.5 Pa negative pressure via certified HEPA units, routes workers through an anteroom (doffing coveralls/booties or HEPA-vacuuming before crossing walk-off mats), and moves rubble only along designated routes inside tightly sealed, externally damp-wiped carts.',
    ev: 'E-46'
  },
  {
    id: 'q947',
    mod: 'm27',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A contractor finishes installing new drywall and ceiling grids inside a Class IV construction zone adjacent to a Neonatal ICU on Friday at 16:00 and asks permission to tear down the floor-to-deck containment wall immediately before leaving for the weekend. What is the mandatory decommissioning sequence?',
    opts: [
      'Tear down the rigid barrier first while turning off the negative-air HEPA unit so EVS can sweep construction dust into the main NICU corridor',
      'Spray air freshener inside the work zone, turn off negative pressure immediately, and pull down plastic sheeting while NICU incubators remain next door',
      'Leave the barrier open halfway over the weekend to air out paint odors before mopping on Monday morning',
      'Keep the floor-to-deck barrier intact and negative-air HEPA unit RUNNING while thoroughly HEPA-vacuuming, wet-mopping, and disinfecting all interior surfaces, allow full ACH airborne particle clearance, and pass formal IPC + Facilities inspection BEFORE carefully removing barriers'
    ],
    ans: 3,
    expl: 'Tearing down Class III/IV barriers before interior cleaning releases accumulated settled Aspergillus dust directly into adjacent clinical areas. Negative-air HEPA units and barriers must remain active throughout interior HEPA-vacuuming, wet-mopping/disinfection, airborne clearance, and final IPC sign-off.',
    ev: 'E-46'
  },
  {
    id: 'q948',
    mod: 'm27',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two patients recovering from acute myeloid leukemia induction chemotherapy develop invasive pulmonary aspergillosis (Aspergillus fumigatus on bronchoalveolar lavage) within 10 days on the same ward. Which isolation tier for the infected patients AND outbreak investigation focus are correct?',
    opts: [
      'Place both patients in negative-pressure AIIRs to prevent person-to-person airborne spread and screen all nurses with nasal swabs',
      'Manage the patients using Standard Precautions (or PE per neutropenia status — pulmonary Aspergillus is NOT transmitted person-to-person!), urgently investigate uncontained ceiling/construction dust, HVAC filter breaches, water-damaged drywall, or contaminated hospital linen, and fit-mask neutropenic HSCT patients with N95s if they must transit past construction',
      'Place both patients on Contact + Sporicidal bleach precautions and close the hospital kitchen',
      'Administer post-exposure oral fluconazole prophylaxis to all visitors and clerical staff on the oncology ward'
    ],
    ans: 1,
    expl: 'Invasive pulmonary aspergillosis is acquired from inhaled environmental conidia — NOT spread person-to-person between patients! Nosocomial cases represent an environmental sentinel event demanding immediate inspection of nearby ceiling-tile work, ICRA barrier breaches, HVAC filtration, damp building materials, and linen storage/transport.',
    ev: 'E-46'
  },
  {
    id: 'q949',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Information Technology technicians request access to lift 14 acoustic ceiling tiles sequentially along an active Pediatric ICU corridor over a 6-hour shift to pull new nurse-call Cat6 cables (Type B activity in a Highest Risk patient zone). What containment is required?',
    opts: [
      'Class III/IV ICRA Permit using a mobile floor-to-ceiling negative-air HEPA containment cart ("pop-up containment cube") sealed tight against the ceiling grid around the ladder before any tile is lifted, with immediate tile replacement and wet-wiping',
      'No IPC permit is needed as long as technicians wear blue shoe covers on an open step-ladder in the PICU hallway',
      'Lift all 14 ceiling tiles simultaneously at 08:00 so cable pulling finishes 2 hours faster without barriers',
      'Hold a domestic vacuum cleaner nozzle 50 cm below each open ceiling tile while shaking cables across the grid'
    ],
    ans: 0,
    expl: 'In Highest Risk zones (ICUs, NICUs, ORs, HSCT, CSSD), Type B cable-pulling or access-chase work above drop ceilings requires a signed Class III/IV ICRA Permit and sealed mobile containment cubes kept under HEPA-filtered negative pressure — never open-ladder tile lifting.',
    ev: 'E-46'
  },
  {
    id: 'q950',
    mod: 'm27',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital administrator suggests canceling quarterly plumbing temperature and chlorine monitoring and instead simply culturing two random lobby sinks once a year for Legionella. Why does this violate ASHRAE Standard 188 and CDC Water Management Program (WMP) guidance?',
    opts: [
      'Legionella pneumophila grows only inside rooftop air-conditioning ducts and never colonizes potable hot-water plumbing',
      'Annual tap swabs automatically sterilize downstream showerheads for 12 months via residual silver ions',
      'Effective Legionella prevention requires a continuous 7-step multidisciplinary Water Management Program — chartering a WMP team, mapping building water flow diagrams, identifying stagnation/thermal hazard points, setting & routinely monitoring control limits (temp/biocide), executing pre-defined corrective actions when limits slip, and validating via clinical + environmental surveillance',
      'Environmental Legionella cultures are legally prohibited in hospitals unless at least five patients die first'
    ],
    ans: 2,
    expl: 'Spot-culturing two random taps once a year misses intermittent biofilm sloughing and localized stagnation. ASHRAE 188 and CDC mandate an active, ongoing 7-step Water Management Program managing temperatures, hydraulics, and disinfectant residuals across the entire premise plumbing network.',
    ev: 'E-46'
  },
  {
    id: 'q951',
    mod: 'm27',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Within what temperature window does Legionella pneumophila multiply most rapidly inside hospital plumbing biofilms, and what thermal & biocide targets should a hospital Water Management Program enforce to suppress growth?',
    opts: [
      'Amplifies fastest at 25°C–42°C (77°F–108°F); store domestic hot water >=60°C (140°F) with circulating return loops >=51°C (124°F) (using point-of-use thermostatic anti-scald mixing valves near taps), keep cold water <20°C (<68°F), and maintain detectable distal residual free chlorine/monochloramine',
      'Amplifies fastest at 4°C–12°C; store domestic hot water at exactly 38°C in central basement tanks to save boiler gas and remove all chlorine via carbon filters at the main water meter',
      'Amplifies fastest at 65°C–80°C; chill hot-water return loops to 30°C and flush taps once every 6 months',
      'Amplifies only above 55°C; shut off hot-water recirculation pumps every night between 20:00 and 06:00'
    ],
    ans: 0,
    expl: 'Legionella thrives in warm stagnant water between 25°C and 42°C (especially 35°C–42°C). Storing hot water >=60°C, circulating return loops >=51°C (with thermostatic scald protection placed as close to point-of-use fixtures as code allows), keeping cold water <20°C, and preserving >=0.2–0.5 mg/L distal disinfectant residual prevents amplification.',
    ev: 'E-46'
  },
  {
    id: 'q952',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'While reviewing plumbing blueprints for a ward remodel that converts four patient sinks into dry medication alcoves, the IPC Lead notices the contractor plans to cap the existing 3.5-meter copper hot- and cold-water branch pipes behind the new drywall rather than cutting them back at the main riser. Why must this blueprint be rejected?',
    opts: [
      'Capped copper pipes generate galvanic currents that trip bedside infusion pump ground-fault interrupters',
      'Water trapped inside capped stub pipes freezes at 21°C room temperature and bursts hospital walls',
      'Copper ions leach backwards from capped pipes and turn ward drinking water bright blue',
      'Capped pipe stubs ("dead legs") create warm, stagnant, zero-chlorine reservoirs where thick Legionella and Pseudomonas biofilms flourish and intermittently seed the active circulating water loop — unused branches must be cut flush and capped directly at the active main header!'
    ],
    ans: 3,
    expl: 'Plumbing dead legs receive zero flow and zero fresh disinfectant residual while absorbing ambient building warmth (25°C–38°C), becoming persistent biofilm incubators that shed Legionella and NTM into circulating loops during pressure transients. Renovations must eliminate dead legs back to the active main.',
    ev: 'E-46'
  },
  {
    id: 'q953',
    mod: 'm27',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 68-year-old inpatient hospitalized continuously for 14 days following colectomy develops fever, hypoxia, new lobar pneumonia, and a positive Legionella pneumophila serogroup 1 urinary antigen test (plus lower respiratory tract specimen sent on BCYE selective media). How should the IPC team respond to this single definite healthcare-associated case?',
    opts: [
      'Take no environmental action unless at least three additional cases occur on the same ward within 30 days',
      'Treat a single definite healthcare-onset case (>=10 days continuous stay before onset) as an immediate outbreak trigger: convene the WMP team + notify public health, restrict tap/shower water exposure in high-risk units (or install 0.2 µm point-of-use microbial filters immediately), audit temp/chlorine logs, collect environmental Legionella cultures BEFORE shock remediation, and launch active clinical surveillance',
      'Place the patient in negative-pressure Airborne Isolation with N95 respirators to block person-to-person Legionella spread',
      'Pour 1 liter of household bleach down the patient’s toilet bowl and close the investigation'
    ],
    ans: 1,
    expl: 'Legionnaires’ disease is NOT transmitted person-to-person (Standard Precautions apply), and even ONE definite healthcare-associated case (>=10 days inpatient stay prior to symptom onset) mandates a full CDC outbreak & environmental investigation, immediate high-risk water restrictions / 0.2 µm point-of-use filters, paired respiratory culture for molecular typing, and plumbing remediation.',
    ev: 'E-46'
  },
  {
    id: 'q954',
    mod: 'm27',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A philanthropic board member offers to donate an indoor cascading rock waterfall for the new Oncology & Transplant Pavilion lobby alongside open-top chest ice bins with handheld plastic scoops for patient nourishment rooms. What recommendation should the IPC Committee issue?',
    opts: [
      'Accept both gifts provided EVS drops one chlorine tablet weekly into the waterfall basin and chains the plastic ice scoop to the bin rim',
      'Accept the lobby waterfall if illuminated by submerged LED lights (which heat water to 32°C), and decline only the plastic scoops',
      'Decline both designs: CDC/ASHRAE guidelines prohibit decorative indoor water fountains/waterwalls in patient-care areas (proven Legionella aerosolizers submerged-lamp warmed to ~30–35°C!) and require enclosed, hands-free automatic optical/lever ice-dispensing machines maintained on a strict descaling and sanitization schedule',
      'Move the decorative waterfall inside the Protective Environment corridor so neutropenic patients enjoy soothing humidity'
    ],
    ans: 2,
    expl: 'Decorative indoor fountains recirculate warm water (often heated into the ideal 25–40°C Legionella range by submerged pumps/lights) while generating continuous respirable aerosols linked to fatal hospital outbreaks. Likewise, open scoop-ice chests suffer heavy handborne/waterborne contamination; only hands-free automatic ice dispensers are acceptable.',
    ev: 'E-46'
  },
  {
    id: 'q955',
    mod: 'm27',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Surveillance cultures during an ICU Stenotrophomonas and nontuberculous mycobacteria (NTM) cluster trace colonization to patients sucking ice chips from a ward automatic ice dispenser whose internal water-inlet line runs snug against the hot compressor motor and whose dispensing chute has never been descaled. Which corrective bundle is required?',
    opts: [
      'Avoid giving tap water or machine ice to profoundly neutropenic/HSCT patients (use sterile water), isolate/reroute inlet lines away from compressor heat, verify drain air-gaps prevent wastewater backflow, and execute scheduled manufacturer emptying, descaling (removing mineral biofilm shield), and EPA-approved internal sanitization with logged sign-off',
      'Wipe only the exterior stainless-steel push lever once daily with a quaternary ammonium cloth without opening the ice storage hopper',
      'Install a mesh aerator screen inside the ice chute to trap mineral flakes before they drop into patient cups',
      'Add liquid hand dishwashing soap to the ice-machine water reservoir so ice cubes form with residual surfactant'
    ],
    ans: 0,
    expl: 'Compressor heat warms stagnant ice-machine inlet lines into ideal Legionella/NTM/Gram-negative biofilm temperatures, and mineral scale shields bacteria inside chutes and evaporator plates. Safe operation requires thermal separation, intact drain air-gaps, scheduled internal descaling + sanitization per IFU, and sterile water/ice for profoundly immunocompromised patients.',
    ev: 'E-46'
  },
  {
    id: 'q956',
    mod: 'm27',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Two years after undergoing mechanical aortic valve replacement on cardiopulmonary bypass, a patient presents with culture-negative fever, weight loss, splenomegaly, and prosthetic valve endocarditis; specialized mycobacterial blood cultures grow Mycobacterium chimaera. How did intraoperative transmission occur, and what OR engineering controls prevent it?',
    opts: [
      'The surgeon’s sterile latex gloves had microscopic pinholes allowing skin flora to enter the bypass cannula',
      'Condensation dripped from ceiling LED surgical lights after routine quaternary ammonium terminal mopping',
      'M. chimaera was inhaled by the patient in the pre-op holding bay from another coughing cardiac patient',
      'Non-sterile water inside the cardiac Heater-Cooler Device (HCD) tank harbored M. chimaera biofilm that was aerosolized into the OR laminar airflow by the HCD’s internal cooling fan onto the open sternotomy and valve; prevent by using ONLY sterile or 0.22 µm filtered water, directing HCD exhaust away from the table toward the OR wall exhaust (or housing the HCD outside the OR / in an approved containment enclosure), executing strict IFU disinfection/tubing schedules, and pulling any cloudy/discolored HCD immediately'
    ],
    ans: 3,
    expl: 'Even though Heater-Cooler Device water never contacts patient blood directly, internal tank aerosols escape through the cooling fan vent and breach the sterile field over open-chest implants, causing disseminated M. chimaera infections months to >5 years post-op. Strict FDA/CDC water, exhaust-orientation/relocation, and disinfection rules are mandatory.',
    ev: 'E-46'
  },
  {
    id: 'q957',
    mod: 'm27',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A 36-bed surgical step-down wing that was closed and unoccupied for 5 weeks during summer census reduction is scheduled to reopen on Monday morning (just after a municipal street water-main repair caused brief brown water in adjacent buildings). What water recommissioning protocol must be completed BEFORE admitting patients?',
    opts: [
      'Admit patients immediately and ask nurses to run each bedside faucet for 10 seconds before filling water pitchers',
      'Keep potable/clinical water restricted until Facilities & IPC remove and clean/replace sediment-trapping faucet aerators, execute systematic main-to-distal flushing (plus thermal >=60–71°C or hyperchlorination shock remediation per WMP triggers), verify clear water with target distal free-chlorine residuals and temperatures, and confirm negative Legionella validation cultures in high-risk zones',
      'Pour undiluted 5% bleach down every floor drain while leaving potable hot- and cold-water taps untouched',
      'Turn off the domestic hot-water heaters for 24 hours so dislodged iron rust settles back to the bottom of the storage tank'
    ],
    ans: 1,
    expl: 'Multi-week ward closures drop plumbing biocide residuals to zero, and street water-main depressurization dislodges iron/manganese sediment and thick Legionella/NTM biofilm scale. Recommissioning requires water restrictions, aerator cleaning/replacement, systematic riser-to-tap flushing/remediation, verified chlorine & thermal control limits, and high-risk validation sampling prior to occupancy.',
    ev: 'E-46'
  },
  {
    id: 'q958',
    mod: 'm27',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU experiences persistent VIM-producing Pseudomonas aeruginosa bloodstream infections; pulsed-field/whole-genome sequencing matches patient blood isolates to biofilms in shallow handwashing sink P-traps located 40 cm beside nurse IV medication-preparation counters, fitted with wire-mesh faucet aerators hitting directly over open drain strainers. Which engineering redesign breaks this transmission chain?',
    opts: [
      'Install deeper basins with offset drains (so water never strikes directly into the P-trap), replace wire-mesh aerators with non-aerating laminar-flow straighteners, erect waterproof splash guards or move clean IV prep/supply storage >=1–2 meters away, and enforce a strict ban on pouring IV remnants, tube feeds, or body fluids down handwashing sinks',
      'Increase faucet water pressure twofold so high-velocity jets blast P-trap biofilm upward out of the drain pipe',
      'Keep clean IV flushes and unwrapped syringes stacked on the porcelain sink rim for faster access after handwashing',
      'Disconnect all ICU handwashing sinks permanently and provide shared bowls of chlorhexidine solution at the nurses’ station'
    ],
    ans: 0,
    expl: 'Wire-mesh faucet aerators harbor Pseudomonas/Legionella biofilm, and water striking directly onto colonized P-trap grates propels contaminated droplets 1–2 meters onto adjacent IV prep counters (especially when nutrient-rich IV dextrose/enteral feeds are dumped down sinks). Offset deep basins, non-aerating laminar straighteners, >=1–2 m separation/splash guards, and strict handwashing-only sink rules stop splash transmission.',
    ev: 'E-46'
  },
  {
    id: 'q959',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An older rural community hospital surrounded by multi-story wings cannot route a dedicated 100% direct-to-outdoors exhaust shaft for a retrofitted Emergency Department AIIR without passing through structural beams. Under CDC Environmental Infection Control guidelines, what is the ONLY acceptable engineering alternative for handling exhaust air from that AIIR?',
    opts: [
      'Filter exhaust through certified 99.97% (>=0.3 µm) HEPA filtration (with pre-filters, continuous pressure-drop gauges, and annual in-place DOP/PAO leak certification) before returning air exclusively to that room or approved system per ASHRAE/CDC criteria while maintaining >= -2.5 Pa and >=12 ACH',
      'Exhaust the AIIR directly into the Emergency Department waiting-room return-air plenum through a standard MERV-13 pleated filter',
      'Install a residential activated-charcoal odor filter in the ceiling tile and crack open the hallway door 5 cm',
      'Mount an unshielded 254 nm UV-C bulb inside the toilet exhaust fan and vent air into the staff breakroom'
    ],
    ans: 0,
    expl: 'Direct 100% outdoor exhaust (>=25 ft from intakes) is always preferred for AIIRs; where structural constraints make outdoor ducting impossible during retrofits, CDC permits exhausting through certified, annually leak-tested (DOP/PAO) 99.97% (>=0.3 µm) HEPA filtration under continuous differential-pressure monitoring.',
    ev: 'E-46'
  },
  {
    id: 'q960',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Five patients across three separate inpatient floors and two outpatient visitors develop Legionnaires’ disease during the same August heatwave; all patients drank bottled water, taking zero showers. Facility inspection reveals an open-circuit rooftop evaporative cooling tower positioned 3.5 meters upwind of the main hospital HVAC outdoor fresh-air intake louvers, with missing drift-eliminator slats and zero biocide logs. Which engineering and WMP standards were violated?',
    opts: [
      'Cooling towers must operate with distilled sterile water heated above 65°C at all times',
      'Hospital fresh-air intakes should be relocated to ground level beside ambulance diesel exhaust bays',
      'Outdoor air intakes must be sited solely inside enclosed underground parking garages to avoid rooftop sunlight',
      'Rooftop cooling towers must be sited >=25 feet (>=7.6 m) away/downwind from outdoor HVAC air intakes and operable windows, fitted with high-efficiency drift eliminators to trap water droplets, and maintained under an ASHRAE 188 Water Management Program with scheduled biocide dosing, corrosion/scale control, cleaning, and Legionella testing'
    ],
    ans: 3,
    expl: 'Evaporative cooling towers can project Legionella-laden aerosol drift plumes hundreds of meters — and directly into hospital HVAC air handlers if intakes sit within <25 feet (7.6 m) or lack drift eliminators and biocide maintenance.',
    ev: 'E-46'
  },
  {
    id: 'q961',
    mod: 'm27',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient in an AIIR with smear-positive pulmonary tuberculosis requires an urgent contrast chest CT in Radiology. Which patient source-control mask, transporter PPE, and CT scanner room turnover protocol follow CDC Isolation Precautions?',
    opts: [
      'Place an N95 respirator WITH an unfiltered exhalation valve on the patient and require the transporter to wear a PAPR down the elevator',
      'Transport the patient unmasked while clearing all hospital corridors for 69 minutes after the stretcher passes',
      'Place a snug medical/surgical mask (never a valved respirator) on the patient during transport (transporters do NOT need N95s outside the AIIR once the patient is masked), coordinate direct-to-scanner scheduling to avoid waiting areas, and if the patient remains masked without coughing/aerosol procedures during the brief scan, routine surface cleaning suffices without locking down the CT room for full ACH air clearance (whereas unmasked coughing requires full ACH clearance)',
      'Cancel all radiology imaging permanently for any patient on Airborne Precautions until three sputum cultures finalize at 6 weeks'
    ],
    ans: 2,
    expl: 'Patients on Airborne Precautions wear a clean surgical/medical mask for source control outside the AIIR (valved respirators vent unfiltered exhaled air; N95s increase dyspnea, and transporters outside the AIIR do not need N95s when source control is intact). Scheduling at low-traffic times avoids waiting-room exposure; full ACH room lockdown is required if the patient had to unmask or coughed unmasked in the suite.',
    ev: 'E-11'
  },
  {
    id: 'q962',
    mod: 'm27',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During an accreditation tracer in the CSSD Sterile Storage room, the IPC Lead identifies four environmental deficiencies: corrugated external vendor shipping cartons stacked on wire shelves, wrapped instrument trays stored 5 cm below fire sprinkler heads, bottom wire shelves open directly to mopped floor splash at 8 cm height, and room temperature reading 28°C with inward (negative) airflow from the hallway. Which corrective standard applies?',
    opts: [
      'Keep corrugated vendor cartons inside Sterile Storage as dust covers, raise room temperature to 30°C to keep wraps dry, and stack trays touching the ceiling',
      'Maintain POSITIVE pressure (+2.5 Pa), <=24°C, and <=60%–70% RH; strip outer corrugated shipping cartons BEFORE entering clean/sterile zones; and store sterile packs >=20–25 cm (8–10 in) above the floor (with solid bottom barriers against mop splash), >=45 cm (18 in) below ceiling sprinkler heads, and >=5 cm (2 in) inside exterior walls',
      'Store wrapped surgical trays flat on plastic pallets on the floor under negative pressure (-5 Pa) with ceiling fans set on high',
      'Mist corrugated shipping boxes with 0.5% sodium hypochlorite before stacking them next to sterile implant peel pouches'
    ],
    ans: 1,
    expl: 'External corrugated cardboard shipping boxes harbor moisture, soil, fungal spores, and insects and must be decanted outside clean zones. Sterile Storage requires positive pressure (+2.5 Pa), <=24°C, <=60%–70% RH, and strict spatial clearances: >=8–10 in above floors (solid bottom shelf), >=18 in below sprinkler deflectors, and >=2 in from exterior walls where condensation occurs.',
    ev: 'E-46'
  },
  {
    id: 'q963',
    mod: 'm27',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'During a winter respiratory surge, an existing single room measuring 5 m x 3 m x 3 m (45 m³) with 3.0 ACH of baseline central HVAC supply/exhaust must be upgraded with a portable 99.97% HEPA air cleaner to achieve at least 12 total equivalent ACH while awaiting AIIR transfer. What minimum Clean Air Delivery Rate (airflow) must the portable HEPA unit deliver, and how should it be positioned?',
    opts: [
      'At least 135 m³/h (~80 CFM), placed in the corridor outside the closed door blowing inward under the threshold',
      'At least 90 m³/h (~53 CFM), tucked behind heavy vinyl blackout curtains in the bathroom corner',
      'At least 405 m³/h (~238–240 CFM) to supply the needed 9 additional ACH (9 x 45 m³), positioned unobstructed near the patient zone so it captures exhaled air WITHOUT blowing directly across the patient’s face toward staff or the doorway',
      'At least 2,500 m³/h (~1,470 CFM) aimed directly from the patient headboard toward the open hallway door'
    ],
    ans: 2,
    expl: 'To boost a 45 m³ room from 3 ACH to >=12 equivalent ACH requires >=9 additional ACH: 9 h⁻¹ x 45 m³ = 405 m³/h (~238 CFM minimum at the selected fan speed). Portable HEPA units must sit unobstructed in the room air circulation path without creating short-circuiting or blowing contaminated plumes across staff/doorways (note: in-room recirculation reduces concentration but does NOT create negative room pressure unless ducted outdoors).',
    ev: 'E-46'
  },

  /* ============================== MODULE m28 (q964–q996) ============================== */
  {
    id: 'q964',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How did the World Health Organization Laboratory Biosafety Manual (4th Edition, 2020) fundamentally reform global clinical laboratory biosafety compared with older rigid Biosafety Level (BSL-1 to BSL-4) checklists?',
    opts: [
      'It replaced reliance on pathogen risk-group labels alone with local, evidence-based Risk Assessment evaluating BOTH pathogen consequence AND procedure-specific aerosol/exposure likelihood to match work to Core Requirements, Heightened Control Measures, or Maximum Containment',
      'It eliminated Biological Safety Cabinets for all bacterial cultures provided laboratory staff receive annual influenza vaccines',
      'It mandated BSL-4 positive-pressure air-supplied suits for all routine inpatient urine and throat swab microbiology',
      'It transferred all biosafety responsibility to external shipping couriers and abolished laboratory standard operating procedures'
    ],
    ans: 0,
    expl: 'The WHO Laboratory Biosafety Manual 4th Edition shifts from rigid one-size-fits-all Risk Group = BSL assignments toward structured, local Risk Assessment — recognizing that centrifuge/vortex aerosol generation, inoculum concentration, staff competency, and local engineering dictate whether Core Requirements suffice or Heightened Control Measures (e.g., BSC, sealed rotors, negative airflow, respiratory PPE) are needed.',
    ev: 'E-47'
  },
  {
    id: 'q965',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a mid-day IPC audit of the clinical microbiology laboratory, an intern is observed answering a personal touchscreen smartphone with gloved hands at the blood-culture bench, taking a sip from an insulated coffee tumbler on the windowsill, and walking out toward the hospital cafeteria still wearing a buttoned laboratory coat. Which Core Biosafety Requirements apply?',
    opts: [
      'Allow insulated travel mugs with screw lids at benches and spray lab coats with 70% alcohol before entering the cafeteria line',
      'Permit smartphone texting with gloves if a clear plastic sandwich bag covers the phone, and wear lab coats home for domestic machine washing',
      'Require double-gloving in the cafeteria so laboratory coats do not brush clean dining tables',
      'Strictly prohibit eating, drinking, cosmetics, and gloved personal phone handling inside laboratory work zones; remove gloves and wash hands BEFORE exiting; and leave dedicated laboratory coats inside the lab on designated hooks (never worn in cafeterias, offices, wards, or taken home for laundering)'
    ],
    ans: 3,
    expl: 'WHO Core Laboratory Biosafety Requirements prohibit all food, drink, cosmetics, mouth pipetting, and gloved handling of personal items at benches, mandate hand hygiene before exit, and require protective lab coats to stay strictly inside laboratory boundaries and undergo facility/commercial biohazard laundering.',
    ev: 'E-47'
  },
  {
    id: 'q966',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A blood culture bottle from a febrile traveler who ate unpasteurized goat cheese flags positive at day 4 with tiny, faintly staining Gram-negative coccobacilli. Before realizing the organism is oxidase- and rapid-urease-positive Brucella melitensis, a technologist opens and sniffs the sheep-blood agar subculture on the open bench, with two colleagues working 1 meter away. Why is this a major biosafety emergency, and what follow-up is indicated?',
    opts: [
      'Brucella cannot survive outside goat milk for more than 30 seconds, so only routine handwashing is required',
      'Brucella has an ultra-low infectious aerosol dose (10–100 organisms) making open-bench sniffing/subculturing a leading cause of severe laboratory-acquired brucellosis; immediately seal and move all plates into a Class II BSC, notify public health/Occupational Health, stratify high- vs low-risk exposed lab staff, offer post-exposure prophylaxis (doxycycline + rifampin x 21 days for high-risk exposures), and perform serial serology + 24-week symptom monitoring',
      'Place all laboratory staff in negative-pressure Airborne Isolation for 21 days because brucellosis spreads rapidly from person to person via coughing',
      'Pour 10% buffered formalin into the blood culture incubator and discard the agar plates in regular municipal trash'
    ],
    ans: 1,
    expl: 'Sniffing or manipulating unidentified tiny Gram-negative coccobacilli on an open bench is the classic trigger for laboratory-acquired Brucella outbreaks (infectious aerosol dose 10–100 CFU!). All suspect plates must immediately move into a Class II BSC, and exposed personnel require CDC risk-stratified doxycycline + rifampin PEP plus 6 months of symptom and serologic surveillance.',
    ev: 'E-67'
  },
  {
    id: 'q967',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A night-shift microbiologist prepares a dense turbid suspension of Gram-negative diplococci recovered from a septic patient’s CSF by vortexing an uncapped tube and streaking Mueller-Hinton plates on an open bench without a Biological Safety Cabinet; MALDI-TOF confirms Neisseria meningitidis serogroup B. What occupational risk and action apply?',
    opts: [
      'Zero risk exists because N. meningitidis transmits only during emergency endotracheal intubation in clinical wards',
      'Wait 7 days to check throat swabs from the microbiologist before considering antibiotics',
      'Open-bench aerosol-generating manipulation (vortexing, heavy suspension prep, subculturing) of N. meningitidis carries high fatal laboratory-acquired meningococcemia risk: refer the exposed technologist immediately for antimicrobial chemoprophylaxis (ciprofloxacin, rifampin, or ceftriaxone ideally within 24 h), enforce Class II BSC use for all suspected meningococcal isolates, and ensure routine microbiologists maintain MenACWY + MenB vaccination',
      'Administer intravenous immunoglobulin alone because antibiotics fail against laboratory-adapted diplococci'
    ],
    ans: 2,
    expl: 'Microbiologists manipulating N. meningitidis isolates outside a Class II BSC face an attack rate dozens of times higher than the general population with high case fatality. All aerosol-producing manipulations of suspected N. meningitidis require a Class II BSC, routine MenACWY + MenB staff immunization, and prompt post-exposure chemoprophylaxis after unprotected open-bench exposure.',
    ev: 'E-67'
  },
  {
    id: 'q968',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which pair of preliminary bench clues on a blood, lymph-node, or respiratory culture should immediately trigger a clinical microbiologist to STOP open-bench testing, tape/contain the plate, and move all further work into a certified Class II Biological Safety Cabinet?',
    opts: [
      'Tiny poorly staining Gram-negative coccobacilli requiring cysteine/chocolate agar (suspected Francisella tularensis) OR oxidase-positive bipolar-staining Gram-negative rods forming wrinkled metallic colonies with colistin/gentamicin resistance from a traveler to Southeast Asia/Northern Australia (suspected Burkholderia pseudomallei)',
      'Large beta-hemolytic catalase-negative Gram-positive cocci in chains from a pediatric tonsillar swab (Streptococcus pyogenes)',
      'Rapidly swarming indole-positive lactose-negative Gram-negative rods on MacConkey agar from a catheter urine specimen (Proteus mirabilis)',
      'Coagulase-negative catalase-positive Gram-positive cocci in clusters growing in 1 of 4 blood culture bottles at 48 hours (Staphylococcus epidermidis)'
    ],
    ans: 0,
    expl: 'Francisella tularensis (tiny cysteine-requiring Gram-negative coccobacilli; aerosol ID ~10 organisms) and Burkholderia pseudomallei (bipolar "safety-pin" oxidase-positive rods causing melioidosis; misidentified by some automated panels) are notorious high-consequence laboratory-acquired aerosol pathogens requiring immediate Class II BSC containment.',
    ev: 'E-67'
  },
  {
    id: 'q969',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A routine bacterial sheep-blood agar plate inoculated 5 days ago with bronchoalveolar lavage fluid from a patient who recently visited Arizona grows a fluffy white cottony mold. Why must the bench technologist NEVER lift the Petri dish lid on the open bench to prepare a cellophane-tape prep?',
    opts: [
      'Ambient room oxygen instantly kills dimorphic fungi and causes false-negative microscopic identification',
      'Opening the lid lets harmless airborne Penicillium spores contaminate adjacent Gram-stain slides',
      'Cellophane tape chemically reacts with sheep-blood agar to release toxic cyanogen fumes',
      'On routine agar at room/incubator temperatures (25°C–35°C), dimorphic Coccidioides immitis/posadasii converts from tissue spherules into fragile barrel-shaped airborne arthroconidia (2–5 µm) that disperse massively the instant a dry plate lid is lifted — mold plates must be shrink-sealed/taped and opened ONLY inside a certified Class II BSC using wet-mount safety techniques!'
    ],
    ans: 3,
    expl: 'While Coccidioides forms non-contagious spherules in human lungs, in vitro agar cultures produce millions of tiny dry infectious arthroconidia within 3–5 days, making accidental open-bench lid lifting on routine bacterial plates a classic cause of severe laboratory-acquired Valley Fever.',
    ev: 'E-47'
  },
  {
    id: 'q970',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a surge in sputum specimens, a hospital manager asks whether microbiology can homogenize and vortex patient sputum samples inside an unused pharmacy horizontal laminar-flow "clean bench" or a chemistry laboratory fume hood while the Class II Biological Safety Cabinet awaits repair. Why must both options be refused?',
    opts: [
      'Horizontal laminar-flow clean benches blow HEPA-filtered air across the open specimen straight into the operator’s face (zero personnel protection!), while chemical fume hoods draw unfiltered dusty room air across cultures and typically lack HEPA exhaust filtration — infectious clinical specimens require a certified Class II BSC providing Personnel, Product, AND Environmental HEPA protection',
      'Pharmacy clean benches operate at -80°C and freeze sputum mucolytic reagents solid within 2 minutes',
      'Chemical fume hoods recirculate 100% of solvent vapors back into the worker’s breathing zone through ceiling diffusers',
      'Class II BSCs protect only the agar plate and blow unfiltered aerosols out the front sash onto the technician'
    ],
    ans: 0,
    expl: 'Never confuse hood types: Horizontal laminar-flow clean benches protect ONLY the sterile product and blow infectious aerosols directly into the worker’s face! Chemical fume hoods protect the worker from chemical vapors but lack supply HEPA (ruining cultures) and usually exhaust without HEPA filtration. Class II BSCs protect Worker (inward air curtain), Specimen (vertical HEPA laminar downflow), and Environment (HEPA exhaust).',
    ev: 'E-47'
  },
  {
    id: 'q971',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How does a Class II Type A2 Biological Safety Cabinet differ operationally from a Class II Type B2 ("total exhaust") Biological Safety Cabinet?',
    opts: [
      'Type A2 has no HEPA filters at all, whereas Type B2 filters only incoming room air through activated charcoal',
      'Type A2 recirculates ~70% of HEPA-filtered air internally and exhausts ~30% through an exhaust HEPA filter (suitable for microbiological work without volatile toxic chemicals), whereas Type B2 recirculates 0% and hard-ducts 100% of air outdoors through HEPA filtration (required when volatile toxic chemicals or radionuclides accompany infectious work)',
      'Type A2 blows positive-pressure air out the front sash, whereas Type B2 operates with gloves sealed into airtight portholes like a Class III isolator',
      'Type A2 is certified only once every 10 years, whereas Type B2 never requires airflow balancing'
    ],
    ans: 1,
    expl: 'Class II Type A2 cabinets are the clinical microbiology workhorse (~70% internal HEPA recirculation / ~30% HEPA exhaust into the room or thimble canopy; volatile toxic chemicals must NOT be used because HEPA filters do not trap chemical vapors!). Type B2 hard-ducts 100% of flow outdoors after HEPA filtration.',
    ev: 'E-47'
  },
  {
    id: 'q972',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a biosafety walkthrough, the IPC Lead spots a portable butane Bunsen burner burning with a continuous blue flame inside a Class II Type A2 Biological Safety Cabinet while a technician flames wire inoculating loops. Why must open flames be removed immediately from inside Biological Safety Cabinets?',
    opts: [
      'Butane flames consume carbon dioxide needed by capnophilic Streptococcus pneumoniae colonies inside the cabinet',
      'Blue flames emit ultraviolet-A wavelengths that mutate antibiotic susceptibility disks on Mueller-Hinton plates',
      'Open flames generate strong upward thermal convection currents that disrupt the protective vertical HEPA laminar downflow and inward front air curtain, can melt overhead HEPA filter adhesives/media, and create explosion hazards inside recirculating cabinets — use sterile disposable plastic loops or shielded electric micro-incinerators instead',
      'Bunsen burners cool the BSC exhaust air below 10°C and trigger condensation on the glass viewing sash'
    ],
    ans: 2,
    expl: 'WHO and NSF/ANSI 49 strictly forbid continuous open Bunsen burner flames inside Class II BSCs: rising heat plumes destroy laminar containment (pushing aerosols out the sash!), scorch overhead HEPA filters, and risk flammable gas accumulation in recirculating Type A2 plenums. Sterile single-use plastic loops eliminate flaming entirely.',
    ev: 'E-47'
  },
  {
    id: 'q973',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which bench layout and ergonomic technique preserves laminar containment inside a Class II Biological Safety Cabinet?',
    opts: [
      'Keep both the front perforated intake grille and rear exhaust slots completely unobstructed (do NOT lay absorbent pads over grilles or rest forearms flat on the front grille), work >=10 cm inside the sash arranged strictly from Clean -> Working -> Contaminated (with discard container inside the BSC), move arms slowly perpendicular to the sash, and run the blower >=3–5 minutes before and after work',
      'Tape a blue plastic-backed absorbent pad tightly across the entire front intake grille to keep liquids out of the sump',
      'Raise the sliding glass sash 20 cm above the certified alarm mark so tall 2-liter flasks can be poured near the front edge',
      'Place the biohazard sharps/pipette discard bin on the floor outside the BSC so gloved hands sweep rapidly in and out every 15 seconds'
    ],
    ans: 0,
    expl: 'Blocking the front intake grille kills the protective inward air curtain; raising the sash drops inflow face velocity; and repeatedly sweeping hands out to an external floor bin drags contaminated air wakes out of the cabinet. Keep grilles clear, stage clean-to-dirty >=10 cm inside the sash, keep the discard pan inside the BSC, and purge air before/after use.',
    ev: 'E-47'
  },
  {
    id: 'q974',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When concentrating digested sputum specimens at 3,000 x g for acid-fast bacilli (Mycobacterium tuberculosis) smear and culture, what centrifuge engineering and workflow rule prevents laboratory-acquired TB?',
    opts: [
      'Spin open-top conical glass tubes in an unsealed angle rotor placed on the open bench, provided the centrifuge sits near an air-conditioning vent',
      'Inspect plastic screw-cap tubes, load and balance them inside O-ring-sealed centrifuge safety cups (or sealed aerosol-tight rotors) INSIDE a Class II BSC, spin in the centrifuge, and return the unopened sealed safety cups back INSIDE the Class II BSC before unscrewing the cup lids',
      'Wrap parafilm around glass snap-cap tubes and pop the centrifuge lid open immediately as the rotor coasts to a stop on the open bench',
      'Add 5 mL of 70% ethanol on top of each sputum tube so aerosols self-sterilize during centrifugation'
    ],
    ans: 1,
    expl: 'Even without outright tube breakage, tiny droplets on cap threads aerosolize intensely at 3,000 x g; and if a tube cracks, O-ring-sealed safety cups trap the aerosol cloud ONLY if those safety cups are loaded, sealed, and subsequently opened strictly inside a certified Class II BSC.',
    ev: 'E-47'
  },
  {
    id: 'q975',
    mod: 'm28',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'While spinning pleural fluid tubes at 3,500 rpm inside an older benchtop centrifuge that lacks sealed safety buckets, a technician hears a loud crack and sudden rotor imbalance vibration indicating a broken tube inside the closed chamber. What is the mandatory sequence of actions?',
    opts: [
      'Hit the emergency lid-release latch immediately while holding breath to rescue the remaining intact tubes before fluid touches them',
      'Pour 1 liter of 5% household bleach through the lid vent holes while the rotor is still spinning and leave for 24 hours',
      'Switch OFF centrifuge power immediately, DO NOT OPEN THE LID FOR AT LEAST 30 MINUTES so dense respirable aerosols settle, post a warning / alert coworkers, then open slowly wearing fit-tested N95 + eye protection + gown + utility/double gloves, retrieve broken shards with forceps into a sharps bin, and disinfect the rotor/bowl with a non-corrosive disinfectant per manufacturer IFU',
      'Unplug the centrifuge and carry it upside down to the soiled utility sink to flush the chamber under hot tap water'
    ],
    ans: 2,
    expl: 'Opening a centrifuge immediately after unsealed tube breakage releases a concentrated 1–5 µm aerosol cloud straight into the room. Power off immediately, keep the lid closed for >=30 minutes, don respiratory + barrier + cut-resistant/utility PPE, use forceps (never bare/thin-gloved fingers) for broken glass/plastic, and avoid corrosive concentrated bleach on aluminum rotors (causes stress-corrosion cracking and rotor explosion!).',
    ev: 'E-47'
  },
  {
    id: 'q976',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A microbiologist accidentally tips over 8 mL of liquid Mycobacterium tuberculosis culture broth onto the perforated stainless-steel work tray INSIDE an operating Class II Biological Safety Cabinet. What is the FIRST critical rule and proper cleanup protocol?',
    opts: [
      'KEEP THE BSC BLOWER RUNNING (never switch it off!), ensure double gloves/PPE are intact, gently cover the liquid with paper towels, flood from the outer perimeter inward with an effective tuberculocidal disinfectant or freshly diluted 0.5% (5,000 ppm) sodium hypochlorite for >=10–20 minutes contact time, clean the catch-pan trough beneath the tray, and wipe stainless steel afterward with water/70% alcohol to prevent chloride pitting',
      'Turn OFF the BSC blower switch immediately so downward air does not dry out the spilled broth, then raise the glass sash fully to mop inside',
      'Ignite a Bunsen burner over the wet spill to boil off the mycobacterial suspension while keeping the cabinet fan off',
      'Spray high-pressure tap water from a sink hose directly into the BSC work zone until foam overflows onto the floor'
    ],
    ans: 0,
    expl: 'Never turn off a running Class II BSC during an internal spill — shutting off the fan collapses the front inward air curtain and lets aerosols escape into the room! Keep the cabinet running, absorb and flood from margins inward (preventing splatter), disinfect the sump beneath the work grille if reached, and rinse bleach off 300-series stainless steel afterward.',
    ev: 'E-47'
  },
  {
    id: 'q977',
    mod: 'm28',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Outside a Biological Safety Cabinet, a technician carrying an unsealed rack trips and shatters a glass flask containing 50 mL of turbid bacterial broth onto the open microbiology laboratory floor (with no bodily splash onto skin). What immediate response is required?',
    opts: [
      'Drop to knees immediately in a surgical mask and scoop up the wet glass shards with paper towels before the puddle spreads',
      'Turn on floor fans to dry the puddle rapidly while coworkers continue plating routine urines at adjacent benches',
      'Sweep the broken glass into a dustpan with a dry bristle broom and spray quaternary ammonium deodorizer in the air',
      'Hold breath and evacuate all personnel from the room immediately, close the door, post a "DO NOT ENTER — BIOHAZARD SPILL" warning sign, notify the Biosafety Officer/supervisor, wait AT LEAST 30 MINUTES for airborne aerosols to settle, then re-enter wearing N95 + eye protection + gown + shoe covers + utility/double gloves to cover with towels, flood from outer edges inward with appropriate disinfectant, and collect glass with tongs'
    ],
    ans: 3,
    expl: 'Shattering a liquid culture on an open laboratory floor generates immediate micron-sized infectious aerosols. Immediate room evacuation, door closure, warning signage, and a >=30-minute aerosol-settling hold precede re-entry in full respiratory + barrier PPE, perimeter-inward flooding, and forceps/tongs sharps recovery.',
    ev: 'E-47'
  },
  {
    id: 'q978',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Three diabetic patients on an inpatient medical ward develop acute icteric Hepatitis B virus (HBV) infection 10–14 weeks after admission. Audit reveals nurses inserted a brand-new sterile disposable lancet needle before each fingerstick, but snapped those needles into a single shared spring-loaded pen-style lancing barrel kept on the medication cart. How did HBV transmit, and what is the mandatory policy?',
    opts: [
      'HBV migrated backwards out of sealed insulin vials through intact rubber septa without needle contact',
      'When a spring-loaded lancing pen fires, microscopic blood splashes onto the reusable plastic end-cap pressed flat against the skin (where HBV remains infectious for >=7 days at 10^8–10^9 virions/mL!) and directly inoculates the next patient’s puncture wound — reusable multi-patient lancing pens are STRICTLY PROHIBITED; stock ONLY single-use, auto-disabling safety lancets that permanently retract!',
      'Fingerstick capillary blood contains zero bloodborne pathogens unless arterial blood is accidentally punctured',
      'Changing the plastic end-cap once every morning shift makes pen-style lancing devices safe for multi-patient ward rounds'
    ],
    ans: 1,
    expl: 'Dozens of fatal healthcare HBV outbreaks have resulted from sharing pen-style spring-loaded lancing devices across patients even when the internal needle was changed! Only single-use, auto-disabling safety lancets (used once on one patient and discarded whole into a sharps bin) are permitted in healthcare settings.',
    ev: 'E-48'
  },
  {
    id: 'q979',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When a cleared hospital-grade Point-of-Care Blood Glucose Meter (glucometer) cannot be dedicated to a single patient and must be used across multiple patients on a surgical unit, what exact infection prevention protocol must occur between EVERY patient?',
    opts: [
      'Wipe the meter screen with a dry gauze pad between patients and disinfect with bleach only at 23:00 shift end',
      'Spray 70% alcohol into the open electronic strip port from 10 cm distance without changing gloves between beds',
      'Perform hand hygiene and don clean gloves for each patient, never carry shared test-strip vials onto isolation beds, and clean AND disinfect the entire exterior of the glucometer AFTER EVERY SINGLE PATIENT USE using an EPA-registered HBV/HCV/HIV-effective disinfectant strictly following the meter manufacturer’s IFU and full wet contact time',
      'Wrap the glucometer permanently inside a single latex surgical glove changed once a week on Mondays'
    ],
    ans: 2,
    expl: 'Microscopic invisible blood droplets routinely contaminate glucometer housings and gloved fingertips, transmitting HBV and HCV. Whenever a hospital glucometer is shared, it MUST be cleaned and disinfected with an IFU-validated HBV/HCV/HIV disinfectant (respecting full wet contact time) after every single patient use, paired with glove changes and hand hygiene.',
    ev: 'E-48'
  },
  {
    id: 'q980',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient rural clinic receives a donation of 12 consumer retail "home-use" blood glucose meters. When the IPC Lead reviews the manufacturer’s Instructions for Use (IFU), the manual states "For single-patient home self-monitoring only" and provides no validated multi-patient cleaning and disinfection protocol. How must these meters be handled?',
    opts: [
      'Consumer meters lacking validated multi-patient cleaning/disinfection instructions in their IFU MUST NEVER be shared across patients in any clinical setting — either issue each meter permanently to a single individual patient for exclusive personal use, or replace clinic stock with FDA/regulatory-cleared multi-patient hospital POCT meters',
      'Use the consumer meters across clinic patients anyway after wiping them for 30 seconds with quaternary ammonium wipes',
      'Immerse the consumer meters for 12 minutes in 0.55% ortho-phthalaldehyde between clinic visits',
      'Share the consumer meters only among patients who verbally report negative HIV and Hepatitis B histories'
    ],
    ans: 0,
    expl: 'CDC, FDA, CMS, and APIC explicitly state that if a blood glucose meter’s manufacturer IFU does not include validated multi-patient cleaning and disinfection instructions, the device must NEVER be used on more than one person.',
    ev: 'E-48'
  },
  {
    id: 'q981',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A nurse needs to check capillary blood glucose at 11:30 on a patient in Contact Precautions for Candida auris colonization, and no dedicated in-room glucometer is available yet. Which workflow prevents turning the unit POCT tote and test-strip vials into MDRO/bloodborne vectors?',
    opts: [
      'Carry the entire multi-patient plastic POCT caddy onto the patient’s mattress, pull out a strip with blood-tinged gloves, and return the caddy directly to the medication room',
      'Ask the patient to step out into the hallway bare-handed to touch the fingerstick drop onto the meter held at the nursing station',
      'Place 10 loose test strips in a uniform scrub pocket so they can be used across four isolation rooms in sequence',
      'Keep the multi-patient POCT supply caddy and multi-strip vials OUTSIDE the isolation room; dispense ONLY one single test strip and one auto-disabling safety lancet onto a clean disposable barrier before entering; perform the test in Contact PPE; and clean + disinfect the meter per IFU with an approved EPA List P / bloodborne-effective agent before returning it to clean storage'
    ],
    ans: 3,
    expl: 'Taking multi-dose test-strip vials or supply totes into isolation rooms contaminates the inside of strip vials that cannot be disinfected! Dedicate meters to isolation rooms whenever possible; otherwise, leave totes/vials outside, bring in single-patient consumables only, and thoroughly clean and disinfect the meter per IFU (including C. auris List P / sporicidal compatibility) upon exit.',
    ev: 'E-48'
  },
  {
    id: 'q982',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An Emergency Department clerk prepares to load four items into the hospital’s compressed-air pneumatic tube carrier to send to Pathology: (1) a lumbar-puncture CSF tube, (2) an irreplaceable bone-marrow core biopsy in 10% formalin, (3) whole blood from a febrile traveler under evaluation for Marburg virus, and (4) a routine EDTA complete blood count from an outpatient ankle sprain. Which specimen(s) may travel via pneumatic tube?',
    opts: [
      'All four specimens, provided two foam inserts are stuffed inside the plastic pneumatic carrier',
      'ONLY the routine EDTA blood count (properly double-bagged with absorbent); suspected Category A/VHF specimens, irreplaceable CSF/surgical biopsies, and hazardous formalin containers are STRICTLY PROHIBITED in pneumatic tube systems and must be hand-delivered in a latched, leak-proof, wipeable rigid secondary transport container',
      'The CSF and formalin biopsy only, because formalin neutralizes pneumatic pressure spikes',
      'The Marburg blood tube only, because pneumatic tubes move faster than human couriers'
    ],
    ans: 1,
    expl: 'Pneumatic tube carrier jams or leaks contaminate inaccessible building-wide vacuum shafts with lethal aerosols/chemical fumes and destroy irreplaceable diagnostic CSF/biopsies. Never send suspected VHF/Category A agents, CSF, irreplaceable tissues, formalin jars, or large glass bottles via pneumatic tube.',
    ev: 'E-47'
  },
  {
    id: 'q983',
    mod: 'm28',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During specimen accessioning audit, IPC observes ward staff wrapping paper laboratory requisition slips tightly around blood vacutainers with rubber bands and sealing both paper and tube together inside the main wet zip compartment of biohazard bags. Why must this practice be corrected?',
    opts: [
      'Rubber bands demagnetize barcode stickers on EDTA collection tubes during centrifugation',
      'Paper ink leaches through polypropylene blood tubes and elevates serum potassium measurements',
      'If a primary cap seeps even a single drop of blood, placing the paper requisition inside the specimen compartment turns the paper into an infectious fomite handled bare-handed by clerks — primary leak-proof tubes belong inside the zip compartment with an absorbent pad, while paper requisitions go ONLY in the separate outer dry pouch!',
      'Biohazard zip-bags should be left unzipped during transport so specimen tubes breathe at ambient pressure'
    ],
    ans: 2,
    expl: 'Double-pouch biohazard specimen bags are specifically engineered with a sealed inner compartment (containing the leak-proof specimen tube + absorbent pad) and an external dry kangaroo pocket for paper requisitions so administrative staff never touch blood-soaked paperwork.',
    ev: 'E-47'
  },
  {
    id: 'q984',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A traveler returning 6 days ago from an active Lassa/Ebola outbreak district presents with 39.4°C fever, headache, and vomiting ("Identify, Isolate, Inform" activated). Clinicians urgently need a malaria test and basic electrolytes while awaiting public-health VHF RT-PCR pickup. How should diagnostic testing be performed safely?',
    opts: [
      'Avoid routine open-bench automated chemistry/hematology track centrifugation; perform rapid malaria antigen testing and closed-cartridge point-of-care testing either inside a dedicated certified Class II BSC (with sealed rotors if any spin is unavoidable) or at the isolation bedside by trained staff in full VHF PPE, treating all liquid/solid waste with 0.5% (5,000 ppm) chlorine or validated containment',
      'Withhold all malaria and electrolyte testing for 72 hours until national filovirus PCR results return',
      'Run uncapped serum tubes down the main automated core-lab robotic track alongside 400 routine inpatient samples',
      'Prepare thick and thin glass malaria blood smears at the open bedside nursing station desk and blow them dry by mouth'
    ],
    ans: 0,
    expl: 'Malaria is the #1 life-threatening differential diagnosis in febrile travelers from VHF zones and must NEVER be delayed — yet open-bench core-lab centrifugation/autoanalyzers expose dozens of lab staff! Closed-cartridge bedside POCT or dedicated Class II BSC processing in full PPE resolves this safely.',
    ev: 'E-47'
  },
  {
    id: 'q985',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO and IATA/UN dangerous goods regulations, what are the three mandatory structural layers and absorbent rule of the universal Triple Packaging System for transporting liquid infectious or diagnostic biological specimens?',
    opts: [
      'A glass tube wrapped in newspaper inside a padded Manila postal envelope stamped "Fragile — Medical"',
      '1) Leak-proof Primary Receptacle(s) individually wrapped/cushioned so multiple tubes cannot touch, surrounded by enough ABSORBENT MATERIAL to absorb the ENTIRE liquid volume inside; 2) Watertight, leak-proof Secondary Packaging (capable of withstanding 95 kPa internal pressure differential for air transport); and 3) Rigid Outer Packaging of adequate strength (>=100 mm x 100 mm minimum surface)',
      'Three nested yellow biohazard garbage bags tied with zip-ties and placed inside an open plastic grocery crate',
      'A screw-cap tube placed directly inside a styrofoam picnic cooler filled with loose crushed ice cubes'
    ],
    ans: 1,
    expl: 'Every UN 2814 (P620) and UN 3373 (P650) liquid specimen shipment relies on Triple Packaging: leak-proof primary tube(s) cushioned separately + absorbent sufficient for 100% of the total liquid volume inside a 95 kPa leak-proof secondary container, enclosed within a rigid outer fiberboard/plastic drum box (>=100 x 100 mm face).',
    ev: 'E-47'
  },
  {
    id: 'q986',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A district hospital send-out desk is preparing two separate shipments to the National Tuberculosis Reference Laboratory: Shipment 1 contains raw expectorated diagnostic sputum from an outpatient with suspected TB, and Shipment 2 contains an actively grown Lowenstein-Jensen agar slant culture of Mycobacterium tuberculosis for XDR susceptibility testing. How must each shipment be classified?',
    opts: [
      'Both Shipment 1 and Shipment 2 are Exempt Human Specimens requiring no UN diamond markings',
      'Both Shipment 1 and Shipment 2 are Category B (UN 3373, Packing Instruction P650)',
      'Shipment 1 is Category A (UN 2814, P620) and Shipment 2 is Category B (UN 3373, P650)',
      'Shipment 1 (raw diagnostic TB patient sputum) is Category B — UN 3373 ("BIOLOGICAL SUBSTANCE, CATEGORY B", P650), whereas Shipment 2 (propagated laboratory CULTURE of M. tuberculosis) escalates to Category A — UN 2814 ("INFECTIOUS SUBSTANCE, AFFECTING HUMANS", P620)!'
    ],
    ans: 3,
    expl: 'Crucial WHO/IATA rule: for pathogens on the "cultures only" Category A list (including M. tuberculosis, Brucella spp., Burkholderia pseudomallei, Francisella tularensis, Yersinia pestis, Coccidioides, Shigella dysenteriae type 1), raw diagnostic patient specimens ship as UN 3373 Category B (P650), whereas propagated laboratory CULTURES hold far higher titers and MUST ship as UN 2814 Category A (P620)!',
    ev: 'E-47'
  },
  {
    id: 'q987',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When shipping whole blood from a suspected Ebola virus patient to a national BSL-4 reference laboratory by air courier, which UN code, Packing Instruction, and documentation/labeling package is legally required?',
    opts: [
      'UN 2900 (Affecting Animals Only), Packing Instruction P650, with the requisition taped inside the primary blood vial',
      'UN 3373, Packing Instruction P650, without a Shipper’s Declaration for Dangerous Goods',
      'UN 2814 ("INFECTIOUS SUBSTANCE, AFFECTING HUMANS"), Packing Instruction P620 using UN type-approved performance-tested triple packaging (9-meter drop + puncture + 95 kPa tested), an ITEMIZED LIST OF CONTENTS placed between the secondary and rigid outer packaging, Class 6.2 Infectious Substance hazard diamond, Shipper’s Declaration for Dangerous Goods, and 24-hour emergency contact',
      'UN 3291 Clinical Waste yellow bag placed inside an uncertified cardboard shoebox'
    ],
    ans: 2,
    expl: 'All Ebola, Marburg, Lassa, Crimean-Congo, and Variola patient clinical specimens (not just cultures!) are Category A UN 2814 (UN 2900 is exclusively for animal-only pathogens like Foot-and-Mouth virus). P620 mandates UN-certified packaging, an itemized contents list between secondary and outer layers, Class 6.2 diamond, Dangerous Goods Declaration, and trained certified shippers.',
    ev: 'E-47'
  },
  {
    id: 'q988',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under IATA Packing Instruction P650 for air transport of liquid Category B diagnostic specimens (UN 3373, e.g., routine HIV/HCV viral-load plasma tubes), what are the maximum allowable liquid volumes and external box markings?',
    opts: [
      'Maximum 1 liter per primary receptacle and maximum 4 liters total liquid per outer package; rigid outer box marked with the "UN 3373" diamond adjacent to the proper shipping name "BIOLOGICAL SUBSTANCE, CATEGORY B" plus shipper/consignee & responsible person phone contact (no Dangerous Goods Shipper’s Declaration required)',
      'Maximum 10 liters per primary receptacle and 50 liters per outer box, bearing a Class 6.2 skull-and-crossbones Toxic label',
      'Maximum 50 mL total per outer package, requiring a formal Shipper’s Declaration for Dangerous Goods signed by the airline captain',
      'Unlimited liquid volume provided dry ice is sealed tightly inside the screw-cap secondary plastic jar'
    ],
    ans: 0,
    expl: 'Packing Instruction P650 (UN 3373 Category B liquids by air) caps each primary receptacle at <=1 L and total outer package volume at <=4 L, requires 95 kPa secondary containment + 100% liquid absorbent + 1.2 m drop capability, displays the UN 3373 diamond + "BIOLOGICAL SUBSTANCE, CATEGORY B", and does not require a Shipper’s Declaration.',
    ev: 'E-47'
  },
  {
    id: 'q989',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A research coordinator packs frozen viral respiratory swabs on solid carbon dioxide (dry ice, -78.5°C) for overnight air freight and screws 2 kg of dry ice pellets tightly inside the airtight O-ring-sealed secondary polycarbonate canister alongside the specimen cryovials. Why is this an extreme physical hazard?',
    opts: [
      'Dry ice chemically dissolves polypropylene cryovials into liquid benzene below -50°C',
      'Cold air inside the canister neutralizes the 95 kPa pressure rating by creating a vacuum implosion',
      'Airline X-ray scanners cannot penetrate solid carbon dioxide inside plastic jars',
      'Sublimating dry ice expands ~800-fold into high-pressure CO2 gas that will violently EXPLODE any airtight sealed primary or secondary container! Dry ice MUST ALWAYS be placed OUTSIDE the leak-proof secondary packaging inside a vented insulated outer overpack that lets CO2 gas escape freely (marked UN 1845, Class 9 Miscellaneous diamond, and net dry-ice weight in kg)'
    ],
    ans: 3,
    expl: 'Never seal dry ice inside an airtight tube, jar, or hermetically taped cooler: sublimating CO2 builds lethal bomb-like pressure! Place dry ice strictly outside the watertight secondary container in a gas-venting insulated outer box with UN 1845 Class 9 labeling.',
    ev: 'E-47'
  },
  {
    id: 'q990',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient wellness clinic mails routine serum cholesterol and HbA1c tubes drawn from healthy asymptomatic employees with minimal likelihood that pathogens are present. Under WHO/IATA "Exempt Human Specimen" rules, how must these tubes be packaged?',
    opts: [
      'Drop bare glass vacutainers directly into a standard paper business envelope with first-class postage stamps',
      'Even "Exempt Human Specimens" MUST use triple-layer leak protection — a leak-proof primary tube, a leak-proof secondary packaging with sufficient absorbent material to absorb the entire liquid volume (plus cushioning if multiple fragile tubes), and an outer packaging of adequate strength (>=100 mm x 100 mm surface) marked "Exempt human specimen"',
      'Ship under UN 2814 Category A Packing Instruction P620 with a Class 6.2 hazard diamond',
      'Pour serum into zip-lock sandwich bags without rigid outer packaging'
    ],
    ans: 1,
    expl: '"Exempt Human Specimen" exempts low-risk routine screening samples from Dangerous Goods P620/P650 declarations, NOT from Triple Packaging! Postal and courier handlers are still protected by leak-proof primary + leak-proof secondary + 100% liquid absorbent + adequate outer box marked "Exempt human specimen".',
    ev: 'E-47'
  },
  {
    id: 'q991',
    mod: 'm28',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a microbiology waste-autoclave validation audit, the IPC Lead finds discarded agar plates stuffed to the top of thick imperforate polyethylene bags, twisted airtight with wire ties inside deep stainless-steel buckets, and run for 15 minutes at 121°C without biological indicators — after which melted agar centers still yield viable Gram-negative rods! Why did sterilization fail?',
    opts: [
      'Gram-negative rods are inherently more resistant to moist steam than Geobacillus stearothermophilus endospores',
      'Sealed imperforate bags inside deep solid-walled buckets trap cold air pockets and block steam penetration into dense plastic Petri dish stacks! Infectious lab waste must sit in steam-permeable/loosely vented autoclavable bags <=3/4 full inside shallow leak-proof polypropylene pans, using validated extended waste-load exposure times verified periodically with Geobacillus stearothermophilus biological indicators buried in the center of simulated worst-case waste loads',
      'Autoclaving agar plates requires dry heat at 100°C for 5 minutes rather than saturated steam',
      'Adding 500 mL of household bleach into the sealed autoclave bag before heating improves steam penetration'
    ],
    ans: 1,
    expl: 'Dense stacks of plastic Petri dishes inside sealed airtight bags trap insulating air pockets so core temperatures lag far behind chamber gauges! Waste autoclaves require vented/steam-permeable containment inside secondary pans, load-specific extended exposure times (often >=30–60 min at 121°C), and center-of-load BI validation.',
    ev: 'E-47'
  },
  {
    id: 'q992',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In an outpatient warfarin anticoagulation clinic using a handheld Point-of-Care INR coagulometer, a nurse inserts the test strip into the meter first and then presses each patient’s bleeding fingertip directly against the recessed plastic strip-guide housing of the shared meter. Why is this high-risk, and what practice is required?',
    opts: [
      'Direct finger-to-meter housing contact deposits blood into recessed crevices around the optical/strip port across sequential patients — apply the capillary drop onto the disposable test strip zone WITHOUT touching skin to the meter body (or dose externally if supported by IFU), use single-use auto-disabling lancets ONLY, change gloves + perform hand hygiene, and clean & disinfect the entire coagulometer between EVERY patient per manufacturer IFU',
      'Anticoagulated blood cannot clot on plastic, so HCV and HBV die instantly upon air exposure',
      'Wiping the recessed strip port once every Friday with tap water removes all viral particles',
      'Reusable spring-loaded lancing pens prevent housing contamination if set to shallow penetration depth'
    ],
    ans: 0,
    expl: 'Point-of-Care INR, hemoglobin, and lactate meters carry identical bloodborne HBV/HCV outbreak risks as glucometers! Avoid skin-to-housing contact during strip dosing, use auto-disabling single-use lancets exclusively, and clean + disinfect the analyzer after every single patient per IFU.',
    ev: 'E-48'
  },
  {
    id: 'q993',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which everyday microbiology liquid-handling habits generate dense invisible 1–5 µm infectious aerosols and must be replaced under WHO Laboratory Biosafety Manual good microbiological practices and procedures (GMPP)?',
    opts: [
      'Allowing fluid to drain smoothly down the inner wall of a culture tube inside a Class II BSC using aerosol-barrier micropipette tips',
      'Waiting 30–60 seconds before uncapping a screw-capped broth tube after vortexing inside a BSC',
      'Using sterile disposable plastic inoculating loops to streak agar plates gently inside a BSC',
      'Forcibly blowing out the last drop from a pipette (creating bursting bubbles), vortexing uncapped tubes on the open bench, plunging a red-hot wire loop directly into dense broth ("spattering"), or ejecting liquid from a syringe needle through air onto gauze'
    ],
    ans: 3,
    expl: 'Every bursting bubble, syringe jet, uncapped vortex swirl, and sizzling wire loop generates respirable 1–5 µm droplet nuclei! GMPP eliminates bubble blow-out, enforces capped vortexing + brief settling inside a BSC, uses aerosol-barrier tips and disposable plastic loops, and never expels air/fluid from needles into open air.',
    ev: 'E-47'
  },
  {
    id: 'q994',
    mod: 'm28',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A wound swab from a painless black-eschar forearm ulcer in an imported-goat-hide tannery worker grows large, non-hemolytic, "ground-glass / Medusa-head" colonies on sheep-blood agar composed of non-motile, catalase-positive, boxcar-shaped Gram-positive bacilli in long chains. What biosafety actions apply immediately?',
    opts: [
      'Wipe the open bench with 70% isopropyl alcohol wipes and perform rapid open-bench slide catalase bubbling and wet-mount motility checks',
      'Suspect Bacillus anthracis: immediately stop open-bench aerosol manipulations, perform all handling inside a certified Class II BSC wearing gloves and protective gown, decontaminate work surfaces with a validated SPORICIDAL agent (e.g., freshly prepared 0.5% / 5,000 ppm sodium hypochlorite or EPA sporicidal — 70% alcohol has ZERO activity against anthrax spores!), secure cultures, and notify public health / reference lab urgently',
      'Sniff the agar plate to rule out Pseudomonas aeruginosa before discarding it into the general municipal trash bin',
      'Ship the propagated agar slant to the reference lab in a plain padded envelope as an Exempt Human Specimen'
    ],
    ans: 1,
    expl: 'Non-hemolytic, non-motile large Gram-positive rods in chains from an eschar or hemorrhagic mediastinitis strongly suggest Bacillus anthracis: handle strictly inside a Class II BSC, use sporicidal disinfectants (alcohol fails completely on spores!), and package any culture referral under UN 2814 Category A (P620) in coordination with public health.',
    ev: 'E-67'
  },
  {
    id: 'q995',
    mod: 'm28',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital community-outreach nursing team is organizing a 1-day diabetes health fair expecting 240 capillary blood glucose screenings in a school gymnasium. Which workstation setup prevents a community bloodborne outbreak?',
    opts: [
      'Use two shared spring-loaded pen lancing devices with 240 replacement needles and wipe one home-use glucometer every 20 participants',
      'Establish a clean-to-dirty one-way station flow stocked exclusively with single-use auto-disabling safety lancets, rigid point-of-use sharps containers (replaced at 3/4 full), ABHR + fresh nitrile gloves for every single participant, and multiple cleared multi-patient hospital glucometers rotated so each meter undergoes full IFU cleaning + HBV/HCV/HIV disinfectant wet contact time before testing the next participant',
      'Have one nurse wear the same pair of heavy utility gloves for all 240 participants while washing the gloved fingers with alcohol gel between fingersticks',
      'Collect capillary blood drops directly onto the meter screen without test strips to speed up crowd throughput'
    ],
    ans: 1,
    expl: 'High-volume outreach screenings frequently cause bloodborne outbreaks when staff rush wet contact times or reuse gloves/lancing pens. Rotating multiple hospital-cleared multi-patient meters allows each meter’s full disinfectant wet contact time (e.g., 1–3 min) to elapse completely without slowing the queue, paired with 100% auto-disabling lancets and per-person glove + hand hygiene.',
    ev: 'E-48'
  },
  {
    id: 'q996',
    mod: 'm28',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Facilities movers unbolt a certified Class II Type A2 Biological Safety Cabinet from Microbiology Room B, wheel it across the corridor into newly renovated Microbiology Room D, and plug it in; its annual certification sticker still has 7 months remaining. Can TB sputum processing resume immediately?',
    opts: [
      'Yes — annual certification stickers remain valid for 12 calendar months regardless of how many times a cabinet is wheeled between rooms',
      'NO — moving a BSC across rooms/thresholds frequently shifts or cracks fragile HEPA filter gaskets and alters room cross-draft airflow; a BSC MUST be appropriately decontaminated before moving and formally RE-CERTIFIED in situ (downflow/inflow velocities, smoke pattern, and HEPA filter scan leak testing per NSF/ANSI 49 / EN 12469) upon initial installation, ANNUALLY, after HEPA filter changes/repairs, and EVERY TIME it is relocated!',
      'Yes, provided a lab technician holds a lit tissue paper near the front grille to see if air moves inward',
      'Yes, after running the internal UV-C germicidal lamp for 60 minutes with the glass sash closed'
    ],
    ans: 1,
    expl: 'Mechanical vibration during rolling/moving frequently unseats HEPA filter seals or shifts blower balance, and new room supply diffusers can disrupt the front air curtain! Every Class II BSC requires formal field certification before initial use, annually, after filter/motor service, and after ANY physical relocation.',
    ev: 'E-47'
  },

  /* ============================== MODULE m29 (q997–q1028) ============================== */
  {
    id: 'q997',
    mod: 'm29',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An 81-year-old inpatient with chronic nasal MRSA colonization and heart failure dies peacefully on a general medical ward with intact skin and zero uncontained body-fluid leakage. Ward nurses prepare to seal the deceased inside double yellow biohazard body bags and deny the grieving family’s request to hold the patient’s hand at the bedside. Which WHO and CDC post-mortem guideline applies?',
    opts: [
      'Double-bagging in 150 µm chlorine-sprayed body bags is mandatory for every deceased patient colonized with any MDRO',
      'Require the family to view the deceased only through a closed glass corridor window while wearing N95 respirators',
      'Apply Standard Precautions for routine post-mortem care (gloves + fluid-resistant gown/apron; mask/eye shield ONLY if splash risk exists during line care/positioning): impermeable body bags are NOT required for non-leaking routine deaths (including MRSA/VRE/ESBL), and bereaved families should be supported in respectful bedside viewing/touching paired with simple handwashing afterward',
      'Transfer the body immediately to negative-pressure cremation within 30 minutes without family notification'
    ],
    ans: 2,
    expl: 'Once coughing and respiration cease, routine deceased patients carry lower transmission risk than living patients. WHO and CDC recommend Standard Precautions for routine Last Offices, reserving leak-proof body bags for uncontainable fluid seepage or specific high-consequence pathogens (e.g., VHF, cholera), while supporting culturally respectful family viewing and hand hygiene.',
    ev: 'E-66'
  },
  {
    id: 'q998',
    mod: 'm29',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with untreated smear-positive cavitary pulmonary tuberculosis dies in the Emergency Department and is scheduled for mortuary transfer and external funeral-home release. How should infectious risk be communicated without violating deceased patient privacy laws?',
    opts: [
      'Avoid writing explicit confidential clinical diagnoses on publicly visible external toe-tags, while transmitting clear, discrete standardized infection-precaution category alerts directly to pathology/mortuary staff and the receiving funeral director so airborne/embalming safeguards are applied',
      'Write the patient’s full HIV and tuberculosis diagnostic history in large red marker across the outer shroud visible in public hallways',
      'Withhold all infectious hazard information from mortuary dieners and embalmers to preserve absolute medical secrecy',
      'Refuse to release the deceased to any funeral home for 6 months until mycobacterial organisms die naturally at 4°C'
    ],
    ans: 0,
    expl: 'Post-mortem governance balances patient dignity/privacy (never displaying explicit diagnoses on publicly visible external tags) with occupational duty-of-care: pathology prosectors and funeral staff must receive clear, discrete hazard-tier notifications so high-risk embalming or uncontained bone-sawing is avoided.',
    ev: 'E-66'
  },
  {
    id: 'q999',
    mod: 'm29',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why have single forensic or hospital autopsies on unrecognized pulmonary tuberculosis decedents historically infected high proportions of everyone present in the autopsy room, and what engineering + PPE bundle is required?',
    opts: [
      'M. tuberculosis multiplies 1,000-fold inside formaldehyde bottles within 10 minutes of death',
      'Standard surgical masks trap 100% of bone-saw aerosols as long as room air is recirculated into the pathology office',
      'Tuberculosis transmits post-mortem exclusively through intact skin contact with unbroken cadaver epidermis',
      'Power oscillating bone saws cutting ribs/calvaria and high-pressure water sprays generate massive concentrations of 1–5 µm infectious droplet nuclei; autopsies on known/suspected TB require a NEGATIVE-PRESSURE autopsy suite (>=12 ACH new / >=6 existing, exhausted directly outdoors), essential staff only wearing PAPR or fit-tested N95 + eye/face shield + impervious gown/apron + cut-resistant gloves, and a VACUUM-SHROUDED oscillating saw (or manual hand saw/rib shears)'
    ],
    ans: 3,
    expl: 'Oscillating bone saws aerosolize dense M. tuberculosis clouds far exceeding a living cough! Negative-pressure >=12 ACH direct-exhaust suites, PAPR or fit-tested N95 + full splash/cut barriers, opening lungs carefully under water/wet towels, and HEPA vacuum-shrouded oscillating saws (or manual saws) are mandatory.',
    ev: 'E-66'
  },
  {
    id: 'q1000',
    mod: 'm29',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a post-mortem examination in a negative-pressure autopsy suite, which prosector technique minimizes infectious aerosol and splash generation at the dissection table?',
    opts: [
      'Flush open intestines and incised lung parenchyma using a high-pressure overhead garden-style spray nozzle from 60 cm height',
      'Keep suite doors closed throughout, avoid high-pressure water sprays (use gentle low-flow sponge trickle), transect hollow/pulmonary organs beneath water or under wet surgical towels, cover sharp cut rib ends with folded towels, and hold the closed suite for full ACH logarithmic air clearance before unprotected terminal cleaning',
      'Prop open the hallway double doors during cranial sawing so bone dust vents rapidly into the basement corridor',
      'Dry-sweep dried blood and bone dust off the autopsy floor using a stiff broom before hosing down walls'
    ],
    ans: 1,
    expl: 'High-pressure water hoses and exposed rib spicules cause intense aerosolization and percutaneous injuries. Dissecting under wet towels/submerged trays with gentle low-flow water, shielding cut bone edges, keeping doors shut, and honoring post-autopsy ACH clearance protect pathology and EVS personnel.',
    ev: 'E-66'
  },
  {
    id: 'q1001',
    mod: 'm29',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with laboratory-confirmed Ebola virus disease dies in the biocontainment isolation unit with a right internal jugular central venous catheter, radial arterial line, Foley catheter, and endotracheal tube in place. How must these indwelling tubes and the body be managed at the bedside?',
    opts: [
      'Pull out all central lines, arterial catheters, and the endotracheal tube first and wash the skin thoroughly with soap and water',
      'Perform a bedside needle liver biopsy and arterial formalin embalming so the corpse becomes non-infectious for transport',
      'Enforce ZERO autopsy, ZERO embalming, and ZERO washing or spraying of the corpse, and DO NOT REMOVE indwelling IV lines, central catheters, or endotracheal tubes (clamp/clip external tubing securely if needed and leave all tubes in place inside the shroud/body bags to prevent lethal high-titer blood splashes and sharps injuries!)',
      'Shave facial hair with a safety razor and dress the body in family clothing using single examination gloves'
    ],
    ans: 2,
    expl: 'Filovirus viral loads peak at the time of death! Pulling central/arterial catheters or endotracheal tubes splashes lethal blood onto staff and creates high-risk sharps waste; WHO and CDC strictly forbid removing tubes/lines, washing, spraying, embalming, or performing autopsies on Ebola/Marburg remains.',
    ev: 'E-66'
  },
  {
    id: 'q1002',
    mod: 'm29',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which exact bedside containment and chlorine surface-decontamination sequence do WHO and CDC mandate when packaging human remains from a confirmed Marburg or Ebola Viral Hemorrhagic Fever death?',
    opts: [
      'Wearing full ANSI/AAMI PB70 Level 4 VHF PPE under Trained Observer checklist supervision, place the wrapped body directly at bedside into a first heavy-duty leak-proof body bag (>=150 µm thick) with absorbent material, zip closed and WIPE (never spray!) its exterior with 0.5% (5,000 ppm) chlorine, place it into a SECOND leak-proof body bag, zip closed and wipe the outer bag with 0.5% (5,000 ppm) chlorine, attach biohazard labels, and transport directly for safe burial/cremation',
      'Place the corpse in a single woven cotton sheet and mist the corridor air with 0.05% (500 ppm) chlorine from a backpack sprayer',
      'Submerge a single thin polyethylene trash bag in 70% isopropyl alcohol for 60 seconds at the mortuary dock',
      'Wheel the uncovered corpse on a stretcher to the basement mortuary first before placing it into a body bag'
    ],
    ans: 0,
    expl: 'VHF corpse containment must occur AT THE BEDSIDE (never wheeling an unbagged VHF corpse through corridors!) using double heavy-duty (>=150 µm) leak-proof impermeable body bags, wiping each sealed bag’s exterior with freshly prepared 0.5% (5,000 ppm) chlorine (avoiding high-pressure chlorine spraying, which aerosolizes surface contamination and harms staff lungs/eyes).',
    ev: 'E-66'
  },
  {
    id: 'q1003',
    mod: 'm29',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'During a community Marburg or Ebola outbreak, bereaved families hide febrile relatives and conduct secret nocturnal washings because early burial teams confiscated bodies in unmarked black bags without family presence. How does the WHO Safe and Dignified Burial (SDB) protocol prevent funeral super-spreading while earning community trust?',
    opts: [
      'Allow bare-handed family washing of the face and hands provided mourners rinse afterward with 0.05% chlorinated water',
      'Delay burial for 5 days inside the family home while relatives sit beside the open bed',
      'Ban all family members and religious leaders from coming within 5 kilometers of the cemetery',
      'Engage family and faith leaders respectfully BEFORE touching the deceased: offer culturally acceptable white/requested burial shrouds and transparent viewing options where feasible, invite family representatives to witness safe preparation/burial and offer prayers, eulogies, or dry symbolic grave items from a safe >=2-meter distance — while strictly maintaining zero physical touching, kissing, or washing of the corpse'
    ],
    ans: 3,
    expl: 'Coercive, culturally blind body removals drive families underground into secret traditional washings that amplify up to 60%+ of early filovirus chains. WHO’s 12-step Safe and Dignified Burial framework integrates religious prayers, family witnessing, shroud preferences, and dry symbolic participation alongside absolute zero-touch biosecurity.',
    ev: 'E-66'
  },
  {
    id: 'q1004',
    mod: 'm29',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient dies of severe dehydrating Cholera (Vibrio cholerae O1) in a cholera treatment center. Which exact chlorine concentration and funeral-hygiene safeguard does WHO specify to prevent a community funeral outbreak?',
    opts: [
      'Wipe the forehead once with 0.05% (500 ppm) chlorine and encourage corpse handlers to serve communal funeral meals immediately afterward',
      'Prepare the body promptly wearing PPE: wash the corpse with 2% (20,000 ppm) active chlorine solution, plug the mouth, nostrils, and anus with cotton wool soaked in 2% (20,000 ppm) chlorine to contain infectious intestinal purge, prohibit embalming, bury promptly, and strictly forbid anyone who handled the corpse from preparing or serving funeral food',
      'Perform arterial formalin embalming and hold a 3-day open-casket wake with hand-kissing',
      'Dust the corpse with dry talcum powder and wash shrouds in the village river upstream of drinking wells'
    ],
    ans: 1,
    expl: 'Post-mortem sphincter relaxation releases large volumes of hyper-infectious V. cholerae fluid ("rice-water" purge), and corpse preparers who subsequently handle funeral food cause explosive point-source cholera outbreaks! WHO specifies 2% (20,000 ppm) chlorine corpse disinfection + 2%-chlorine-soaked orifice plugs, no embalming, handwashing, and strict separation of body handlers from funeral food.',
    ev: 'E-66'
  },
  {
    id: 'q1005',
    mod: 'm29',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An autopsy audit reveals pathology trainees sustaining frequent glove perforations and scalpel nicks while dissecting deep pelvic organs and sawing calcified costal cartilages. Which sharps-safety engineering and PPE controls belong in every mortuary SOP?',
    opts: [
      'Enforce single-operator cutting ("one blade in the field at a time"), NEVER palpate blindly inside body cavities while a scalpel or needle is present, drape folded towels over sharp cut rib edges, favor blunt-tipped scissors and forceps-held suturing, and wear cut-resistant stainless-steel mesh or para-aramid liner gloves sandwiched between double nitrile gloves',
      'Have two prosectors dissect simultaneously inside the thoracic cavity using double-edged razors to halve autopsy duration',
      'Wear thin latex examination gloves alone so finger tactile sensitivity detects broken rib tips faster',
      'Recap bloody syringe needles using a two-handed scoop after aspirating cardiac blood for toxicology'
    ],
    ans: 0,
    expl: 'Autopsy cavities conceal sharp fractured ribs, bone spicules, and retained suture/shrapnel hazards. Cut-resistant synthetic/mesh liner gloves worn between two nitrile layers, towel rib-guards, blunt-tip scissors, forceps-only needle handling, and strict zero-blind-palpation rules dramatically cut percutaneous HBV/HCV/HIV injuries.',
    ev: 'E-66'
  },
  {
    id: 'q1006',
    mod: 'm29',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before making the primary thoracic incision during an autopsy — or releasing a deceased cardiac patient for cremation — why MUST mortuary staff check clinical records and palpate the infraclavicular chest for an Implantable Cardioverter-Defibrillator (ICD)?',
    opts: [
      'ICDs emit diagnostic gamma radiation that fogs pathology camera sensors during gross photography',
      'ICDs dissolve stainless-steel scalpels upon contact with pericardial fluid',
      'An active un-deactivated ICD can misinterpret instrument motion/electromagnetic noise as ventricular fibrillation and deliver a dangerous high-voltage shock (30–40 Joules) into the prosector’s hands — AND sealed lithium ICD/pacemaker batteries VIOLENTLY EXPLODE inside high-temperature cremation retorts if not deactivated before autopsy and explanted prior to cremation!',
      'ICDs must be left active during cremation so telemetry confirms chamber temperature'
    ],
    ans: 2,
    expl: 'Active ICDs pose a severe electrical shock hazard to pathologists (deactivate via cardiology programmer/magnet BEFORE dissection!) and a serious explosion projectile hazard to crematorium workers and brickwork unless surgically removed prior to cremation.',
    ev: 'E-66'
  },
  {
    id: 'q1007',
    mod: 'm29',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A funeral home embalmer contacts the hospital IPC Lead asking whether routine cosmetic arterial trocar embalming may be performed on two deceased patients: Case 1 died of confirmed sporadic Creutzfeldt-Jakob Disease, and Case 2 died under investigation for Pneumonic Plague / Lassa Fever. What guidance is required?',
    opts: [
      'Approve routine arterial embalming for both cases as long as 10% buffered formalin is pumped at high pressure',
      'Approve embalming for Case 1 (because formalin destroys prions in 5 minutes) and prohibit only Case 2',
      'Approve embalming for Case 2 using 70% alcohol arterial perfusion and prohibit only Case 1',
      'PROHIBIT arterial/cavity embalming for BOTH cases: embalming is strictly contraindicated in VHF (Ebola/Marburg/Lassa), Smallpox, Pneumonic Plague, Anthrax, Cholera, and Creutzfeldt-Jakob Disease because trocar cannulation and blood drainage generate high-pressure splashes, sharps sticks, and incurable prion- or BSL-3/4-contaminated mortuary effluent!'
    ],
    ans: 3,
    expl: 'Arterial injection and cavity trocar aspiration carry extreme percutaneous and splash risk — and in CJD, formalin fails completely to inactivate prions, contaminating embalming pumps, tables, and drains with indestructible infectious protein.',
    ev: 'E-66'
  },
  {
    id: 'q1008',
    mod: 'm29',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a mortuary environmental inspection, refrigerated body-storage cabinets read 11°C, dried blood crusts coat the stainless-steel autopsy trough, and an attendant is spraying 70% alcohol directly over gross tissue debris without prior cleaning. Which environmental hygiene standard applies?',
    opts: [
      'Maintain mortuary refrigerators at 10°C–15°C to save compressor energy and clean troughs once weekly with dry paper towels',
      'Maintain short-term mortuary refrigeration at 2°C–4°C (freezers at -15°C to -20°C for prolonged hold); remove gross tissue into infectious waste first, physically clean tables/drains with detergent and warm water (without high-pressure splashing), then disinfect with freshly prepared sodium hypochlorite (e.g., 1,000 ppm routine / 5,000 ppm for blood spills) followed by water rinsing of stainless steel',
      'Mix 5% sodium hypochlorite 1:1 with acidic descaler in the autopsy drain trough to generate sterilizing chlorine gas',
      'Turn off mortuary exhaust ventilation overnight while soaking tables in open pans of 2.4% glutaraldehyde'
    ],
    ans: 1,
    expl: 'Mortuary cold chambers must hold 2°C–4°C to retard decomposition; and just like clinical areas, organic blood/fat neutralizes alcohol and bleach on contact unless gross debris is removed and detergent-water cleaning precedes 1,000–5,000 ppm hypochlorite disinfection (never mix bleach with acid!).',
    ev: 'E-66'
  },
  {
    id: 'q1009',
    mod: 'm29',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A 66-year-old patient with rapidly progressive dementia, startle myoclonus, periodic sharp-wave EEG complexes, and positive CSF RT-QuIC is admitted to a neurology medical ward for palliative symptom control of sporadic Creutzfeldt-Jakob Disease (sCJD) (no invasive CNS surgery planned). Which ward isolation tier, dietary dishware, and bed-linen rules apply?',
    opts: [
      'Negative-pressure Airborne Isolation with PAPR respirators and mandatory incineration of every bedsheet, pillow, and meal tray',
      'Strict Contact + Sporicidal bleach isolation with dedicated nurses banned from caring for any other neurology patient',
      'STANDARD PRECAUTIONS ONLY in a regular patient room: prions do NOT spread via air, intact skin contact, saliva, sweat, tears, urine, or stool — routine bathing, feeding, vital signs, dishwashing, and standard hospital laundry (unless grossly soaked with high-infectivity CNS fluid) require zero special prion isolation or incineration!',
      'Protective Environment (+2.5 Pa HEPA room) with boiled drinking water and autoclaving of patient urine prior to toilet flushing'
    ],
    ans: 2,
    expl: 'Unnecessary isolation stigmatizes dying CJD patients and wastes resources: CJD is NEVER transmitted through routine ward contact, respiratory droplets, eating utensils, bed linens, or excreta. Standard Precautions completely suffice for non-surgical ward nursing care.',
    ev: 'E-57'
  },
  {
    id: 'q1010',
    mod: 'm29',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do conventional hospital sterilization and disinfection methods — including ultraviolet-C radiation, ionizing gamma radiation, ethylene oxide gas, standard 4-minute 132°C prevacuum autoclaving, boiling, and 70% alcohol — FAIL to eliminate Creutzfeldt-Jakob Disease infectivity on neurosurgical instruments?',
    opts: [
      'Prions (PrPSc) are infectious misfolded beta-sheet-rich host proteins containing ZERO nucleic acids (no DNA or RNA for UV, radiation, or alkylating gases to damage!) and possessing extraordinary hydrophobic aggregation and thermal/protease stability that survive standard steam cycles and bind avidly to stainless steel',
      'Prions form thick dipicolinic-acid calcium bacterial endospores identical to Clostridioides difficile',
      'Prions secrete an extracellular mucoid alginate capsule that repels pressurized water vapor below 200°C',
      'Prions carry plasmid-borne efflux pumps that actively expel ethylene oxide and alcohol across a lipid bilayer'
    ],
    ans: 0,
    expl: 'Unlike viruses and bacteria, prions lack DNA/RNA entirely and consist of tightly packed beta-sheet aggregates of misfolded host PrP protein that resist nucleases, UV/gamma irradiation, alkylating gases, alcohols, aldehydes, and standard hospital steam cycles.',
    ev: 'E-57'
  },
  {
    id: 'q1011',
    mod: 'm29',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO and CDC Transmissible Spongiform Encephalopathy (TSE / CJD) tissue-infectivity classifications, which exact group of human anatomic tissues is classified as HIGH-INFECTIVITY across sporadic, genetic, and iatrogenic CJD?',
    opts: [
      'Skeletal muscle, femoral bone cortex, subcutaneous adipose tissue, and intact epidermis',
      'Saliva, nasal mucus, expectorated sputum, sweat, urine, and formed feces',
      'Liver parenchyma, renal cortex, myocardium, thyroid gland, and dental enamel',
      'Brain, spinal cord, cranial and spinal ganglia, dura mater, pituitary gland, and posterior eye (retina and optic nerve)'
    ],
    ans: 3,
    expl: 'High-infectivity prion burden concentrates in the central nervous system (brain, spinal cord, dura mater, pituitary gland, cranial/spinal ganglia) and the posterior segment of the eye (retina and optic nerve, which are direct embryologic CNS extensions!). Any surgical instrument contacting these tissues in known/suspected CJD triggers full prion protocols.',
    ev: 'E-57'
  },
  {
    id: 'q1012',
    mod: 'm29',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How does the anatomic tissue-infectivity distribution of Variant Creutzfeldt-Jakob Disease (vCJD — acquired from Bovine Spongiform Encephalopathy) differ critically from classic Sporadic CJD (sCJD) for surgical and endoscopic instrument reprocessing?',
    opts: [
      'Variant CJD infects only hair shafts and fingernails while sparing the brain and retina completely',
      'Unlike sporadic CJD (where high risk is confined to CNS and posterior eye), variant CJD (vCJD) ALSO accumulates substantial prion infectivity throughout LYMPHORETICULAR TISSUES — including tonsils, spleen, appendix, lymph nodes, and gut-associated Peyer’s patches — requiring CJD instrument precautions for lymphoid surgeries/invasive GI biopsies in known/suspected vCJD!',
      'Variant CJD is readily inactivated by a 5-minute soak in 70% ethanol because bovine prions are lipid-enveloped',
      'Variant CJD spreads rapidly through hospital HVAC ducts via coughing, requiring negative-pressure AIIRs'
    ],
    ans: 1,
    expl: 'In vCJD (and NOT in sporadic CJD), PrPSc replicates extensively in follicular dendritic cells of tonsils, appendix, spleen, lymph nodes, and ileal Peyer’s patches (and has also caused rare transfusion transmission via non-leukoreduced RBCs), expanding surgical/endoscopic prion precautions to lymphoid tissues.',
    ev: 'E-57'
  },
  {
    id: 'q1013',
    mod: 'm29',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Immediately after a cortical brain biopsy on a patient with suspected CJD, a well-meaning OR technician proposes soaking the stainless-steel pituitary rongeurs and neuroendoscope in 2.4% alkaline glutaraldehyde or 0.55% ortho-phthalaldehyde (OPA) "to kill everything before sending them to CSSD." Why must you intervene IMMEDIATELY to stop this?',
    opts: [
      'Glutaraldehyde and OPA dissolve surgical-grade titanium and 316L stainless steel within 10 minutes',
      'Aldehydes convert non-infectious host PrPC into airborne Ebola-like virions at room temperature',
      'ALDEHYDES (glutaraldehyde, OPA, formaldehyde/formalin), 70% alcohol, and dry heat are STRICTLY CONTRAINDICATED on prion-contaminated devices because they chemically cross-link proteins and permanently FIX/STABILIZE infectious prions onto steel surfaces — rendering subsequent NaOH/NaOCl and extended steam decontamination ineffective!',
      'OPA turns brain tissue bright green and triggers false-positive Bowie-Dick air-removal failures'
    ],
    ans: 2,
    expl: 'Protein-fixing agents — especially aldehydes (glutaraldehyde, OPA, formalin) and alcohols — cross-link misfolded PrPSc tightly onto metal and dramatically INCREASE prion heat resistance! Never expose suspected CJD instruments to glutaraldehyde, OPA, formalin, or alcohol.',
    ev: 'E-57'
  },
  {
    id: 'q1014',
    mod: 'm29',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the neuropathology laboratory, diagnostic brain autopsy cubes from a confirmed CJD case have been fixed in 10% neutral buffered formalin prior to paraffin wax embedding and microtome sectioning. Are those formalin-fixed brain blocks safe to section routinely, or what WHO/CDC treatment is required?',
    opts: [
      'Formalin-fixed CJD brain tissue remains FULLY INFECTIOUS for years inside paraffin blocks and contaminates microtomes! Before paraffin embedding, immerse thin formalin-fixed tissue blocks (<=4–5 mm) in 95%–96% concentrated FORMIC ACID for 1 hour (followed by fresh formalin post-fixation), reducing prion infectivity by >4–6 logs while preserving diagnostic histology',
      'Formalin fixation for 24 hours completely destroys all prion infectivity, so blocks can be sectioned bare-handed on standard rotary microtomes',
      'Boiling formalin-fixed brain blocks in 70% ethanol for 10 minutes eliminates prion hazard before wax embedding',
      'Irradiating the paraffin wax blocks under a Class II BSC UV-C lamp for 30 minutes sterilizes the tissue core'
    ],
    ans: 0,
    expl: 'Standard 10% formalin fixes tissue architecture while locking full prion infectivity intact! Treating small formalin-fixed brain blocks in 95%–96% formic acid for 1 hour prior to paraffin processing reduces prion titers by orders of magnitude while preserving neuropathological staining.',
    ev: 'E-57'
  },
  {
    id: 'q1015',
    mod: 'm29',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A neurosurgeon must evacuate a subdural hematoma (contacting dura mater) in a patient with confirmed sporadic Creutzfeldt-Jakob Disease. According to WHO and CDC guidelines, what is the SAFEST gold-standard strategy for surgical instruments, drills, and drapes?',
    opts: [
      'Use the hospital’s standard 90-piece loaner craniotomy set, run a 4-minute flash steam cycle afterward, and return it to the vendor',
      'Soak reusable craniotomy instruments in 0.55% OPA for 24 hours and return them to general neurosurgery circulation',
      'Perform the surgery first on the morning list using cloth drapes sent to routine hospital laundry',
      'Schedule at the end of the list with minimal essential OR staff, use single-use liquid-impervious drapes/pouches to catch irrigation fluid, use SINGLE-USE DISPOSABLE neurosurgical instruments, burrs, needles, and suction tips wherever clinically feasible, and destroy all contaminated single-use items and waste by INCINERATION'
    ],
    ans: 3,
    expl: 'Because no reprocessing cycle carries the zero-risk certainty of physical destruction, both WHO and CDC establish single-use disposable surgical instruments + post-procedure high-temperature INCINERATION as the safest primary choice whenever operating on high-infectivity CJD tissues.',
    ev: 'E-57'
  },
  {
    id: 'q1016',
    mod: 'm29',
    tracks: ['all', 'cssd', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 58-year-old patient undergoes diagnostic cortical brain biopsy to distinguish autoimmune encephalitis from sporadic CJD; neuropathology and CSF RT-QuIC results will take 10 days, and expensive reusable stainless-steel neurosurgical instruments were used. What MUST happen immediately at the end of surgery?',
    opts: [
      'Leave the unwashed bloody instruments uncovered under hot OR lights to dry completely before placing them in a cardboard box',
      'Wipe gross debris with wet pads (incinerate pads), NEVER allow instruments to dry (keep continuously MOIST submerged in water or covered with wet sterile towels inside a sealed, leak-proof, biohazard-labeled locked rigid quarantine container), DO NOT run them through automated CSSD washer-disinfectors with other trays, and hold in strict QUARANTINE until pathology confirms or excludes CJD',
      'Load the biopsy tray immediately into the CSSD multi-rack automated thermal washer-disinfector alongside five orthopedic and pediatric trays',
      'Submerge the instruments in 70% isopropyl alcohol inside an open basin on the CSSD clean assembly counter'
    ],
    ans: 1,
    expl: 'Allowing CNS tissue/blood to air-dry onto stainless steel causes irreversible tight prion binding! Pending diagnostic clarity, keep reusable instruments moist in water/wet towels inside a locked, clearly labeled quarantine container segregated from routine CSSD equipment until final pathology clears or confirms CJD.',
    ev: 'E-57'
  },
  {
    id: 'q1017',
    mod: 'm29',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why is loading an unscreened suspected-CJD craniotomy set directly into a routine CSSD automated multi-chamber thermal washer-disinfector (running 82°C–93°C thermal rinse) considered a catastrophic reprocessing error?',
    opts: [
      'Hot alkaline enzymatic detergent turns stainless-steel forceps magnetic inside prevacuum chambers',
      'Prions evaporate at 82°C and escape through the CSSD ceiling exhaust grilles into the parking lot',
      'High-temperature thermal disinfection (80°C–93°C) heat-coagulates and bakes residual CNS prion protein tightly onto the instrument steel WITHOUT inactivating it, while simultaneously risking cross-contamination of the washer sump and co-washed surgical trays — triggering massive multi-patient lookback recalls!',
      'Automated washers strip chromium oxide passivation layers off titanium cranial plates within 2 minutes'
    ],
    ans: 2,
    expl: 'Thermal disinfection at 80°C–93°C denatures and fixes residual protein onto steel while having zero lethal effect on prions, and mixing unquarantined CJD sets into general washer loads jeopardizes co-processed sets and tracking.',
    ev: 'E-57'
  },
  {
    id: 'q1018',
    mod: 'm29',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When durable, heat- and alkali-resistant solid stainless-steel instruments contaminated with High-Infectivity CJD tissue cannot be discarded and must be decontaminated for reuse (or safe disposal handling) under WHO / CDC CJD protocols, which validated two-part chemical + thermal regimen applies?',
    opts: [
      'Immerse in 1N Sodium Hydroxide (1 mol/L NaOH = 40 g/L) OR freshly prepared 20,000 ppm (2%) Sodium Hypochlorite for 1 FULL HOUR, rinse thoroughly in water, transfer to an open pan, and run an EXTENDED steam sterilization cycle (e.g., 121°C gravity-displacement for >=30–60 minutes OR 134°C prevacuum porous-load sterilizer for >=18–60 minutes per WHO/CDC option)',
      'Immerse in 500 ppm (0.05%) sodium hypochlorite for 10 minutes followed by a standard 4-minute 132°C prevacuum flash cycle',
      'Immerse in 2.4% glutaraldehyde for 45 minutes followed by low-temperature hydrogen peroxide gas plasma sterilization',
      'Boil in distilled water at 100°C for 20 minutes followed by wiping with 70% ethyl alcohol'
    ],
    ans: 0,
    expl: 'Only harsh alkaline hydrolysis or concentrated active chlorine paired with extended pressurized steam reliably degrades PrPSc on heat-tolerant steel: 1 hour immersion in 1N NaOH OR 20,000 ppm (2%) NaOCl, thorough water rinsing, and extended 121°C gravity (30–60 min) or 134°C prevacuum (18–60 min) autoclaving.',
    ev: 'E-57'
  },
  {
    id: 'q1019',
    mod: 'm29',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During CSSD staff training on WHO/CDC CJD decontamination, a technician asks whether instruments soaking in a pan of 20,000 ppm (2%) sodium hypochlorite (or 1N NaOH) should be placed DIRECTLY into the 134°C steam autoclave while still submerged in the chemical bath. What critical chemical-engineering rule must you teach?',
    opts: [
      'Autoclaving instruments submerged in 20,000 ppm bleach is ideal because chlorine gas polishes autoclave walls',
      'Mix 1N NaOH and 20,000 ppm bleach together inside the autoclave chamber so pH neutralizes to 7.0',
      'Add 10% formalin to the bleach bath right before closing the autoclave door to boost sporicidal pressure',
      'NEVER autoclave instruments while immersed in sodium hypochlorite (heating 20,000 ppm bleach releases toxic corrosive chlorine gas and rapidly pits/destroys stainless-steel autoclave chambers!), and note that autoclaving open pans of hot 1N NaOH causes severe caustic steam/alkali burn hazards and damages sterilizer seals unless explicitly validated — soak for 1 h at ambient temperature, rinse thoroughly with water in PPE, and THEN run the extended steam cycle!'
    ],
    ans: 3,
    expl: 'Heating 20,000 ppm NaOCl inside a pressurized steam sterilizer generates dangerous chlorine gas and ruins chambers, while boiling 1N NaOH creates pressurized caustic-alkali flash hazards for operators and corrodes silicone gaskets/aluminum. Ambient 1-hour chemical immersion -> water rinse -> extended steam sterilization avoids chamber/operator injury.',
    ev: 'E-57'
  },
  {
    id: 'q1020',
    mod: 'm29',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Virtually all hospital iatrogenic CJD lookback crises occur when a patient’s prion disease is recognized only weeks AFTER brain or retinal surgery. Which mandatory 3-question Preoperative CJD Risk Screening Gate on OR booking forms prevents unquarantined tray circulation?',
    opts: [
      'Checking preoperative hemoglobin, serum creatinine, and chest radiograph before booking surgery',
      'Before ANY procedure contacting brain, spinal cord, dura, pituitary, ganglia, or posterior eye (retina/optic nerve), require surgeons to screen: (1) Unexplained rapidly progressive dementia, ataxia, myoclonus, or cortical visual decline? (2) Family history of genetic prion disease (PRNP / CJD / GSS / FFI)? (3) Prior cadaveric human pituitary hormone therapy or cadaveric dura mater graft? — ANY "Yes" or diagnostic encephalopathy brain biopsy triggers CJD disposable/quarantine precautions BEFORE incision!',
      'Asking whether the patient ate cooked beef or drank pasteurized cow’s milk within the past 7 days',
      'Screening preoperative nasal swabs with rapid PCR for prion nucleic acids'
    ],
    ans: 1,
    expl: 'There is no routine rapid blood screening PCR for prions (zero nucleic acid!). Embedding the 3-question neurological/genetic/iatrogenic CJD gate directly into neurosurgery, spine/dural, pituitary, and vitreoretinal OR booking workflows stops accidental contamination of reusable trays before surgery starts.',
    ev: 'E-57'
  },
  {
    id: 'q1021',
    mod: 'm29',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A neurology resident performs a diagnostic bedside lumbar puncture (collecting 8 mL of cerebrospinal fluid for RT-QuIC and 14-3-3 protein) on an inpatient with suspected sporadic CJD, and 2 mL of CSF drips onto the overbed plastic procedure tray. Which needle/equipment disposal and surface disinfection protocol applies?',
    opts: [
      'Use a single-use disposable lumbar-puncture kit (wearing sterile gloves + surgical facemask per safe spinal injection practice), dispose of the spinal needle/stylet/kit directly into sharps/incineration waste, absorb the CSF drip with disposable pads for incineration, flood the contaminated noncritical surface with 20,000 ppm (2%) sodium hypochlorite or 1N NaOH (or CDC CSF-approved >=5,000–20,000 ppm NaOCl) for 1 hour, then wipe and rinse with water',
      'Autoclave the reusable steel spinal needle for 3 minutes at 132°C and wipe the CSF drip with a quaternary ammonium cloth',
      'Wipe the CSF drop with 70% isopropyl alcohol for 30 seconds and discard gauze in the bedside recycling bin',
      'Evacuate the neurology ward for 69 minutes of negative-pressure air clearance before mopping the CSF drop'
    ],
    ans: 0,
    expl: 'CSF is a lower-infectivity tissue (higher than blood/urine, lower than brain parenchyma) that still warrants single-use disposable LP kits discarded for incineration and surface decontamination of CSF spills using concentrated sodium hypochlorite or 1N NaOH followed by water rinsing.',
    ev: 'E-57'
  },
  {
    id: 'q1022',
    mod: 'm29',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Following an emergency craniotomy on a patient with known sporadic CJD, bloody cerebral irrigation fluid splashes onto a 30 cm patch of the seamless vinyl Operating Room floor. How must Environmental Services decontaminate the floor, and is an HVAC airborne waiting period required?',
    opts: [
      'Lock the OR doors for 2 hours of negative-pressure air clearance, then wipe the floor with 0.55% OPA',
      'Spray 70% ethanol across the floor and buff dry with a rotary floor polisher',
      'NO airborne HVAC clearance wait is needed beyond routine OR turnover (prions are NOT airborne!); wearing PPE (gown, double/utility gloves, face shield), absorb gross fluid with disposable pads for incineration, flood the contaminated floor zone with 1N NaOH or freshly prepared 20,000 ppm (2%) sodium hypochlorite for 1 FULL HOUR wet contact time, absorb into incineration waste, and rinse thoroughly with water',
      'Scrape up the vinyl flooring tiles and bury them untreated in the hospital garden'
    ],
    ans: 2,
    expl: 'Prions are non-volatile proteins and pose zero airborne ventilation hazard; contaminated noncritical OR surfaces exposed to CNS tissue/fluid are decontaminated in situ by flooding with 1N NaOH or 20,000 ppm (2%) NaOCl for 1 hour followed by thorough water rinsing and incineration of cleaning disposables.',
    ev: 'E-57'
  },
  {
    id: 'q1023',
    mod: 'm29',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A 70-year-old patient with confirmed sporadic CJD (sCJD — NOT variant CJD) develops acute coffee-ground hematemesis and requires urgent upper gastrointestinal esophagogastroduodenoscopy (EGD). After the procedure, how should the flexible gastroscope be managed according to WHO/CDC guidelines?',
    opts: [
      'Incinerate the $40,000 gastroscope immediately because gastric juice carries maximal prion titers in sporadic CJD',
      'Autoclave the flexible fiberoptic gastroscope at 134°C in 1N NaOH for 60 minutes',
      'Leave the gastroscope uncleaned in a locked closet permanently',
      'In sporadic CJD (unlike vCJD!), gastrointestinal mucosa and secretions carry NO detectable prion infectivity: perform meticulous immediate bedside pre-cleaning, leak testing, thorough manual enzymatic brushing (avoiding aldehyde fixation prior to thorough cleaning!), and standard validated High-Level Disinfection (whereas in suspected/confirmed vCJD, lymphoid Peyer’s patches carry infectivity requiring avoidance or dedicated/quarantined end-of-life scopes!)'
    ],
    ans: 3,
    expl: 'Distinguishing sCJD from vCJD saves vital endoscopic equipment without compromising patient safety: GI tract tissues lack detectable prion infectivity in sporadic CJD (standard meticulous cleaning + HLD suffices), whereas vCJD involves gut-associated lymphoid tissue (tonsil/ileal Peyer’s patches), requiring dedicated/quarantined scopes or non-endoscopic alternatives.',
    ev: 'E-57'
  },
  {
    id: 'q1024',
    mod: 'm29',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An ophthalmology service reviews its CJD policy covering both outpatient Goldmann applanation tonometry / corneal grafting and inpatient pars plana vitreoretinal surgery. Which risk stratification and rule set is accurate?',
    opts: [
      'Retinal and optic-nerve instruments are low-risk noncritical items requiring only 70% alcohol wipes',
      'Posterior eye structures (retina and optic nerve) are HIGH-INFECTIVITY CNS tissues requiring full CJD disposable/incineration or quarantine/1N NaOH + extended-steam protocols; NEVER transplant corneas or sclera from any donor with known/suspected CJD or undiagnosed rapidly progressive dementia; and use single-use disposable tonometer prism tips (or sodium hypochlorite soak — never 70% alcohol wipes alone) when checking intraocular pressure in suspected CJD',
      'Corneal grafts from sporadic CJD donors are completely safe for transplantation if rinsed in povidone-iodine for 2 minutes',
      'All routine outpatient cataract patients over age 60 require incineration of reusable phacoemulsification handpieces'
    ],
    ans: 1,
    expl: 'Iatrogenic CJD has been documented from corneal transplants harvested from undiagnosed CJD donors (strictly contraindicated!), and the posterior eye (retina/optic nerve) carries full CNS High-Infectivity risk. Disposable tonometer tips eliminate prism-tip transmission risk in neurological clinics.',
    ev: 'E-57'
  },
  {
    id: 'q1025',
    mod: 'm29',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Twelve days after an unscreened "cryptogenic encephalopathy" brain biopsy, Neuropathology notifies the IPC Lead of definitive sporadic CJD. CSSD barcode logs show the reusable craniotomy set went through routine automated washing and 4-minute 132°C autoclaving and has already been used on 5 subsequent craniotomy patients. What immediate incident-management actions are required?',
    opts: [
      'Immediately locate, pull from circulation, and QUARANTINE all implicated trays/instruments; trace exact barcode serial logs to identify every exposed neurosurgical patient; convene an urgent executive/ethics/neurology/risk/public-health CJD Lookback Committee for exposure assessment & patient notification per national policy; incinerate (or apply validated WHO CJD decontamination to) the implicated instruments; and implement a hard-stop Preoperative CJD Booking Gate',
      'Leave the craniotomy tray in service because five routine 4-minute steam cycles have now diluted any residual prions to zero',
      'Soak the craniotomy tray in 2.4% glutaraldehyde overnight and delete the electronic CSSD tracking log',
      'Place the five subsequent craniotomy patients in negative-pressure Airborne Isolation rooms immediately'
    ],
    ans: 0,
    expl: 'Even after multiple standard washing/autoclave cycles, tightly bound CNS prions can persist on surgical steel. Immediate recall/quarantine of every implicated instrument, exact patient-level barcode lookback tracing, multidisciplinary public-health/ethics review, and fixing the preoperative screening gap are mandatory.',
    ev: 'E-57'
  },
  {
    id: 'q1026',
    mod: 'm29',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient dies with suspected Creutzfeldt-Jakob Disease and requires a diagnostic neuropathological brain-only autopsy to confirm the subtype for genetic family counseling. Which mortuary and autopsy containment protocol follows WHO and CDC CJD guidance?',
    opts: [
      'Perform routine whole-body thoracic, abdominal, and cranial evisceration using an unshrouded high-speed electric bone saw and send skull dust down the open floor drain',
      'Embalm the carotid arteries with 5 liters of 10% formalin before sawing the skull',
      'Restrict dissection to a BRAIN-ONLY autopsy by trained staff wearing PAPR/full face shield, impervious gown/apron, and cut-resistant mesh + double nitrile gloves; place the cadaver in a leak-proof body bag lined with absorbent pads; open the calvarium inside a clear plastic head-containment bag (using a manual Stryker hand saw or HEPA vacuum-shrouded saw to trap bone dust!); incinerate all single-use drapes/pads; and decontaminate steel tools/tables for 1 h with 1N NaOH or 20,000 ppm NaOCl + extended steam',
      'Refuse all brain autopsies globally because CJD cannot be diagnosed post-mortem'
    ],
    ans: 2,
    expl: 'Post-mortem brain examination remains the definitive gold standard for CJD subtype surveillance! Performing a restricted brain-only removal over impermeable absorbent barriers, enclosing the head inside a plastic bag around a manual hand saw (or vacuum-shrouded saw), wearing cut/splash PPE, prohibiting embalming, and applying 1N NaOH / 20,000 ppm NaOCl + incineration makes CJD brain autopsy safe.',
    ev: 'E-57'
  },
  {
    id: 'q1027',
    mod: 'm29',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A rancher dies rapidly of hemorrhagic mediastinitis and bacteremic shock with suspected inhalation/systemic Bacillus anthracis. Why do CDC and WHO post-mortem guidelines strongly advise AGAINST opening the cadaver for routine autopsy (and forbid embalming)?',
    opts: [
      'Anthrax bacilli dissolve cadaver ribs into liquid calcium within 2 hours of death',
      'Inside unopened anoxic blood/tissues B. anthracis exists largely in vegetative form, whereas opening the body exposes high-titer blood to ambient oxygen — triggering massive rapid SPORULATION into environmentally indestructible anthrax spores that contaminate the mortuary and aerosolize during sawing! Coordinate with public health first, prohibit embalming, seal in leak-proof body bags, and prefer cremation (or sealed deep burial)',
      'Anthrax transmits post-mortem via mosquito bites inside refrigerated mortuary drawers',
      'Opening the thorax neutralizes anthrax lethal toxin upon exposure to fluorescent ceiling lights'
    ],
    ans: 1,
    expl: 'Vegetative B. anthracis in unopened tissues does not sporulate until exposed to atmospheric O2! Opening an anthrax cadaver unleashes high-titer blood that rapidly forms heat- and alcohol-resistant spores across the autopsy room — hence autopsies are avoided unless strictly essential under BSL-3/negative-pressure sporicidal containment, embalming is prohibited, and cremation is preferred.',
    ev: 'E-66'
  },
  {
    id: 'q1028',
    mod: 'm29',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After an emergency craniotomy on a confirmed sporadic CJD patient, CSSD receives a pneumatic high-speed craniotome power drill motor (whose manufacturer IFU prohibits immersion in 1N NaOH or 20,000 ppm bleach) and a narrow-lumen flexible fiberoptic neuroendoscope that contacted brain parenchyma. How must these complex devices be handled?',
    opts: [
      'Wipe the power drill motor externally with 70% alcohol and soak the neuroendoscope in 0.55% OPA for 12 minutes before returning both to general use',
      'Run both devices through low-temperature ethylene oxide gas sterilization for 12 hours',
      'Rinse both devices under warm tap water for 5 minutes and store them in a ventilated cabinet for 30 days',
      'Complex non-immersible power drills, narrow-lumen cannulas, and heat-sensitive flexible neuroendoscopes contaminated with High-Infectivity CJD tissue CANNOT be reliably decontaminated by chemical/extended-steam prion protocols without either failing to reach internal crevices or destroying the device — quarantine and DESTROY BY INCINERATION (or dedicate strictly if validated disposable/protective barriers were not used)!'
    ],
    ans: 3,
    expl: '1N NaOH (40 g/L) + 134°C extended steam destroys fiberoptics, adhesives, aluminum housings, and pneumatic motors, while non-immersible crevices and narrow lumens shield prions from contact! Complex heat- or alkali-intolerant devices contacting High-Infectivity CJD CNS tissue must be quarantined and incinerated.',
    ev: 'E-57'
  },

  /* ============================== MODULE m30 (q1029–q1060) ============================== */
  {
    id: 'q1029',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A 300-bed general hospital completes its baseline WHO Infection Prevention and Control Assessment Framework (IPCAF) self-audit across the eight Core Components, recording component scores of: CC1=55, CC2=70, CC3=45, CC4=40, CC5=35, CC6=50, CC7=30, and CC8=60. What is the facility’s total IPCAF score, official WHO maturity level, and top priority improvement target?',
    opts: [
      'Total 385 / 800 — Intermediate level (301–500); prioritize CC2 (Guidelines) because it scored highest',
      'Total 385 / 800 — Basic level (201–400); some aspects are in place but insufficiently implemented — prioritize multimodal action on the lowest-scoring components: CC7 Workload/Staffing/Bed Occupancy (30), CC5 Multimodal Strategies (35), and CC4 HAI Surveillance (40)',
      'Total 48.1 / 100 — Inadequate level (0–200); shut down all inpatient wards immediately',
      'Total 385 / 800 — Advanced level (350–800); repeat the audit once every 5 years with no changes needed'
    ],
    ans: 1,
    expl: 'Summing all 8 components (100 points max each = 800 max) gives 55+70+45+40+35+50+30+60 = 385 / 800. Under WHO IPCAF maturity bands (0–200 Inadequate, 201–400 Basic, 401–600 Intermediate, 601–800 Advanced), 385 falls in Basic, spotlighting CC7 (30), CC5 (35), and CC4 (40) for targeted action.',
    ev: 'E-49'
  },
  {
    id: 'q1030',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Four hospitals in a regional network report their annual WHO IPCAF 800-point totals: Hospital W = 185, Hospital X = 400, Hospital Y = 545, and Hospital Z = 640 (though Hospital Z scored only 35/100 on CC7 Bed Occupancy due to corridor floor beds). Which classification and governance interpretation is exact?',
    opts: [
      'W = Basic, X = Intermediate, Y = Advanced, Z = Exemplary (no action needed on CC7)',
      'W = Inadequate, X = Inadequate, Y = Basic, Z = Intermediate',
      'W = Inadequate (0–200), X = Basic (201–400), Y = Intermediate (401–600), and Z = Advanced (601–800) overall — YET Hospital Z must still urgently remediate its deficient CC7 score (35/100) because aggregate Advanced status never excuses corridor overcrowding!',
      'All four hospitals qualify as Advanced provided each facility has written an IPC policy manual'
    ],
    ans: 2,
    expl: 'Exact WHO IPCAF cutoffs are 0–200 Inadequate (185), 201–400 Basic (400 sits at the upper boundary of Basic!), 401–600 Intermediate (545), and 601–800 Advanced (640). WHO emphasizes analyzing individual component sub-scores so a weak CC7 or CC8 is never masked by strong policy/training scores.',
    ev: 'E-49'
  },
  {
    id: 'q1031',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'During a dengue and respiratory admission surge, a 500-bed tertiary hospital places two children per cot on the pediatric ward, pushes adult ward beds to 35 cm edge-to-edge separation, and assigns IPC oversight as an unpaid 3-hour/week add-on duty to the evening nursing supervisor. Which WHO Core Components (CC1 and CC7) benchmarks are violated?',
    opts: [
      'WHO CC1 recommends dedicated, trained full-time IPC professionals at >=1 IP per 250 acute beds (so >=2 FTEs for 500 beds) with protected budget/authority, and WHO CC7 mandates strictly <=1 patient per bed, >=1 meter edge-to-edge spacing between beds, and workload/staffing aligned to patient acuity',
      'WHO CC7 permits two pediatric patients per bed as long as their heads face opposite ends ("head-to-toe cohorting")',
      'WHO CC1 recommends 1 Infection Preventionist per 2,500 beds, and CC7 requires only 20 cm between hospital beds',
      'Bed spacing and nurse-to-patient workload belong solely to Human Resources and have zero impact on MDRO or HAI transmission'
    ],
    ans: 0,
    expl: 'Overcrowding, shared beds, <1 meter inter-bed spacing, and understaffing strongly drive MRSA, CRE, and viral outbreaks! WHO Core Component 1 sets a >=1 full-time dedicated IP per 250 beds ratio, and Core Component 7 mandates one patient per bed and >=1 m edge-to-edge separation.',
    ev: 'E-01'
  },
  {
    id: 'q1032',
    mod: 'm30',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Direct observation across four surgical wards shows pooled hand hygiene compliance of 36%; half of bedside ABHR dispensers are empty or unmounted, and two sinks have broken taps. The Medical Director proposes fixing this by emailing a disciplinary warning and holding one mandatory 60-minute auditorium slide lecture. Why will that fail, and what does WHO Core Component 5 require?',
    opts: [
      'A 120-minute lecture with a harder written exam is sufficient without spending capital on wall brackets',
      'Posting larger red warning posters in the staff elevator will lift compliance above 85% within 1 week',
      'Switching from direct observation to self-reported staff surveys solves low compliance immediately',
      'Single-modal education or punitive memos reliably fail when system infrastructure is broken! WHO CC5 requires bundling all FIVE Multimodal Strategy elements simultaneously: (1) System Change ("Build It" — reliable point-of-care ABHR + working sinks/towels), (2) Training & Education ("Teach It"), (3) Monitoring & Feedback ("Check It"), (4) Workplace Reminders ("Sell It"), and (5) Institutional Safety Climate ("Live It")'
    ],
    ans: 3,
    expl: 'WHO Core Component 5 is backed by strong evidence showing unimodal lectures/memos fail whenever point-of-care supplies are missing; durable behavioral change requires integrating all five multimodal pillars simultaneously.',
    ev: 'E-01'
  },
  {
    id: 'q1033',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'To reduce Catheter-Associated Urinary Tract Infections (CAUTIs), the IPC Committee designs a nurse-driven daily Foley removal stop-order protocol. Rather than rolling it out across all 22 hospital wards simultaneously on Monday morning, how should a Plan-Do-Study-Act (PDSA) rapid improvement cycle be executed?',
    opts: [
      'Spend 18 months writing a 60-page policy binder before allowing any nurse to test the checklist on a patient',
      'Plan the hypothesis & baseline DUR/CAUTI metrics -> Do a small 2-week pilot on ONE medical unit during morning rounds -> Study quantitative Foley-days saved AND frontline nurse workflow bottlenecks -> Act to refine EHR prompt timing before scaling iteratively to additional wards',
      'Deploy across all 22 wards unannounced and suspend privileges of any physician who asks questions during Week 1',
      'Skip measuring urinary catheter-days and judge success solely by whether nurses liked the font color on the form'
    ],
    ans: 1,
    expl: 'PDSA rapid-cycle improvement tests changes on a small pilot scale first (1 unit, 1 shift, or 1 week), uses real-time process/outcome data and frontline user feedback to fix unexpected workflow friction, and only then scales validated improvements broadly.',
    ev: 'E-50'
  },
  {
    id: 'q1034',
    mod: 'm30',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During an overnight orthopedic trauma surge, a fatigued CSSD technician releases a titanium femoral nail tray to the OR before its Geobacillus stearothermophilus biological indicator finishes incubating; 4 hours after implantation, the BI flags positive due to a worn autoclave door gasket. An administrator demands firing the technician and closing the case as "individual negligence." How should an IPC Lead conduct a Root Cause Analysis (RCA)?',
    opts: [
      'Agree to terminate the technician immediately and send a stern memo telling remaining CSSD staff to pay closer attention',
      'Conceal the positive BI result from the orthopedic surgeon unless the patient develops fever within 30 days',
      'Ensure immediate clinical patient follow-up/disclosure & sterilizer quarantine, then lead a blame-free multidisciplinary RCA ("5 Whys" + Ishikawa Fishbone across Equipment, Process, Workload, Environment) replacing weak human vigilance with high-leverage system forcing functions — e.g., automated rapid-readout BI interlocks + barcode EHR hard-stops blocking OR implant scanning until BI pass is logged + preventive autoclave maintenance',
      'Eliminate biological indicators on orthopedic implant loads so premature release incidents are no longer recorded'
    ],
    ans: 2,
    expl: 'Blaming and firing an exhausted worker leaves the underlying system trap intact for the next technician to repeat! Effective RCA uncovers latent equipment/workflow/staffing causes and installs physical or electronic forcing functions higher on the action hierarchy.',
    ev: 'E-50'
  },
  {
    id: 'q1035',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Before opening a new Endoscopic Retrograde Cholangiopancreatography (ERCP) suite using duodenoscopes, the IPC Lead convenes a proactive Failure Mode and Effects Analysis (FMEA), scoring each step from 1 (low) to 10 (high/hard-to-detect) for Severity (S), Occurrence (O), and Detectability (D): Step 1 (Missed elevator-recess micro-brushing: S=9, O=5, D=8); Step 2 (Delayed bedside pre-flush: S=7, O=6, D=4); Step 3 (Torn outer dust bag in cabinet: S=4, O=3, D=2); Step 4 (Printer paper jam on AER log: S=2, O=7, D=1). What is Step 1’s Risk Priority Number (RPN), and which step takes top redesign priority?',
    opts: [
      'Step 1 RPN = 360 (9 x 5 x 8) — highest priority (vs Step 2 = 168, Step 3 = 24, Step 4 = 14); install disposable elevator-cap duodenoscopes or mandatory borescope/ATP verification + two-step brushing BEFORE the first patient is scoped!',
      'Step 1 RPN = 22 (9 + 5 + 8) — second priority behind Step 4 because Printer jam has the highest Occurrence (O=7)',
      'Step 1 RPN = 45 (9 x 5) — lower priority than Step 3 because high Detectability score (D=8) means errors are easy to spot visually',
      'Defer all FMEA changes until at least two patients develop carbapenem-resistant Klebsiella cholangitis'
    ],
    ans: 0,
    expl: 'In FMEA, RPN = Severity x Occurrence x Detectability (where HIGH Detectability score D=8–10 means a failure is HIDDEN/HARD TO DETECT before reaching the patient!). Step 1 yields 9 x 5 x 8 = 360 (vs 168, 24, and 14), demanding engineered mitigation (e.g., disposable elevator endcaps) prior to suite launch.',
    ev: 'E-50'
  },
  {
    id: 'q1036',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Match each clinical governance scenario to the single most appropriate Quality Improvement methodology — Plan-Do-Study-Act (PDSA), Root Cause Analysis (RCA), or Failure Mode and Effects Analysis (FMEA): (1) Designing workflows for a brand-new centralized neonatal expressed-breast-milk room 3 months before opening; (2) Investigating how three dialysis patients seroconverted to Hepatitis C last month; (3) Trialing bedside catheter-securement stickers on Ward 4B for 10 days.',
    opts: [
      '(1) RCA; (2) FMEA; (3) PDSA',
      '(1) PDSA; (2) PDSA; (3) FMEA',
      '(1) FMEA; (2) PDSA; (3) RCA',
      '(1) FMEA (proactive pre-launch risk engineering); (2) RCA (reactive post-sentinel-event system investigation); (3) PDSA (rapid small-scale iterative pilot)'
    ],
    ans: 3,
    expl: 'FMEA is proactive ("what could go wrong before we launch a new high-risk process?"), RCA is reactive ("how and why did this serious sentinel event or outbreak occur?"), and PDSA tests iterative operational improvements rapidly on a small pilot scale.',
    ev: 'E-50'
  },
  {
    id: 'q1037',
    mod: 'm30',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an emergent subclavian central-line insertion in the ICU, a newly hired nurse notices the senior physician’s sterile glove brush an unsterile infusion pole and speaks up politely — whereupon the physician snaps angrily and finishes inserting the catheter without changing gloves. Two bays away, Ward Nurse Maria consistently achieves 98% hand hygiene and zero CLABSIs on the busiest trauma pod using a clever pocket-clip workflow. Which two leadership concepts must the IPC Lead activate?',
    opts: [
      'Transfer the newly hired nurse off the ICU for insubordination and ignore Nurse Maria’s informal workflow because it was not invented by management',
      'Executive-backed Psychological Safety / "Stop the Line" authority (senior leadership visibly backs ANY observer halting an aseptic breach immediately with a fresh glove/kit and zero retaliation) paired with "Positive Deviance" (partnering with frontline peers like Nurse Maria to spread practical, peer-proven workflows across identical resource settings)',
      'Install hidden ceiling cameras to fine staff $50 per missed hand-hygiene moment without speaking to unit leaders',
      'Require the IPC Lead to stand personally at every central-line insertion 24 hours a day instead of empowering bedside nurses'
    ],
    ans: 1,
    expl: 'Central-line insertion checklists fail completely unless backed by genuine psychological safety ("Stop the Line" authority endorsed by Chief Medical/Nursing Officers), while Positive Deviance unlocks high-credibility frontline solutions discovered by peers working under the exact same constraints.',
    ev: 'E-01'
  },
  {
    id: 'q1038',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In human-factors engineering and APIC Quality Improvement, corrective actions vary dramatically in long-term sustainability. Which option ranks four IPC interventions strictly from STRONGEST (most reliable system forcing function) to WEAKEST when used alone?',
    opts: [
      '1) Auto-disabling single-use safety lancets & physical ISO 80369-3 ENFit incompatible connectors -> 2) Pre-assembled all-inclusive CVC insertion carts & EHR laxative C. diff testing hard-stops -> 3) Observer buddy checklists -> 4) Standalone warning memos & wall posters',
      '1) Standalone warning memos -> 2) Annual classroom slide lectures -> 3) Wall posters -> 4) Auto-disabling safety lancets',
      '1) Disciplinary reprimands -> 2) Peer gossip -> 3) Pre-assembled CVC kits -> 4) Physical negative-pressure AIIR engineering',
      'All four intervention tiers have identical 99% long-term reliability once signed by the Hospital Director'
    ],
    ans: 0,
    expl: 'The Hierarchy of Intervention Effectiveness places physical/architectural forcing functions (making the wrong action physically impossible, e.g., auto-retracting lancets, ENFit connectors) at the top, followed by standardization/bundled kits & automated EHR hard-stops, then checklists/visual cues, and finally policies/posters/lectures at the bottom (effective only as part of a 5-element multimodal bundle).',
    ev: 'E-50'
  },
  {
    id: 'q1039',
    mod: 'm30',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU audits 40 consecutive central venous catheter insertions across a 5-element CLABSI insertion bundle (40 x 5 = 200 individual checklist boxes). Exactly 10 different insertions missed 1 bundle element each (leaving 190/200 boxes checked = 95.0%), while 30 insertions satisfied all 5 elements completely. What is the unit’s true "All-or-None" CLABSI bundle compliance, and why must it be reported?',
    opts: [
      '95.0% — averaging individual checklist boxes accurately reflects patient protection',
      '97.5% — calculated by averaging 95.0% item compliance with 100% catheter survival',
      '75.0% (30 / 40 patients received ALL 5 required elements) — reporting inflated 95.0% item-averages conceals the critical reality that 1 in 4 patients (25%) suffered an aseptic insertion breach!',
      '50.0% — any unit with >=1 missed box automatically drops to 50% compliance for the quarter'
    ],
    ans: 2,
    expl: 'IHI, CDC, and SHEA score invasive device care bundles strictly "All-or-None" (1 point ONLY if every non-contraindicated element was delivered to that patient; 0 if even one step failed): 30 / 40 = 75.0%, exposing the 25% patient-level defect rate hidden by 190/200 (95.0%) item averaging.',
    ev: 'E-50'
  },
  {
    id: 'q1040',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A surgical department celebrates achieving 90% (0.90) independent reliability on each of the five individual elements of its colorectal Surgical Site Infection (SSI) prevention bundle (clipper hair management, CHG-alcohol skin prep, weight-based IV prophylaxis within 60 min, normothermia >=36°C, and glycemic control). Assuming independent step performance, what percentage of surgical patients actually receives ALL FIVE protections ("All-or-None")?',
    opts: [
      '90.0% of patients receive all five steps',
      '98.0% of patients receive all five steps because five 90% steps reinforce one another additively',
      '45.0% of patients receive all five steps (0.90 / 2)',
      'Only 59.0% of patients receive all five steps (0.90^5 = 0.5905), meaning ~41% of surgical patients miss at least one evidence-based protection — demonstrating why each individual step requires ~99% reliability (via standardized kits/hard-stops) to achieve >=95% All-or-None bundle delivery!'
    ],
    ans: 3,
    expl: 'Multiplying independent step probabilities shows why "good" 80%–90% per-item compliance yields mediocre patient-level bundle delivery: 0.90^5 = 59.0% (and 0.80^5 = 32.8%), whereas 0.99^5 = 95.1%.',
    ev: 'E-50'
  },
  {
    id: 'q1041',
    mod: 'm30',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In Quarter 3, an adult Medical ICU records 2,000 total patient-days, 1,200 indwelling urinary catheter-days, and 6 NHSN-defined symptomatic CAUTIs. What are the unit’s Device Utilization Ratio (DUR) and CAUTI Incidence Density Rate, and why must BOTH metrics be reviewed together?',
    opts: [
      'DUR = 1.67 and CAUTI Rate = 3.0 per 1,000 catheter-days; DUR measures hand-hygiene soap consumption',
      'DUR = 0.60 (1,200 / 2,000 = 60% of patient-days had a Foley) and CAUTI Rate = 5.0 per 1,000 catheter-days [(6 / 1,200) x 1,000]; reviewing BOTH is vital because leaving unnecessary catheters in low-risk patients artificially inflates the denominator (lowering rate per 1,000 catheter-days!) while actually exposing more patients to total CAUTIs and non-infectious urethral trauma',
      'DUR = 0.005 and CAUTI Rate = 0.30%; only raw infection counts matter for ICU benchmarking',
      'DUR = 0.40 and CAUTI Rate = 6.0 per 100 admissions; high DUR proves strong catheter-removal stewardship'
    ],
    ans: 1,
    expl: 'DUR = Device-days / Patient-days = 1,200 / 2,000 = 0.60; Incidence Density = (6 / 1,200) x 1,000 = 5.0 CAUTIs per 1,000 catheter-days. Pairing Incidence Density with DUR (and population-based rates per 10,000 patient-days) prevents "denominator dilution" from excessive Foley retention.',
    ev: 'E-50'
  },
  {
    id: 'q1042',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Over 12 months, Hospital A’s cardiothoracic service observes 9 deep sternal SSIs while risk-adjusted NHSN modeling predicts 6.0 infections; meanwhile, tiny Rural Hospital B performs 18 appendectomies observing 1 SSI against 0.35 predicted infections. What is Hospital A’s Standardized Infection Ratio (SIR), and how should Hospital B’s SIR be handled?',
    opts: [
      'Hospital A SIR = 1.50 (9 / 6.0 = 50% MORE infections observed than predicted, signaling excess risk requiring investigation); for Hospital B, Predicted < 1.0 (0.35), so CDC/NHSN flags the denominator as too small/statistically unstable for valid routine SIR calculation!',
      'Hospital A SIR = 0.67 (6.0 / 9 = 33% fewer infections than predicted); Hospital B SIR = 2.86 proving gross surgical negligence',
      'Hospital A SIR = 3.0 (9 - 6.0); Hospital B SIR = 0.65',
      'Both Hospital A and Hospital B have an SIR of 1.00 because observed counts are rounded to the nearest 10'
    ],
    ans: 0,
    expl: 'SIR = Observed HAIs / Predicted HAIs = 9 / 6.0 = 1.50 (50% excess above baseline). Crucially, NHSN suppresses/flags SIR calculation whenever the number of Predicted infections is < 1.0 (such as 0.35), because even a single random infection causes wild mathematical swings.',
    ev: 'E-50'
  },
  {
    id: 'q1043',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Following an acute cluster of 6 Pseudomonas aeruginosa endophthalmitis cases among 50 cataract surgeries performed in Week 42, the IPC Lead constructs a cohort 2x2 table: among 10 patients who received compounded intracameral balanced-salt Lot K, 4 developed infection; among 40 patients who received commercial single-dose vials, 2 developed infection. What are the Exposed Attack Rate, Unexposed Attack Rate, and Relative Risk (RR)?',
    opts: [
      'Exposed AR = 25.0%, Unexposed AR = 20.0%, Relative Risk = 1.25 (weak association)',
      'Exposed AR = 4.0%, Unexposed AR = 2.0%, Relative Risk = 2.00',
      'Exposed AR = 40.0% (4/10), Unexposed AR = 5.0% (2/40), and Relative Risk = 8.0 (40% / 5% — patients exposed to compounded Lot K had an 8-fold higher risk of infection, warranting immediate Lot K quarantine and recall!)',
      'Exposed AR = 66.7% (4/6), Unexposed AR = 33.3% (2/6), Relative Risk = 0.125'
    ],
    ans: 2,
    expl: 'Attack Rate (Exposed) = 4 / 10 = 40.0%; Attack Rate (Unexposed) = 2 / 40 = 5.0%; Relative Risk (RR) = AR_exp / AR_unexp = 0.40 / 0.05 = 8.0, strongly implicating compounded Lot K.',
    ev: 'E-50'
  },
  {
    id: 'q1044',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'On Orthopedic Ward 3, a brief Saturday observation logs 4 hand-hygiene actions out of 4 opportunities (100.0%), while weekday rounds log 116 actions out of 196 opportunities (59.2%). A clerk averages 100.0% and 59.2% to post "79.6% Monthly Compliance" on the unit bulletin board. Why is 79.6% mathematically wrong, and what is the true pooled compliance?',
    opts: [
      '79.6% is slightly too low; weighting Saturday double for weekend difficulty gives 86.4%',
      'Only the 100.0% session should be reported because weekday observers watched too many busy nurses',
      'True compliance is 58.0% because weekend sessions must be subtracted from weekday numerators',
      'Averaging percentages of unequal sample sizes gives tiny 4-opportunity checks equal weight to 196-opportunity audits! Always sum raw numerators and raw denominators FIRST: (4 + 116) / (4 + 196) = 120 / 200 = 60.0% (just reaching the >=200-opportunity WHO minimum for stable unit period estimates)'
    ],
    ans: 3,
    expl: 'Never average percentages across unequal denominators! Pooling raw counts gives (4 + 116) / (4 + 196) = 120 / 200 = 60.0% (nearly 20 percentage points lower than the false 79.6% unweighted average), and WHO recommends >=200 opportunities per unit observation period for statistical reliability.',
    ev: 'E-50'
  },
  {
    id: 'q1045',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In a small rural hospital employing exactly 2 CSSD technicians, an administrator proposes posting a public hallway leaderboard breaking down monthly IPC quiz pass rates and sharps-injury counts by exact job role ("CSSD Track: 1 of 2 passed = 50%"), alongside a ward CLABSI rate calculated from just 14 central-line days. Which two governance principles require suppressing or pooling these cells?',
    opts: [
      'Small-denominator privacy suppression (sub-groups with very small headcount like N < 5 allow instant deductive re-identification of individual staff/patients even without names!) AND small-sample statistical instability flagging (<50 device-days, <200 HH opportunities, or <1.0 predicted HAI produce erratic noise rather than valid rates)',
      'Small denominators always underestimate infection rates by exactly 50%, so multiply any N < 50 rate by 2.0 before posting',
      'Posting N = 2 role breakdowns with full employee names on public lobby screens is required by WHO Core Component 6',
      'Suppressing small denominators applies only to facilities with more than 2,000 inpatient beds'
    ],
    ans: 0,
    expl: 'Zero-PHI governance extends beyond stripping names: publishing "50% of 2 CSSD staff failed" publicly reveals personal performance by deduction (k-anonymity breach!), and device rates built on <50 device-days are statistically unstable and must be pooled over longer quarters or flagged.',
    ev: 'E-50'
  },
  {
    id: 'q1046',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Facing a tight fiscal year, a hospital Chief Financial Officer views the IPC Department strictly as a "non-revenue overhead cost center" and proposes freezing IPC staffing and cutting chlorhexidine-alcohol skin prep kits. How should the IPC Lead structure an executive business case?',
    opts: [
      'Threaten to report the CFO to local newspapers unless the full IPC wish list is approved without numbers',
      'Quantify avoided excess ICU/ward bed-days (~7–14 hospital bed-days freed per prevented CLABSI, VAE, or deep SSI to admit new revenue-generating elective patients!), avoided unreimbursed re-operations and expensive Reserve salvage antibiotics (e.g., ceftazidime-avibactam, liposomal amphotericin), and avoided outbreak unit closures — showing net positive return on investment alongside patient lives saved',
      'Argue that financial metrics are unethical to calculate and present only microbiological Gram-stain photographs',
      'Offer to eliminate active HAI surveillance so hospital infection rates appear to drop to zero for free'
    ],
    ans: 1,
    expl: 'Because HAIs consume massive unreimbursed ICU bed-days, operating-room washout hours, and Reserve antimicrobials while blocking beds from new admissions, framing IPC interventions in freed bed capacity + avoided excess direct costs aligns clinical safety directly with executive fiscal sustainability.',
    ev: 'E-01'
  },
  {
    id: 'q1047',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'During customization of an offline browser-based IPC training toolkit used on shared ward computers, a manager asks to add `"staffFullName"`, `"nationalIdNumber"`, and `"patientMrn"` properties into the JSON state file and DHIS2 free-text comment exports. Why does the toolkit’s strict `keysExactly` allowlist validator reject these fields?',
    opts: [
      'JSON parsers cannot serialize alphabetic strings longer than 12 characters under UTF-8 encoding',
      'Web browsers block localStorage writes whenever an object contains more than four keys',
      'Strict Zero-PHI data minimization by design: enforcing structural schema allowlists (`keysExactly`) and banning personal names, employee IDs, MRNs, dates of birth, and bed numbers guarantees that shared ward browsers, USB backups, and HMIS exports NEVER become regulated clinical/HR identity breach vectors!',
      'DHIS2 servers accept personal patient names only when formatted in hexadecimal Base64'
    ],
    ans: 2,
    expl: 'Structural Zero-PHI design prevents accidental privacy breaches before data ever touches disk: strict schema property allowlists (`keysExactly`) reject arbitrary extra keys, ensuring offline training logs and aggregate exports hold zero personally identifiable patient or employee data.',
    ev: 'E-75'
  },
  {
    id: 'q1048',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Why must offline healthcare CSV and DHIS2 flat-file exporters sanitize strings starting (even after leading spaces or ASCII control characters `0x00–0x1F`) with `=`, `+`, `-`, `@`, `|`, tab, CR, or LF by prepending a leading single quote (`\'`) alongside RFC 4180 quote escaping?',
    opts: [
      'Prepending a single quote compresses CSV file byte size by 40% over slow rural cellular links',
      'Leading `=` or `@` characters cause UTF-8 CRC32 checksum tables to divide by zero in JavaScript',
      'DHIS2 PostgreSQL databases require every numeric integer column to start with an apostrophe',
      'OWASP CSV / Spreadsheet Formula-Injection defense: when admins open exported CSV files in desktop spreadsheet apps (Excel, LibreOffice Calc), unguarded cells beginning with `=`, `+`, `-`, `@`, or `|` (even hidden behind leading whitespace/tabs!) can execute Dynamic Data Exchange (DDE) shell commands or exfiltrate worksheet contents via external formulas!'
    ],
    ans: 3,
    expl: 'CSV Formula Injection occurs when untrusted or mistyped text starting with `=`, `+`, `-`, `@`, or `|` (including bypass attempts prefixed with spaces/control bytes) is interpreted as an active formula or DDE command by spreadsheet software. Prefixing `\'` neutralizes formula execution cleanly while leaving true numeric values untouched.',
    ev: 'E-75'
  },
  {
    id: 'q1049',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'What is the exact security difference between the toolkit’s plain JSON backup `CRC32` checksum and its optional passphrase-protected `PBKDF2-HMAC-SHA256` (210,000 iterations) + `AES-256-GCM` encrypted backup envelope?',
    opts: [
      'CRC32 is a 256-bit military-grade block cipher, whereas AES-256-GCM only compresses whitespace',
      'Plain CRC32 is a non-cryptographic integrity check that catches accidental file truncation or bit-rot ONLY (anyone with a text editor can read the cleartext JSON and recompute a valid CRC32!), whereas PBKDF2-HMAC-SHA256 (210,000 iterations, 16-byte random salt) + AES-256-GCM (12-byte random IV + 128-bit auth tag) provides strong authenticated confidentiality AND cryptographic tamper detection!',
      'CRC32 requires online cloud key servers, whereas AES-256-GCM works only over HTTPS fiber connections',
      'AES-256-GCM allows restoring backups without entering the passphrase if the CRC32 checksum matches'
    ],
    ans: 1,
    expl: 'Never confuse an error-detecting checksum with cryptographic authentication! CRC32 catches accidental corruption on USB drives, whereas W3C Web Crypto PBKDF2-HMAC-SHA256 (210k iterations) + AES-256-GCM provides NIST/OWASP-grade key stretching, 256-bit encryption, and a 128-bit GHASH authentication tag rejecting any tampering or wrong passphrase.',
    ev: 'E-75'
  },
  {
    id: 'q1050',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In the native W3C Web Cryptography backup implementation (`PBKDF2-HMAC-SHA256` at `210,000` iterations + `AES-256-GCM`), why MUST a fresh cryptographically random `16-byte` salt and a fresh random `12-byte` initialization vector (`IV`) be generated via `crypto.getRandomValues` on EVERY backup encryption?',
    opts: [
      'Unique random 16-byte salts thwart precomputed rainbow tables and force attackers to run 210,000 SHA-256 iterations per guessed passphrase per file, while a fresh 12-byte (96-bit) IV on every encryption prevents catastrophic AES-GCM nonce-reuse vulnerabilities (reusing the same key + IV leaks plaintext XORs and forges the GCM authentication key!)',
      'Using a fixed all-zero salt and fixed IV (`000000000000`) is stronger because deterministic ciphertexts compress better on USB sticks',
      'Random IVs allow hospital IT administrators to recover forgotten passphrases without knowing the user’s password',
      'PBKDF2 iteration counts below 100 are preferred so weak 3-letter passwords encrypt faster on modern GPUs'
    ],
    ans: 0,
    expl: 'Reusing an IV with the same key in AES-GCM completely shatters both confidentiality (via keystream XOR reuse) and authenticity (exposing the GHASH subkey H!). Generating fresh `crypto.getRandomValues` 16-byte salts (feeding 210,000-iteration PBKDF2) and fresh 12-byte IVs on every save guarantees semantic and authenticated security.',
    ev: 'E-75'
  },
  {
    id: 'q1051',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Suppose someone exports an encrypted `"practice"`-mode sandbox backup envelope, opens the JSON file in a text editor, changes the outer cleartext envelope field `"mode": "practice"` to `"mode": "facility"`, and attempts to decrypt and import those practice scores as real hospital facility records using the valid passphrase. What happens and why?',
    opts: [
      'The import succeeds silently and overwrites real facility surveillance tallies with practice demo answers',
      'The browser automatically resets the hospital passThreshold to 50% to accommodate practice mode',
      'Decryption FAILS immediately with an authentication error because the envelope binds `format|v1|mode` inside AES-256-GCM Additional Authenticated Data (`additionalData` / `AAD`) — any alteration to outer metadata invalidates the 128-bit GCM authentication tag!',
      'The toolkit strips encryption and imports only the module bookmark array'
    ],
    ans: 2,
    expl: 'Binding cleartext header metadata (`format|v1|mode`) into AES-256-GCM Additional Authenticated Data (`AAD`) cryptographically prevents metadata-swapping or downgrade attacks between `"practice"` demo sandboxes and real `"facility"` operational records.',
    ev: 'E-75'
  },
  {
    id: 'q1052',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Field clinics running single-file offline HTML applications directly from `file://` local disk paths face browser storage fragility (e.g., IT clearing browser cache, moving the `.html` file to another folder changing its `file://` origin partition, or shared laptop replacement). Which multi-layered resilience architecture protects offline training records?',
    opts: [
      'Rely exclusively on volatile session cookies that expire whenever the browser tab closes',
      'Require clinics to mail paper printouts to the capital city every afternoon before shutting down laptops',
      'Disable local saving completely unless a live 5G internet connection to a cloud database is active',
      'Combine dual browser persistence (`localStorage` + asynchronous `IndexedDB` mirror recovery) with proactive backup-age banner alerts (`due_soon` >=3 days, `overdue` >=7 days), downloadable JSON backups (plain or AES-256-GCM encrypted), self-contained Portable HTML Snapshots, and optional Chromium `FileSystemFileHandle` local disk auto-sync'
    ],
    ans: 3,
    expl: 'Under `file://`, `localStorage` alone can be wiped by browser cleanup utilities or orphaned if a folder path moves. Mirroring to `IndexedDB`, surfacing N-days backup reminders, generating self-contained Portable HTML Snapshots, and supporting encrypted/JSON file exports ensure zero data loss in completely air-gapped clinics.',
    ev: 'E-75'
  },
  {
    id: 'q1053',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An IPC coordinator opens the offline toolkit on `2026-11-27`; `meta.lastBackupAt` shows the previous backup was exported on `2026-11-19` (8 days earlier), and a new trainee wants to click around with sample data before the hospital’s real monthly tally is exported. Which backup status triggers, and how does Mode Isolation protect real records?',
    opts: [
      'Backup banner flags `overdue` (>=7 days since last backup; vs `due_soon` at 3–6 days and `fresh` at 0–2 days), prompting an immediate facility backup export; switching into isolated `"practice"` mode loads separate storage keys so trainee drills NEVER overwrite or contaminate real `"facility"` operational tallies!',
      'Backup banner stays `fresh` for 90 days, and `"practice"` mode permanently erases all `"facility"` records on startup',
      'Backup banner locks the curriculum screen until an internet license key is purchased',
      'Practice and Facility modes share a single combined JSON counter so demo clicks double hospital completion totals'
    ],
    ans: 0,
    expl: '`backupAgeStatus` classifies 0–2 days as `fresh`, 3–6 days as `due_soon`, and >=7 days (or `never`) as `overdue`. Strict storage-key segregation between `"facility"` mode and `"practice"` sandbox mode prevents classroom experimentation from polluting official facility reports.',
    ev: 'E-75'
  },
  {
    id: 'q1054',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A Ministry of Health HMIS team configures national ingestion of monthly zero-PHI facility IPC training indicators via the official DHIS2 Web API `/api/dataValueSets` endpoint. Which top-level JSON payload structure matches the DHIS2 `dataValueSets` specification?',
    opts: [
      '`{ "hospitalName": "...", "staffRows": [ { "name": "...", "dob": "...", "score": 90 } ] }`',
      '`{ "dataSet": "<UID/code>", "completeDate": "YYYY-MM-DD", "period": "YYYYMM" (or "YYYYQn"), "orgUnit": "<UID/code>", "dataValues": [ { "dataElement": "<UID/code>", "value": "...", "comment": "..." } ] }`',
      '`<xml><PatientRecord mrn="12345"><QuizPass>true</QuizPass></PatientRecord></xml>`',
      '`{ "sqlQuery": "INSERT INTO dhis2_users VALUES (...)" }`'
    ],
    ans: 1,
    expl: 'The official DHIS2 Web API `dataValueSets` aggregate JSON schema specifies `dataSet`, `completeDate` (`YYYY-MM-DD`), ISO `period` (`YYYYMM` or `YYYYQn`), `orgUnit`, and a `dataValues[]` array of `{ dataElement, value, comment, [categoryOptionCombo] }` objects holding strictly aggregate, zero-PHI counts/percentages.',
    ev: 'E-74'
  },
  {
    id: 'q1055',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'When district health offices use the DHIS2 Import/Export web interface to upload offline facility reports as a Flat Import CSV file rather than a REST API JSON call, what exact 10 positional CSV header columns are specified by the DHIS2 Core Developer Manual?',
    opts: [
      '`id,first_name,last_name,employee_number,ward_bed,module_id,question_id,answer_choice,timestamp,signature`',
      '`facility,month,year,sessions,modules,answered,correct,percent,passed,notes`',
      '`dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup`',
      '`orgunit_name,dataset_title,quarter_label,numerator,denominator,sir_value,p_value,ci_low,ci_high,alert`'
    ],
    ans: 2,
    expl: 'DHIS2’s positional CSV data import parser expects the exact 10-column order: `dataelement,period,orgunit,categoryoptioncombo,attributeoptioncombo,value,storedby,lastupdated,comment,followup` (protected against spreadsheet formula injection via `csvSafeCell`).',
    ev: 'E-74'
  },
  {
    id: 'q1056',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A district data officer configures DHIS2 aggregate export for November 2026 (or Quarter 4 of 2026) on a standard non-disaggregated dataset without custom category combinations. Which `period` strings are valid ISO DHIS2 periods, and how should an unconfigured default `categoryOptionCombo` be handled?',
    opts: [
      'Use `"Nov-26"` or `"Q4/2026"` for `period`, and hardcode `"00000000000"` into `categoryOptionCombo`',
      'Use `"2026-11-30"` for `period`, and put the facility director’s email address into `categoryOptionCombo`',
      'Use `"11-2026"` for `period`, and set `categoryOptionCombo` to `"NULL_ERROR"`',
      'Use strict DHIS2 ISO period strings — `"202611"` for monthly November 2026 or `"2026Q4"` for quarterly Q4 2026 — and omit/leave `categoryOptionCombo` blank when using the server default so the target DHIS2 instance automatically resolves its own internal `default` categoryOptionCombo UID!'
    ],
    ans: 3,
    expl: 'Every DHIS2 server generates its own unique 11-character UID for the built-in `default` categoryOptionCombo; leaving `categoryOptionCombo` blank/omitted on non-disaggregated exports lets any target DHIS2 server resolve its native default cleanly, while ISO `YYYYMM` (`202611`) and `YYYYQn` (`2026Q4`) satisfy DHIS2 period validation.',
    ev: 'E-74'
  },
  {
    id: 'q1057',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Before deploying an offline IPC training & job-aid toolkit across 15 district hospitals and enabling routine DHIS2 uploads to the national server, what mandatory Pre-Rollout Governance steps (Sheet 9) must the local IPC Lead complete?',
    opts: [
      'Verify local pass thresholds (e.g., 80%), confirm chemical disinfectant concentrations & autoclave parameters match local manufacturer IFUs and national SOPs, have bilingual clinicians verify any translated UI terminology in clinical context, and test exact 11-character DHIS2 `orgUnit` / `dataSet` / `dataElement` UID mappings in a non-production DHIS2 STAGING instance BEFORE live production upload!',
      'Push unverified placeholder `"FACILITY_OU_UID"` strings directly into the live national production DHIS2 server to see which districts crash',
      'Skip reviewing local bleach stock strengths because all commercial liquid bleach bottles globally contain exactly 5.00% active chlorine',
      'Allow every ward clerk to invent custom `dataElement` codes each month without staging validation'
    ],
    ans: 0,
    expl: 'Safe clinical informatics governance requires local IPC sign-off on pass thresholds, disinfectant stock strengths/IFUs, clinical translation nuances, and dry-run validation of exact DHIS2 UID mappings inside a staging/test server prior to production rollout.',
    ev: 'E-74'
  },
  {
    id: 'q1058',
    mod: 'm30',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'From a hospital cybersecurity and field-reliability standpoint, why is a zero-external-dependency, self-contained offline single-file HTML/JS architecture superior to web apps that dynamically fetch external CDN libraries, web fonts, and third-party analytics trackers at runtime?',
    opts: [
      'External CDN trackers are required by WHO CC8 to measure rural hospital handwashing water pressure',
      'Self-contained offline files automatically patch hospital Windows domain controllers over Bluetooth',
      'Zero external runtime network calls or third-party JavaScript packages guarantee 100% deterministic operation in air-gapped/rural `file://` clinics (immune to internet outages or CDN shutdowns), prevent outbound telemetry/metadata leakage from clinical workstations, and eliminate third-party CDN supply-chain code-injection risks!',
      'Single-file offline apps bypass Web Crypto key derivation so passphrases are stored in plain text'
    ],
    ans: 2,
    expl: 'Eliminating external CDN stylesheets, fonts, telemetry pings, and third-party npm runtime dependencies ensures deterministic air-gapped reliability on hospital intranets and USB drives while closing outbound data-exfiltration and supply-chain compromise pathways.',
    ev: 'E-75'
  },
  {
    id: 'q1059',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital board announces that any inpatient ward reporting more than one CLABSI or three needlestick injuries in a quarter will have nursing annual bonuses docked and unit managers publicly shamed at town-hall meetings. Six months later, reported needlesticks drop to zero while pharmacy post-exposure antiretroviral requests triple and blood cultures stop being drawn from febrile central-line patients. What went wrong?',
    opts: [
      'The punitive bonus policy genuinely eradicated all sharps injuries and bloodstream infections across the hospital',
      'Punitive individual penalties and public shaming destroy surveillance validity by driving clinical under-culturing, denominator gaming, and fear-driven hiding of occupational exposures! WHO Core Components (CC4/CC6) and the 2024–2030 Global Action Plan mandate standardized, blame-free active surveillance paired with transparent, constructive feedback and multimodal system support',
      'Ward nurses forgot how to draw peripheral blood cultures and require a 10-question disciplinary quiz',
      'Needlestick surveillance should be abolished permanently in favor of tracking pharmacy glove purchases'
    ],
    ans: 1,
    expl: 'Weaponizing HAI or sharps metrics for individual punishment corrupts diagnostic culturing ("don’t culture, don’t find a CLABSI") and drives dangerous un-reported occupational exposures underground. High-reliability IPC separates blame-free active surveillance and constructive unit feedback from punitive HR discipline.',
    ev: 'E-01'
  },
  {
    id: 'q1060',
    mod: 'm30',
    tracks: ['all', 'ipc_lead'],
    bank: 'extended',
    q: 'Over a 3-year strategic cycle, a district hospital lifts its WHO IPCAF score from 310/800 (Basic) to 645/800 (Advanced). Which integrated annual governance loop sustains Advanced IPC maturity over the long term?',
    opts: [
      'Disband the multidisciplinary IPC Committee once score 601 is reached and redirect the IPC nurse back to full-time ward staffing',
      'Stop direct hand-hygiene and All-or-None bundle observations because Advanced facilities rely solely on annual policy sign-offs',
      'Archive all surveillance spreadsheets on a single unbacked-up desktop PC and stop reporting to national HMIS/DHIS2',
      'Sustain an annual multidisciplinary WHO IPCAF re-audit, run continuous 5-part multimodal PDSA cycles targeting emerging gaps, review monthly executive dashboards pairing Incidence Density + DUR + SIR + All-or-None bundle compliance, maintain zero-PHI AES-256-GCM encrypted offline backups, and submit validated aggregate DHIS2 surveillance/training indicators'
    ],
    ans: 3,
    expl: 'IPC excellence is never "finished" once an Advanced IPCAF score (601–800) is reached: staff turnover, new invasive devices, emerging MDROs, and building renovations require continuous annual IPCAF reassessment, multimodal PDSA cycles, joint outcome + All-or-None process dashboards, resilient zero-PHI backups, and HMIS interoperability.',
    ev: 'E-49'
  }
);
