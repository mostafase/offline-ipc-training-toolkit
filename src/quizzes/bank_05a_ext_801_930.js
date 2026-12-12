/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* ==========================================================================
   EXTENDED QUIZ BANK 05A (q801–q930) — Modules m24 through m26 (130 Questions)
   Offline IPC Training & Knowledge Toolkit v2.0.0
   ========================================================================== */
QUIZ_QUESTIONS.push(
  /* ============================== MODULE m24 (q801–q843) ============================== */
  {
    id: 'q801',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a high-volume restorative dental session, a new assistant proposes wiping air-driven high-speed handpieces vigorously for 3 minutes with an EPA-registered tuberculocidal alcohol-quaternary wipe between patients instead of steam autoclaving them. Why does CDC dental guidance strictly prohibit this practice?',
    opts: [
      'Alcohol-quaternary wipes corrode tungsten carbide burs within two clinical cycles',
      'Negative-pressure retraction when rotary turbines decelerate draws patient blood, saliva, and oral microbes deep into internal air/water channels and turbine bearings where surface wipes can never reach',
      'Tuberculocidal surface disinfectants rapidly polymerize composite resin bonding agents on enamel',
      'External wiping achieves high-level disinfection only if followed by a 60-second sterile saline rinse'
    ],
    ans: 1,
    expl: 'When high-speed air turbines stop rotating intraorally, suck-back ("retraction") pulls bloodborne pathogens and respiratory secretions into internal lumens and turbine chambers; only validated cleaning plus heat sterilization between every single patient eliminates internal bioburden.',
    ev: 'E-42'
  },
  {
    id: 'q802',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An infection control audit of a hygiene operatory finds that dental hygienists use sterile single-use disposable plastic prophylaxis angles for polishing, but leave the reusable air-driven slow-speed handpiece motor attached to the delivery hose all day, wiping its exterior between patients. What corrective action is required?',
    opts: [
      'Cover the attached slow-speed motor with two layers of food-grade plastic wrap for the entire morning shift',
      'Soak the connected slow-speed motor tip in 2.4% glutaraldehyde for 10 minutes at chairside between patients',
      'Detach, clean, lubricate per manufacturer IFU, pouch, and heat-sterilize EVERY reusable slow-speed handpiece motor, nosecone, and contra-angle between every single patient',
      'Continue exterior wiping because single-use plastic prophy cups create a hermetic microbial seal against the motor shaft'
    ],
    ans: 2,
    expl: 'CDC 2003 and 2016 dental IPC guidelines explicitly mandate detaching and heat-sterilizing not only high-speed handpieces and contra-angles, but also all reusable slow-speed air or electric motors and nosecones between every patient.',
    ev: 'E-42'
  },
  {
    id: 'q803',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A dental clinic director considers purchasing low-cost, cordless battery-powered prophylaxis handpieces from an online distributor. Inspection of the package insert reveals no regulatory clearance and no validated heat-sterilization instructions—only advice to wipe the body with 70% isopropyl alcohol. What must the IPC lead advise?',
    opts: [
      'Reject or immediately retire non-sterilizable cordless handpieces; procure only regulatory-cleared dental handpieces and motors with validated heat-sterilization IFUs (paired with heat-sterilized or single-use disposable prophy angles)',
      'Approve the cordless units provided staff wrap them in nitrile exam gloves taped at the collar',
      'Validate an in-house ethylene oxide cycle in the clinic breakroom without manufacturer involvement',
      'Restrict the non-autoclavable cordless motors to pediatric patients with negative hepatitis B serology'
    ],
    ans: 0,
    expl: 'CDC explicitly warns clinics never to use cordless or corded dental handpieces lacking FDA/regulatory clearance and validated heat-sterilization instructions; neither surface disinfection nor liquid chemical germicides are acceptable substitutes for dental handpieces.',
    ev: 'E-26'
  },
  {
    id: 'q804',
    mod: 'm24',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'While reprocessing fiberoptic high-speed dental turbines prior to steam autoclaving, a trainee drops four unsealed air-turbine handpieces directly into a water-filled ultrasonic cleaner bath for 15 minutes. Why do most handpiece manufacturer IFUs forbid ultrasonic immersion unless specifically validated?',
    opts: [
      'Ultrasonic cavitation magnetizes stainless-steel chuck assemblies so burs cannot lock',
      'Handpieces require zero cleaning or lubrication if autoclaved at 134 C for 3 minutes',
      'Ultrasonic sound waves shatter quartz fiberoptic light rods at frequencies below 40 kHz',
      'Submerging unsealed precision turbine bearings in dirty ultrasonic water drives abrasive debris and detergent into micro-bearings, accelerating bearing seizure and trapping contaminated fluid unless processed per exact IFU'
    ],
    ans: 3,
    expl: 'Dental handpieces have delicate internal turbines and fiberoptics requiring strict adherence to manufacturer IFUs: flush waterlines before detachment, clean external surfaces (or use validated automated handpiece washer-lubricators), apply IFU-specified internal spray cleaner/lubricant, expel excess oil, pouch, and steam-sterilize.',
    ev: 'E-27'
  },
  {
    id: 'q805',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'Between routine operative patients, a dental assistant removes the plastic barrier sleeve from the chairside triplex air/water syringe handle, wipes the reusable metal air/water syringe tip with an intermediate-level disinfectant cloth, and leaves the same metal tip installed for the next patient. Why is this unsafe?',
    opts: [
      'Intermediate-level wipes etch chrome plating and cause toxic nickel release into drinking water',
      'Reusable metal air/water syringe tips have narrow concentric air and water channels that aspirate oral fluids and defy external wiping; they must be detached and steam-sterilized between every patient or replaced with single-use disposable tips',
      'Metal syringe tips only require autoclaving at the end of each clinical day if waterlines are flushed',
      'Plastic barrier sleeves must be autoclaved together with the metal syringe tip inside a peel pouch'
    ],
    ans: 1,
    expl: 'Concentric air/water channels inside reusable metal triplex syringe tips retain aspirated saliva and blood; clinics must either remove and steam-sterilize reusable metal tips after every patient or standardize on single-use disposable air/water syringe tips.',
    ev: 'E-42'
  },
  {
    id: 'q806',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What is the maximum allowable concentration of heterotrophic waterborne bacteria specified by CDC guidelines for water delivered through dental unit waterlines (handpieces, ultrasonic scalers, and air/water syringes) during routine non-surgical dental procedures?',
    opts: [
      '0 CFU/mL (sterile pyrogen-free water required for every routine prophylaxis and amalgam restoration)',
      '<= 100 CFU/mL of coliform-free rainwater measured once every five years',
      '<= 500 CFU/mL of heterotrophic water bacteria, matching EPA regulatory standards for safe drinking water',
      '<= 10,000 CFU/mL provided patients rinse afterward with 0.12% chlorhexidine gluconate'
    ],
    ans: 2,
    expl: 'For routine non-surgical dental care, coolant and irrigant water exiting dental unit waterlines must meet potable drinking water standards of <=500 CFU/mL of heterotrophic water bacteria (whereas oral surgical procedures require sterile water or sterile saline).',
    ev: 'E-42'
  },
  {
    id: 'q807',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly built dental clinic connects brand-new dental chairs to municipal city water testing at 8 CFU/mL at the main building tap. Within 2 weeks of untreated operation, water sampled from the high-speed handpiece hose yields 240,000 CFU/mL. Which physical property of dental unit waterlines drives this rapid amplification?',
    opts: [
      'Long, narrow-bore (1–2 mm) plastic tubing creates an exceptionally high surface-to-volume ratio with stagnant laminar flow along tubing walls where trace microbes adhere and build dense extracellular biofilm',
      'Negative osmotic pressure across polyurethane tubing pulls airborne oral streptococci through intact outer hose walls',
      'Brass dental chair foot pedals catalyze spontaneous bacterial division via galvanic currents',
      'Fluoride ions in municipal tap water neutralize all free residual chlorine within 30 seconds'
    ],
    ans: 0,
    expl: 'Narrow-lumen plastic DUWLs (1–2 mm internal diameter) exhibit laminar hydrodynamic flow—water moves fastest at the center and near zero velocity at the lumen wall—combined with prolonged overnight/weekend stagnation and high surface-area-to-volume geometry ideal for rapid biofilm maturation.',
    ev: 'E-42'
  },
  {
    id: 'q808',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'To solve a dental waterline problem, an office manager disconnects all chairs from city plumbing, installs independent self-contained reservoir bottles, and instructs staff to fill the bottles every morning with freshly opened jugs of sterile distilled water—without using any chemical waterline treatment or shock protocol. Three weeks later, DUWL cultures grow >100,000 CFU/mL. Why did sterile water in an independent bottle fail?',
    opts: [
      'Commercial sterile distilled water jugs routinely contain >50,000 CFU/mL before opening',
      'Compressed dental air lines inject enteric coliforms from the clinic sewer vent into the water bottle',
      'Distilled water dissolves nylon dental tubing into nutrient glucose monomers within 4 hours',
      'Independent reservoir bottles merely isolate the water supply; once ambient or retrograde bacteria colonize the internal chair tubing, established wall biofilm continuously sheds >10^5 CFU/mL into fresh sterile water unless paired with validated chemical DUWL treatment and shock cycles'
    ],
    ans: 3,
    expl: 'An independent water bottle by itself does NOT prevent or remove tubing biofilm; self-contained bottles are simply delivery vessels enabling staff to add EPA-registered continuous/intermittent waterline treatment agents and execute periodic chemical shock disinfection.',
    ev: 'E-42'
  },
  {
    id: 'q809',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Over 3 months, 18 children treated at the same pediatric dental clinic present with subacute unilateral cervical lymphadenitis, mandibular facial swelling, and osteomyelitis requiring surgical jaw debridement and prolonged intravenous amikacin/cefoxitin. Tissue cultures grow rapidly growing nontuberculous mycobacteria (Mycobacterium abscessus). Which clinic lapse is the classic root cause?',
    opts: [
      'Applying rubber dam isolation clamps sterilized in a tabletop prevacuum steam autoclave',
      'Using topical benzocaine cherry gel from single-unit foil packets prior to local anesthesia',
      'Performing pediatric pulpotomies using untreated, unmonitored dental unit waterlines heavily colonized (>50,000 CFU/mL) with Mycobacterium abscessus biofilm instead of sterile water/saline or maintained <=500 CFU/mL waterlines',
      'Dispensing fluoride varnish with single-use disposable micro-applicator brushes'
    ],
    ans: 2,
    expl: 'Multiple large pediatric dental outbreaks (e.g., Georgia and California clusters) of severe Mycobacterium abscessus odontogenic/cervical infections and jaw osteomyelitis resulted from introducing untreated, heavily colonized DUWL water directly into exposed dental pulp chambers during pulpotomies.',
    ev: 'E-42'
  },
  {
    id: 'q810',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An 81-year-old patient with chronic lymphocytic leukemia develops fatal Legionella pneumophila serogroup 1 pneumonia 6 days after a 90-minute ultrasonic periodontal scaling session; whole-genome sequencing matches the patient isolate exclusively to water from Dental Chair #4 (68,000 CFU/mL). How was the pathogen transmitted, and what engineering program prevents recurrence?',
    opts: [
      'Ingestion of silver amalgam particles; prevented by chairside amalgam separators',
      'Inhalation of fine infectious aerosols generated by high-frequency ultrasonic scaling and rotary handpieces fed by stagnant, untreated DUWL biofilm; prevented by continuous chemical DUWL disinfection, post-patient flushing, stagnant-chair shock protocols, and routine <=500 CFU/mL monitoring',
      'Percutaneous inoculation via a dull periodontal curette; prevented by double gloving',
      'Contact spread from an unwashed lead thyroid collar; prevented by UV-C light wands'
    ],
    ans: 1,
    expl: 'Ultrasonic scalers and high-speed air turbines aerosolize dental unit water into respirable droplets (<5 um) capable of depositing Legionella pneumophila and Pseudomonas deep into alveoli; rigorous DUWL biofilm control and quantitative monitoring protect both patients and dental staff.',
    ev: 'E-42'
  },
  {
    id: 'q811',
    mod: 'm24',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'Immediately after completing restorative treatment on a patient and before detaching the handpiece and ultrasonic scaler for sterilization, how long should dental staff flush water and air through every waterline-connected device that entered the patient\'s mouth?',
    opts: [
      '2 to 3 seconds—just enough to clear visible droplets at the bur tip',
      'Flushing between patients is unnecessary if an anti-retraction valve was installed at chair purchase',
      '10 full minutes between every patient while holding the handpiece inside the handwashing sink',
      '20 to 30 seconds after every patient, helping expel patient-derived oral fluids/microbes that may have retracted past the anti-retraction valve'
    ],
    ans: 3,
    expl: 'Because anti-retraction valves can fatigue or fail silently over time, CDC recommends discharging water and air for a minimum of 20–30 seconds after each patient from any device connected to the dental water system that enters the patient\'s mouth.',
    ev: 'E-42'
  },
  {
    id: 'q812',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A veteran dentist argues that running the dental unit waterlines for 2 minutes every morning before the first patient completely eliminates the need for chemical waterline treatment tablets, cartridges, or periodic shock disinfection. What microbiological evidence refutes this claim?',
    opts: [
      'Morning flushing transiently clears suspended planktonic bacteria accumulated overnight, but shear forces in narrow tubing leave wall-adherent biofilm intact—causing effluent counts to rebound above 500 CFU/mL within minutes',
      'Running water for 2 minutes heats the dental chair solenoid valves above 95 C and melts O-rings',
      'Mechanical flushing selectively enriches spore-forming Clostridioides difficile inside brass couplings',
      'CDC banned all morning waterline flushing in 2016 because it wastes treated municipal water'
    ],
    ans: 0,
    expl: 'Mechanical flushing alone cannot strip mature sessile biofilm from DUWL walls; effluent CFU counts rebound rapidly without active germicidal waterline treatment (continuous/intermittent EPA-registered products) and scheduled shock disinfection per IFU.',
    ev: 'E-42'
  },
  {
    id: 'q813',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Quarterly heterotrophic plate count testing of Operatory #2 returns "Too Numerous To Count (>2,000 CFU/mL)" from the air/water syringe line despite an inline antimicrobial cartridge being installed. What is the correct CDC-aligned response sequence?',
    opts: [
      'Average Operatory #2\'s result with three passing chairs so the clinic-wide mean stays below 500 CFU/mL',
      'Wait until next quarter\'s scheduled water test to see whether the cartridge self-corrects',
      'Immediately remove the affected waterline/unit from routine use (or switch to a validated alternate sterile water source), check cartridge expiration/installation and unused dead-leg lines, perform an IFU-validated chemical shock across all lines on that chair, and verify <=500 CFU/mL by retesting before resuming normal service',
      'Pump undiluted 5.25% household bleach through the high-speed handpiece while treating the afternoon schedule'
    ],
    ans: 2,
    expl: 'Any DUWL exceeding 500 CFU/mL requires immediate action: halt routine use of the failed line, troubleshoot failed/expired cartridges or dead legs, execute a manufacturer-compatible shock cycle across all unit lines, and confirm <=500 CFU/mL on repeat culture before clinical return.',
    ev: 'E-42'
  },
  {
    id: 'q814',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Operatory #5 passes DUWL testing for two days after every chemical shock cycle, then repeatedly spikes back to 15,000 CFU/mL by Day 7 despite fresh continuous-treatment tablets. Inspection reveals an unused auxiliary piezoelectric scaler hose coiled behind the bracket table that is never flushed or shocked. Why does this explain the rapid failure?',
    opts: [
      'Coiled hoses generate electromagnetic fields that neutralize silver and iodine ions',
      'Unused auxiliary hoses act as stagnant "dead legs" connected to the shared dental unit water manifold, harboring untreated mature biofilm that continuously back-seeds active handpiece and syringe lines',
      'Piezoelectric tubing is permeable to airborne Aspergillus spores through dry silicone walls',
      'Continuous-treatment tablets work only when at least four patients per hour are treated on the chair'
    ],
    ans: 1,
    expl: 'Dead-leg waterlines (unused scaler, cup-filler, or extra handpiece ports sharing the unit manifold) shelter high-density biofilm untouched by routine flushing; every connected line must either be included in shock/maintenance cycles or properly disconnected/terminated per chair IFU.',
    ev: 'E-42'
  },
  {
    id: 'q815',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At 9:30 AM, municipal water authorities issue an urgent Boil-Water Advisory following a water-main break two blocks from an outpatient dental clinic. Which operational rule applies immediately while the advisory remains active?',
    opts: [
      'Continue routine dental care using city plumbing water provided inline 5-micron sediment filters are present',
      'Boil dental handpieces in city tap water for 5 minutes between patients instead of autoclaving',
      'Have patients gargle 3% hydrogen peroxide after rinsing with municipal cup-filler water',
      'Do NOT deliver municipal tap water to patients via dental units, ultrasonic scalers, or cup fillers, and do not wash hands with tap water; use ABHR (or bottled/boiled water + soap if visibly soiled), use only completely isolated closed-reservoir systems filled with sterile/distilled water, and flush building lines + disinfect DUWLs after the advisory lifts'
    ],
    ans: 3,
    expl: 'During a boil-water advisory, public tap water must never contact oral cavities or staff hands; once authorities cancel the advisory, incoming municipal taps/faucets must be flushed for 1–5 minutes and all connected DUWLs shocked/disinfected per manufacturer IFU before patient use.',
    ev: 'E-42'
  },
  {
    id: 'q816',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An oral surgeon prepares to extract a bony impacted mandibular third molar by incising and reflecting a full-thickness mucoperiosteal flap and removing alveolar bone with a surgical bur. Yesterday\'s waterline log confirmed Operatory #1\'s dental unit water tested at 15 CFU/mL. May the surgeon cool the bone bur using water from the dental unit waterline?',
    opts: [
      'No—oral surgical procedures that incise, excise, or reflect mucoperiosteal tissue or expose bone MUST bypass dental unit waterlines completely and use ONLY sterile saline or sterile water delivered via a sterile bulb syringe, sterile single-use tubing, or sterilizable surgical delivery system',
      'Yes, if the assistant flushes the surgical handpiece waterline for 60 seconds immediately beforehand',
      'Yes, because 15 CFU/mL is well below the 500 CFU/mL potable water limit',
      'Yes, provided the patient received 2 g of prophylactic oral amoxicillin 1 hour before incision'
    ],
    ans: 0,
    expl: 'Potable DUWL water (<=500 CFU/mL) is neither sterile nor endotoxin-free and is strictly prohibited when incising mucoperiosteum or cutting bone; oral surgery mandates sterile water or sterile saline delivered through sterile single-use or heat-sterilized bypass pathways.',
    ev: 'E-42'
  },
  {
    id: 'q817',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During back-to-back dental implant osteotomies, a surgical assistant proposes keeping the same 1-liter IV bag of sterile 0.9% sodium chloride hanging on the peristaltic surgical irrigation pump for three consecutive implant patients while swapping only the autoclavable surgical handpiece at the distal end of the tubing. Why must this shortcut be stopped?',
    opts: [
      'Normal saline loses isotonicity within 30 minutes of spiking an IV bag',
      'Implant osteotomies should be irrigated dry with compressed dental unit air instead of saline',
      'Peristaltic rollers crush sodium chloride crystals into hypertonic brine after 45 minutes',
      'Retrograde fluid pulsation and touch contamination at the tubing-handpiece junction contaminate the peristaltic tubing and single-dose saline bag; both sterile irrigation tubing (single-use or steam-sterilized per IFU) and single-patient sterile saline bags must be changed for every surgical patient'
    ],
    ans: 3,
    expl: 'Sterile saline bags are preservative-free single-patient containers, and surgical irrigation tubing connected to an intraoral handpiece experiences retrograde microbial reflux; reusing either across surgical patients creates direct cross-patient bloodborne and osteomyelitis risk.',
    ev: 'E-27'
  },
  {
    id: 'q818',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'How does CDC apply the Spaulding classification to reusable heat-tolerant dental mouth mirrors, amalgam condensers, and metal impression trays that contact intact oral mucous membranes without penetrating bone?',
    opts: [
      'Noncritical items—clean and wipe with a low-level quaternary ammonium cloth at chairside',
      'Semicritical items—although the minimum Spaulding floor for semicritical devices is high-level disinfection, almost all reusable semicritical dental instruments are heat-tolerant and THEREFORE MUST be heat-sterilized between patients',
      'Critical items that may be processed by dry-cloth wiping if wrapped in aluminum foil overnight',
      'Single-shift items that require steam sterilization only after Friday afternoon clinics'
    ],
    ans: 1,
    expl: 'In dentistry, CDC mandates heat sterilization for all Critical instruments AND for all heat-tolerant Semicritical instruments (mouth mirrors, amalgam condensers, reusable impression trays, X-ray film holders) because steam sterilization is safer, more reliable, and free of toxic chemical residues.',
    ev: 'E-26'
  },
  {
    id: 'q819',
    mod: 'm24',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'A dental clinic protects grooved clinical contact surfaces (overhead light handles, chair control switches, and X-ray tubeheads) using FDA-cleared impervious single-use plastic barriers. During Operatory #3 turnaround after a bloody extraction, the assistant notices a tear in the overhead light-handle bag with a smear of blood underneath. What is the required turnaround procedure?',
    opts: [
      'Apply two fresh plastic barrier bags directly over the bloody handle to seal the moisture inside',
      'Spray 70% ethanol mist over the torn bag and seat the next patient immediately',
      'Remove the torn barrier while gloved, discard gloves, clean visible blood and disinfect the underlying surface using an EPA-registered hospital disinfectant with an intermediate-level (tuberculocidal / HIV + HBV) claim for its full contact time, perform hand hygiene, and place a fresh clean barrier',
      'Wait until Friday afternoon deep cleaning to disinfect beneath breached surface barriers'
    ],
    ans: 2,
    expl: 'Impervious surface barriers bypass inter-patient chemical disinfection ONLY if they remain intact; whenever a barrier is visibly breached/contaminated—and routinely at the end of each workday—the underlying clinical contact surface must be cleaned and disinfected before re-wrapping with clean hands.',
    ev: 'E-26'
  },
  {
    id: 'q820',
    mod: 'm24',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'Uncovered dental operatory countertops and bracket tables become speckled with blood-tinged aerosol spatter during ultrasonic scaling. Which chemical disinfectant claim is required by CDC guidelines for disinfecting blood-contaminated dental clinical contact surfaces between patients?',
    opts: [
      'An EPA-registered hospital disinfectant with an intermediate-level (tuberculocidal) claim (after cleaning visible blood/organic soil and honoring full label wet-contact time)',
      'Household ammonia window cleaner wiped dry within 5 seconds to prevent streaking',
      '2.5% glutaraldehyde sprayed freely across open operatory counters and chair upholstery',
      'Sterile 0.9% normal saline applied with dry cotton gauze'
    ],
    ans: 0,
    expl: 'Clinical contact surfaces visibly contaminated with blood (or exposed to blood-tinged dental spatter without barriers) require pre-cleaning plus an EPA-registered hospital disinfectant bearing an intermediate-level (tuberculocidal) potency claim—never toxic high-level aldehydes like glutaraldehyde on environmental surfaces.',
    ev: 'E-26'
  },
  {
    id: 'q821',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which chairside source-control combination achieves the greatest validated reduction (>90%) of blood-and-saliva droplets and microbial aerosols during rotary crown preparation and ultrasonic scaling?',
    opts: [
      'Hanging a portable ionic air freshener 3 meters away in the clinic reception hallway',
      'Lowering the dental chair backrest to 45 degrees while turning off overhead room ventilation',
      'Relying solely on a narrow low-volume plastic saliva ejector hooked passively over the lower lip',
      'Combining rubber dam isolation (where clinically feasible) with four-handed High-Volume Evacuation (HVE, >=8–10 mm wide-bore suction tip held adjacent to the operative site)'
    ],
    ans: 3,
    expl: 'Rubber dams isolate the tooth from saliva/gingival crevicular blood so aerosols contain mainly water coolant and tooth dust, while wide-bore High-Volume Evacuation (HVE) captures high-velocity rotary/ultrasonic plume at the source—something narrow low-volume saliva ejectors cannot do.',
    ev: 'E-16'
  },
  {
    id: 'q822',
    mod: 'm24',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'During restorative treatment, a dentist asks the patient to "close your lips tightly around the small saliva ejector straw and suck like a straw to clear water." What documented infection-control hazard does this instruction create?',
    opts: [
      'Vacuum pressure inside the narrow saliva ejector drops below line pressure downstream, causing reverse backflow of previously evacuated fluid (potentially harboring prior patients\' oral flora in uncleaned vacuum tubing above the valve) directly into the patient\'s mouth',
      'Tight lip seal ruptures the central amalgam separator canister in the basement utility room',
      'Negative oral pressure dislodges cured glass-ionomer restorations from adjacent molars',
      'Closing lips around a disposable saliva ejector forces compressed air into Stensen\'s parotid duct'
    ],
    ans: 0,
    expl: 'Studies cited by CDC demonstrate that when a patient seals their lips around a low-volume saliva ejector, partial vacuum in the mouth reverses pressure gradients and draws residual column fluid from the suction hose back into the oral cavity; patients should never close their lips tightly around saliva ejectors.',
    ev: 'E-42'
  },
  {
    id: 'q823',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A dental hygienist wears an ASTM F2100 Level 2 surgical mask, loupes without side shields, a short-sleeved scrub top, and nitrile exam gloves during ultrasonic scaling, then lowers the damp surgical mask under their chin to chart notes and re-pulls the same mask up for the next patient. Identify the multiple PPE violations.',
    opts: [
      'Only the nitrile gloves needed changing; surgical masks remain protective for 8 continuous hours of ultrasonic mist',
      'Prescription eyeglasses/loupes without solid side shields fail eye-splash standards, bare forearms lack a long-sleeved protective gown/coat against blood spatter, and surgical masks MUST be changed between every patient (and immediately if wet during treatment) rather than worn dangling around the neck',
      'Level 2 surgical masks are prohibited in dentistry; only elastomeric half-face respirators with P100 cartridges are allowed for routine hygiene',
      'Dental hygienists should wear reusable cloth masks laundered weekly at home'
    ],
    ans: 1,
    expl: 'Spatter-generating dental procedures require ASTM fluid-resistant surgical masks (changed between EVERY patient or sooner if damp from aerosol mist—never dangled on the chin/neck), protective eyewear with solid side shields or a full face shield, gloves, and long-sleeved protective clothing removed before leaving clinical zones.',
    ev: 'E-16'
  },
  {
    id: 'q824',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient starting week 1 of therapy for smear-positive cavitary pulmonary tuberculosis calls a general outpatient dental office reporting severe acute pulpitis and facial swelling. The office has open-bay operatories with recirculating central air conditioning and no Airborne Infection Isolation Room (AIIR). What is the correct management?',
    opts: [
      'Seat the patient in the corner bay at 4:30 PM with the window cracked 2 cm while staff double-mask with two Level 3 surgical masks',
      'Prescribe systemic dexamethasone without antibiotics and rebook routine root-canal therapy for Monday morning',
      'Defer all elective dental care until confirmed non-infectious; for urgent dental pain/abscess that cannot be controlled medically, coordinate immediate referral to a hospital/clinic facility equipped with a certified negative-pressure AIIR, respiratory protection program (fit-tested NIOSH N95/PAPR), and aerosol-minimizing protocols',
      'Perform high-speed open pulpectomy in the waiting-room vestibule before other patients arrive'
    ],
    ans: 2,
    expl: 'General dental offices with recirculated HVAC cannot safely contain Mycobacterium tuberculosis droplet nuclei amplified by coughing and rotary drills; elective care is deferred, and urgent care must occur inside a certified AIIR with fit-tested N95 respirators while minimizing aerosol generation.',
    ev: 'E-16'
  },
  {
    id: 'q825',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'A wired CMOS digital intraoral X-ray sensor cannot withstand steam autoclaving, whereas its detachable metal/thermoplastic aiming ring and indicator arm are heat-tolerant. What is the complete CDC-compliant reprocessing protocol between patients?',
    opts: [
      'Wipe the bare un-sheathed sensor with dry facial tissue so chemicals never touch the CMOS lens',
      'Wrap both the aiming ring and sensor in cling film and skip all autoclaving and chemical wiping',
      'Submerge the entire USB digital sensor and cable in boiling water at 100 C for 20 minutes',
      'Autoclave the heat-tolerant aiming ring and arm; protect the digital sensor and cord in an FDA-cleared impervious barrier pouch during use, remove the pouch carefully without contaminating the sensor, and clean plus disinfect the sensor with an IFU-approved EPA intermediate-level disinfectant before re-sheathing'
    ],
    ans: 3,
    expl: 'Heat-tolerant intraoral radiography positioning devices must be heat-sterilized between patients, while heat-sensitive digital sensors require FDA-cleared barrier pouches PLUS post-barrier cleaning and manufacturer-approved intermediate-level disinfection because thin plastic barriers frequently suffer micro-leaks.',
    ev: 'E-42'
  },
  {
    id: 'q826',
    mod: 'm24',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'An orthodontic clinic uses reusable photostimulable phosphor (PSP) intraoral X-ray plates sealed inside disposable barrier envelopes. During busy afternoons, assistants tear open the saliva-coated envelopes with wet gloved fingers and drop the PSP plates directly into the laser scanner slot. What cross-contamination chain occurs?',
    opts: [
      'Saliva transferred onto the PSP plate contaminates internal laser-scanner transport rollers, which then re-contaminate every subsequent clean PSP plate before it is sealed in a new envelope for future patients',
      'Saliva turns the laser diode beam ultraviolet and sterilizes the scanner interior automatically',
      'PSP barrier envelopes are steam-permeable and should be autoclaved with the phosphor plate inside',
      'Laser scanners reach 180 C internally and incinerate all viral particles on contact'
    ],
    ans: 0,
    expl: 'Contaminated gloves touching PSP plates during barrier removal transfer oral microbes onto internal scanner rollers; staff must disinfect gloved hands/use a no-touch drop onto a clean transfer surface and wipe/disinfect PSP plates per IFU before scanning.',
    ev: 'E-42'
  },
  {
    id: 'q827',
    mod: 'm24',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A dentist administers only 0.6 mL from a 1.8 mL glass carpule of 2% lidocaine with epinephrine for a pediatric infiltration. Because 1.2 mL remains clear inside the glass cylinder, a cost-conscious assistant proposes unscrewing the needle, wiping the carpule\'s rubber diaphragm with 70% alcohol, and saving it for the next child. Why is this a "Never Event"?',
    opts: [
      'Epinephrine oxidizes into toxic adrenochrome within 4 minutes of needle puncture',
      'Even without visible blood on aspiration, flexible rubber carpule diaphragms and plunger rebound draw microscopic patient blood and tissue fluid back inside the anesthetic cartridge—making dental carpules strictly single-patient-only items that must be discarded after each patient',
      'Glass carpules may be shared across two patients only if kept inside a vaccine refrigerator',
      'Alcohol wipes dissolve the aluminum crimp cap on dental anesthetic cartridges'
    ],
    ans: 1,
    expl: 'Elastic recoil of the carpule rubber stopper/diaphragm creates microscopic negative pressure that aspirates patient bloodborne pathogens (HBV, HCV, HIV) invisibly into the solution; anesthetic carpules, needles, and IV fluids are strictly single-patient-only, and reusable metal aspirating syringes must be autoclaved between patients.',
    ev: 'E-42'
  },
  {
    id: 'q828',
    mod: 'm24',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'Unlike single-shot medical vaccinations, a dentist frequently administers two or three local anesthetic injections to the SAME patient across a 45-minute appointment using one syringe and carpule. How MUST the uncapped anesthetic needle be made safe between intra-patient injections?',
    opts: [
      'Hold the plastic needle cap carefully between the non-dominant thumb and index finger while guiding the needle tip in with both hands',
      'Hand the uncapped syringe across the patient\'s chest to the dental assistant to recap at the sink',
      'Use either a one-handed "scoop" technique on a flat surface OR a rigid mechanical/self-sheathing needle-cap holder anchored to the tray—never holding the cap with the opposite hand',
      'Stick the bare needle upright into the foam headrest pillow until the second injection is needed'
    ],
    ans: 2,
    expl: 'Two-handed needle recapping and passing uncapped syringes are leading causes of occupational percutaneous bloodborne exposures in dentistry; OSHA and CDC strictly require a one-handed scoop technique, a mechanical recapping device, or an engineered self-sheathing safety syringe.',
    ev: 'E-16'
  },
  {
    id: 'q829',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After extracting four carious molars—two of which contain large silver-mercury dental amalgam restorations—where must the amalgam-containing teeth be placed, and what processing methods are strictly forbidden?',
    opts: [
      'Toss all four teeth into the red biohazard bag sent for municipal medical-waste incineration',
      'Steam-autoclave all four teeth at 134 C for 18 minutes before discarding them in regular office trash',
      'Dissolve amalgam-containing teeth overnight in 5.25% sodium hypochlorite and pour the liquid down the sink',
      'Never steam-autoclave or place amalgam-containing teeth into biohazard waste destined for incineration (heat volatilizes neurotoxic elemental mercury vapor!); segregate amalgam-restored teeth into a labeled hazardous amalgam-waste recycling/storage container'
    ],
    ans: 3,
    expl: 'Autoclaving or incinerating extracted teeth containing dental amalgam releases dangerous neurotoxic mercury vapor into clinic air and the environment (and bleach oxidizes mercury into soluble toxic species); amalgam teeth must enter dedicated hazardous amalgam-recycling containers.',
    ev: 'E-42'
  },
  {
    id: 'q830',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A dental school faculty member collects extracted human premolars and third molars that contain ZERO amalgam restorations so first-year students can practice preclinical endodontic access openings in a simulation lab. How does CDC recommend preparing these amalgam-free teeth before student handling?',
    opts: [
      'Clean visible blood and gross debris, keep hydrated in a well-constructed closed container during transport, and steam-autoclave for 40 minutes at 121 C (or immerse in 10% formalin for 2 weeks when autoclaving alters study objectives)',
      'Soak in mouthwash for 30 minutes and hand directly to bare-handed students',
      'Bake dry in a conventional toaster oven at 90 C for 10 minutes',
      'Extracted human teeth may never be used for dental education under any circumstances'
    ],
    ans: 0,
    expl: 'Because extracted teeth carry human bloodborne pathogens on root surfaces and pulp tissue, amalgam-free teeth used for educational exercises must be cleaned of visible blood and heat-sterilized (40-minute liquid/hydrated autoclave cycle so dense dentin reaches sterilization temperature without shattering) or fixed in 10% formalin.',
    ev: 'E-42'
  },
  {
    id: 'q831',
    mod: 'm24',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During weekly dental vacuum-line maintenance, an assistant prepares to empty the chairside suction trap containing amalgam filings and flush the vacuum line using household chlorine bleach. Why must chlorine bleach NEVER be poured through dental vacuum lines or amalgam traps?',
    opts: [
      'Chlorine bleach freezes polyvinyl chloride suction pipes solid at room temperature',
      'Oxidizing disinfectants such as sodium hypochlorite react chemically with solid amalgam sludge to solubilize and mobilize toxic ionic/methylated mercury into municipal wastewater AND corrode vacuum pump components; use only non-oxidizing pH-neutral line cleaners per separator IFU while wearing utility gloves, mask, and eye protection',
      'Bleach converts silver alloy into explosive silver fulminate crystals on drying',
      'Household bleach is ineffective against Gram-positive oral lactobacilli at any concentration'
    ],
    ans: 1,
    expl: 'Oxidizing line cleaners (bleach, strong peroxides) dissolve elemental mercury trapped in chairside filters and amalgam separators, defeating environmental mercury capture and releasing dissolved toxic mercury into public water systems; traps must be handled with PPE and recycled dry/sealed per local hazardous waste rules.',
    ev: 'E-42'
  },
  {
    id: 'q832',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'After removing a blood-and-saliva-coated polyvinyl siloxane crown impression from a patient\'s mouth, what chairside-to-laboratory protocol prevents cross-infection of dental laboratory technicians while preserving dimensional accuracy of the stone cast?',
    opts: [
      'Seal the bloody impression wet inside a zip-top bag immediately so the commercial lab can decide whether to disinfect it tomorrow',
      'Steam-autoclave the elastomeric impression at 132 C for 15 minutes before pouring gypsum stone',
      'Rinse away blood and saliva gently under running water at chairside, disinfect via immersion/spray with an EPA-registered intermediate-level (tuberculocidal) disinfectant validated for that impression material\'s contact time, rinse residual chemical, and clearly label the transport bag/work order with the exact disinfectant applied',
      'Dust dry talcum powder over the saliva layer and ship via courier without biohazard or disinfection documentation'
    ],
    ans: 2,
    expl: 'Prompt chairside rinsing + material-compatible intermediate-level disinfection prevents drying of bloodborne pathogens, stops shipment of infectious items, and documented labeling prevents lab technicians from either handling contaminated impressions bare-handed or soaking an alginate impression a second time and distorting the prosthesis.',
    ev: 'E-26'
  },
  {
    id: 'q833',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Three nursing-home residents whose acrylic partial dentures were polished on the same morning in an in-house dental laboratory develop Gram-negative oral mucosal infections with Acinetobacter and Pseudomonas. Inspection shows the lab lathe pan holds a week-old wet pumice slurry and a single cloth rag wheel used across all incoming repairs and new prostheses. What lab IPC overhaul is required?',
    opts: [
      'Warm the shared pumice pan to 37 C so moisture evaporates faster overnight',
      'Spray the cloth rag wheel with aerosol hairspray between patients to trap bacteria',
      'Add dry plaster powder to the old pumice slurry every Monday and polish without eye shields',
      'Clean and disinfect incoming prostheses BEFORE lab work; dispense fresh unit-dose pumice mixed with a compatible liquid disinfectant (e.g., diluted sodium hypochlorite/iodophor per protocol) for EACH case in a clean/lined pan, use sterilized or single-use rag wheels/burs per patient, and disinfect finished appliances before patient delivery'
    ],
    ans: 3,
    expl: 'Stagnant wet pumice pans and shared cloth rag wheels rapidly become heavily colonized (>10^6 CFU/g) reservoirs of oral, respiratory, and waterborne Gram-negative bacteria and fungi—and aerosolize them into technicians\' eyes; unit-dose disinfectant-mixed pumice and sterile/single-use rag wheels break the chain.',
    ev: 'E-27'
  },
  {
    id: 'q834',
    mod: 'm24',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'Microscopic inspection of "sterilized" diamond dental burs and stainless-steel endodontic files in an outpatient clinic reveals impacted necrotic dentin and dried blood wedged deep between cutting flutes because staff scrubbed them briefly with a toothbrush under the tap. What risk and corrective standard apply?',
    opts: [
      'Retained organic debris shields microbes (and proteins) from steam penetration AND manual hand-scrubbing of tiny sharp burs/files causes high percutaneous injury rates; treat complex/endodontic files labeled single-use as disposable, and clean validated reusable burs held in bur blocks inside an ultrasonic cleaner/washer-disinfector followed by visual inspection, pouching, and autoclaving',
      'Steam at 121 C vaporizes solid calcified dentin debris completely so pre-cleaning is optional',
      'Dipping dirty diamond burs in 95% alcohol before autoclaving dissolves impacted dentin',
      'Endodontic K-files should be wiped on alcohol-soaked foam sponges left on the bracket table across patients'
    ],
    ans: 0,
    expl: 'Micro-fluted dental burs and endodontic files are notoriously difficult to clean completely ("you cannot sterilize what you have not cleaned") and cause frequent needlesticks during hand scrubbing; ultrasonic cleaning in dedicated bur holders—or single-patient disposal for complex files—is essential.',
    ev: 'E-27'
  },
  {
    id: 'q835',
    mod: 'm24',
    tracks: ['all', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient dental clinic operates two tabletop dynamic-air-removal (prevacuum) steam autoclaves. Which complete quality-assurance monitoring schedule satisfies CDC dental sterilization guidelines?',
    opts: [
      'Run one Geobacillus stearothermophilus spore strip every 6 months; internal pouch chemical indicators are optional if the digital screen says "PASS"',
      'Monitor physical gauges/printouts (time, temperature, pressure) on EVERY load, place an external + internal chemical indicator in EVERY package/pouch, run a daily air-removal (Bowie-Dick) test on prevacuum sterilizers, and perform biological indicator (G. stearothermophilus spores + matching un-autoclaved positive control) testing AT LEAST WEEKLY and in every implantable load',
      'Use Bacillus atrophaeus dry-heat strips inside steam autoclaves once a month without a control vial',
      'Check autoclave door gaskets annually and rely solely on autoclave tape stripes turning dark'
    ],
    ans: 1,
    expl: 'Mechanical/physical + internal/external chemical indicators verify cycle conditions per load and pack, daily Bowie-Dick tests detect air leaks/vacuum failure in prevacuum autoclaves, and at-least-weekly Geobacillus stearothermophilus biological spore tests directly prove microbial lethality (with implant loads quarantined until BI negative).',
    ev: 'E-27'
  },
  {
    id: 'q836',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'On Wednesday afternoon, an outpatient dental clinic\'s weekly biological indicator vial from Tabletop Autoclave B turns yellow/turbid (positive Geobacillus stearothermophilus growth), and the matching un-sterilized control vial from the same lot is also positive. Physical printouts show Monday and Tuesday loads terminated 2 minutes early due to a loose door latch. What is the mandatory immediate response?',
    opts: [
      'Leave Autoclave B in clinical service while running another spore test next Wednesday',
      'Wipe the exterior of pouched instruments from Monday and Tuesday with alcohol pads instead of re-autoclaving them',
      'Take Autoclave B out of service immediately, impound and reprocess in a validated backup sterilizer all unused instrument packs processed in Autoclave B since the last negative BI, review mechanical/CI logs and patient exposures with the IPC lead, repair the latch, and obtain consecutive negative BIs (e.g., 3 empty/test cycles per protocol) before clinical release',
      'Discard the incubator because Geobacillus stearothermophilus spores are harmless thermophiles'
    ],
    ans: 2,
    expl: 'A positive steam BI combined with evidence of physical cycle failure indicates probable sterilization failure: immediately quarantine the sterilizer, recall and fully reprocess all retrievable items processed since the last negative BI, repair the defect, and verify repeated negative BIs before returning the unit to service.',
    ev: 'E-27'
  },
  {
    id: 'q837',
    mod: 'm24',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'To fit an entire morning\'s instruments into a single tabletop gravity-displacement autoclave cycle, a dental assistant stacks 18 paper-plastic peel pouches flat on top of one another like pancakes and opens the autoclave door mid-drying cycle to pull out damp pouches for a waiting patient. Which two sterilization failures result?',
    opts: [
      'Dense flat-stacked pouches trap air pockets and block steam penetration during sterilization, while removing wet pouches before complete drying causes capillary "strikethrough" wicking of ambient bacteria right through wet paper packaging—requiring complete re-packaging and re-sterilization',
      'Flat stacking increases steam superheating to 160 C and melts stainless-steel scalers',
      'Opening the door early improves spore kill through rapid barometric decompression',
      'Damp peel pouches remain sterile provided they finish drying on a sunny operatory windowsill'
    ],
    ans: 0,
    expl: 'Paper-plastic peel pouches must be placed on edge in spaced racks (paper facing plastic for steam passage and visual inspection) without overloading, and any wet, torn, or punctured pouch exiting an autoclave is considered non-sterile ("wet pack") and must be re-cleaned/re-pouched and fully re-sterilized.',
    ev: 'E-27'
  },
  {
    id: 'q838',
    mod: 'm24',
    tracks: ['all', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'During the clinic\'s lunch rush, a dental assistant wearing thin single-use patient-exam nitrile gloves reaches into the dirty decontamination sink to sort loose double-ended periodontal scalers and explorers, sustaining a bloody percutaneous puncture wound. Which PPE and workflow engineering controls prevent decontamination sharps injuries?',
    opts: [
      'Wear two pairs of thin latex exam gloves and sort loose instruments faster underwater',
      'Soak dirty instruments in opaque milky detergent bins so assistants locate sharps by touch',
      'Have patients rinse their own used scalers in the operatory cuspidor before dismissal',
      'Transport and clean sharp dental instruments secured inside rigid perforated hinged instrument cassettes (eliminating loose hand-sorting) AND mandate heavy-duty puncture- and chemical-resistant utility gloves, fluid-resistant gown, mask, and eye/face protection in the dirty decontamination zone'
    ],
    ans: 3,
    expl: 'Thin patient-care exam gloves offer minimal puncture resistance during instrument processing; CDC dental guidelines mandate heavy-duty puncture-resistant utility gloves (plus splash PPE) for decontamination tasks and strongly endorse perforated cassettes + ultrasonic/automated washers to eliminate manual handling of sharp tips.',
    ev: 'E-16'
  },
  {
    id: 'q839',
    mod: 'm24',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'A cosmetic dental practice introduces a handheld intraoral 3D optical CAD/CAM scanner wand with a removable mirror tip that contacts the patient\'s tongue, gingiva, and prepared teeth. How must the removable scanner mirror tip and the non-submersible electronic wand body be reprocessed between patients?',
    opts: [
      'Wipe both the intraoral mirror tip and wand body quickly with a dry microfiber lens cloth',
      'Detach and steam-autoclave (or high-level disinfect strictly per validated manufacturer IFU—up to the maximum rated cycle count) the reusable intraoral mirror sleeve/tip because it is Semicritical, while protecting and cleaning/disinfecting the non-immersible electronic wand body and cable with IFU-compatible intermediate wipes/barriers',
      'Submerge the entire electronic scanner wand and power brick in 0.55% ortho-phthalaldehyde for 12 minutes',
      'Leave the same mirror sleeve attached all day if covered with transparent cellophane tape'
    ],
    ans: 1,
    expl: 'Intraoral optical scanner tips and composite curing-light guide tips contact mucous membranes and saliva (Semicritical); detachable autoclavable mirror sleeves must be steam-sterilized per IFU (tracking maximum autoclave cycle limits so cracked mirrors do not trap blood), while electronic handles receive barrier + compatible surface disinfection.',
    ev: 'E-26'
  },
  {
    id: 'q840',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In a high-volume adolescent orthodontic practice, an audit reveals distal-end wire cutters and Mathieu ligating pliers are dipped in a glass jar of 70% isopropyl alcohol for 60 seconds at chairside between patients "to keep hinges from rusting," while assistants pull colored elastomeric O-rings off shared multi-patient canes with saliva-wet gloved fingers. What corrective actions are mandatory?',
    opts: [
      'Switch the chairside jar from 70% alcohol to 3% hydrogen peroxide and keep shared O-ring canes on the bracket table',
      'Orthodontic pliers are Noncritical because brackets sit on tooth enamel above the gumline',
      'Eliminate cold-alcohol dipping immediately; clean, dry/lubricate hinges per IFU, and heat-sterilize ALL reusable orthodontic pliers and wire cutters between every patient, AND pre-dispense unit-dose elastomeric ligatures per patient using clean transfer forceps before donning intraoral gloves',
      'Flame orthodontic plier tips over an alcohol lamp for 3 seconds between adolescents'
    ],
    ans: 2,
    expl: 'Orthodontic pliers routinely contact oral mucosa, saliva, and gingival bleeding (documented in orthodontic HBV clusters); alcohol jars never sterilize hinged instruments and rust is prevented via corrosion-resistant alloys, distilled-water autoclaves, dry-heat/rapid-transfer cycles, and IFU hinge lubricants—while bulk O-ring canes must never be touched with contaminated gloves.',
    ev: 'E-42'
  },
  {
    id: 'q841',
    mod: 'm24',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'Midway through packing gingival retraction cord around a bleeding crown preparation, the dentist realizes an extra 3 cm of cord and two more cotton rolls are needed. What aseptic retrieval rule prevents contaminating chairside supply drawers and multi-use dispenser bottles?',
    opts: [
      'Reach directly into the operatory drawer and pull cord out of the dispenser bottle using the blood-tinged gloves already in use',
      'Pre-dispense anticipated unit doses onto the clean tray before starting; if unexpected supplies are needed mid-procedure, either have a clean-handed assistant dispense them OR remove contaminated gloves, perform hand hygiene, retrieve items with clean hands/sterile transfer forceps, and don fresh gloves',
      'Wipe gloved fingertips on the patient\'s paper bib before opening the supply cabinet',
      'Autoclave the entire plastic cabinet drawer at the end of each month'
    ],
    ans: 1,
    expl: 'Touching bulk cotton-roll bins, composite syringes, bonding bottles, or retraction-cord cutters with saliva- or blood-contaminated gloves turns supply drawers into multi-patient fomites; strict unit-dose tray setup and clean overglove/transfer-forceps or degowning + hand hygiene prevent stock contamination.',
    ev: 'E-42'
  },
  {
    id: 'q842',
    mod: 'm24',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A dental clinic implements a 60-second preprocedural patient mouthrinse with 0.12% chlorhexidine gluconate before every ultrasonic hygiene appointment. How does CDC characterize both the proven utility and clinical limitations of preprocedural antimicrobial mouthrinses?',
    opts: [
      'Preprocedural mouthrinses transiently reduce viable microbial counts in dental aerosols and spatter, which may decrease environmental/operator contamination—but direct clinical evidence that they prevent HAI/bacteremia is inconclusive, and they NEVER replace PPE, HVE, rubber dams, or waterline/instrument controls',
      'A 60-second chlorhexidine rinse renders saliva completely sterile for 4 hours so hygienists can omit eye shields',
      'Preprocedural mouthrinses eliminate the need for antibiotic infective-endocarditis prophylaxis in prosthetic heart valve patients',
      'Chlorhexidine mouthrinse disinfects the internal dental unit waterline by retrograde diffusion'
    ],
    ans: 0,
    expl: 'CDC notes preprocedural antimicrobial rinses (chlorhexidine, essential oils, cetylpyridinium chloride, povidone-iodine) significantly lower CFU counts in generated dental aerosols/spatter, serving strictly as an optional adjunct—never a substitute—for HVE, rubber dam, PPE, and sterilization.',
    ev: 'E-42'
  },
  {
    id: 'q843',
    mod: 'm24',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A public-health dental team launches a portable school-based sealant and caries-arrest program inside an elementary school gymnasium lacking a dedicated dirty-utility room or autoclave. How must reusable instruments and portable dental unit waterlines be managed safely in the field?',
    opts: [
      'Wipe explorers and mouth mirrors with alcohol pads on folding tables between schoolchildren so fewer sets need transporting',
      'Boil used dental mirrors in the school cafeteria soup kettle during lunch break',
      'Bring enough pre-sterilized pouched/cassette instrument sets (or single-use sterile mirrors/explorers) for 100% of students, place used contaminated instruments immediately into a rigid, leakproof, puncture-resistant covered biohazard container sprayed/moistened to prevent drying for secure transport back to central sterilization, and treat/monitor portable self-contained DUWLs to <=500 CFU/mL',
      'Fill portable dental water tanks from the school janitor\'s mop-sink hose without chemical waterline treatment'
    ],
    ans: 2,
    expl: 'Portable and school-based dental programs are held to the exact same CDC sterilization and waterline standards as fixed clinics: 100% heat-sterilized (or sterile single-use) instruments per child, sealed puncture-resistant biohazard transport of soiled sets to a central CSSD, and monitored <=500 CFU/mL portable waterlines.',
    ev: 'E-42'
  },
  /* ============================== MODULE m25 (q844–q886) ============================== */
  {
    id: 'q844',
    mod: 'm25',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Fourteen outpatients seen in the same glaucoma clinic over 10 days develop acute unilateral-to-bilateral follicular conjunctivitis, preauricular lymphadenopathy, painful subepithelial corneal infiltrates, and positive PCR for Adenovirus serotype 8. Technicians had been wiping reusable Goldmann applanation tonometer prisms for 10 seconds with 70% isopropyl alcohol pads between patients. Why did this protocol fail?',
    opts: [
      'Adenovirus serotype 8 is an enveloped RNA virus that mutates alcohol-dehydrogenase efflux pumps',
      '70% isopropyl alcohol wipes act too slowly and unreliably against hardy non-enveloped human adenoviruses (especially EKC serotypes 8, 19, and 37) on tonometer tips—AND repeated alcohol contact crazes, swells, and cracks acrylic polymethylmethacrylate (PMMA) prism surfaces',
      'Isopropyl alcohol pads work against adenovirus only when chilled to 4 C inside a vaccine refrigerator',
      'Goldmann tonometer prisms are Spaulding Noncritical items that never contact ocular mucous membranes'
    ],
    ans: 1,
    expl: 'CDC and the American Academy of Ophthalmology warn that 70% isopropyl alcohol wipes (and 3% hydrogen peroxide wipes) fail to reliably inactivate non-enveloped EKC adenoviruses on reusable applanation tonometer prisms and structurally degrade PMMA plastic.',
    ev: 'E-59'
  },
  {
    id: 'q845',
    mod: 'm25',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Which chairside disinfection sequence is verified by CDC and AAO to reliably inactivate Epidemic Keratoconjunctivitis (Adenovirus 8/19/37), HSV, and HIV on reusable Goldmann applanation tonometer prisms without harming the next patient\'s cornea?',
    opts: [
      'Dip the prism tip in 70% ethanol for 5 seconds and place it wet onto the anesthetized cornea',
      'Steam-autoclave the acrylic PMMA tonometer prism at 134 C for 18 minutes between patients',
      'Soak the entire tonometer housing in 2.4% alkaline glutaraldehyde at the slit lamp without ventilation',
      'Wipe the prism tip clean immediately after use, immerse the tip for 5 to 10 minutes in freshly prepared 5,000 ppm (0.5%, 1:10 household bleach) sodium hypochlorite, rinse thoroughly with sterile/clean water per IFU, and dry completely before use'
    ],
    ans: 3,
    expl: 'A 5–10 minute soak in freshly prepared (changed at least every 24 hours) 5,000 ppm sodium hypochlorite destroys non-enveloped adenoviruses on reusable PMMA tonometer tips, and copious water rinsing plus drying removes every trace of caustic bleach prior to corneal contact.',
    ev: 'E-59'
  },
  {
    id: 'q846',
    mod: 'm25',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'Three minutes after undergoing routine Goldmann applanation tonometry, a 54-year-old patient experiences sudden tearing, blepharospasm, and severe burning eye pain; fluorescein staining reveals a crisp circular 3.06 mm central corneal epithelial defect matching the exact footprint of the tonometer tip. What preventable procedural error occurred?',
    opts: [
      'Residual un-rinsed 5,000 ppm sodium hypochlorite (or un-evaporated 70% alcohol/3% hydrogen peroxide trapped in prism microfissures) was transferred directly onto the corneal epithelium because the technician skipped thorough water rinsing and drying',
      'Topical 0.5% proparacaine anesthetic spontaneously crystallized at normal corneal temperature',
      'Acute bacterial endophthalmitis eroded Bowman\'s layer within 180 seconds of inoculation',
      'Fluorescein paper strips released concentrated hydrofluoric acid into the tear film'
    ],
    ans: 0,
    expl: 'Sodium hypochlorite (5,000 ppm), 3% hydrogen peroxide, and 70% alcohol are severely cytotoxic to corneal epithelium; transferring a tonometer tip without copious water rinsing and complete drying produces an immediate circular chemical keratitis ("tonometer burn").',
    ev: 'E-59'
  },
  {
    id: 'q847',
    mod: 'm25',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a monthly ophthalmology safety round, the IPC nurse examines reusable PMMA tonometer prisms under slit-lamp magnification and sees fine peripheral craze lines, edge chips, and clouding on two prisms soaked >30 minutes per cycle in over-concentrated bleach. Why must damaged prisms be discarded immediately?',
    opts: [
      'Crazed prisms over-read intraocular pressure by exactly 25 mmHg in myopic eyes',
      'Clouded PMMA prisms emit ultraviolet-B radiation when illuminated by the cobalt-blue slit-lamp filter',
      'Microscopic cracks and crazed PMMA surfaces shield infectious virions from disinfectant contact AND wick residual bleach/germicide inside fissures that later leach onto patients\' corneas despite surface rinsing',
      'Damaged prisms can be resurfaced safely at the nurses\' station using fine emery sandpaper'
    ],
    ans: 2,
    expl: 'Manufacturer IFUs limit bleach soak duration (5–10 minutes) and lifetime disinfection cycles because crazed, cracked, or chipped acrylic prisms harbor sheltered adenoviruses and trap caustic disinfectant inside microfractures, requiring immediate retirement.',
    ev: 'E-59'
  },
  {
    id: 'q848',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient checks in at a busy ambulatory eye center with 2 days of watery discharge, gritty foreign-body sensation, lid edema, and diffuse conjunctival injection ("acute red eye"). Which end-to-end clinic bundle prevents a multi-week Epidemic Keratoconjunctivitis outbreak?',
    opts: [
      'Seat the patient in the main waiting area, measure visual acuity with shared handheld plastic occluders, and rely on 60% ethanol gel alone after touching infectious tears',
      'Instill topical dexamethasone drops from the room\'s shared multi-dose stock bottle to calm redness',
      'Place the patient in a negative-pressure AIIR while clinicians wear PAPR hoods without gloves',
      'Escort immediately into a dedicated "red-eye" exam room, wear gloves for all eye/tear contact followed by meticulous hand hygiene, use single-use disposable tonometer tips and single-patient eye-drop vials/fluorescein strips, and disinfect the slit-lamp chin/forehead rests, joystick, chair arms, and doorknobs with an EPA-registered adenovirus-active virucide upon exit'
    ],
    ans: 3,
    expl: 'Adenoviral EKC spreads explosively via tear-contaminated fingers, multi-dose dropper tips, tonometer prisms, and slit-lamp surfaces where desiccated virus survives for weeks; dedicated fast-track isolation, disposable tonometry/drops, gloves + handwashing/virucidal handrub, and adenovirus-potent surface disinfection stop clinic amplification.',
    ev: 'E-59'
  },
  {
    id: 'q849',
    mod: 'm25',
    tracks: ['clinical', 'cssd'],
    bank: 'extended',
    q: 'An ophthalmology clinic uses reusable glass diagnostic gonioscopy and laser capsulotomy contact lenses coated with delicate anti-reflective optical films that touch the anesthetized cornea directly. How should staff select the disinfection method?',
    opts: [
      'Boil all coated glass laser lenses in tap water for 15 minutes between patients',
      'Classify corneal-contact diagnostic lenses as Spaulding Semicritical and follow the exact lens manufacturer\'s validated IFU (e.g., cleaning mild detergent + specified concentration/contact-time dilute sodium hypochlorite, glutaraldehyde, or OPA soak + thorough sterile/clean water rinse and soft-cloth dry) so virucidal efficacy is achieved without delaminating optical coatings',
      'Wipe coated contact lenses on the ophthalmologist\'s necktie between laser procedures',
      'Store damp gonioscopy lenses inside closed leather cases lined with wet cotton balls'
    ],
    ans: 1,
    expl: 'Corneal-contact diagnostic and laser lenses are Semicritical mucosal devices; staff must cross-check each lens manufacturer\'s validated IFU for compatible high-level/adenovirus-active disinfectants, exact soak duration, and thorough water rinsing before storing dry in a clean case.',
    ev: 'E-59'
  },
  {
    id: 'q850',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Eighteen hours after uneventful phacoemulsification cataract surgery on 5 consecutive morning patients, 4 patients return with blurred vision, dramatic diffuse limbus-to-limbus corneal edema, anterior chamber fibrin with a small sterile hypopyon, fixed dilated irregular pupils, minimal ocular pain, and completely clear posterior vitreous on B-scan ultrasound. What syndrome do these findings classically represent?',
    opts: [
      'Delayed-onset Cutibacterium acnes infectious posterior endophthalmitis',
      'Acute angle-closure glaucoma secondary to systemic atropine premedication',
      'Toxic Anterior Segment Syndrome (TASS)—an acute, sterile non-infectious inflammatory injury to anterior-segment tissues triggered by non-viable toxins, chemical residues, or endotoxin introduced intraoperatively',
      'Sympathetic ophthalmia mediated by T-lymphocyte sensitization against uveal melanin'
    ],
    ans: 2,
    expl: 'TASS characteristically manifests within 12–48 hours post-cataract surgery with diffuse limbus-to-limbus corneal endothelial edema, anterior-segment-confined inflammation (fibrin/sterile hypopyon, iris damage, trabecular meshwork high IOP), absent posterior vitritis, and negative microbial cultures.',
    ev: 'E-59'
  },
  {
    id: 'q851',
    mod: 'm25',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A central sterile supervisor insists that an ultrasonic cleaner colonized with Pseudomonas aeruginosa and Stenotrophomonas maltophilia could NOT have caused a cataract surgery TASS cluster because every phacoemulsification handpiece subsequently passed a validated 134 C prevacuum steam autoclave cycle with negative spore biological indicators. What critical biophysical fact refutes this argument?',
    opts: [
      'Although 134 C steam kills 100% of viable Gram-negative bacteria, their cell-wall lipopolysaccharide (ENDOTOXIN) is extreme heat-stable (requiring >=250 C dry heat depyrogenation to destroy), survives standard steam autoclaving intact inside cannulas, and causes catastrophic sterile corneal endothelial destruction (TASS) upon anterior chamber irrigation',
      'Pseudomonas aeruginosa forms heat-resistant bacterial endospores that survive 134 C saturated steam',
      'Steam autoclaving converts Pseudomonas DNA into infectious naked bacteriophages',
      'Negative Geobacillus biological indicators prove pyrogen and detergent removal in every load'
    ],
    ans: 0,
    expl: 'Standard steam sterilization (121–134 C) kills live bacteria and spores but does NOT destroy heat-stable Gram-negative lipopolysaccharide (endotoxin) or heat-stable subtilisin enzymes/chemical residues—explaining why contaminated ultrasonic water causes sterile TASS despite a "passed" autoclave cycle.',
    ev: 'E-59'
  },
  {
    id: 'q852',
    mod: 'm25',
    tracks: ['all', 'clinical', 'cssd'],
    bank: 'extended',
    q: 'At the end of each cataract procedure, busy scrub nurses place used phacoemulsification handpieces and narrow-gauge irrigation/aspiration (I&A) tips dry onto an open Mayo tray for 90 minutes until batches are wheeled to decontamination. Why does ASCRS/AAO/ASORN TASS guidance strictly prohibit this delay?',
    opts: [
      'Ambient operating room air oxidizes titanium phaco tips within 15 minutes',
      'Used cataract cannulas should be soaked in 0.9% saline at point of use to encourage crystalline salt crusts',
      'Dry transport causes reusable silicone sleeves to shrink by 50% before washing',
      'Ophthalmic viscosurgical devices (OVD / viscoelastic) and balanced salt solution (BSS) rapidly dry and crystallize inside microscopic handpiece channels, forming tenacious plugs that trap debris/detergent and bake onto lumens during autoclaving—requiring immediate point-of-use OR flushing with generous sterile distilled/deionized water right after use'
    ],
    ans: 3,
    expl: 'Dried viscoelastic (OVD) inside sub-millimeter phaco/I&A lumens becomes nearly impossible to remove later and denatures during steam sterilization into toxic anterior-chamber debris; immediate point-of-use flushing with sterile distilled/deionized water (never saline, which deposits salt crystals!) or using single-use cannulas is mandatory.',
    ev: 'E-59'
  },
  {
    id: 'q853',
    mod: 'm25',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do joint ASCRS, AAO, and ASORN ophthalmic reprocessing guidelines warn against routinely soaking intraocular surgical instruments and cannulas in proteolytic enzymatic detergents unless explicitly required by the specific instrument\'s manufacturer IFU?',
    opts: [
      'Enzymatic detergents selectively dissolve diamond keratome blades during 5-minute immersion',
      'Microscopic traces of subtilisin/protease enzymes trapped inside ultra-narrow intraocular lumens resist rinsing, survive steam sterilization temperatures, and directly lyse non-regenerating human corneal endothelial cells to trigger severe TASS',
      'Enzymatic cleaners lower ultrasonic cavitation frequency below 10 kHz',
      'Proteolytic enzymes convert stainless-steel forceps into magnetic iron oxide'
    ],
    ans: 1,
    expl: 'Minute quantities of retained enzymatic detergent (especially exotoxins/subtilisins) injected into the small volume (~0.25 mL) of the anterior chamber provoke devastating sterile corneal edema (TASS); avoid enzymatic cleaners on intraocular instruments unless mandated by IFU (and if mandated, measure exact dilution and flush copiously with sterile distilled/deionized water).',
    ev: 'E-59'
  },
  {
    id: 'q854',
    mod: 'm25',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ambulatory surgery center expansion, a consultant proposes washing delicate cataract microsurgical instruments inside the same multi-rack ultrasonic bath and automated washer-disinfector used for orthopedic arthroscopy shavers and colorectal surgical trays. How must the IPC lead respond?',
    opts: [
      'Approve shared ultrasonic baths provided ophthalmic trays run first on Monday mornings',
      'Approve shared washers if extra alkaline detergent and lubricating instrument milk are injected into the final cycle',
      'Prohibit mixing: intraocular instruments MUST be processed in dedicated ophthalmic-only cleaning basins and dedicated ophthalmic ultrasonic cleaners (never shared with general/orthopedic/GI bioburden, lipids, or instrument milk), emptied, cleaned, wiped with 70% alcohol, rinsed, and dried at least daily',
      'Wash cataract instruments by hand in the staff locker-room sink using antibacterial hand soap'
    ],
    ans: 2,
    expl: 'Cross-processing intraocular microsurgical instruments in general surgical washers/ultrasonics coats fine lumens with blood, bone lipids, surgical "instrument milk" lubricants, enzymatic cleaners, and Gram-negative endotoxin—classic causes of facility-wide TASS outbreaks.',
    ev: 'E-59'
  },
  {
    id: 'q855',
    mod: 'm25',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'After cleaning reusable phacoemulsification and I&A handpieces per manufacturer IFU, what water quality is mandated for the FINAL lumen flush before filtered compressed-air drying and steam sterilization?',
    opts: [
      'Hot municipal tap water drawn directly from the CSSD sink aerator',
      'Sterile 0.9% sodium chloride intravenous irrigation solution',
      'Water scooped from the ultrasonic cleaner basin at the end of the shift',
      'Sterile distilled or sterile deionized water flushed generously through every lumen and discarded after single use (never recycled)'
    ],
    ans: 3,
    expl: 'Municipal tap water deposits hardness ions (Ca2+, Mg2+, silicates), heavy metals, chlorine, and Gram-negative endotoxin inside lumens, while 0.9% saline leaves toxic salt crystals upon drying; final rinses of intraocular lumens require single-pass sterile distilled or sterile deionized water followed by filtered air drying.',
    ev: 'E-59'
  },
  {
    id: 'q856',
    mod: 'm25',
    tracks: ['cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An ophthalmic surgery center investigates a refractory cluster of 9 TASS cases despite switching to 100% single-use cannulas, zero enzymatic detergents, and sterile distilled water rinses. Facility engineers reveal they recently increased anti-corrosion boiler additives (morpholine and cyclohexylamine) in the central building steam plant feeding the hospital autoclaves. How did boiler treatment cause TASS?',
    opts: [
      'Volatile boiler amines and carryover chemical impurities travel in central plant steam, condense onto intraocular instrument surfaces inside pouches/trays during sterilization, and dissolve into the anterior chamber during surgery—prevented by dedicated clean-steam generators fed by RO/DI water for ophthalmic sterilizers',
      'Morpholine neutralizes topical 5% povidone-iodine on the patient\'s eyelids in the holding bay',
      'Boiler chemicals cause intraocular acrylic lenses to expand to twice their dioptric power',
      'Cyclohexylamine selectively promotes fungal Aspergillus growth inside sealed Tyvek pouches'
    ],
    ans: 0,
    expl: 'Central plant steam treated with volatile corrosion-inhibiting amines (hydrazine, morpholine, cyclohexylamine) or contaminated with rusty condensate deposits toxic chemical films onto cataract instruments; tabletop autoclaves using pure distilled water reservoirs or dedicated clean-steam generators eliminate steam-borne TASS.',
    ev: 'E-59'
  },
  {
    id: 'q857',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During cataract surgery, the circulating nurse hands the scrub nurse a multi-dose bottle of topical epinephrine containing 0.01% benzalkonium chloride (BAK) preservative and sodium bisulfite stabilizer to inject into the balanced salt solution irrigation bottle for pupil dilation. What immediate danger does this pose?',
    opts: [
      'Benzalkonium chloride protects corneal endothelial cells against phacoemulsification ultrasound heat',
      'Antimicrobial preservatives (benzalkonium chloride, thimerosal, chlorobutanol) and high-concentration stabilizers tolerated on the external ocular surface are acutely toxic to intraocular endothelium—every medication or solution injected into the eye MUST be strictly preservative-free and formulated/verified for intraocular use',
      'Sodium bisulfite precipitates polymethylmethacrylate haptics into blue crystals after 6 months',
      'Preserved epinephrine causes systemic malignant hyperthermia within 60 seconds'
    ],
    ans: 1,
    expl: 'Injecting solutions containing benzalkonium chloride (BAK) or wrong-pH/wrong-osmolality/compounded dilution errors into the anterior chamber destroys corneal endothelium instantaneously, representing one of the most common non-CSSD causes of TASS.',
    ev: 'E-59'
  },
  {
    id: 'q858',
    mod: 'm25',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A 72-year-old cataract patient presents on postoperative day 5 with worsening deep throbbing eye pain, lid swelling, conjunctival chemosis, 3+ anterior chamber cell/hypopyon, loss of red reflex, and dense posterior vitritis on B-scan ultrasound. How does management and IPC framing differ from TASS?',
    opts: [
      'Reassure the patient that sterile TASS peaks on day 5 and prescribe artificial tears only',
      'Place the patient in negative-pressure Airborne Isolation for 14 days',
      'Flush the patient\'s tear ducts with 5,000 ppm sodium hypochlorite in the exam chair',
      'Delayed presentation (days 3–7), severe pain, lid edema, and dense posterior VITRITIS point strongly to acute infectious bacterial endophthalmitis rather than sterile TASS—requiring emergent vitreous/aqueous tap for Gram stain/culture, immediate intravitreal broad-spectrum antibiotics (+/- pars plana vitrectomy), and aseptic/sterilization breach review'
    ],
    ans: 3,
    expl: 'Unlike early (12–48 h) anterior-confined sterile TASS treated with topical steroids, acute infectious endophthalmitis typically presents days 3–7 with escalating pain, lid swelling, and hallmark posterior vitritis—constituting an ophthalmic infection emergency requiring immediate vitreous tap + intravitreal antimicrobials.',
    ev: 'E-59'
  },
  {
    id: 'q859',
    mod: 'm25',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'During routine outpatient dilated fundus exams, a technician instills tropicamide from a preserved multi-dose dropper bottle. As the patient blinks suddenly, the dropper tip brushes against the patient\'s lower eyelashes and tear meniscus. What action is mandatory?',
    opts: [
      'Wipe the plastic dropper nozzle with a 70% isopropyl alcohol pad and return it to the exam tray',
      'Squeeze two drops out onto a tissue to "flush the tip" before using it on the next patient',
      'Discard the multi-dose eye-drop bottle immediately upon any contact with lashes, eyelids, conjunctiva, tears, or fingers—and strictly enforce single-patient-only drops for surgical/post-op or infectious conjunctivitis patients',
      'Recap the bottle tightly because benzalkonium chloride sterilizes Pseudomonas biofilms instantaneously'
    ],
    ans: 2,
    expl: 'Once a multi-dose ophthalmic dropper tip touches lashes, lid margins, or tears, capillary reflux draws Staphylococcus, Pseudomonas, or Adenovirus inside the nozzle despite preservatives; any touched multi-dose eye bottle must be discarded immediately.',
    ev: 'E-08'
  },
  {
    id: 'q860',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In an outpatient retina clinic performing 40 intravitreal anti-VEGF injections daily, a clinician proposes omitting pre-injection 5% ophthalmic povidone-iodine in patients reporting mild subjective burning and substituting 3 days of post-injection topical moxifloxacin drops instead. What does ophthalmic infection-prevention evidence demonstrate?',
    opts: [
      'Applying 5% ophthalmic povidone-iodine directly onto the conjunctival surface and fornices (with adequate contact time plus a sterile eyelid speculum) is the single proven, non-negotiable antisepsis measure preventing post-injection endophthalmitis; routine topical antibiotic drops fail to lower endophthalmitis rates and select for multidrug-resistant ocular flora (note: true IgE anaphylaxis to iodine is vanishingly rare vs simple irritation, with aqueous chlorhexidine reserved only for documented severe allergy)',
      'Post-injection fluoroquinolone drops reduce endophthalmitis by 95% and fully replace povidone-iodine',
      '70% isopropyl alcohol surgical skin prep should be poured directly onto the cornea before injection',
      'Eyelid lashes only contaminate needles if patients wear waterproof mascara'
    ],
    ans: 0,
    expl: 'Large clinical cohorts and AAO guidelines prove ocular-surface 5% povidone-iodine + sterile lid speculum avoidance of lashes is the cornerstone of intravitreal antisepsis, whereas peri-injection topical antibiotics neither prevent endophthalmitis nor protect against resistant Staphylococcus epidermidis.',
    ev: 'E-59'
  },
  {
    id: 'q861',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Microbiological surveillance reveals that endophthalmitis following office intravitreal injections yields oral viridans group streptococci (Streptococcus mitis/oralis) three times more frequently than post-cataract OR endophthalmitis. Which specific chairside behavior eliminates this oral-droplet pathway?',
    opts: [
      'Having the patient rinse with tap water 30 minutes before entering the retina clinic',
      'Turning up background room air conditioning to 26 C during injections',
      'Requiring surgical masks on the injecting physician and chairside assistant AND enforcing a strict "no-talking / no-coughing" silence rule for staff and patient (or draping/masking the patient\'s mouth/nose securely without directing breath upward toward the eye) from uncapping/prep through injection completion',
      'Soaking the outside of the anti-VEGF glass vial in household ammonia'
    ],
    ans: 2,
    expl: 'Speaking or coughing unmasked within 30–50 cm of an open sterile syringe needle or povidone-prepped sclera sprays oral Streptococcus mitis droplets onto the ocular surface, causing fulminant vision-destroying streptococcal endophthalmitis; surgical masks + strict silence prevent droplet dispersal.',
    ev: 'E-59'
  },
  {
    id: 'q862',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To lower medication costs for macular degeneration patients, an ophthalmology clinic nurse punctures a single-dose 4 mL preservative-free intravenous vial of bevacizumab (Avastin) on the clinic workroom counter every Monday morning, draws 25 tuberculin syringes, and stores them in the clinic refrigerator all week. Why has CDC repeatedly cited this exact practice in blinding multi-patient outbreaks?',
    opts: [
      'Tuberculin syringes leach orange dye into vascular endothelial growth factor antibodies',
      'Single-dose preservative-free vials lack antimicrobial inhibitors; aliquoting/repackaging multiple syringes for multiple patients outside a validated USP <797> ISO Class 5 sterile compounding pharmacy facility introduces trace oral/environmental Streptococcus or Pseudomonas that multiply into blinding endophthalmitis doses',
      'Bevacizumab stays sterile for 30 days on an open counter if the rubber septum is wiped once with dry gauze',
      'Refrigeration at 4 C kills all Gram-negative rods inside plastic syringes within 12 hours'
    ],
    ans: 1,
    expl: 'Multi-state outbreaks of devastating post-bevacizumab bacterial and fungal endophthalmitis traced directly to splitting single-dose vials outside USP <797> cleanroom engineering controls; single-dose vials may never be shared across patients at clinic counters, and repackaged ophthalmic aliquots must come strictly from compliant ISO Class 5 compounding pharmacies.',
    ev: 'E-08'
  },
  {
    id: 'q863',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under USP <797> sterile non-hazardous compounding standards, what airflow classification and room-pressure cascade protect intravenous and intrathecal medications from ambient microbial contamination?',
    opts: [
      'An ISO Class 8 open workbench inside a negative-pressure (-5 Pa) room exhausting hallway air across the hood',
      'An unventilated closet equipped with ceiling ultraviolet germicidal lamps and sticky floor mats only',
      'A biological safety cabinet placed directly next to a deep-basin handwashing sink inside the inpatient medication room',
      'A certified ISO Class 5 unidirectional HEPA Primary Engineering Control (<=3,520 particles >=0.5 um/m3) located inside a POSITIVE-pressure ISO Class 7 buffer room (>=30 ACH), accessed through a positive-pressure ISO Class 7/8 anteroom maintaining >= +5.0 Pa (>=0.02 in. w.g.) clean-to-dirty cascade'
    ],
    ans: 3,
    expl: 'For non-hazardous sterile compounding, USP <797> surrounds the ultra-clean ISO Class 5 Primary Engineering Control (LAFW/isolator) with a positive-pressure ISO Class 7 buffer cleanroom and anteroom cascade (>= +5.0 Pa / 0.02 in. w.g.) so outward airflow blocks corridor dust and microbes from entering.',
    ev: 'E-70'
  },
  {
    id: 'q864',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Inside a horizontal unidirectional ISO Class 5 Laminar Airflow Workbench (LAFW), a pharmacy technician places a tall 2-liter sterile water bag directly against the rear HEPA filter screen and manipulates open syringe tips and vial stoppers right behind ("downstream" of) that large bag and only 3 cm inside the front edge of the hood. Which fundamental aseptic engineering rule is violated?',
    opts: [
      'Placing bulky objects or hands between the HEPA filter face and critical sites blocks unobstructed unidirectional "First Air" and creates turbulent eddies that pull contaminated skin/sleeve particles onto open needles—while working <15 cm (6 inches) from the front opening exposes critical sites to room air intrusion',
      'Large IV bags cool HEPA air by 2 C and slow molecular diffusion',
      'Horizontal hoods pull air downward through floor grilles so objects behind bags stay cleanest',
      'Vial stoppers should touch the rear HEPA filter mesh directly during needle insertion'
    ],
    ans: 0,
    expl: 'Protecting "First Air"—uninterrupted, particle-free air exiting the HEPA filter and sweeping directly across sterile syringe tips, needles, and 70%-sIPA-wiped vial septa—at least 15 cm inside the work zone without upstream hand/object shadows is the foundational technique of ISO Class 5 compounding.',
    ev: 'E-70'
  },
  {
    id: 'q865',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An auditor observes a pharmacist entering a USP <797> anteroom wearing gel fingernail polish and a wristwatch, performing a quick handwash first, and then pulling dirty-side shoe covers on over street shoes with freshly washed bare hands right before putting on sterile gloves. Identify the regulatory and contamination breaches.',
    opts: [
      'Wristwatches are permitted under cleanroom sleeves if wiped with 70% alcohol',
      'Shoe covers should be put on inside the ISO Class 5 laminar airflow hood to keep soles sterile',
      'Non-sterile boxed vinyl exam gloves are preferred over sterile gloves inside ISO Class 5 hoods',
      'All hand/wrist jewelry, cosmetics, and artificial nails/gel polish are strictly prohibited in sterile compounding; head/hair/beard covers, face mask, and shoe covers MUST be donned in proper dirty-to-clean sequence across the anteroom line of demarcation BEFORE performing surgical hand hygiene, donning the cleanroom gown, and applying sterile powder-free gloves'
    ],
    ans: 3,
    expl: 'Gel/artificial nails and wrist jewelry harbor high Gram-negative/fungal bioburden, and touching dirty street shoes AFTER hand hygiene immediately re-contaminates hands right before gowning and gloving; USP <797> enforces strict dirty-side head/mask/shoe-cover donning prior to hand antisepsis, clean-side gowning, and sterile gloving.',
    ev: 'E-70'
  },
  {
    id: 'q866',
    mod: 'm25',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'To save supply budget in the sterile IV compounding suite, a buyer substitutes bulk industrial 70% isopropyl alcohol (decanted into refillable spray bottles) in place of gamma-irradiated STERILE 70% isopropyl alcohol (sIPA) for wiping compounders\' sterile gloves and vial rubber septa inside the ISO Class 5 PEC. What lethal outbreak pathogen passes straight through non-sterile alcohol?',
    opts: [
      'Enveloped Influenza A virus',
      'Neisseria meningitidis serogroup B',
      'Viable bacterial endospores—most notoriously Bacillus cereus and Clostridium species—which survive indefinitely inside non-sterile 70% alcohol and get wiped directly onto sterile vial stoppers and IV syringes, causing fatal neonatal and ICU Bacillus bloodstream outbreaks',
      'Treponema pallidum spirochetes'
    ],
    ans: 2,
    expl: 'Alcohols (70% IPA and ethanol) have ZERO sporicidal activity; non-sterile bulk alcohol frequently contains viable Bacillus cereus spores from raw manufacturing/storage, which is why USP <797> strictly mandates STERILE 70% isopropyl alcohol (sIPA) for all glove and critical-site disinfection inside ISO Class 5 PECs.',
    ev: 'E-08'
  },
  {
    id: 'q867',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before a newly hired pharmacy technician is authorized to compound parenteral admixtures independently—and periodically thereafter under USP <797>—which two hands-on microbiological competency tests must they pass?',
    opts: [
      'Written multiple-choice pharmacology quiz and color-vision Ishihara chart only',
      'Gloved fingertip and thumb sampling (achieving 0 CFU immediately post-garbing and meeting the <=3 CFU pass threshold [action level >3 CFU] post-compounding across both hands) PLUS an aseptic media-fill test using sterile soybean-casein digest medium simulating complex manipulations with zero microbial growth upon incubation',
      'Anterior nares MRSA swab and rapid streptococcal throat antigen test',
      'Holding hands inside an autoclave steam vent for 5 seconds'
    ],
    ans: 1,
    expl: 'USP <797> verifies each operator\'s real-world garbing and aseptic touch-free technique quantitatively through Initial (3 consecutive passing sets of 0 CFU post-garb) and ongoing Gloved Fingertip & Thumb sampling paired with worst-case Sterile Media-Fill simulations.',
    ev: 'E-70'
  },
  {
    id: 'q868',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Monthly volumetric air and surface environmental monitoring inside a hospital pharmacy\'s ISO Class 5 Laminar Airflow Workbench grows 2 colonies of filamentous mold (Aspergillus fumigatus) on the work-surface contact plate. Can pharmacy management dismiss this because total CFU count is numerically <=3?',
    opts: [
      'No—while numerical action levels exist, recovering ANY highly pathogenic organism (coagulase-positive Staphylococcus, Gram-negative rods, yeast, or filamentous mold like Aspergillus) inside an ISO Class 5 PEC triggers immediate genus/species identification, IPC/quality investigation, HEPA filter/seal integrity testing, sporicidal cleaning, and repeat sampling',
      'Yes—any fungal or Gram-negative count <=3 CFU inside ISO Class 5 requires no follow-up until next quarter',
      'Simply spray 70% isopropyl alcohol over the agar plate to confirm the mold dies',
      'Relabel all compounded TPN bags prepared in that hood for pediatric oncology patients only'
    ],
    ans: 0,
    expl: 'Recovering mold (Aspergillus, Exserohilum), yeast, or Gram-negative bacilli inside an ISO Class 5 sterile compounding zone signals a potentially catastrophic HEPA leak, moisture intrusion, or aseptic breach requiring immediate investigation, sporicidal remediation, and IPC review regardless of low colony numbers.',
    ev: 'E-70'
  },
  {
    id: 'q869',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At 2:00 AM in the Emergency Department, a nurse must reconstitute an urgent non-hazardous intravenous antibiotic at the medication prep counter because immediate clinical need cannot wait for cleanroom preparation. Under "Immediate-Use" sterile preparation rules, which practice is permitted vs strictly forbidden?',
    opts: [
      'Reconstitute 12 antibiotic bags at 2:00 AM on the ward sink counter so day-shift nurses have a ready supply at 9:00 AM',
      'Leave uncapped spiked vials open on the bedside overbed table for repeat boluses over 24 hours',
      'Draw medication from a multi-patient saline flush bag hanging on the emergency crash cart pole',
      'Prepare for a single patient using aseptic non-touch technique (scrubbing stoppers with sterile 70% alcohol, <=3 sterile products, uninterrupted continuous process >=1 meter away from sinks/splash zones), label clearly, and begin administration within the strict immediate-use window (<=1–4 hours per USP <797>/facility policy)—NEVER batching or storing doses'
    ],
    ans: 3,
    expl: 'Ward/ED "Immediate-Use" preparation outside an ISO Class 5 PEC carries elevated contamination risk (linked to Serratia and Enterobacter ward outbreaks when batched near sinks!); it is restricted strictly to urgent single-patient preparations (<=3 sterile components, zero batching, away from splash zones) administered within strict short cutoffs.',
    ev: 'E-08'
  },
  {
    id: 'q870',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Compare the mandatory post-puncture disposal rules for (A) a preservative-free SINGLE-DOSE vial opened in an inpatient treatment room vs (B) an antimicrobial-preserved MULTI-DOSE vial punctured aseptically and stored in a clean medication room.',
    opts: [
      'Both vials may be kept for 90 days once labeled with the nurse\'s initials',
      'Single-dose vials opened outside an ISO Class 5 cleanroom lack antimicrobial preservatives and MUST be used for ONE patient and discarded immediately after the single procedure; preserved multi-dose vials kept out of immediate patient treatment zones and accessed exclusively with a new sterile needle AND new sterile syringe each time must be dated and discarded within 28 days (unless manufacturer specifies shorter/longer)',
      'Single-dose vials last 28 days if refrigerated, whereas multi-dose vials must be discarded after 1 hour',
      'Multi-dose vials may sit at the bedside of Contact Isolation patients and then return to the central med cart'
    ],
    ans: 1,
    expl: 'CDC Safe Injection Practices and USP <797> draw an absolute line: preservative-free single-dose/single-use vials opened in clinical care areas are single-patient, immediate-discard items; preserved multi-dose vials kept in clean med zones carry a 28-day beyond-use limit (and immediate discard if sterility is ever compromised or brought into a patient\'s immediate bedside zone without single-patient dedication).',
    ev: 'E-08'
  },
  {
    id: 'q871',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do Total Parenteral Nutrition (TPN) admixtures and intravenous lipid emulsions (IVLE) demand strict ISO Class 5 compounding, inline filtration, and maximum 12-to-24-hour infusion hang/tubing-change limits?',
    opts: [
      'Intravenous lipids rapidly support logarithmic growth of Candida albicans, Malassezia furfur, Serratia marcescens, and Enterobacter species at room temperature AND obscure visual turbidity behind milky-white emulsion opacity—making inline filtration (e.g., 1.2-micron filter) and strict 24-hour (or 12-hour for standalone lipids per CDC) set/bag replacement lifesaving',
      'Amino acids corrode polyvinyl chloride IV bags into hydrochloric acid after 25 hours',
      'Dextrose solutions crystallize inside 1.2-micron filters unless mixed at the bedside sink',
      'Lipid emulsions kill all bacteria on contact but lose caloric value after 24 hours'
    ],
    ans: 0,
    expl: 'Neutral-pH isotonic intravenous lipid emulsions are rich microbial culture broths whose opaque white color masks heavy bacterial/fungal turbidity; strict ISO 5 compounding, 1.2-um filtration, and replacing standalone lipid sets/hangs within 12–24 hours (24 h for 3-in-1 TPN) prevent lethal fungemia and Gram-negative septic shock.',
    ev: 'E-70'
  },
  {
    id: 'q872',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the historic 2012 U.S. multistate fungal meningitis outbreak (>750 cases, >60 deaths due to Exserohilum rostratum and Aspergillus fumigatus), patients received epidural injections of preservative-free methylprednisolone acetate from a compounding facility. Which compounding failures drove that catastrophe?',
    opts: [
      'Shipping sterile FDA-approved commercial vials at 15 C instead of 20 C',
      'Using 5% povidone-iodine instead of 2% chlorhexidine in alcohol on lumbar skin',
      'Compounding large multi-thousand-vial batches from non-sterile bulk powders into preservative-free epidural vials while shutting off cleanroom HVAC overnight, ignoring mold growth on ISO 5 settle plates, using unvalidated short autoclave cycles, and releasing lots without proper USP <71> sterility verification',
      'Administering epidural steroids using single-use 22-gauge spinal needles'
    ],
    ans: 2,
    expl: 'The 2012 Exserohilum rostratum epidural meningitis tragedy proved why compounding sterile preservative-free CNS/intraocular drugs without ironclad USP <797> cleanroom HVAC continuity, validated terminal sterilization, environmental mold remediation, and batch sterility testing causes mass-casualty outbreaks.',
    ev: 'E-70'
  },
  {
    id: 'q873',
    mod: 'm25',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'How MUST the room pressure differential and exhaust architecture of a USP <800> sterile HAZARDOUS drug compounding room (C-SEC) differ from a standard USP <797> non-hazardous sterile compounding buffer room?',
    opts: [
      'Both rooms must be maintained at +5.0 Pa positive pressure with 80% air recirculated back into hospital offices',
      'USP <800> rooms require negative pressure only during summer months',
      'Hazardous drug rooms operate at neutral 0.0 Pa pressure with open pass-through windows to the oncology waiting room',
      'Whereas non-hazardous sterile buffer rooms are POSITIVE pressure, a USP <800> hazardous drug C-SEC room MUST be maintained at NEGATIVE pressure (-2.5 to -7.5 Pa / 0.01 to 0.03 inches water column relative to adjacent areas) with >=12–30 ACH and 100% direct exhaust outdoors (zero recirculation) to contain cytotoxic vapors and aerosols'
    ],
    ans: 3,
    expl: 'USP <800> solves the dual challenge of patient sterility + worker containment by placing an ISO Class 5 Containment Primary Engineering Control (C-PEC) inside a NEGATIVE-pressure (-2.5 to -7.5 Pa), 100%-externally-exhausted Containment Secondary room (C-SEC) entered from a positive-pressure cleanroom anteroom.',
    ev: 'E-70'
  },
  {
    id: 'q874',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A small oncology clinic proposes mixing intravenous cyclophosphamide, doxorubicin, and fluorouracil inside a horizontal laminar airflow workbench (LAFW) because its internal workspace passes ISO Class 5 particle counts. Why is this an extreme occupational hazard violation?',
    opts: [
      'Horizontal LAFWs denature anthracycline molecules via horizontal shear force',
      'A horizontal LAFW blows unidirectional HEPA air from the rear filter straight across cytotoxic vials and OUT the open front directly into the compounder\'s face and breathing zone—sterile hazardous drugs MUST be compounded exclusively inside an externally vented Containment PEC such as a Class II Type B2 (100% total exhaust) Biosafety Cabinet or CACI',
      'Horizontal hoods cannot accommodate Closed-System Drug-Transfer Devices',
      'Fluorouracil requires preparation on an open stainless-steel cart for rapid visual inspection'
    ],
    ans: 1,
    expl: 'Never compound hazardous drugs (NIOSH Group 1 antineoplastics) or infectious biological agents in a horizontal laminar flow hood, which protects the product by blowing aerosols straight into the operator\'s face! USP <800> mandates an externally vented ISO Class 5 C-PEC (such as a Class II Type B2 BSC or CACI).',
    ev: 'E-70'
  },
  {
    id: 'q875',
    mod: 'm25',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An oncology infusion nurse notices the unit supply closet replaced boxes of nitrile gloves labeled "Tested for Use with Chemotherapy Drugs per ASTM D6978" with cheaper nitrile exam gloves labeled only "ASTM D6319 Medical Exam Glove." Why must ASTM D6978 gloves be restored immediately for hazardous drug handling?',
    opts: [
      'Standard medical exam gloves (D6319) are NOT tested against cytotoxic drug permeation, and industrial ASTM F739 uses a 100-fold looser permeation limit at room temperature; ASTM D6978 tests gloves specifically against worst-case antineoplastics (including carmustine and thiotepa) at physiological skin temperature (35 +/- 1 C) against an ultra-strict 0.01 ug/cm2/min breakthrough threshold',
      'ASTM D6319 gloves contain cornstarch powder that triggers latex anaphylaxis',
      'ASTM D6978 gloves are made of 3 mm lead-lined neoprene to block gamma radiation',
      'Only vinyl gloves block lipophilic taxane chemotherapy agents'
    ],
    ans: 0,
    expl: 'Body heat (35 C) dramatically accelerates molecular permeation of cytotoxic drugs through thin elastomers; USP <800> and NIOSH mandate powder-free gloves certified specifically to ASTM D6978 (0.01 ug/cm2/min limit at 35 C) whenever compounding, administering, or cleaning spills of hazardous drugs.',
    ev: 'E-19'
  },
  {
    id: 'q876',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under USP <800>, how many pairs of ASTM D6978 chemotherapy gloves must staff wear when compounding or administering antineoplastic hazardous drugs, how are cuffs layered with the gown, and what is the maximum continuous wear interval before changing?',
    opts: [
      'One single pair pulled under the knit wrist cuff, changed once every 4 hours',
      'Three pairs of powdered latex surgical gloves taped at the elbow for an entire 8-hour shift',
      'One pair of heavy cotton liner gloves covered by polythene food-service mittens',
      'TWO pairs (double ASTM D6978 powder-free gloves—inner glove tucked UNDER the gown cuff and outer sterile/clean glove pulled OVER the gown cuff to leave zero exposed wrist skin), changed AT LEAST EVERY 30 MINUTES during compounding (or immediately if torn, punctured, or contaminated)'
    ],
    ans: 3,
    expl: 'Because low-molecular-weight antineoplastics like carmustine and cyclophosphamide gradually permeate single elastomer layers at skin temperature, USP <800> mandates double ASTM D6978 gloves (inner under cuff, outer over cuff) replaced at least every 30 minutes (or per manufacturer breakthrough data if shorter).',
    ev: 'E-19'
  },
  {
    id: 'q877',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An oncology nurse prepares to spike and infuse intravenous cisplatin wearing double ASTM D6978 gloves and a reusable white woven polyester-cotton clinic lab coat unbuttoned at the neck, intending to wear the same lab coat into the hospital cafeteria afterward. Why does USP <800> forbid cloth lab coats for hazardous drug handling?',
    opts: [
      'White polyester reflects infusion-pump infrared drop sensors',
      'Cisplatin turns cotton fabric bright purple on contact with oxygen',
      'Woven cloth lab coats and permeable isolation gowns have open fabric pores that immediately wick and retain cytotoxic drug droplets against scrubs and skin—and carry toxic residues into public areas; USP <800> requires disposable, back-closing, lint-free polyethylene- or vinyl-coated chemotherapy gowns shown to resist HD permeability, discarded immediately upon task completion/before leaving the HD area',
      'Cloth lab coats are acceptable if hung on a shared wall hook behind the nurses\' station for 7 days'
    ],
    ans: 2,
    expl: 'Reusable cloth lab coats and standard fluid-permeable yellow contact gowns provide zero barrier against cytotoxic permeation; hazardous drug handling requires disposable coated/laminate chemotherapy gowns with solid fronts, long sleeves, and closed cuffs—never worn outside the compounding/administration zone or reused off a hook.',
    ev: 'E-19'
  },
  {
    id: 'q878',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How does USP <800> define the role and regulatory mandate of Closed-System Drug-Transfer Devices (CSTDs) during (1) pharmacy compounding vs (2) nursing bedside administration of antineoplastic hazardous drugs?',
    opts: [
      'CSTDs completely replace ISO Class 5 Biological Safety Cabinets so chemotherapy can be mixed on open ward counters',
      'CSTDs mechanically prevent escape of hazardous drug vapor/aerosol/liquid out and microbial ingress in: USP <800> RECOMMENDS CSTDs during compounding inside the C-PEC and REQUIRES CSTDs during nursing administration of antineoplastic HDs whenever the dosage form/route allows—while emphasizing CSTDs NEVER substitute for an ISO Class 5 C-PEC!',
      'CSTDs are prohibited on intravenous chemotherapy bags because they trap air bubbles',
      'CSTDs may be rinsed under tap water and reused across 10 oncology patients'
    ],
    ans: 1,
    expl: 'Bedside oncology wards lack the negative-pressure C-PEC hoods present in pharmacies; therefore USP <800> mandates mechanically closed, leak-proof CSTDs during nursing administration of antineoplastics (whenever compatible with the dosage form) and recommends them as an added layer inside pharmacy C-PECs.',
    ev: 'E-70'
  },
  {
    id: 'q879',
    mod: 'm25',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A wholesale courier delivers sealed shipping cartons of fluorouracil and paclitaxel vials to the hospital pharmacy loading dock. Where and how must USP <800> receiving staff unpack these hazardous drug shipments?',
    opts: [
      'Wear ASTM D6978 chemotherapy gloves and unpack inside a neutral- or NEGATIVE-pressure area (NEVER inside a positive-pressure area!), inspecting containers visually for broken vials/leaks with a spill kit immediately accessible, before storing antineoplastic HDs in an externally vented negative-pressure HD room (>=12 ACH) on lipped shelves',
      'Carry the cardboard shipping cartons directly into the positive-pressure ISO Class 7 cleanroom to unpack bare-handed',
      'Open cartons in the hospital lobby coffee shop before transporting vials upstairs',
      'Store antineoplastic vials on the top wire shelf of the staff lunchroom refrigerator'
    ],
    ans: 0,
    expl: 'Studies repeatedly find measurable antineoplastic drug contamination on the exterior of commercial vials arriving from manufacturers—and broken vials inside shipping cartons release concentrated aerosols/vapors; unpacking requires ASTM D6978 gloves inside a neutral/negative-pressure zone (never positive pressure and never corrugated cardboard in cleanrooms).',
    ev: 'E-70'
  },
  {
    id: 'q880',
    mod: 'm25',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'Before sending an intravenous doxorubicin infusion bag from the oncology pharmacy to the inpatient unit, how should the IV administration tubing be primed to prevent bedside cytotoxic exposure?',
    opts: [
      'Send dry unprimed tubing so the bedside nurse can prime live red doxorubicin straight into the patient\'s bathroom sink',
      'Connect the dry tubing directly to the patient\'s central venous catheter and infuse 15 mL of air into the vein',
      'Instruct the nurse to squirt the first 5 mL of doxorubicin onto an alcohol prep pad on the bedside rail',
      'Prime the IV tubing inside the pharmacy\'s ISO Class 5 C-PEC using a compatible NON-HAZARDOUS sterile IV diluent (e.g., 0.9% sodium chloride or D5W) BEFORE connecting/spiking the hazardous drug bag (or via CSTD closed-system back-priming)—never expelling live chemotherapy drops into air, gauze, trash cans, or sinks'
    ],
    ans: 3,
    expl: 'Priming IV tubing with live antineoplastic solution at the bedside drips concentrated carcinogens onto floors, gauze, and nurses\' hands; pharmacy C-PEC pre-priming with plain compatible IV fluid (and bedside back-priming/CSTD connection without disconnecting contaminated lines) eliminates priming spills.',
    ev: 'E-19'
  },
  {
    id: 'q881',
    mod: 'm25',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An elderly stroke patient with dysphagia and a nasogastric feeding tube is prescribed oral hydroxyurea capsules (a NIOSH hazardous antineoplastic agent). A ward nurse reaches for the shared plastic bedside pill crusher to open and grind the capsules in a medicine cup on the ward cart. What must happen instead?',
    opts: [
      'Grind the capsules in the shared ward pill crusher while holding breath for 10 seconds',
      'STOP—never crush, split, or open hazardous drug tablets/capsules on an open clinical ward (which disperses inhalable cytotoxic/teratogenic powder onto shared crushers and air!); request an oral liquid/ready-to-administer dose compounded by pharmacy inside a containment C-PEC (or approved single-use closed containment crushing pouch with full HD PPE per SOP)',
      'Dissolve intact gelatin capsules in boiling coffee on the nurses\' lounge counter',
      'Flush unused half-capsules down the ward handwashing sink'
    ],
    ans: 1,
    expl: 'Manipulating solid oral hazardous drugs (splitting tablets or opening capsules) converts low-risk intact dosage forms into high-risk inhalable cytotoxic dust that contaminates shared ward pill crushers for subsequent pregnant staff and non-oncology patients; compounding belongs in pharmacy containment.',
    ev: 'E-19'
  },
  {
    id: 'q882',
    mod: 'm25',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An IV bag containing 150 mL of paclitaxel ruptures onto an oncology corridor floor. Which sequence reflects a safe USP <800> / NIOSH hazardous drug spill response?',
    opts: [
      'Have an EVS worker mop the puddle with a standard string mop and bucket, then wring it into the hallway hopper sink',
      'Sweep sawdust over the puddle and vacuum it up with a non-HEPA housekeeping vacuum cleaner',
      'Alert staff, cordon off access and post warning signs; trained personnel don full spill-kit PPE (double ASTM D6978 gloves, impermeable coated chemo gown, shoe covers, eye/face shield, and NIOSH respirator when vapor/aerosol/powder risk exists), absorb liquid from outside-in with spill pads, perform multi-step chemical deactivation/decontamination + detergent cleaning + water rinse, and seal all waste in labeled bulk hazardous/cytotoxic containers for high-temperature incineration',
      'Cover the puddle with paper towels and wait 24 hours for paclitaxel to evaporate harmlessly'
    ],
    ans: 2,
    expl: 'Standard wet mops spread cytotoxic contamination across entire hospital floors! Immediate spill-kit isolation, full HD PPE (including respiratory protection for aerosols/vapors/powders), outside-to-inside absorbent containment, chemical deactivation/cleaning, and hazardous cytotoxic waste incineration protect staff and patients.',
    ev: 'E-19'
  },
  {
    id: 'q883',
    mod: 'm25',
    tracks: ['clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At shift end, a pharmacy technician wipes the interior stainless-steel deck of the chemotherapy C-PEC hood exclusively with sterile 70% isopropyl alcohol (sIPA) and signs off the hazardous decontamination log. Why does sIPA alone fail USP <800> surface safety?',
    opts: [
      'Sterile 70% IPA is a microbial disinfectant ONLY—it does NOT chemically deactivate or remove dried cytotoxic drug molecules (and often spreads alcohol-soluble chemo residues wider!); USP <800> requires a 4-stage sequence: Deactivation (e.g., EPA-registered oxidizer such as sodium hypochlorite/peroxide) -> Decontamination/neutralization (e.g., sodium thiosulfate/water to prevent steel pitting and remove residue) -> Cleaning (germicidal detergent) -> Disinfection (sterile 70% IPA inside ISO 5)',
      'Isopropyl alcohol reacts with cisplatin to form flammable phosphine gas',
      'Chemotherapy hoods should only be wiped with dry lint-free paper once a month',
      'Quaternary ammonium wipes alone break every carbon-fluorine bond in antineoplastic drugs'
    ],
    ans: 0,
    expl: 'Distinguishing microbial disinfection from chemical hazardous-drug deactivation/decontamination is critical: 70% sIPA kills vegetative microbes for USP <797> sterility, whereas oxidizing deactivation + surfactant decontamination physically degrades and lifts residual cytotoxic molecules before the final sIPA step.',
    ev: 'E-70'
  },
  {
    id: 'q884',
    mod: 'm25',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'A leukemia patient received high-dose intravenous cyclophosphamide and cytarabine 18 hours ago and now has urinary incontinence soaking the drawsheet plus a full bedside commode bucket. What excreta and linen precautions apply during the 48-hour post-chemotherapy excretion window?',
    opts: [
      'Standard single vinyl gloves without a gown because kidneys completely metabolize chemotherapy within 2 hours',
      'Pour 30% hydrochloric acid into the bedside commode before carrying it down the hall',
      'Incinerate the mattress and hospital bed frame after every episode of urinary incontinence',
      'Wear double ASTM D6978 chemotherapy gloves and a disposable impermeable chemotherapy gown (+ face shield when emptying commodes/bedpans to prevent splash), avoid aerosolizing urine during disposal, wash skin immediately with soap and water if splashed, and place chemotherapy-soiled reusable linen into leakproof specially labeled bags for separate pre-wash handling per facility HD policy'
    ],
    ans: 3,
    expl: 'Active unchanged parent antineoplastics and toxic metabolites are excreted in urine, feces, vomit, and sweat for at least 48 hours (up to 7 days for select agents) after administration; double ASTM D6978 gloves, coated chemo gowns, splash face shields, and segregated leakproof HD linen bagging protect nurses, CNAs, and laundry workers.',
    ev: 'E-19'
  },
  {
    id: 'q885',
    mod: 'm25',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An anesthesiologist requests compounded intrathecal morphine-bupivacaine syringes for spinal pain pumps. Aside from strict USP <797> ISO Class 5 single-dose sterility and endotoxin limits, why MUST pharmacy verify that every component diluent and active vial is 100% preservative-free?',
    opts: [
      'Preservatives like benzyl alcohol, parabens, and phenol cause severe direct neurotoxicity (arachnoiditis, paraplegia, and fatal neonatal "gasping syndrome") when injected intrathecally/epidurally—while simultaneously remembering that absence of preservatives leaves zero chemical margin for any aseptic contamination error!',
      'Benzyl alcohol turns cerebrospinal fluid bright green on lumbar puncture',
      'Intrathecal syringes should be compounded from 30 mL multi-dose bacteriostatic saline vials to prevent meningitis',
      'Cerebrospinal fluid contains high concentrations of IgG and complement that clear bacteria rapidly'
    ],
    ans: 0,
    expl: 'Intrathecal and intraocular compartments share twin vulnerabilities: neurotoxic/endothelial-toxic sensitivity forbidding bacteriostatic preservatives (benzyl alcohol/parabens/BAK) AND minimal local humoral immunity, demanding strict preservative-free single-dose inputs compounded under impeccable ISO Class 5 asepsis.',
    ev: 'E-08'
  },
  {
    id: 'q886',
    mod: 'm25',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During an afternoon thunderstorm, an audible alarm sounds on the digital differential pressure manometer outside the USP <797>/<800> pharmacy suite: the positive ISO Class 7 buffer room drops to 0.0 Pa and the negative USP <800> hazardous C-SEC exhaust fan trips offline (+1.2 Pa positive to the anteroom!). What immediate protocol applies?',
    opts: [
      'Silence the alarm buzzer with tape and finish compounding the remaining 30 TPN and chemotherapy bags',
      'Prop open all anteroom and hallway doors with wooden wedges to equalize air temperature',
      'Immediately halt all non-emergent sterile and hazardous compounding, cap/seal open containers inside C-PECs, evacuate/restrict C-SEC entry until negative containment exhaust is restored, assign restricted immediate-use/short BUDs only per emergency SOP if clinically critical, and complete engineering pressure restoration + full sporicidal cleanroom sanitization/verification before resuming standard compounding',
      'Switch on portable oscillating floor fans inside the ISO Class 7 cleanroom to simulate 30 ACH'
    ],
    ans: 2,
    expl: 'Loss of cleanroom pressure differentials compromises sterility in USP <797> rooms, and positive-pressure reversal in a USP <800> C-SEC pushes hazardous vapors outward into staff corridors; immediate compounding cessation, containment protection, HVAC restoration, and full cleanroom re-sanitization are mandatory.',
    ev: 'E-70'
  },
  /* ============================== MODULE m26 (q887–q930) ============================== */
  {
    id: 'q887',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why did CDC introduce Enhanced Barrier Precautions (EBP, updated April 2024 / CMS QSO-24-08-NH) specifically for nursing homes rather than applying hospital-style indefinite Contact Isolation room confinement to all MDRO-colonized long-term care residents?',
    opts: [
      'Because nursing homes serve as residents\' permanent homes where silent MDRO carriage often exceeds 50% and months-long room confinement causes severe depression and functional decline—EBP targets gown and glove use precisely to the 8 high-contact care activities with the highest MDRO transfer risk while imposing ZERO room or communal-activity restriction',
      'Because nursing home strains of CRE and Candida auris lose virulence after 48 hours outside an ICU',
      'To eliminate isolation gown and glove expenses completely in skilled nursing facilities',
      'Because Standard Precautions alone prevent 100% of MRSA and CRE transfer during bathing and brief changes'
    ],
    ans: 0,
    expl: 'CDC Enhanced Barrier Precautions bridge the gap between Standard Precautions (insufficient during high-contact skin/device care where gown/glove transfer of MDROs exceeds 20–50%) and punitive indefinite Contact Isolation (room restriction), preserving resident dignity and socialization while blocking transmission.',
    ev: 'E-51'
  },
  {
    id: 'q888',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A medication nurse enters the room of a skilled-nursing resident on Enhanced Barrier Precautions (for a chronic diabetic foot ulcer) solely to hand the resident morning oral blood-pressure tablets in a paper cup and check a quick radial pulse—without touching the wound, linens, or devices. What PPE does EBP require for this interaction?',
    opts: [
      'Full gown, double nitrile gloves, surgical mask, and face shield at the doorway',
      'Shoe covers and an N95 respirator before crossing the room threshold',
      'Clean exam gloves only, keeping hands inside pockets while talking',
      'Neither gown nor gloves are required under EBP for low-contact interactions (delivering oral meds, trays, conversing, or simple vitals without extensive physical contact)—perform standard hand hygiene before/after unless Standard Precautions splash/blood risk applies'
    ],
    ans: 3,
    expl: 'Unlike full Contact Precautions (which mandate gown + gloves on EVERY room entry), Nursing Home EBP requires gown and gloves ONLY during the 8 specified high-contact resident care activities: dressing, bathing/showering, transferring, hygiene, changing linens, changing briefs/toileting, device care/use, and wound care.',
    ev: 'E-51'
  },
  {
    id: 'q889',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 78-year-old post-stroke resident is admitted to a nursing home with a clean percutaneous endoscopic gastrostomy (PEG) feeding tube. Admission nasal MRSA and rectal CRE screening swabs both return NEGATIVE, and the resident has no history of any multidrug-resistant organism. Does this resident require Enhanced Barrier Precautions?',
    opts: [
      'No—EBP applies only after a microbiology culture documents an MDRO',
      'No—feeding tubes are gastrointestinal devices excluded from CDC EBP guidance',
      'Yes—under CDC April 2024 nursing home guidance, EBP applies to ALL residents with ANY indwelling medical device (central line, urinary catheter, feeding tube, or tracheostomy/ventilator) OR ANY chronic wound, REGARDLESS of whether they have ever tested positive for an MDRO',
      'Only during the first 72 hours after PEG tube insertion, after which Standard Precautions suffice'
    ],
    ans: 2,
    expl: 'Residents with indwelling devices (CVC, Foley/suprapubic catheter, feeding tube, tracheostomy) or chronic wounds face the highest risk of both acquiring silent MDRO colonization and developing invasive infection; CDC therefore mandates EBP during the 8 high-contact care activities for ALL such residents regardless of MDRO test status.',
    ev: 'E-51'
  },
  {
    id: 'q890',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an admission chart review of four nursing home residents who have NO history of MDRO colonization and NO chronic wounds, which resident\'s medical device triggers Enhanced Barrier Precautions?',
    opts: [
      'Resident 1, who has a permanent implanted cardiac pacemaker and wears bilateral hearing aids',
      'Resident 4, who has a chronic suprapubic indwelling urinary catheter (or tunneled PICC line / tracheostomy / gastrostomy tube)',
      'Resident 3, who had a total hip arthroplasty 2 years ago with a well-healed scar',
      'Resident 2, who has a continuous subcutaneous glucose sensor patch on the upper arm'
    ],
    ans: 1,
    expl: 'CDC specifies four categories of indwelling medical devices that penetrate body barriers and trigger Nursing Home EBP: central vascular catheters, indwelling urinary catheters (urethral Foley or suprapubic), feeding tubes (PEG, J-tube, nasogastric), and tracheostomy/ventilator tubes—NOT pacemakers, healed joint prostheses, peripheral IVs, or glucose sensors alone.',
    ev: 'E-51'
  },
  {
    id: 'q891',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How does CDC Nursing Home Enhanced Barrier Precautions guidance distinguish "chronic wounds" (which trigger EBP) from minor acute skin disruptions (which do NOT trigger EBP)?',
    opts: [
      'Every mosquito bite, dry skin flake, or superficial paper cut covered by a Band-Aid triggers lifelong EBP',
      'Chronic wounds trigger EBP only when purulent green pus leaks onto hallway floors',
      'Only Stage 4 pressure ulcers with visible bone exposure qualify as wounds under EBP',
      'Chronic wounds are skin openings slow to heal that require ongoing dressings—such as pressure ulcers/injuries, diabetic foot ulcers, unhealed/dehisced surgical wounds, and venous/arterial stasis ulcers (all trigger EBP)—whereas minor acute skin breaks like simple skin tears or superficial abrasions expected to heal rapidly do NOT trigger EBP'
    ],
    ans: 3,
    expl: 'CDC defines chronic wounds for EBP as persistent non-intact skin lesions requiring dressings—specifically pressure ulcers, diabetic foot ulcers, venous/arterial insufficiency ulcers, and chronic unhealed surgical wounds—excluding trivial acute abrasions or simple healing skin tears.',
    ev: 'E-51'
  },
  {
    id: 'q892',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A nursing home resident had a urine culture growing VIM-carbapenemase-producing Pseudomonas aeruginosa 8 months ago during an acute hospitalization, has no devices or wounds today, and feels completely well. For how long should Enhanced Barrier Precautions remain in place during their nursing home stay?',
    opts: [
      'Discontinue EBP automatically 14 days after completion of intravenous cefiderocol',
      'Collect three consecutive morning urine cultures and stop EBP if all three are negative',
      'Maintain EBP indefinitely for the ENTIRE duration of the resident\'s stay in the facility, because enteric and skin colonization with targeted MDROs (CP-CRE, C. auris, MDR Pseudomonas, CRAB, MRSA, ESBL, VRE) persists intermittently for months to years despite negative spot cultures',
      'Apply EBP only during winter respiratory virus season'
    ],
    ans: 2,
    expl: 'For residents colonized or previously infected with CDC-targeted MDROs, EBP remains in effect for the duration of their nursing home stay (whereas for residents placed on EBP solely due to an indwelling catheter or chronic wound with no MDRO history, EBP may stop once the device is removed or the wound fully heals).',
    ev: 'E-51'
  },
  {
    id: 'q893',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A nursing home resident colonized with Candida auris and KPC-producing Klebsiella pneumoniae is on Enhanced Barrier Precautions. Their sacral pressure ulcer is cleanly covered with an intact occlusive border dressing, they are continent, and they wish to eat lunch in the communal dining hall and attend afternoon group physical therapy. What is the correct policy?',
    opts: [
      'Permit full participation in communal dining, therapy gyms, and social activities WITHOUT restricting the resident to their room and WITHOUT making the resident wear a gown or gloves—ensuring wounds are cleanly covered, secretions contained, resident hand hygiene performed upon exiting their room, and shared gym equipment disinfected after use',
      'Confine the resident strictly to their room until three axilla/groin swabs clear Candida auris',
      'Allow dining-hall attendance only if the resident wears a yellow isolation gown, N95 mask, and blue gloves at the table',
      'Seat the resident 5 meters away facing the dining-room wall behind plastic curtains'
    ],
    ans: 0,
    expl: 'A core pillar of CDC EBP and CMS resident rights is ZERO room restriction: residents on EBP never wear PPE in hallways and join communal dining, rehab gyms, and activities freely once dressings are clean/dry, excretions are contained, and resident hands are cleaned.',
    ev: 'E-51'
  },
  {
    id: 'q894',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A nursing home resident managed on Enhanced Barrier Precautions because of an indwelling Foley catheter develops 6 episodes of unformed watery diarrhea over 12 hours, and stool testing confirms toxigenic Clostridioides difficile. What immediate precaution change is mandatory?',
    opts: [
      'Stay on Enhanced Barrier Precautions so the resident can still attend communal bingo between bowel movements',
      'Escalate immediately from EBP to full Contact Precautions (gown + gloves on ALL room entries PLUS temporary room/dining restriction until >=48 hours after diarrhea resolves), switch hand hygiene to soap and water after care, and switch room/bathroom cleaning to an EPA List K sporicidal disinfectant',
      'Transfer every nursing home resident with C. difficile permanently to an airborne isolation room',
      'Keep EBP unchanged and double-bag the Foley drainage bag'
    ],
    ans: 1,
    expl: 'EBP applies ONLY when full Contact Precautions do not otherwise apply! Acute infectious diarrhea (especially C. difficile or Norovirus) mandates immediate escalation to full Contact Precautions with room restriction, private toilet/dedicated commode, soap-and-water handwashing, and sporicidal environmental disinfection.',
    ev: 'E-51'
  },
  {
    id: 'q895',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Besides acute infectious diarrhea, which clinical condition in a skilled nursing facility requires full Contact Precautions (with room restriction and PPE on all room entries) rather than Enhanced Barrier Precautions?',
    opts: [
      'A dry, well-healed surgical hip incision from 6 months ago',
      'Asymptomatic nasal MRSA carriage in an ambulatory resident with intact skin',
      'Copiously draining purulent wounds or respiratory/fecal secretions that CANNOT be contained within dressings or incontinence briefs, OR untreated Scabies infestation (until 24 hours after effective scabicidal therapy)',
      'Having a capped subcutaneous implanted port that is accessed once monthly'
    ],
    ans: 2,
    expl: 'Whenever wound exudate, tracheostomy secretions, or stool cannot be contained reliably inside dressings/appliances—or during contagious ectoparasitic infestations like scabies or uncontrolled acute unit outbreaks—nursing homes must implement full Contact Precautions with room restriction until contained/resolved.',
    ev: 'E-51'
  },
  {
    id: 'q896',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a hospital cost-reduction meeting, a surgical ward nurse manager at an acute-care tertiary hospital proposes adopting CDC Nursing Home Enhanced Barrier Precautions on the hospital\'s orthopedic and medical-surgical wards for inpatients colonized with CP-CRE and Candida auris. What is the correct IPC determination?',
    opts: [
      'Approve hospital-wide EBP because CDC replaced acute-care Contact Precautions with EBP in 2024',
      'Replace both Contact Precautions and EBP in hospitals with surgical masks alone',
      'Approve EBP in acute-care ICUs provided patients stay less than 14 days',
      'Deny—Enhanced Barrier Precautions are designed and authorized SPECIFICALLY for nursing homes/skilled nursing facilities; acute-care hospitals (and LTACHs) have high device intensity, rapid surgical/ICU patient turnover, and high acuity requiring full Contact Precautions (single room + gown and gloves on all entries) for targeted MDROs like CP-CRE and Candida auris'
    ],
    ans: 3,
    expl: 'CDC explicitly emphasizes that Enhanced Barrier Precautions apply ONLY to nursing homes/long-term residential care settings—NEVER as a substitute for Contact Precautions in acute-care hospitals!',
    ev: 'E-51'
  },
  {
    id: 'q897',
    mod: 'm26',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'In a semi-private (two-resident) skilled nursing room, both Resident A (who has a tracheostomy) and Resident B (who has a venous leg ulcer) are on Enhanced Barrier Precautions. After dressing and transferring Resident A into a wheelchair, what MUST the nursing assistant do before turning to change Resident B\'s bed linens?',
    opts: [
      'Keep the same isolation gown on to save laundry/plastic and change only the outer nitrile gloves',
      'Doff BOTH the isolation gown and gloves completely, discard them inside the room waste receptacle, perform hand hygiene, and don a FRESH clean gown and fresh gloves before performing high-contact care on Resident B',
      'Keep both gown and gloves on because both roommates are already on the exact same EBP sign',
      'Wipe the front of the plastic gown and gloved hands with a quaternary ammonium surface wipe between beds'
    ],
    ans: 1,
    expl: 'Resident A may carry NDM-Klebsiella while Resident B carries zero MDROs (placed on EBP solely for a clean venous ulcer)! Wearing the same EBP gown or gloves from Bed A to Bed B directly cross-transmits pathogens between roommates; gowns and gloves are strictly single-resident, single-care-episode items.',
    ev: 'E-51'
  },
  {
    id: 'q898',
    mod: 'm26',
    tracks: ['all', 'clinical'],
    bank: 'extended',
    q: 'While caring for a SINGLE nursing home resident on Enhanced Barrier Precautions during morning care, a CNA wearing a clean gown and gloves first removes a stool-soiled incontinence brief and cleans the perineum, and next plans to brush the resident\'s teeth and flush their gastrostomy tube. How should PPE be managed mid-sequence on this same resident?',
    opts: [
      'Unless the gown itself became visibly soiled, the CNA may keep the same gown on for bundled tasks on THAT SAME resident—but MUST immediately remove soiled gloves, perform WHO Moment 2/3 hand hygiene, and don a fresh clean pair of gloves before touching oral mucosa or the clean PEG feeding tube hub',
      'Keep the stool-contaminated gloves on until all morning tasks on that resident are finished',
      'Step out into the hallway wearing the soiled gown and gloves to fetch toothpaste from the cart',
      'Wash the gloved hands under the bathroom faucet with bar soap and proceed directly to PEG flushing'
    ],
    ans: 0,
    expl: 'Even on the same patient/resident, moving from a dirty body site (perineum/brief/wound) to a clean invasive site (PEG hub, urinary catheter port, oral care) demands immediate glove removal, hand hygiene (Moment 2: before clean/aseptic task!), and fresh clean gloves to prevent endogenous autoinoculation.',
    ev: 'E-51'
  },
  {
    id: 'q899',
    mod: 'm26',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'To improve staff compliance with Enhanced Barrier Precautions while protecting resident dignity and health-information privacy in nursing home corridors, how should EBP signage and PPE stations be engineered?',
    opts: [
      'Tape neon signs reading "DANGER: CANDIDA AURIS & MRSA COLONIZED" across the outside of the resident\'s bedroom door',
      'Keep EBP secret inside electronic charts with zero hallway visual cues and store gowns locked down the hall in central supply',
      'Post standardized, respectful icon-based EBP signs outside the doorway listing the 8 high-contact care activities requiring gown + gloves (WITHOUT naming confidential medical diagnoses or pathogens), mount stocked discreet gown/glove/ABHR caddies right outside the entry, and place a covered foot-pedal trash bin just inside the room near the exit',
      'Stack loose gowns on the resident\'s shared bathroom toilet tank'
    ],
    ans: 2,
    expl: 'Human-factors engineering drives EBP adherence: clear diagnosis-free precaution signs preserve resident privacy/HIPAA dignity, point-of-entry PPE caddies eliminate walking away un-gowned, and exit-side indoor trash bins prevent staff from wearing contaminated gowns into hallways.',
    ev: 'E-51'
  },
  {
    id: 'q900',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three skilled-nursing residents on different hallways acquire genetically identical Candida auris skin colonization within 3 weeks. Epidemiologic tracing shows none shared rooms, but all three used the same mechanical Hoyer fabric lift sling and shared central shower chair. What corrective bundle breaks this transmission route?',
    opts: [
      'Ban showering for all residents on Enhanced Barrier Precautions and switch exclusively to dry powder rubs',
      'Wipe the central shower chair once weekly on Sunday nights with low-level quaternary ammonium',
      'Spray shared fabric Hoyer slings lightly with air freshener between lifts',
      'Assign resident-dedicated mechanical lift slings (or launder reusable slings after EVERY single resident use), wear gown + gloves during high-contact transfers and showering, and thoroughly clean + disinfect shared shower chairs, commodes, and rehab mats after EVERY resident using an EPA List P (C. auris-active) disinfectant'
    ],
    ans: 3,
    expl: 'Shared mechanical lift slings, shower chairs, blood-pressure cuffs, and rehab plinths are notorious multi-hallway vectors for Candida auris and MRSA in nursing homes (and standard quaternary ammonium wipes often fail against C. auris—requiring EPA List P / sporicidal agents!).',
    ev: 'E-51'
  },
  {
    id: 'q901',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A nursing home resident known to be colonized with NDM-producing Klebsiella pneumoniae and Candida auris develops acute hypoxic pneumonia and is being transported by ambulance to a regional acute-care Emergency Department. What inter-facility IPC action is required BEFORE and AT transfer?',
    opts: [
      'Omit MDRO history from transfer paperwork so the receiving hospital does not delay bed assignment',
      'Explicitly communicate active/prior targeted MDRO colonization, chronic wounds, and indwelling devices to both EMS paramedics and the receiving Emergency Department/IPC team via a standardized Inter-Facility Infection Control Transfer Form + verbal handoff BEFORE arrival so immediate single-room Contact Precautions and List P disinfection are ready',
      'Wrap the resident from neck to ankles in plastic stretch film inside the ambulance',
      'Instruct EMS paramedics to leave ambulance stretcher rails uncleaned if the trip takes less than 15 minutes'
    ],
    ans: 1,
    expl: 'Silent inter-facility patient transfers between nursing homes, LTACHs, dialysis centers, and acute-care hospitals drive regional MDRO networks ("shielding one facility fails if regional handoffs are blind"); proactive standardized transfer notification prevents unrecognized open-bay ED exposures.',
    ev: 'E-51'
  },
  {
    id: 'q902',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A freestanding multi-physician outpatient orthopedic and pain-management clinic performs 120 joint and epidural injections weekly but has no written clinic-specific IPC manual and nobody assigned to audit injection practices or sterilization logs. Under CDC Guide to Infection Prevention for Outpatient Settings, what foundational governance requirement is missing?',
    opts: [
      'At least one trained individual (e.g., nurse/clinical lead with dedicated protected time and formal IPC training) must be officially designated to coordinate the clinic\'s written, setting-specific IPC policies and perform regular direct-observation competency audits of injection safety, hand hygiene, and device reprocessing',
      'Every outpatient clinic must employ three full-time PhD hospital epidemiologists on site',
      'Outpatient clinics are exempt from IPC oversight if they do not keep patients overnight past midnight',
      'Equipment vendors automatically serve as the clinic\'s legal Infection Preventionist during sales visits'
    ],
    ans: 0,
    expl: 'CDC\'s core outpatient recommendation #1 mandates that every ambulatory care facility—regardless of size—designate at least one IPC-trained individual overseeing written clinic-specific SOPs and routine observational adherence audits.',
    ev: 'E-04'
  },
  {
    id: 'q903',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An unvaccinated 4-year-old child arrives at a crowded primary-care waiting room with a 39.8 C fever, barky cough, coryza, red watery eyes, and an erythematous maculopapular rash spreading downward from the hairline and ears. What immediate reception-triage protocol prevents a waiting-room measles outbreak?',
    opts: [
      'Have the parent and child sit in the pediatric play corner until a nurse calls them for routine vitals in 25 minutes',
      'Spray virucidal disinfectant into the air while seating the next newborn checkup in the same exam room 2 minutes after exit',
      'Escort the child bare-faced down every clinic corridor to the basement radiology suite for a chest X-ray',
      'Place a well-fitting medical mask on the child (and accompanying symptomatic contacts), immediately bypass the waiting room into a negative-pressure AIIR (or closed-door single exam room exhausting outdoors if no AIIR exists, ideally using phone/car-side check-in beforehand), require fit-tested N95 respirators for ALL entering staff regardless of immunity, log exposed waiting-room contacts, and keep the room vacant post-exit for full ACH 99.9% air clearance (up to 2 hours if ACH unknown)'
    ],
    ans: 3,
    expl: 'Measles virus remains infectious suspended in exam-room and waiting-room air for up to 2 hours after the patient leaves! Front-door "Mask, Separate, Alert" triage, N95 use by all staff, exposure logging for 72-h MMR / 6-day IG post-exposure prophylaxis, and strict post-exit ACH room-fallow clearance are critical.',
    ev: 'E-02'
  },
  {
    id: 'q904',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ambulatory clinic inspection, the IPC reviewer opens a single-door dormitory-style mini-fridge in the nurse workroom and finds childhood vaccines stored inside the door racks alongside patient urine culture cups, tuberculin vials, and a staff yogurt container, monitored only by a dial thermometer checked on Mondays. Identify all critical cold-chain and IPC breaches.',
    opts: [
      'Only the yogurt container is a violation; dormitory mini-fridges maintain uniform temperatures in door shelves',
      'Dormitory bar-fridges suffer severe freezing near the exposed cooling plate and warm swings in door shelves (never use dorm fridges or door racks!); refrigerated vaccines require +2 C to +8 C inside purpose-built/acceptable units monitored via calibrated continuous digital data loggers (DDL) checked twice daily, and food/beverages OR clinical blood/urine specimens must NEVER share vaccine/medication refrigerators',
      'Urine specimens may share vaccine shelves if sealed inside biohazard zip bags on the bottom rack',
      'Refrigerated vaccines should be kept at -10 C to extend shelf life by 12 months'
    ],
    ans: 1,
    expl: 'Mixing food/drinks or biohazardous patient specimens with medications/vaccines violates OSHA/CDC infection control, while dormitory bar-fridges routinely freeze aluminum-adjuvanted vaccines near the evaporator coil and warm door racks >8 C—destroying vaccine potency silently without continuous DDL monitoring.',
    ev: 'E-02'
  },
  {
    id: 'q905',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At 7:45 AM, an outpatient immunization nurse checks the continuous digital data logger (DDL) on the clinic vaccine refrigerator and discovers the minimum temperature dropped to -2.4 C for 3 hours overnight, affecting shelves holding DTaP, Hepatitis B, inactivated polio, and pneumococcal conjugate vaccines. All vials look crystal-clear liquid when held up to the light. What is the mandatory action?',
    opts: [
      'Administer the vaccines normally because absence of visible ice crystals proves freeze-sensitive vaccines are unharmed',
      'Leave the vaccines on a warm sunny counter for 2 hours to equilibrate before morning clinic',
      'Immediately label the exposed vaccines "DO NOT USE," keep them quarantined inside a functioning +2 C to +8 C refrigerator unit (do not discard prematurely until assessed), download DDL time/temperature excursion logs, and contact vaccine manufacturers/immunization authorities—because sub-zero exposure irreversibly agglomerates aluminum adjuvants and destroys potency even without visible freezing!',
      'Shake all vials vigorously for 60 seconds and inject double doses to compensate'
    ],
    ans: 2,
    expl: 'Aluminum-adjuvanted inactivated vaccines (DTaP, Tdap, HepB, HepA, PCV, Hib, HPV) suffer irreversible adjuvant clumping and potency loss upon sub-zero freezing (<0 C) even when liquid looks normal; quarantine immediately at +2 to +8 C labeled "DO NOT USE" and obtain official manufacturer stability determination.',
    ev: 'E-02'
  },
  {
    id: 'q906',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Seven patients treated on the same Tuesday at an outpatient pain clinic develop methicillin-susceptible Staphylococcus aureus (MSSA) lumbar epidural abscesses and septic facet arthritis. Investigation reveals the clinician punctured one 50 mL preservative-free single-dose bag/vial of iohexol contrast and preservative-free bupivacaine at 7:30 AM to draw syringes for multiple patients all day—while wearing no facemask during spinal injections. Which outpatient IPC rules were broken?',
    opts: [
      'Single-dose contrast and anesthetic containers must NEVER be shared across >1 patient (1 single-dose vial = 1 patient, 1 procedure!), AND operators MUST wear a surgical facemask (plus sterile gloves and aseptic prep) whenever placing a catheter or injecting material into the spinal canal or subdural/epidural space',
      'Contrast media vials naturally harbor endogenous MSSA from factory manufacturing',
      'Wearing two pairs of unsterile gloves without a mask prevents all spinal-injection infections',
      'Single-dose contrast vials can safely supply up to 10 patients if punctured through an alcohol pad'
    ],
    ans: 0,
    expl: 'Sharing preservative-free single-dose contrast/anesthetic vials across multiple pain-clinic patients AND omitting surgical masks during lumbar puncture/spinal-epidural injections are two classic CDC "Never Events" repeatedly responsible for devastating outpatient MSSA and streptococcal epidural abscess/meningitis clusters.',
    ev: 'E-04'
  },
  {
    id: 'q907',
    mod: 'm26',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'In an outpatient gynecology clinic, medical assistants cover transvaginal endocavitary ultrasound probes with single-use latex probe covers during exams, then remove the cover afterward and wipe the probe shaft with a low-level quaternary ammonium surface disinfectant cloth instead of performing High-Level Disinfection (HLD). Why does this violate Spaulding Semicritical standards?',
    opts: [
      'Quaternary ammonium wipes dissolve piezoelectric crystals inside ultrasound transducers within a week',
      'Double-sheathing with two condoms legally eliminates the need for High-Level Disinfection',
      'Endocavitary probes are Noncritical provided ultrasound coupling gel comes from sterile packets',
      'Disposable probe sheaths/condoms exhibit documented micro-perforation rates of 1%–9% AND glove/handle contamination occurs during sheath removal—leaving high-risk HPV (types 16/18, which resist alcohol and aldehydes like OPA/glut unless H2O2/hypochlorite-validated HLD is used!), HBV, HSV, and Chlamydia on the probe; endocavitary probes ALWAYS require thorough cleaning PLUS validated High-Level Disinfection after EVERY patient despite probe-cover use'
    ],
    ans: 3,
    expl: 'Barrier sheaths do NOT downgrade a Semicritical endocavitary ultrasound probe (vaginal/rectal) to Noncritical! Every endocavitary exam requires removing the sheath carefully, cleaning all gel/organic soil, and executing FDA-cleared High-Level Disinfection (choosing HLD systems validated against oncogenic HPV, e.g., automated sonicated H2O2 mist or compatible oxidizing HLD per IFU) with full traceability logs.',
    ev: 'E-04'
  },
  {
    id: 'q908',
    mod: 'm26',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A community podiatry and dermatology clinic uses a tabletop heated "glass-bead sterilizer" and an ultraviolet (UV) light cabinet to process reusable stainless-steel nail nippers, curettes, and tissue forceps used on diabetic foot ulcers. How must an IPC auditor classify and correct these devices?',
    opts: [
      'Approve glass-bead units provided instrument handles are also wiped with 70% alcohol',
      'Immediately retire both glass-bead units and UV light boxes—neither is FDA-cleared or reliable for medical instrument sterilization (glass beads heat unevenly and leave handles/hinges unsterilized; UV fails whenever shadowed by microscopic debris or hinges); nail nippers and curettes contacting non-intact skin/blood must be cleaned, pouched, and steam-autoclaved with weekly BI monitoring',
      'Increase UV cabinet exposure from 5 minutes to 15 minutes between diabetic patients',
      'Soak nail nippers overnight in aqueous benzalkonium chloride antiseptic bowls'
    ],
    ans: 1,
    expl: 'CDC Disinfection & Sterilization guidelines explicitly reject hot glass-bead devices, domestic microwave/toaster ovens, UV cabinets, and aqueous quaternary ammonium solutions for sterilizing medical/podiatric/dental instruments; validated steam autoclaving (or dry-heat sterilizers meeting regulatory validation) is mandatory.',
    ev: 'E-04'
  },
  {
    id: 'q909',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'During winter RSV, rotavirus, and hand-foot-and-mouth disease season, a pediatric ambulatory clinic audit finds a large wicker toy chest in the waiting room filled with plush stuffed animals, cloth picture books, and shared hollow squeeze bath toys. What IPC policy should govern waiting-room play areas?',
    opts: [
      'Spray plush stuffed animals once every Friday with aerosol disinfectant spray',
      'Autoclave stuffed polyester bears at 121 C while wet',
      'Remove porous plush/fabric/fur toys and water-retaining squeeze toys completely; either encourage families to bring personal items from home OR provide only smooth, non-porous, wipeable hard-plastic toys that are cleaned and disinfected regularly (and immediately after mouthing/saliva contact) on a clean-vs-used bin rotation',
      'Dust shared toys with baby powder to absorb respiratory droplets'
    ],
    ans: 2,
    expl: 'Porous plush toys cannot be disinfected between children and act as heavy fomites for RSV, Adenovirus, Norovirus, Rotavirus, and CA-MRSA; outpatient pediatric guidelines restrict clinic toys to smooth non-porous wipeable items cleaned/disinfected per schedule (with immediate isolation of mouthed toys into a "dirty toy bin").',
    ev: 'E-04'
  },
  {
    id: 'q910',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A home-health infusion nurse visits four patients daily across private apartments—including one house with pet waste and roaches—carrying supplies in a reusable nursing bag to access tunneled central venous catheters for Outpatient Parenteral Antimicrobial Therapy (OPAT). Which home-care IPC bundle prevents bag-mediated MDRO transfer and home CLABSI?',
    opts: [
      'Keep the nursing bag out of rooms on Contact/C. diff/infestation precautions (bringing in only single-visit disposable supplies); otherwise place the wipeable nursing bag ONLY on a clean non-porous surface/disposable barrier mat, perform hand hygiene BEFORE reaching into the clean bag, scrub CVC needleless hubs vigorously >=15 s with 70% alcohol/alcoholic CHG + dry completely, and secure home sharps in an FDA-cleared rigid lockable container out of reach of children/pets',
      'Set the fabric nursing bag directly on the bedroom carpet next to the patient\'s bed and reach inside with used gloves mid-dressing change',
      'Flush home central lines with boiled tap water when commercial saline prefilled syringes run low',
      'Empty full home sharps containers into heavy glass coffee jars sealed with duct tape'
    ],
    ans: 0,
    expl: 'Home-health nursing bags become mobile cross-household vectors of MRSA, VRE, C. difficile, and bedbugs if placed directly on contaminated home floors or entered without prior hand hygiene; clean barrier mats, pre-bag hand hygiene, strict >=15-second hub disinfection, and FDA-cleared home sharps containers protect OPAT patients.',
    ev: 'E-02'
  },
  {
    id: 'q911',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'To stay on schedule in a busy outpatient oncology/infusion center, an assistant seats the 10:30 AM patient into Infusion Chair #6 while the 10:00 AM patient is still gathering their coat at the chairside table, intending to wipe the armrests around the new patient\'s elbows. Why must this overlap be strictly prohibited?',
    opts: [
      'Infusion pumps cannot reset electronic drug libraries while warm from the prior patient',
      'Outpatient infusion chairs only require disinfection at 5:00 PM closing',
      'Disinfectant fumes only work when zero humans are within 20 meters of the chair',
      'Complete station turnover requires the prior patient and ALL used supplies/tubing/sharps to vacate the treatment zone completely BEFORE cleaning and disinfecting every high-touch surface (chair armrests, recline lever, side table, IV pole/pump face, BP cuff) for the full wet contact time—seating early causes occult bloodborne (HCV/HBV) and MDRO cross-transmission'
    ],
    ans: 3,
    expl: 'High-throughput ambulatory chair/station overlap (hemodialysis, infusion, phlebotomy, dental) repeatedly drives Hepatitis C and MRSA transmission because microscopic blood droplets on armrests, tray tables, and pump keys go uncleaned when the next patient sits down prematurely.',
    ev: 'E-02'
  },
  {
    id: 'q912',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In a pediatric vaccination and urgent-care clinic, wall-mounted sharps containers are installed at 90 cm (waist height of a toddler) next to the exam table, and staff wait until needles poke up to the plastic lid opening before swapping bins. Which two corrections are mandatory under WHO/CDC sharps safety standards?',
    opts: [
      'Place open cardboard sharps boxes inside unlocked under-sink cabinets and empty loose needles into red bags daily',
      'Mount stabilized puncture-resistant sharps containers within comfortable standing/seated clinician reach at eye-level visibility YET securely out of reach of young children/toddlers (with child-resistant tortuous-path mail-slot openings), and lock/replace containers strictly at the 3/4-full mark (never overfilling, shaking, or reaching inside)',
      'Mount sharps bins at 2.3 meters near the ceiling so clinicians toss uncapped syringes upward',
      'Recap and bend every vaccination needle by hand before dropping it into a 100%-full bin'
    ],
    ans: 1,
    expl: 'Overfilled sharps containers (>3/4 full) and low child-accessible containers cause classic percutaneous needlestick injuries to healthcare workers, cleaners, and curious toddlers in pediatric exam rooms; ergonomic clinician height out of child reach + strict 3/4-fill lock-and-replace prevents both.',
    ev: 'E-37'
  },
  {
    id: 'q913',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the WHO Minimum Requirements for Infection Prevention and Control Programmes (2019), what are the non-negotiable baseline requirements even at the Primary Health Care (PHC) clinic and rural health-post level?',
    opts: [
      'Automated whole-genome sequencing, negative-pressure laminar ORs, and hydrogen-peroxide vapor robots',
      'No IPC focal person is needed until a hospital exceeds 500 inpatient beds',
      'A trained IPC link/focal person with dedicated time; clean continuous water plus functional hand hygiene stations at all points of care and within 5 meters of toilets; standard precautions + syndromic triage SOPs; PPE stocks; clean/disinfected environment and sterile/HLD medical devices; and safe 3-bin waste/sharps segregation',
      'Routine prophylactic intravenous ceftriaxone for every outpatient visit to offset lack of soap'
    ],
    ans: 2,
    expl: 'WHO Minimum Requirements establish the absolute floor below which safe healthcare cannot be delivered anywhere—ensuring primary care clinics and field centers possess a trained IPC focal person, point-of-care hand hygiene + toilet handwashing within 5 m, triage, PPE, validated sterilization, and safe waste management.',
    ev: 'E-02'
  },
  {
    id: 'q914',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Following catastrophic flooding, an NGO deploys a 120-cot humanitarian emergency field hospital serving an overcrowded internally displaced persons (IDP) camp. Where MUST syndromic infectious-disease triage be positioned, and how are incoming patients routed?',
    opts: [
      'At a shaded, open-air cross-ventilated gate screening station BEFORE the main clinic entrance—maintaining >=1–2 m spacing with handwashing at entry and immediately diverting (1) acute watery diarrhea -> Cholera/Oral Rehydration Point, (2) fever + rash -> Measles isolation tent, and (3) unexplained hemorrhage/VHF or severe ARI -> dedicated high-isolation zone',
      'Inside the center of the closed main admission tent after patients have waited 2 hours on shared wooden benches',
      'Only inside the surgical tent right before anesthesia induction',
      'Triage is deferred during the first 30 days of a humanitarian disaster so registration clerks finish paperwork first'
    ],
    ans: 0,
    expl: 'In high-density humanitarian emergencies, letting a single unscreened child with measles or adult with cholera/VHF sit inside a crowded intake tent triggers devastating camp-wide epidemics; outdoor pre-entry syndromic gate triage with immediate unidirectional diversion into dedicated isolation/ORP tents is lifesaving.',
    ev: 'E-02'
  },
  {
    id: 'q915',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a camp Vibrio cholerae O1 outbreak, an emergency Cholera Treatment Center (CTC) admits dehydrated patients passing profuse "rice-water" stools. Which operational WASH and disinfection structure prevents the CTC itself from amplifying cholera transmission?',
    opts: [
      'Placing two cholera patients head-to-toe on standard absorbent cotton mattresses and flushing raw diarrheal buckets into open rainwater ditches',
      'Zoning from low-to-high contamination with foot/hand hygiene points, nursing severe cases on washable perforated "cholera cots" draining directly into buckets pre-dosed with 0.2% (2,000 ppm) chlorine solution for excreta/vomit disinfection, disinfecting floors/cots with 0.2% chlorine, preparing ORS strictly with safe chlorinated water, and maintaining handwashing stations (soap + safe water / ABHR, or 0.05% chlorine only as emergency fallback)',
      'Administering mass intravenous metronidazole without oral rehydration solution while closing all latrines',
      'Requiring fit-tested N95 respirators without gloves because Vibrio cholerae spreads via airborne droplet nuclei'
    ],
    ans: 1,
    expl: 'Cholera transmits via high-inoculum fecal-oral contamination of water, food, hands, and surfaces (up to 10–20 L/day of stool carrying 10^8 vibrios/mL!); perforated cholera cots over 0.2%-chlorine-dosed buckets, chlorinated ORS water, strict handwashing, and segregated excreta pits stop nosocomial spread.',
    ev: 'E-58'
  },
  {
    id: 'q916',
    mod: 'm26',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A severely dehydrated patient dies in a camp Cholera Treatment Center. Grieving relatives request to take the unwashed body home immediately to perform traditional bare-handed family washing of the corpse followed by a shared communal funeral meal prepared by the washers. Why must the IPC team intervene respectfully with safe burial protocols?',
    opts: [
      'Only airborne pathogens like tuberculosis transmit during funeral preparation',
      'Vibrio cholerae dies within 30 seconds after cardiac arrest so no precautions are necessary',
      'Cholera corpses require mandatory cremation at 1,200 C regardless of religious beliefs',
      'Post-mortem sphincter relaxation releases huge volumes of hyperinfectious Vibrio cholerae intestinal fluid onto washers\' hands, clothes, and funeral food—a classic superspreading driver in cholera epidemics; trained morgue staff in PPE hygienically prepare/wash and disinfect the body (0.2% chlorine, plugging leaking orifices gently if needed per WHO/GTFCC cultural protocol) while engaging family/religious leaders respectfully and ensuring supervised handwashing without funeral food contamination'
    ],
    ans: 3,
    expl: 'Freshly shed cholera vibrios exist in a transient "hyperinfectious" physiological state lowering the infectious dose 10-to-100-fold; bare-handed corpse washing followed by communal food preparation has sparked massive funeral outbreaks, prevented by compassionate, culturally engaged hygienic body preparation in the CTC morgue.',
    ev: 'E-58'
  },
  {
    id: 'q917',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two children in an overcrowded refugee settlement present with high fever, cough, conjunctivitis, Koplik spots, and a maculopapular rash confirming Measles (Rubeola). Beyond immediate respiratory isolation away from the inpatient malnutrition ward, what two urgent public-health/clinical interventions slash camp measles mortality?',
    opts: [
      'Administer therapeutic oral Vitamin A immediately to all measles cases (2 age-adjusted doses 24 hours apart—plus a 3rd dose at 2–4 weeks if eye signs/malnutrition—cutting mortality and corneal blindness by ~50%) AND launch an immediate mass non-selective Measles-Rubella vaccination campaign targeting camp children aged 6 months to 15 years',
      'Prescribe high-dose systemic corticosteroids to all febrile children and wait 4 weeks to plan vaccination',
      'Administer oral oseltamivir to every household within 50 meters',
      'Close all camp drinking-water tap stands because measles spreads through chlorinated water'
    ],
    ans: 0,
    expl: 'In displaced and malnourished child populations, measles case-fatality rates can exceed 10%–20% from giant-cell pneumonia, diarrhea, and acute Vitamin A depletion; immediate isolation away from feeding centers, universal 2-dose Vitamin A therapy for cases, and rapid mass camp vaccination (starting at 6 months of age!) save hundreds of lives.',
    ev: 'E-02'
  },
  {
    id: 'q918',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In a humanitarian Inpatient Therapeutic Feeding Center (Stabilization Center) treating infants with severe acute malnutrition (kwashiorkor and marasmus), why do standard fever-triggered infection screens miss deadly nosocomial outbreaks, and what ward IPC rules are critical?',
    opts: [
      'Severely malnourished children mount hyperpyrexia >42 C for even minor colds',
      'Place three malnourished infants together in one cot so body heat prevents hypothermia',
      'Severe acute malnutrition blunts cellular/cytokine immunity so septic, tuberculous, or bacteremic children frequently present with HYPOTHERMIA (<35.5 C), lethargy, hypoglycemia, or poor feeding rather than fever! Strictly enforce 1 child-caregiver pair per bed (>=1–2 m apart), isolate any diarrhea/rash/cough immediately, prepare F-75/F-100 milk hygienically with safe boiled/cooled water discarding leftovers within 2 hours at ambient heat, and enforce handwashing before every feed',
      'Pre-mix a 24-hour open bucket of warm F-100 therapeutic milk at 32 C room temperature for self-service'
    ],
    ans: 2,
    expl: 'Warm nutrient-rich F-75/F-100 therapeutic milks grow >10^6 CFU/mL of Klebsiella/Enterobacter within hours at tropical room temperatures, and severely malnourished children cannot mount typical fevers—making 1-per-bed spacing, strict 2-hour milk discard/hygienic prep, and isolating infectious cases away from the feeding tent essential.',
    ev: 'E-02'
  },
  {
    id: 'q919',
    mod: 'm26',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A WASH engineer tests tap-point drinking water inside a humanitarian field hospital 30 minutes after chlorinating murky river floodwater (turbidity = 45 NTU) and finds Free Residual Chlorine (FRC) is 0.0 mg/L despite adding standard chlorine tablets. What happened, and what FRC target must be verified?',
    opts: [
      'Free residual chlorine should measure 5,000 mg/L (0.5% bleach) in patient drinking water cups',
      'Suspended clay and organic matter in turbid water (>5–20 NTU) exert massive "chlorine demand" that rapidly consumes free chlorine AND physically shields bacteria inside silt flocs—turbid water MUST first undergo coagulation/flocculation/settling + filtration to <5 NTU before chlorinating to achieve a verified point-of-use Free Residual Chlorine of 0.2–0.5 mg/L (or 0.5–1.0 mg/L during diarrheal/cholera outbreaks) at pH <8.0',
      'Turbid brown river water is safe to drink unchlorinated if stored in blue plastic barrels',
      'DPD colorimetric test tablets only turn pink in water colder than 4 C'
    ],
    ans: 1,
    expl: 'Never chlorinate muddy/turbid water blindly without measuring residual! Clarifying turbid water (<5 NTU) first via alum/PAC flocculation-filtration and confirming 0.2–0.5 mg/L free residual chlorine (0.5–1.0 mg/L in cholera/diarrheal emergencies) after >=30 min contact time guarantees ongoing residual protection against re-contamination.',
    ev: 'E-02'
  },
  {
    id: 'q920',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs'],
    bank: 'extended',
    q: 'Chlorinated water leaving a camp bladder tank tests cleanly at 0.4 mg/L FRC, yet drinking water inside the pediatric ward tests positive for thermotolerant Escherichia coli (>100 CFU/100 mL) every afternoon. Observation shows visitors scooping water out of a wide-mouthed open 100-liter plastic drum using a shared tin mug that dips visitors\' knuckles into the water. What simple engineering swap eliminates this contamination?',
    opts: [
      'Float a slice of lemon inside the open water drum to lower water pH',
      'Boil the plastic storage drum over an open diesel fire twice a day',
      'Give every visitor their own ladle to dip into the same uncovered barrel',
      'Replace open wide-mouthed dipping drums with covered, narrow-necked (or locked-lid) safe water storage containers ("Veronica buckets" / jerrycans) elevated off the floor and fitted with a bottom dispensing spigot/tap so hands and cups NEVER enter the stored water, cleaned and disinfected weekly'
    ],
    ans: 3,
    expl: 'Finger and cup dipping into wide-mouthed open water buckets introduces heavy fecal coliform loads and organic skin soil that rapidly exhaust trace chlorine; covered narrow-mouth/locked containers dispensing exclusively via a clean spigot keep treated drinking water safe at the bedside.',
    ev: 'E-02'
  },
  {
    id: 'q921',
    mod: 'm26',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'When commercial alcohol-based handrub supplies are cut off in a district hospital or humanitarian clinic, local pharmacists compound WHO Formulation I (final 80% v/v ethanol, 1.45% v/v glycerol, 0.125% v/v hydrogen peroxide) in 10-liter batches. What is the specific purpose of the 0.125% hydrogen peroxide AND the mandatory 72-hour quarantine before ward distribution?',
    opts: [
      'Alcohols cannot kill bacterial endospores (e.g., Bacillus or Clostridium spores contaminating bulk raw alcohol or reused plastic dispenser bottles); trace 0.125% H2O2 plus a mandatory 72-hour post-bottling quarantine slowly destroys contaminating spores inside the bottle BEFORE clinical use (H2O2 at 0.125% is NOT an active hand antiseptic!)',
      '0.125% H2O2 acts as the primary virucide on nurses\' skin while glycerol kills Mycobacterium tuberculosis',
      'The 72-hour hold allows ethanol to ferment into 99% pure isopropanol',
      'Glycerol concentration should be increased to 25% v/v to maximize bactericidal efficacy'
    ],
    ans: 0,
    expl: 'WHO local ABHR production guidelines highlight three critical QC steps: (1) 0.125% H2O2 + 72-hour quarantine to eliminate bacterial spores in bulk ingredients/reprocessed bottles, (2) 1.45% glycerol humectant for skin tolerance (higher glycerol slows drying and reduces efficacy!), and (3) alcoholmeter verification of final 80% ethanol or 75% isopropanol concentration.',
    ev: 'E-02'
  },
  {
    id: 'q922',
    mod: 'm26',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a 48-hour generator fuel shortage at an earthquake trauma field hospital, an operating-tent volunteer boils soiled surgical laparotomy clamps and bone curettes in an open pot of water at 100 C for 20 minutes and labels the tray "STERILE FOR SURGERY." Why must the IPC/surgical lead intervene immediately?',
    opts: [
      'Boiling at 100 C melts stainless-steel box locks within 10 minutes',
      'Adding a pinch of table salt raises open-pot boiling temperatures to 180 C',
      'Atmospheric open boiling (100 C at sea level, and even lower—e.g., 93–95 C—at high-altitude mountain camps!) achieves High-Level Disinfection ONLY and FAILS to reliably kill heat-resistant bacterial endospores such as Clostridium tetani and Clostridium perfringens (gas gangrene!); Critical surgical instruments MUST undergo pressurized saturated steam sterilization (e.g., non-electric kerosene/LPG/solar pressure-cooker autoclave reaching 121 C at 106 kPa / 15 psi with CI/BI verification)',
      'Dipping instruments in 70% alcohol and setting them on fire ("flaming") is WHO\'s recommended surgical sterilization method'
    ],
    ans: 2,
    expl: 'WHO Decontamination and Humanitarian Surgery manuals warn never to confuse boiling (100 C = HLD only, leaving Tetanus and Gas Gangrene spores viable!) or alcohol flaming (ineffective and dangerous) with sterilization; non-electric fuel-heated pressure steam autoclaves reliably reach 121 C pressurized steam anywhere without grid electricity.',
    ev: 'E-02'
  },
  {
    id: 'q923',
    mod: 'm26',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An earthquake survivor arrives 14 hours after rescue with a deep soil-contaminated thigh crush/laceration wound. After surgical irrigation and debridement of devitalized muscle, a junior clinician prepares to suture the deep wound tightly closed on Day 1 and wrap it tightly. Why is primary closure of dirty disaster/conflict wounds an extreme infectious hazard?',
    opts: [
      'Nylon sutures dissolve instantly on contact with skeletal muscle myoglobin',
      'Suturing dirty, devitalized crush or blast wounds traps low-oxygen necrotic tissue and soil endospores internally, creating ideal anaerobic conditions for lethal Clostridium perfringens gas gangrene (myonecrosis), Clostridium tetani, and necrotizing polymicrobial fasciitis—dirty trauma wounds require thorough debridement, copious sterile irrigation, tetanus vaccine +/- TIG prophylaxis, open sterile dressings, and DELAYED primary closure (e.g., Day 4–5) once clean',
      'Leaving trauma wounds covered with sterile dressings until Day 4 causes guaranteed rabies infection',
      'Topical antibiotic powder poured into dirty crush wounds allows safe airtight suturing on Day 1'
    ],
    ans: 1,
    expl: 'Humanitarian trauma surgery (ICRC/WHO standards) strictly forbids Day-1 primary suture closure of contaminated conflict, blast, or crush wounds: wide debridement of dead tissue, copious clean/sterile irrigation, tetanus immunization + immune globulin per history, clean dry dressing without tight anaerobic sealing, and delayed primary closure prevent fatal clostridial myonecrosis.',
    ev: 'E-02'
  },
  {
    id: 'q924',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To prevent maternal puerperal sepsis and fatal Neonatal Tetanus in an emergency maternity tent serving a displaced rural population with high neonatal mortality and traditional cord-dressing customs (applying ash or animal dung), which evidence-based bundle should midwives implement and teach?',
    opts: [
      'Apply topical gentamicin cream mixed with talcum powder to the umbilical stump every hour',
      'Wash newborn vernix off immediately using untreated river water',
      'Cauterize newborn umbilical stumps with heated metal spoons',
      'Enforce the WHO "Six Cleans" (clean hands, clean perineum, clean waterproof delivery surface, sterile cord-cutting blade, sterile cord tie, clean cord care), verify maternal tetanus-toxoid immunization status, and apply daily 7.1% chlorhexidine digluconate (delivering 4% chlorhexidine) to the umbilical cord stump during week 1 in high-mortality home/camp settings to block omphalitis and neonatal tetanus'
    ],
    ans: 3,
    expl: 'Puerperal Group A Streptococcus / polymicrobial sepsis and Clostridium tetani umbilical infection remain major humanitarian killers; sterile clean-delivery kits ("Six Cleans"), maternal Td vaccination, and WHO-recommended 7.1% chlorhexidine umbilical cord care in high-risk settings dramatically cut neonatal sepsis and tetanus deaths.',
    ev: 'E-02'
  },
  {
    id: 'q925',
    mod: 'm26',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'When siting and constructing the healthcare waste management compound for a 100-bed rural or humanitarian field hospital under WHO Blue Book standards, which engineering safeguards protect clinic staff, camp children, and groundwater?',
    opts: [
      'Enclose the waste zone inside a sturdy, padlocked perimeter fence inaccessible to children, scavengers, and animals; enforce 3-bin point-of-generation segregation (3/4 fill limit); construct a concrete-lined/capped sharps pit, a covered ventilated organic/placenta burial pit (>=1.5 m above high water table and >=30 m downhill/away from water sources), and a downwind dual-chamber high-temperature (>=850 C) incinerator with ash pit and handwashing/PPE station',
      'Locate open unlined placenta and infectious waste pits 5 meters uphill from the camp shallow drinking-water well without fencing',
      'Dump used syringes and blood bags alongside domestic food scraps at the camp marketplace',
      'Throw glass ampoules and pressurized aerosol canisters into a sealed steel drum over an open fire'
    ],
    ans: 0,
    expl: 'Unfenced field waste areas cause devastating pediatric scavenging needlesticks, dog/vector dispersal of infectious dressings, and groundwater contamination; a fenced, locked downwind compound >=30 m from water sources with dedicated sharps pits, placenta pits above the water table, and >=850 C dual-chamber incineration (excluding PVC/mercury/pressurized cans) meets WHO standards.',
    ev: 'E-37'
  },
  {
    id: 'q926',
    mod: 'm26',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does the WHO Safe Management of Wastes from Health-Care Activities (Blue Book) warn against burning polyvinyl chloride (PVC) IV bags, blood bags, tubing, and broken mercury thermometers inside low-temperature (<400 C) single-drum or open-pit fires?',
    opts: [
      'PVC plastics absorb atmospheric carbon dioxide and extinguish campfires immediately',
      'Low-temperature fires melt hypodermic stainless-steel needles into harmless liquid iron at 250 C',
      'Incomplete low-temperature combustion of chlorinated PVC plastics generates persistent, bioaccumulative carcinogenic polychlorinated dibenzo-p-dioxins and dibenzofurans (dioxins/furans) plus corrosive hydrogen chloride gas, while burning mercury devices volatilizes neurotoxic elemental mercury across the camp—PVC and heavy-metal waste must be segregated away from open/low-temp burning',
      'PVC smoke acts as a safe mosquito repellent around inpatient wards'
    ],
    ans: 2,
    expl: 'Chlorinated plastics (PVC blood/IV bags and tubing) burnt below 850–1,100 C without flue-gas control emit toxic dioxins and furans, and low-temperature open fires fail to destroy steel needles while dispersing toxic ash; segregate non-infectious packaging before patient contact, keep mercury out of all incinerators, and use controlled high-temp treatment or safe fenced sanitary burial in acute emergencies.',
    ev: 'E-37'
  },
  {
    id: 'q927',
    mod: 'm26',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A tropical field hospital admits 15 febrile viremic Dengue (and suspected Yellow Fever) patients alongside surgical trauma patients in naturally ventilated tents. Why must viremic Dengue/Yellow Fever inpatients sleep under insecticide-treated bed nets (ITNs) specifically DURING DAYTIME HOURS as well as night?',
    opts: [
      'Daytime bed nets shield Dengue patients from sunlight-induced photosensitivity rashes',
      'Insecticide-treated nets only work when soaked daily in 0.5% sodium hypochlorite',
      'Dengue flavivirus spreads directly person-to-person via daytime coughing droplets caught by bed nets',
      'Unlike nocturnal Anopheles malaria vectors, Aedes aegypti and Aedes albopictus mosquitoes bite aggressively DURING DAYLIGHT HOURS—if local hospital Aedes mosquitoes feed on a viremic Dengue or Yellow Fever inpatient during the day, the ward itself becomes a nosocomial vector amplification hub infecting staff and neighboring trauma patients!'
    ],
    ans: 3,
    expl: 'Hospital vector control is bidirectional IPC: screening windows, eliminating standing water around tap stands/tire ruts, rodent-proofing food stores (preventing Mastomys Lassa fever transmission!), and keeping daytime-biting Aedes mosquitoes off viremic Dengue/Yellow Fever patients via 24/7 ITNs stops hospital-acquired arboviral outbreaks.',
    ev: 'E-02'
  },
  {
    id: 'q928',
    mod: 'm26',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A rural district hospital lacking mechanical negative-pressure HVAC constructs a naturally cross-ventilated Airborne Precaution ward for smear-positive pulmonary tuberculosis patients under WHO Natural Ventilation Guidelines. Which architectural and workflow placement protects healthcare workers?',
    opts: [
      'Keep opposite windows shuttered tight to prevent drafts, place nurses\' charting desks directly downwind between patient beds and the exhaust window, and collect sputum samples inside windowless bathrooms',
      'Design high ceilings with unobstructed openings on opposite exterior walls oriented to prevailing breezes (targeting >=60 L/s/patient hourly-averaged ventilation—or >=160 L/s/patient for aerosol-generating spaces), verify airflow direction with smoke tubes, position staff workstations UPWIND ("clean air behind the clinician\'s back -> across patient -> directly outdoors"), and collect sputum in an open-air outdoor booth away from bystanders',
      'Install split-system wall air conditioners on 100% internal recirculation with all windows sealed and zero HEPA/GUV',
      'Crowd 20 TB cots into a basement corridor ventilated solely through the main outpatient lobby'
    ],
    ans: 1,
    expl: 'Well-engineered natural cross-ventilation frequently achieves >18–30+ equivalent ACH (>=60–160 L/s/patient) when opposite openings stay unobstructed; pairing directional airflow (staff always positioned upwind of the coughing patient!), outdoor sputum collection, and upper-room UVGI when breeze drops provides powerful low-resource TB protection (whereas closed-window split A/C units recirculate concentrated TB aerosols!).',
    ev: 'E-02'
  },
  {
    id: 'q929',
    mod: 'm26',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A district health clinic uses the WHO/UNICEF WASH FIT (Water and Sanitation for Health Facility Improvement Tool) 5-step cycle and scores several "0 (does not meet target)" and "1 (partially meets)" items across handwashing stations, gender-accessible latrines, and flood-prone water storage. What is the core operational philosophy of WASH FIT?',
    opts: [
      'Lock the clinic doors completely until an international donor funds a $5 million concrete hospital in 4 years',
      'Exclude cleaners and waste handlers from the WASH FIT committee because only physicians score indicators',
      'Empower a multidisciplinary local team (explicitly including cleaners, nurses, facility technicians, and gender/disability/community representatives) to risk-rank hazards—including climate shocks—and immediately execute practical low-cost incremental fixes TODAY (e.g., installing Veronica handwashing buckets, 3-bin waste labels, daily chlorine logs, privacy locks/ramps) while advocating for larger capital upgrades and re-auditing every 6–12 months',
      'Falsify all scores to "2 (meets target)" so district supervisors do not visit'
    ],
    ans: 2,
    expl: 'WASH FIT is an action-oriented continuous quality improvement cycle—not a punitive external inspection: engaging frontline cleaners and GEDSI representatives surfaces real hazards, enables immediate low-cost/high-impact IPC wins within days, builds climate resilience, and tracks measurable incremental progress.',
    ev: 'E-02'
  },
  {
    id: 'q930',
    mod: 'm26',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO Early Warning, Alert and Response (EWARS) and outpatient/humanitarian epidemic intelligence protocols, which clinical presentation at a camp clinic or ambulatory triage desk constitutes an IMMEDIATE ("zero-threshold / single-case") alert requiring same-day isolation and urgent public-health notification BEFORE waiting days for reference laboratory confirmation?',
    opts: [
      'A single suspected case of acute profuse rice-water diarrhea (suspected Cholera in a camp/non-endemic zone), suspected Measles (fever + maculopapular rash + cough/coryza/conjunctivitis), Acute Flaccid Paralysis (suspected Polio), or unexplained fever with hemorrhage/epidemiologic link (suspected VHF)',
      'A single 28-year-old adult presenting with tension headache after poor sleep',
      'Mild seasonal allergic rhinitis in two siblings during spring pollen bloom',
      'Wait until at least 50 laboratory-confirmed deaths occur before notifying district public health so false alarms are avoided'
    ],
    ans: 0,
    expl: 'Epidemic-prone high-consequence syndromes—a single suspected case of Cholera, Measles, Polio (AFP), Meningococcal meningitis cluster, or Viral Hemorrhagic Fever—carry an immediate alert threshold of ONE suspected case: isolate/contain at triage immediately and notify IPC + public health the same hour while collecting diagnostic specimens.',
    ev: 'E-04'
  }
);
