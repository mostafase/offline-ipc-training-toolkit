/* Dual License — Code structure: PolyForm Noncommercial 1.0.0 (see LICENSE) · Original instructional text: CC BY-NC-SA 4.0 (see LICENSE-CONTENT.md).
   Required Notice: Copyright (c) 2026 mostafase (https://github.com/mostafase) */
/* Offline IPC Training & Knowledge Toolkit v2.0.0
 * Quiz Bank 3: Extended Clinical Scenarios & Competency Assessment (q281-q540)
 * Modules m9-m16 (260 clinical vignettes, calculations & guideline judgments)
 */

QUIZ_QUESTIONS.push(
  // --- Module m9: Intravascular Catheters (CLABSI, PIV, Midline, Arterial, Umbilical) [q281-q313] ---
  {
    id: 'q281',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 62-year-old septic shock patient with normal renal function and normal coagulation requires an urgent non-tunneled central venous catheter (CVC) in the medical ICU for norepinephrine infusion. Which anatomical insertion site is preferred under CDC and 2022 SHEA/IDSA/APIC Compendium Essential Practices to minimize CLABSI risk?',
    opts: [
      'Femoral vein, because groin compression eliminates arterial hematoma and reduces skin flora exposure',
      'Internal jugular vein exclusively, because neck dressings remain intact longer than chest wall dressings',
      'Subclavian vein, weighing infectious and thrombotic advantages against mechanical pneumothorax risk',
      'External jugular cutdown, because surgical venous exposure prevents extraluminal biofilm migration'
    ],
    ans: 2,
    expl: 'Both CDC (2011/2017) and the 2022 SHEA/IDSA/APIC CLABSI Compendium elevate the subclavian site as the preferred non-tunneled CVC site in adult ICU patients without advanced kidney disease to reduce infectious and thrombotic complications, while avoiding the femoral vein whenever feasible.',
    ev: 'E-61'
  },
  {
    id: 'q282',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 54-year-old patient with Stage 4 chronic kidney disease (eGFR 18 mL/min/1.73 m2) is admitted with uremic pericarditis and requires urgent temporary central venous access for acute hemodialysis. Why should the subclavian vein be avoided in this specific patient?',
    opts: [
      'Subclavian cannulation causes high rates of central venous stenosis that can compromise future ipsilateral arteriovenous fistula maturation',
      'Subclavian catheters carry a threefold higher rate of Candida auris hub colonization than femoral hemodialysis catheters',
      'Heparinized dialysis blood lines cannot generate adequate laminar flow across the acute angle of the costoclavicular space',
      'Subclavian exit sites prohibit the application of chlorhexidine-impregnated sponge dressings in patients with uremia'
    ],
    ans: 0,
    expl: 'In patients with advanced chronic kidney disease or end-stage kidney disease needing acute or future hemodialysis, avoid the subclavian site and prefer the internal jugular vein because subclavian cannulation frequently induces subclavian vein stenosis, jeopardizing permanent ipsilateral AV fistula or graft access.',
    ev: 'E-61'
  },
  {
    id: 'q283',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the 2022 SHEA/IDSA/APIC CLABSI Compendium update, real-time two-dimensional ultrasound guidance for internal jugular CVC insertion is classified as an Essential Practice. Which infection-prevention requirements must accompany bedside ultrasound cannulation?',
    opts: [
      'Wiping the bare transducer footprint with 70% isopropyl alcohol and applying multi-use non-sterile ultrasound gel outside the skin puncture zone',
      'Wrapping the probe head with a sterile surgical glove finger and dispensing gel from a refilled warmer bottle kept on the code cart',
      'Applying high-level disinfection to the probe before every CVC insertion so a sterile sheath is unnecessary during venipuncture',
      'Enclosing the probe and cord inside a full-length sterile sheath and using only single-use packets of sterile ultrasound gel'
    ],
    ans: 3,
    expl: 'Ultrasound guidance reduces mechanical insertion attempts, hematomas, and subsequent CLABSI, but breaks in probe asepsis or use of multi-use non-sterile gel have caused Burkholderia and Pseudomonas outbreaks. Always pair a full sterile probe/cord cover with single-use sterile gel.',
    ev: 'E-61'
  },
  {
    id: 'q284',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During bedside PICC insertion on an oncology ward, the nurse observer completing the CLABSI insertion checklist notes that the operator donned a cap, mask, sterile gown, and sterile gloves, but placed only a 30 x 30 cm fenestrated sterile towel over the upper arm instead of a full-body sterile drape. What is the required action?',
    opts: [
      'Allow insertion to proceed because peripheral insertion of central catheters only requires localized arm draping outside the ICU',
      'Empower the observer to halt non-emergent venipuncture until a sterile full-body drape covers the patient from head to toe',
      'Proceed with insertion provided a second sterile towel is tucked beneath the axilla and documented as a minor variance',
      'Complete the insertion and schedule a prophylactic guidewire exchange within 48 hours using a full-body surgical sheet'
    ],
    ans: 1,
    expl: 'Maximal Sterile Barrier Precautions (cap, mask, sterile gown, sterile gloves, and a sterile full-body drape) apply to ALL CVC and PICC insertions regardless of ward location. Checklist observers must be empowered to stop non-emergent procedures immediately when any bundle element is omitted.',
    ev: 'E-31'
  },
  {
    id: 'q285',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A resident scrubs an adult internal jugular insertion site with >0.5% chlorhexidine gluconate (CHG) in 70% isopropyl alcohol for 30 seconds and immediately reaches for a sterile gauze pad to blot the glistening liquid so the introducer needle can enter without delay. How should the supervising clinician intervene?',
    opts: [
      'Instruct the resident to let the alcoholic CHG air-dry completely without blotting, wiping, or fanning before skin puncture',
      'Approve blotting with sterile gauze because mechanical friction during the 30-second scrub already achieved full sporicidal action',
      'Flush the wet skin with 10 mL of sterile 0.9% sodium chloride before puncture to neutralize subcutaneous alcohol stinging',
      'Apply a second coat of aqueous 10% povidone-iodine directly over the wet CHG to accelerate polymer film formation'
    ],
    ans: 0,
    expl: 'Alcoholic >0.5% CHG must air-dry completely before venipuncture to achieve maximal bactericidal skin antisepsis, ensure subsequent dressing adhesion, and prevent wet alcohol/CHG from being tracked into subcutaneous tissues. Never blot, fan, or mix CHG with iodophors.',
    ev: 'E-31'
  },
  {
    id: 'q286',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult trauma patient requires subclavian CVC placement, but the electronic health record documents confirmed IgE-mediated anaphylaxis to chlorhexidine during a prior surgical procedure. Which skin antiseptic regimen complies with CDC intravascular catheter guidelines?',
    opts: [
      'Diluted 0.12% oral chlorhexidine solution applied gently and rinsed off with sterile water after 60 seconds',
      'Hexachlorophene 3% surgical detergent emulsion left moist on the infraclavicular skin throughout cannulation',
      'Tincture of iodine, an iodophor (povidone-iodine), or 70% alcohol allowed to air-dry completely per manufacturer instructions',
      'Benzalkonium chloride 0.1% aqueous wipes followed by topical mupirocin ointment before applying the transparent dressing'
    ],
    ans: 2,
    expl: 'Any history of chlorhexidine anaphylaxis is an absolute contraindication to all CHG formulations (skin prep, CHG sponge/gel dressings, and CHG coated catheters). CDC guidelines specify tincture of iodine, an iodophor, or 70% alcohol—allowed to dry completely—as valid alternatives.',
    ev: 'E-31'
  },
  {
    id: 'q287',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU updates its central-line maintenance policy to align with the 2022 SHEA/IDSA/APIC CLABSI Compendium. How are chlorhexidine-containing CVC dressings (CHG-impregnated sponge disks or CHG gel pad transparent dressings) classified in patients older than 2 months of age?',
    opts: [
      'Reserved exclusively as a Special Approach for femoral dialysis lines when baseline CLABSI SIR exceeds 2.0',
      'Elevated to an Essential Practice for routine use on non-tunneled CVCs in patients older than 2 months of age',
      'Not Recommended unless paired with topical triple-antibiotic ointment around the dermal exit site',
      'Indicated only during the first 48 hours post-insertion and then replaced with plain dry gauze every 7 days'
    ],
    ans: 1,
    expl: 'Based on high-quality randomized trial evidence showing substantial reductions in catheter colonization and CLABSI, the 2022 SHEA/IDSA/APIC Compendium elevated chlorhexidine-containing dressings for CVCs in patients over 2 months of age from a Special Approach to an Essential Practice.',
    ev: 'E-61'
  },
  {
    id: 'q288',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A neonatologist prepares to place an umbilical venous catheter in a 25-week-gestation, 680 g preterm infant at 2 hours of life. Which skin antisepsis safety principles from CDC NICU and intravascular catheter guidelines govern this procedure?',
    opts: [
      'Apply tincture of iodine generously and cover with an occlusive CHG gel dressing to prevent early-onset staphylococcal sepsis',
      'Flood the umbilical stump with 2% CHG in 70% alcohol for 2 minutes without removing pooled fluid along the flank folds',
      'Scrub with 3% phenolic disinfectant followed by 70% alcohol so no halogen or biguanide contacts immature epidermis',
      'Strictly avoid tincture of iodine due to neonatal thyroid toxicity and weigh CHG carefully because extreme preterm skin risks severe chemical burns'
    ],
    ans: 3,
    expl: 'Tincture of iodine is contraindicated on neonates due to percutaneous iodine absorption and neonatal hypothyroidism, while extreme preterm infants (<28 weeks / <1,000 g) have an immature stratum corneum vulnerable to severe chemical burns and systemic absorption from pooled alcoholic CHG or CHG sponge dressings.',
    ev: 'E-65'
  },
  {
    id: 'q289',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Twelve hours after internal jugular CVC placement in a cirrhotic patient with thrombocytopenia, slow venous oozing persists at the exit site, so the nurse applies sterile gauze beneath tape rather than a plain transparent dressing. What is the maximum replacement interval for this gauze dressing?',
    opts: [
      'Every 7 days, matching the standard replacement schedule of transparent semipermeable polyurethane dressings',
      'Every 96 hours, synchronized with arterial pressure transducer and continuous IV administration tubing changes',
      'Every 12 hours regardless of hemostasis, accompanied by hydrogen peroxide crust debridement at each change',
      'Every 2 days (or sooner if the dressing becomes damp, loosened, or visibly soiled), switching to transparent once oozing resolves'
    ],
    ans: 3,
    expl: 'Sterile gauze dressings are preferred when a CVC site is bleeding, oozing, or diaphoretic, and must be replaced every 2 days (every 48 hours)—or immediately whenever damp, loosened, or visibly soiled—including any transparent film placed over gauze (which counts as a gauze dressing).',
    ev: 'E-31'
  },
  {
    id: 'q290',
    mod: 'm9',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical ICU implements daily bathing with 2% no-rinse chlorhexidine gluconate (CHG) cloths for all patients over 2 months of age. Which bedside nursing practice preserves the persistent antimicrobial activity of CHG on skin?',
    opts: [
      'Rinsing off CHG residue with warm tap water and ordinary bar soap 5 minutes after cloth application',
      'Using only CHG-compatible skin moisturizers and barrier creams, because anionic lotions neutralize cationic CHG molecules',
      'Wiping CHG cloths thoroughly across the conjunctiva, external auditory canal, and open full-thickness burn wounds',
      'Limiting CHG bathing exclusively to a 10 cm circle around the CVC dressing while washing the trunk with tap water from a basin'
    ],
    ans: 1,
    expl: 'Daily ICU CHG bathing (>2 months old) is a 2022 SHEA Compendium Essential Practice. Because CHG is a positively charged cationic molecule, conventional soaps and anionic skin lotions bind and inactivate its residual skin activity; staff must use CHG-compatible products and avoid eyes, ears, and mucous membranes.',
    ev: 'E-61'
  },
  {
    id: 'q291',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before administering an IV push medication through a split-septum needleless connector on a tunneled Hickman catheter, no passive antiseptic port cap is attached. Which hub-access technique meets CLABSI bundle standards?',
    opts: [
      'Scrub the connector septum and threads vigorously with 70% isopropyl alcohol, alcoholic CHG, or iodophor, allow to dry, and access only with a sterile syringe tip',
      'Connect the syringe directly without wiping provided the patient is under Contact Precautions and the lumen was flushed within the past hour',
      'Spray the hub from a pump bottle of quaternary ammonium surface disinfectant and attach the syringe while the connector remains visibly wet',
      'Disconnect the needleless connector, aspirate 3 mL of blood directly from the open female catheter luer, and reattach the uncleaned connector'
    ],
    ans: 0,
    expl: 'Intraluminal contamination via uncleaned catheter hubs is the dominant pathogenesis of CLABSI in lines dwelling beyond 7-10 days. Scrubbing the needleless connector with mechanical friction using an appropriate antiseptic (70% alcohol, alcoholic CHG, or povidone-iodine) and letting it dry before every access is mandatory.',
    ev: 'E-31'
  },
  {
    id: 'q292',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with a subclavian CVC is receiving continuous 0.9% sodium chloride and potassium chloride maintenance fluids (no blood products, lipids, or propofol). Under the synthesized CDC 2011 and 2022 SHEA Compendium Essential Practices, what is the standard replacement interval for this continuous primary IV administration set?',
    opts: [
      'Every 24 hours to prevent Gram-negative biofilm maturation inside polyvinyl chloride tubing',
      'Every 48 hours regardless of infusate composition, matching emergency peripheral catheter rules',
      'At intervals up to 7 days (not more frequently than every 96 hours unless disconnected or contaminated)',
      'Only when the central venous catheter itself is removed, even if infusion continues for 28 days'
    ],
    ans: 2,
    expl: 'Both CDC (at least every 96 hours, up to 7 days) and the 2022 SHEA Compendium (replace administration sets not used for blood, blood products, or lipid formulations at intervals up to 7 days) recognize that unnecessary frequent tubing breaks introduce hub contamination without reducing CLABSI.',
    ev: 'E-61'
  },
  {
    id: 'q293',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intubated neurocritical care patient is sedated with a continuous intravenous propofol infusion (10 mg/mL formulated in a 10% soybean oil lipid emulsion). How frequently must the dedicated IV administration tubing used to infuse propofol be replaced?',
    opts: [
      'Every 96 hours alongside the hemodynamic arterial pressure transducer set',
      'Every 6 to 12 hours, when the propofol vial is changed per manufacturer instructions',
      'Every 72 hours provided an inline 1.2-micron filter is spliced above the catheter hub',
      'Once every 7 days as long as the infusion pump channel remains continuously connected'
    ],
    ans: 1,
    expl: 'Propofol is formulated in a phospholipid-soybean oil vehicle capable of supporting rapid microbial proliferation and catastrophic extrinsic bloodstream outbreaks if contaminated. CDC guidelines mandate replacing propofol administration tubing every 6 to 12 hours or whenever the vial is changed per manufacturer IFU.',
    ev: 'E-31'
  },
  {
    id: 'q294',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical patient with post-colectomy ileus receives total parenteral nutrition via a 3-in-1 lipid-containing admixture bag hung at 18:00 through a dedicated PICC lumen. What is the maximum permissible dwell time for the IV administration set delivering this lipid-containing parenteral nutrition?',
    opts: [
      '6 hours from spiking the bag',
      '48 hours if refrigerated prior to hanging',
      '96 hours if infused via a dedicated single lumen',
      'Within 24 hours of initiating the infusion'
    ],
    ans: 3,
    expl: 'Lipid emulsions (infused alone or combined in 3-in-1 parenteral nutrition mixtures) promote rapid growth of Candida species, Malassezia furfur, and Gram-negative bacteria. CDC guidelines require replacing tubing used to administer lipid emulsions within 24 hours of initiating the infusion.',
    ev: 'E-31'
  },
  {
    id: 'q295',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A trauma patient receives 1 unit of packed red blood cells started at 10:00 through a dedicated blood administration set. Under CDC intravascular catheter infection-prevention standards, within what maximum timeframe must blood product administration sets be replaced (and unit transfusion completed)?',
    opts: [
      'Within 12 hours of spiking the first unit',
      'Within 24 hours, matching lipid parenteral nutrition sets',
      'Within 4 hours (or per blood-bank policy aligned with the 4-hour bacterial proliferation window)',
      'Within 96 hours if flushed clear with sterile 0.9% sodium chloride after transfusion'
    ],
    ans: 2,
    expl: 'Blood and blood components warmed to ambient room temperature provide a rich medium for bacterial multiplication; unit transfusions and blood administration sets are restricted to a 4-hour window (CDC also caps any blood/lipid tubing well inside 24 hours, with standard clinical transfusion sets limited to 4 hours).',
    ev: 'E-31'
  },
  {
    id: 'q296',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU patient develops a fever of 39.1 C, tender erythema, and expressed purulence at a right internal jugular CVC insertion site placed 6 days ago. Vasopressors are still required, and a fellow suggests exchanging the CVC over a guidewire through the same tract to avoid pneumothorax risk on the left side. What is the evidence-based decision?',
    opts: [
      'Do not perform a guidewire exchange across a visibly infected site; insert a new CVC at a new anatomical site and remove the infected catheter',
      'Perform the guidewire exchange after scrubbing the purulent exit tract for 2 minutes with >0.5% alcoholic CHG and swapping to a sterile gown',
      'Retain the existing catheter in situ and infuse systemic vancomycin through each lumen on a rotating 8-hour schedule for 7 days',
      'Exchange over a guidewire using a minocycline-rifampin coated catheter and send the removed catheter hub for broth culture only'
    ],
    ans: 0,
    expl: 'CDC guidelines strictly prohibit guidewire exchange in the presence of suspected catheter-related infection or exit-site purulence because sliding a new catheter through an infected subcutaneous tract immediately seeds the replacement catheter. Insert at a new site if central access remains mandatory.',
    ev: 'E-31'
  },
  {
    id: 'q297',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'To lower CLABSI rates, a unit committee proposes two new policies: (1) replacing all functioning non-tunneled CVCs on a fixed 7-day calendar schedule, and (2) giving a single IV dose of vancomycin immediately prior to every CVC insertion. How do CDC and SHEA guidelines evaluate these two proposals?',
    opts: [
      'Adopt scheduled 7-day CVC replacement via guidewire, but reject prophylactic pre-insertion IV vancomycin',
      'Reject both proposals: routine scheduled CVC replacement does not prevent CLABSI, and systemic antibiotic prophylaxis drives resistance without benefit',
      'Adopt prophylactic IV vancomycin for internal jugular lines only, and extend scheduled CVC replacement to every 14 days',
      'Adopt both proposals selectively for mechanically ventilated patients whose predicted ICU stay exceeds 10 calendar days'
    ],
    ans: 1,
    expl: 'Randomized controlled trials confirm that routine scheduled replacement of CVCs or PICCs (whether at a new site or over a guidewire) does not lower CLABSI rates and increases mechanical insertion complications, while routine systemic antimicrobial prophylaxis before insertion or during dwell is explicitly contraindicated.',
    ev: 'E-31'
  },
  {
    id: 'q298',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward nurse asks whether povidone-iodine or triple-antibiotic ointment should be applied routinely around newly inserted non-dialysis subclavian CVC sites before placing a transparent dressing. Why does the CDC guideline recommend AGAINST topical antibiotic ointments on routine CVC insertion sites?',
    opts: [
      'Topical ointments react exothermically with polyurethane catheter shafts, causing micro-fissures within 24 hours',
      'Antibiotic ointments block visual inspection of suture knots while accelerating systemic aminoglycoside nephrotoxicity',
      'Ointments leach plasticizers out of needleless connectors when fingers touch both the exit site and catheter hub',
      'Topical antibiotic ointments on routine CVCs promote fungal (Candida) colonization and antimicrobial resistance without lowering CLABSI'
    ],
    ans: 3,
    expl: 'CDC Category IB explicitly prohibits topical antibiotic ointment or creams on routine CVC insertion sites because they select for Candida species and resistant bacteria. The sole exception is hemodialysis catheter exit sites after dialysis sessions—only if compatible with catheter material and not covered by a CHG dressing.',
    ev: 'E-31'
  },
  {
    id: 'q299',
    mod: 'm9',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During multidisciplinary morning rounds on a general medicine ward, a patient transferred out of the ICU 2 days ago is eating breakfast, taking oral medications, and retaining a triple-lumen right subclavian CVC solely for convenient morning phlebotomy and "just-in-case" access. What is the correct CLABSI bundle action?',
    opts: [
      'Remove the nonessential CVC promptly today; routine blood draws or hypothetical future need are invalid indications to retain a central line',
      'Keep the CVC capped with heparin flushes until hospital discharge to spare the patient peripheral venipuncture discomfort',
      'Exchange the triple-lumen CVC over a guidewire to a single-lumen CVC so phlebotomy can continue with fewer hubs',
      'Retain the CVC for another 72 hours while applying a daily chlorhexidine bath on the general medicine ward'
    ],
    ans: 0,
    expl: 'Every additional catheter-day carries cumulative CLABSI and deep-vein thrombosis risk. Daily structured review of line necessity with prompt removal of nonessential catheters—and choosing the minimum number of lumens needed at insertion—is a cornerstone Essential Practice.',
    ev: 'E-61'
  },
  {
    id: 'q300',
    mod: 'm9',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A motor-vehicle trauma patient arrives in the emergency department with an 18-gauge antecubital peripheral IV inserted rapidly inside a moving ambulance where adherence to aseptic skin preparation could not be ensured. Within what maximum timeframe must this catheter be replaced at a new site?',
    opts: [
      'Within 96 hours, matching routine adult short peripheral venous catheter policy',
      'Within 7 days, provided the dressing is reinforced with a chlorhexidine sponge disk on arrival',
      'As soon as clinically possible and no later than 48 hours after insertion',
      'Only if clinical signs of suppurative thrombophlebitis or bloodstream infection develop'
    ],
    ans: 2,
    expl: 'When adherence to aseptic technique cannot be ensured (such as catheters inserted during a prehospital or bedside resuscitation emergency), CDC guidelines mandate replacing the catheter as soon as the patient is stabilized and no later than within 48 hours.',
    ev: 'E-63'
  },
  {
    id: 'q301',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient with osteomyelitis requires 14 days of intravenous ceftriaxone (non-vesicant, iso-osmolar), while a second patient requires 10 days of high-osmolarity central total parenteral nutrition (1,100 mOsm/L). How should vascular access devices be selected under CDC catheter guidelines?',
    opts: [
      'Rotate short peripheral IVs every 48 hours in both patients to avoid central-line surveillance reporting',
      'Insert a femoral non-tunneled CVC in both patients to preserve upper-extremity veins',
      'Place a midline catheter in both patients because therapy exceeds 6 days and midlines tolerate any osmolarity',
      'Select a midline or PICC for the >6-day ceftriaxone course, but use a central catheter (e.g., PICC/CVC) for high-osmolarity central TPN'
    ],
    ans: 3,
    expl: 'CDC guidelines recommend using a midline catheter or PICC instead of short peripheral catheters when IV therapy will likely exceed 6 days. However, midline tips terminate in peripheral upper-arm veins (below the axilla) and cannot infuse continuous vesicants or high-osmolarity central TPN, which require central cavoatrial termination.',
    ev: 'E-63'
  },
  {
    id: 'q302',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital transitions its adult medical-surgical short peripheral IV (PIV) policy from routine 72-96 hour rotation to clinically indicated replacement. Under CDC intravascular catheter guidance, what operational safeguard is mandatory for clinically indicated adult PIV retention to remain safe?',
    opts: [
      'Strict shift-by-shift visual inspection and palpation of the dressing/site for pain, erythema, warmth, induration, or palpable venous cord, with immediate removal upon any phlebitis sign or termination of IV therapy',
      'Weekly routine aspiration of 2 mL of blood from every short peripheral IV to screen for subclinical coagulase-negative staphylococcal colonization',
      'Daily application of mupirocin ointment beneath gauze wraps so peripheral catheters can remain uninspected for up to 14 days',
      'Mandatory prophylactic oral cephalexin whenever an adult forearm peripheral IV dwells beyond 96 hours'
    ],
    ans: 0,
    expl: 'CDC states there is no need to replace adult short PIVs more frequently than every 72-96 hours, and facilities adopting clinically indicated replacement must enforce rigorous shift-by-shift site assessment (visual through transparent dressing or dressing removal if opaque plus palpation) and prompt removal of idle or symptomatic PIVs to prevent S. aureus PIV-BSI.',
    ev: 'E-63'
  },
  {
    id: 'q303',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an overnight hypotensive episode in an adult patient, a nurse places a 20-gauge short peripheral IV into a dorsal foot vein because forearm veins were vasoconstricted. Once the patient is warm and normotensive the next morning, what does CDC guidance recommend regarding this lower-extremity PIV?',
    opts: [
      'Leave the foot PIV in place for 96 hours as long as the patient wears compression stockings while ambulating',
      'Flush the foot PIV with diluted heparin every 6 hours to counteract lower-limb venous stasis',
      'Replace the lower-extremity catheter to an upper-extremity site as soon as possible in adult patients',
      'Convert the dorsal foot PIV over a guidewire into a pedal arterial pressure monitoring line'
    ],
    ans: 2,
    expl: 'In adults, upper-extremity veins are the preferred sites for short peripheral catheters; lower-extremity PIVs carry substantially higher risks of thrombophlebitis, infiltration, and tissue necrosis (especially in vascular/diabetic disease) and should be relocated to an upper-extremity site as soon as feasible.',
    ev: 'E-63'
  },
  {
    id: 'q304',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 2-year-old child hospitalized with bronchiolitis has a 24-gauge dorsal hand peripheral IV that has functioned smoothly for 96 hours with zero tenderness, swelling, erythema, or leakage. Another 24 hours of IV hydration is needed. What is the correct management of this pediatric PIV?',
    opts: [
      'Remove and resite the PIV immediately because 96 hours is a mandatory upper limit across all age groups',
      'Leave the pediatric PIV in place and replace it only if clinically indicated (e.g., phlebitis, infiltration, or occlusion)',
      'Exchange the hand PIV over a sterile wire to avoid subjecting the toddler to a fresh skin puncture',
      'Keep the PIV only if daily blood cultures drawn from the catheter hub confirm sterility'
    ],
    ans: 1,
    expl: 'Unlike scheduled rotation policies historically used in adults, CDC Category IB explicitly directs clinicians to leave peripheral venous catheters in place in pediatric patients until IV therapy is completed, replacing them ONLY when clinically indicated by complications such as phlebitis or infiltration.',
    ev: 'E-63'
  },
  {
    id: 'q305',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ultrasound-guided basilic midline catheter was placed 8 days ago in an adult receiving intravenous vancomycin at a diluted peripheral-safe concentration. The site is non-tender with an intact transparent dressing and brisk blood return, and 4 days of therapy remain. How should the midline be managed?',
    opts: [
      'Remove and insert a contralateral midline today because midline catheters must be rotated every 7 days',
      'Advance the midline tip 15 cm deeper into the superior vena cava at the bedside to extend its permissible dwell',
      'Retain the midline catheter; midlines are replaced only when there is a specific clinical indication',
      'Cover the midline exit site with opaque elastic wrap and suspend daily palpation until Day 14'
    ],
    ans: 2,
    expl: 'Midline catheters exhibit lower phlebitis rates than short PIVs and lower bloodstream infection rates than CVCs; per CDC guidelines, midline catheters are replaced ONLY when there is a specific clinical indication (e.g., pain, induration, purulence, occlusion, or suspected BSI), never on a routine calendar schedule.',
    ev: 'E-63'
  },
  {
    id: 'q306',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intensivist prepares to insert a continuous arterial blood pressure catheter in an adult shock patient. How do CDC site-selection preferences and sterile barrier precautions compare between radial arterial and femoral arterial cannulation?',
    opts: [
      'Femoral arterial access has lower infection rates than radial access and requires only clean non-sterile exam gloves',
      'Prefer radial, brachial, or dorsalis pedis sites over femoral/axillary in adults; use minimum cap, mask, sterile gloves, and small fenestrated drape for radial, and maximal sterile barriers (including sterile gown and large sheet) for femoral or axillary arterial insertion',
      'Both radial and femoral arterial insertions may be performed with sterile gloves alone without a mask or cap',
      'Brachial and dorsalis pedis arterial lines must be replaced every 48 hours, whereas femoral arterial lines are changed weekly'
    ],
    ans: 1,
    expl: 'CDC guidelines recommend radial, brachial, or dorsalis pedis sites over femoral or axillary arterial sites in adults to reduce infection risk, requiring at least cap, mask, sterile gloves, and a small sterile fenestrated drape for peripheral arterial sites—and full Maximal Sterile Barrier Precautions for femoral or axillary arterial cannulation.',
    ev: 'E-63'
  },
  {
    id: 'q307',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ICU safety audit, an Infection Preventionist discovers a disposable radial arterial pressure transducer in continuous use for 6 days and notes a 500 mL bag of 5% dextrose in water (D5W) pressurized at 300 mmHg as the continuous flush solution. Which two corrective actions are required?',
    opts: [
      'Change transducers every 14 days and add potassium chloride to the D5W bag to raise osmolarity against bacteria',
      'Change only the plastic pressure bag cuff every 48 hours while keeping D5W connected for up to 7 days',
      'Sterilize the disposable transducer in glutaraldehyde every 72 hours and switch the flush bag to 10% dextrose',
      'Replace disposable or reusable transducers, tubing, continuous-flush device, and flush solution every 96 hours, and NEVER use dextrose-containing solutions in pressure-monitoring flush lines'
    ],
    ans: 3,
    expl: 'CDC guidelines mandate replacing arterial/hemodynamic transducers and all associated tubing, continuous-flush devices, and flush solutions at 96-hour intervals, and strictly prohibit dextrose-containing solutions in pressure-monitoring circuits because dextrose fuels rapid Gram-negative bacterial proliferation (and causes spurious severe pseudohyperglycemia triggering fatal insulin errors).',
    ev: 'E-63'
  },
  {
    id: 'q308',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Frequent arterial blood gas samples are drawn from a ventilated ARDS patient\'s radial arterial catheter. Which pressure-monitoring system configuration minimizes extrinsic hub contamination and arterial catheter-related bloodstream infection?',
    opts: [
      'Using a closed, needleless continuous-flush sampling system rather than an open stopcock system, disinfecting the sampling port before every access',
      'Leaving an uncapped 3-mL waste syringe permanently attached to an open 3-way stopcock port to avoid repeated port handling',
      'Rinsing reusable stopcock caps in a bedside cup of 70% alcohol between arterial blood gas draws',
      'Opening the transducer dome daily to calibrate zero atmospheric pressure directly with a non-sterile saline syringe'
    ],
    ans: 0,
    expl: 'Open 3-way stopcocks and syringes left attached as makeshift caps are classic sources of Serratia, Enterobacter, and Pseudomonas ICU outbreaks. CDC recommends closed continuous-flush systems over open stopcocks, aseptic disinfection of diaphragms/ports before access, and sterile dead-ender caps on any unused ports.',
    ev: 'E-63'
  },
  {
    id: 'q309',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A preterm neonate has an umbilical arterial catheter (UAC) placed shortly after birth for blood gas monitoring and arterial blood pressure tracking. Under CDC intravascular catheter guidelines, what is the recommended maximum dwell duration for a UAC, and how should ischemic signs in the toes be handled?',
    opts: [
      'Keep UACs in place for no more than 5 days, and remove immediately—without replacing—if any signs of CRBSI, vascular insufficiency in the lower extremities, or thrombosis appear',
      'Maintain UACs routinely up to 14 days, exchanging over a guidewire if transient cyanosis of the toes occurs',
      'Limit UAC dwell to 24 hours maximum and flush exclusively with preservative-containing bacteriostatic saline',
      'Retain UACs up to 28 days provided high-dose systemic vancomycin prophylaxis is infused continuously'
    ],
    ans: 0,
    expl: 'CDC Category II/IB guidance specifies managing umbilical arterial catheters so they remain in place for <=5 days when possible, adding low-dose heparin (0.25-1.0 U/mL) to maintain patency, and removing—never replacing—the UAC immediately upon any sign of bloodstream infection, thrombosis, or lower-limb vascular insufficiency.',
    ev: 'E-63'
  },
  {
    id: 'q310',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 900 g neonate in the NICU has an umbilical venous catheter (UVC) placed on Day 1 for parenteral nutrition. Assuming strict aseptic maintenance and zero signs of infection or thrombosis, up to how many days may a UVC remain in place under CDC guidelines before transitioning to a PICC if central access is still needed?',
    opts: [
      'Up to 48 hours maximum',
      'Up to 5 days, identical to umbilical arterial catheters',
      'Up to 14 days when managed aseptically, removing sooner as soon as no longer needed',
      'Up to 30 days until full enteral fortification is achieved'
    ],
    ans: 2,
    expl: 'While umbilical venous catheters should be removed as soon as no longer necessary, CDC guidelines state they can be used up to 14 days if managed aseptically (compared with <=5 days for umbilical arterial catheters). If central access is still needed at 14 days, remove the UVC and place a PICC.',
    ev: 'E-63'
  },
  {
    id: 'q311',
    mod: 'm9',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a supply-cost review in an ambulatory infusion clinic, a supervisor proposes hanging one 1,000 mL IV bag of 0.9% sodium chloride at the central nursing station each morning so nurses can wipe the port and withdraw individual 10 mL catheter flushes using sterile syringes for each patient. How must the IPC lead respond?',
    opts: [
      'Approve the workflow provided nurses change the withdrawal needle every time and discard the bag after 8 hours',
      'Prohibit the practice immediately: IV infusion bags must NEVER be used as a common-source supply for multiple patients; use single-patient prefilled sterile flush syringes',
      'Allow the 1,000 mL common-source flush bag only if kept inside a laminar-airflow hood with a vented dispensing pin',
      'Permit common-source saline bags exclusively for peripheral IVs while reserving prefilled syringes for central lines'
    ],
    ans: 1,
    expl: 'Using single-patient IV fluid bags as common-source flush supplies for multiple patients is a classic cause of catastrophic Hepatitis B, Hepatitis C, and bacterial bloodstream outbreaks. CDC Safe Injection Practices (One & Only Campaign) mandate single-use, single-patient saline flush syringes.',
    ev: 'E-08'
  },
  {
    id: 'q312',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A burn-trauma ICU documents >96% adherence across all Essential CLABSI Practices (ultrasound guidance, subclavian preference, MSBP, alcoholic CHG prep, CHG dressings, daily CHG bathing, hub scrubbing, and daily line-removal audits), yet its CLABSI SIR remains 1.75. Which intervention represents an appropriate 2022 SHEA Compendium Special Approach?',
    opts: [
      'Administering oral fluconazole and intravenous cefazolin daily for the entire dwell of every central line',
      'Replacing all functioning CVCs over a guidewire every 72 hours throughout the burn ICU',
      'Switching skin antisepsis from alcoholic CHG to non-sterile tap water and castile soap',
      'Deploying antiseptic- or antimicrobial-impregnated CVCs (e.g., minocycline-rifampin or CHG-silver sulfadiazine) or passive antiseptic port-protector caps'
    ],
    ans: 3,
    expl: 'When CLABSI rates remain unacceptably high despite verified high reliability of Essential Practices, the 2022 SHEA Compendium outlines Special Approaches including antiseptic/antimicrobial-impregnated CVCs, passive antiseptic barrier caps on needleless connectors, and antimicrobial lock therapy for selected long-term catheters.',
    ev: 'E-61'
  },
  {
    id: 'q313',
    mod: 'm9',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'When stabilizing a newly placed PICC or CVC at the skin exit site, why does CDC intravascular catheter guidance recommend a sutureless securement device over cutaneous silk or nylon sutures whenever clinically feasible?',
    opts: [
      'Sutureless securement devices eliminate percutaneous suture-tract micro-abscesses around the hub and prevent operator needlestick injuries',
      'Cutaneous nylon sutures chemically neutralize chlorhexidine gluconate sponge dressings within 12 hours of contact',
      'Sutureless adhesive anchors allow CVCs to remain in place without any transparent or gauze dressing over the venipuncture site',
      'Sutured catheters cannot be imaged accurately on portable chest radiographs to confirm cavoatrial tip position'
    ],
    ans: 0,
    expl: 'Skin sutures adjacent to the catheter exit site create foreign-body percutaneous micro-tracts that rapidly colonize with skin flora—increasing catheter-related BSI—while exposing inserting clinicians to hollow/curved suture needlesticks. Sutureless securement devices reduce both infection and sharps injuries.',
    ev: 'E-31'
  },

  // --- Module m10: CAUTI, VAE & NV-HAP Prevention [q314-q346] ---
  {
    id: 'q314',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which of the following four hospitalized patients meets a valid CDC/HICPAC appropriate clinical indication for inserting an indwelling urethral (Foley) catheter?',
    opts: [
      'An 82-year-old medical ward patient with dementia, urinary incontinence, and intact sacral skin whose family requests dry sheets overnight',
      'A stable ambulatory heart-failure patient on a telemetry floor receiving oral furosemide whose 24-hour urine volume can be measured via bedside commode',
      'An incontinent ICU patient with an open Stage IV sacral pressure ulcer where urinary diversion is needed to assist perineal wound healing',
      'A routine diagnostic urine culture request in a cooperative elderly woman who needs 15 minutes of assistance to walk to the restroom'
    ],
    ans: 2,
    expl: 'CDC appropriate Foley indications are strictly limited to: acute urinary retention/obstruction, accurate hourly output in critically ill patients, selected surgical procedures (removed <=24h postop when possible), assisting healing of open sacral/perineal wounds in incontinent patients, prolonged strict immobilization (unstable spine/pelvic trauma), and end-of-life comfort.',
    ev: 'E-32'
  },
  {
    id: 'q315',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Six hours after lumbar laminectomy, an alert patient has not yet voided spontaneously and reports mild suprapubic fullness. Instead of immediately inserting an indwelling Foley catheter, which evidence-based diagnostic and management step aligns with the 2023 SHEA CAUTI Compendium?',
    opts: [
      'Administer prophylactic intravenous ciprofloxacin and wait another 12 hours before assessing bladder volume',
      'Insert a three-way continuous irrigation Foley catheter for 72 hours to retrain detrusor tone',
      'Apply vigorous Credé suprapubic manual compression every 30 minutes until overflow incontinence occurs',
      'Perform portable bladder ultrasound scanning to quantify post-void/retention volume, using intermittent straight catheterization only if volume exceeds protocol threshold'
    ],
    ans: 3,
    expl: 'Portable bladder ultrasound scanners prevent unnecessary catheterizations when bladder volume is low and guide targeted single intermittent straight catheterization when post-operative urinary retention occurs, avoiding prolonged indwelling catheter dwell.',
    ev: 'E-61'
  },
  {
    id: 'q316',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical ward notes that uncomplicated colectomy and orthopedic arthroplasty patients routinely keep their intraoperative Foley catheters until postoperative Day 4 simply because busy surgical teams forget to write removal orders. Which high-reliability system intervention directly resolves this gap?',
    opts: [
      'Requiring Infection Preventionists to page the chief surgical resident individually for every catheterized patient each evening',
      'Implementing an EHR daily catheter reminder paired with a nurse-driven Foley removal protocol empowering nurses to remove catheters once clinical criteria cease',
      'Replacing every postoperative Foley with a suprapubic cystostomy tube in the post-anesthesia care unit',
      'Scheduling automatic urine cultures every 48 hours on all postoperative catheters to justify removal when bacteriuria appears'
    ],
    ans: 1,
    expl: 'Both CDC (Cat IB) and the 2023 SHEA CAUTI Compendium identify automated daily EHR reminders/stop-orders combined with nurse-driven removal protocols as high-impact Essential Practices that cut unnecessary catheter-days and CAUTI by 30%-50% without increasing re-catheterization harm.',
    ev: 'E-61'
  },
  {
    id: 'q317',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult ICU patient without hematuria or blood clots requires indwelling urethral catheterization for cardiogenic shock monitoring. Which catheter gauge and post-insertion stabilization method follow CDC CAUTI prevention guidelines?',
    opts: [
      'Use a 22-French large-bore catheter left unsecured so gravity pulls the balloon snugly against the bladder trigone',
      'Use a 24-French three-way catheter taped tightly to the bedrail to keep tension on the prostatic urethra',
      'Use the smallest bore catheter possible (e.g., 14-16 Fr consistent with good drainage) and secure the catheter to the patient\'s thigh/abdomen to prevent urethral traction',
      'Use a silicone-elastomer 20-French catheter lubricated with non-sterile multi-patient petroleum jelly'
    ],
    ans: 2,
    expl: 'Unless medically indicated (e.g., heavy clot hematuria in urologic bleeding), always select the smallest bore catheter possible with a standard 10 mL balloon inflation to minimize urethral mucin-sheath ischemia and bladder-neck trauma, and secure the catheter immediately to prevent pistoning and traction.',
    ev: 'E-32'
  },
  {
    id: 'q318',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How does CDC CAUTI guidance distinguish insertion technique for indwelling urethral catheters in acute-care hospitals versus chronic intermittent self-catheterization performed by outpatients with neurogenic bladder at home?',
    opts: [
      'Both acute-care hospital Foley insertion and home self-catheterization may be performed with non-sterile exam gloves and tap water',
      'Home intermittent self-catheterization requires full surgical gowning, whereas hospital ED Foley insertion requires only clean technique',
      'Both settings mandate single-use ethylene-oxide sterilized catheters coated with silver-alloy hydrogel',
      'Acute-care hospital insertion requires strict aseptic technique and sterile equipment (including single-use sterile lubricant), whereas clean (non-sterile) technique is acceptable for chronic outpatient self-catheterization'
    ],
    ans: 3,
    expl: 'In the acute-care hospital environment (high MDRO prevalence and cross-transmission risk), indwelling catheters must be inserted using strict aseptic technique and sterile supplies (sterile gloves, drape, periurethral cleaning solution, and single-use sterile lubricant packet), whereas clean technique is an established safe alternative for chronic home self-catheterization.',
    ev: 'E-32'
  },
  {
    id: 'q319',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While turning a delirious inpatient, the nurse discovers that the Foley catheter has been pulled completely apart from the drainage bag tubing at the pre-sealed junction, with both open ends resting on the bedsheet. What is the correct CDC-compliant action?',
    opts: [
      'Replace the catheter and the sterile closed collecting system using aseptic technique and sterile equipment',
      'Scrub both disconnected ends for 15 seconds with 70% alcohol swabs and reconnect the existing catheter to the bag',
      'Attach a new drainage bag to the disconnected catheter after flushing 30 mL of povidone-iodine up the catheter lumen',
      'Leave the existing catheter in place, reconnect the tubing, and administer a single prophylactic dose of oral fosfomycin'
    ],
    ans: 0,
    expl: 'Maintaining a continuously closed sterile drainage system is the single most important historic breakthrough in CAUTI prevention. Whenever breaks in aseptic technique, accidental disconnection, or leakage occur, CDC Category IB directs replacing both the catheter and collecting system using aseptic technique and sterile supplies.',
    ev: 'E-32'
  },
  {
    id: 'q320',
    mod: 'm10',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient transporter prepares to wheel a catheterized patient to radiology and unhooks the urinary drainage bag from the bedframe. Which handling practice protects the patient from CAUTI during transport and bedside care?',
    opts: [
      'Rest the unclamped drainage bag flat on the patient\'s lower abdomen between the stretcher rails during hallway transport',
      'Keep the collecting bag below the level of the bladder at all times—suspended off the floor—with unobstructed tubing free of kinks',
      'Place the drainage bag directly on the clean stretcher floor shelf and coil excess tubing beneath the patient\'s hip',
      'Disconnect the drainage bag before transport and insert a sterile plastic spigot plug into the Foley funnel'
    ],
    ans: 1,
    expl: 'Raising an unclamped urinary drainage bag to or above bladder level (such as resting it on the patient\'s abdomen or bed during transport) causes immediate retrograde hydrostatic reflux of colonized bag urine into the bladder, while resting the bag on the floor contaminates the emptying spigot.',
    ev: 'E-32'
  },
  {
    id: 'q321',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an environmental and device rounds audit in a 2-bed ward room, an IPC nurse observes a nursing assistant draining Patient A\'s Foley bag and then walking directly to Patient B\'s bed with the same plastic graduated cylinder, touching the drainage spigot against the inside rim to steady flow. Which two hazards occurred?',
    opts: [
      'Airlock disruption of the anti-reflux valve and premature degradation of silicone catheter elasticity',
      'Cross-transmission via a shared uncleaned measuring pitcher and retrograde spigot contamination from contacting the container rim',
      'False elevation of specific gravity readings and back-pressure rupture of the Foley retention balloon',
      'Depletion of bladder mucosal glycosaminoglycans and dilution of urinary nitrites'
    ],
    ans: 1,
    expl: 'Shared urine-measuring graduates are a notorious vehicle for hospital outbreaks of VRE, ESBL Klebsiella, and carbapenemase-producing Pseudomonas. CDC mandates using a separate, clean collecting container for each patient and preventing the drainage spigot from touching the nonsterile container during emptying.',
    ev: 'E-32'
  },
  {
    id: 'q322',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly hired ICU nurse asks whether the urinary meatus of catheterized female patients should be painted twice daily with 10% povidone-iodine or coated with silver sulfadiazine cream to block ascending periurethral bacteria. What do CDC CAUTI guidelines recommend for daily meatal care?',
    opts: [
      'Routine hygiene—cleansing the meatal surface with soap and water during daily bathing or showering—without routine periurethral antiseptics or antimicrobial ointments',
      'Twice-daily scrubbing of the urethral meatus with >0.5% chlorhexidine in 70% alcohol for 30 seconds',
      'Continuous gauze packing soaked in 0.25% acetic acid wrapped around the catheter-meatus junction',
      'Thrice-daily application of topical polymyxin-bacitracin ointment to prevent Gram-negative colonization'
    ],
    ans: 0,
    expl: 'Randomized trials demonstrate that vigorous periurethral cleaning with povidone-iodine, chlorhexidine, or antibiotic creams while a catheter is in place does NOT reduce CAUTI and may irritate urethral mucosa, increasing colonization. Routine gentle cleansing during daily bathing is recommended (note alcoholic CHG is NEVER used on mucous membranes!).',
    ev: 'E-32'
  },
  {
    id: 'q323',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A medical patient with a chronic indwelling Foley catheter has cloudy urine without hematuria or mechanical blockage. A resident proposes routine daily normal-saline + gentamicin bladder irrigation and instilling 30 mL of 3% hydrogen peroxide into the drainage bag after each emptying. How should this order be evaluated?',
    opts: [
      'Approve gentamicin irrigation only, because drainage-bag hydrogen peroxide crystallizes PVC tubing',
      'Approve drainage-bag hydrogen peroxide, but substitute sterile water for gentamicin bladder irrigation',
      'Approve both interventions whenever urinalysis reveals >20 white blood cells per high-power field',
      'Reject both: routine antimicrobial/saline bladder irrigation and adding antiseptics or antimicrobials to the urinary drainage bag are NOT recommended and fail to reduce CAUTI'
    ],
    ans: 3,
    expl: 'CDC Category II/IB guidelines explicitly recommend AGAINST bladder irrigation with antimicrobials to prevent infection (continuous closed irrigation is used ONLY when physical blood-clot obstruction is anticipated, e.g., post-prostate/bladder surgery) and AGAINST adding antiseptic or antimicrobial solutions to urinary drainage bags.',
    ev: 'E-32'
  },
  {
    id: 'q324',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with a high cervical spinal cord injury in neuro-rehabilitation still requires an indwelling urethral catheter while bladder management transitions. Should the catheter and drainage bag be changed on a routine fixed calendar schedule (e.g., every 14 or 30 days) solely to prevent infection?',
    opts: [
      'Yes—replace every 7 days in acute wards and every 14 days in rehabilitation units',
      'Yes—replace the drainage bag every 72 hours while keeping the urethral catheter for 30 days',
      'No—do not change indwelling catheters or drainage bags at routine, fixed intervals; replace based on clinical indications such as infection, obstruction, or closed-system compromise',
      'Yes—perform routine fortnightly catheter changes preceded by a single oral dose of ciprofloxacin'
    ],
    ans: 2,
    expl: 'CDC guidelines advise against changing indwelling urinary catheters or drainage bags at arbitrary fixed calendar intervals; instead, replace them only for clinical indications (symptomatic infection requiring biofilm removal, encrustation/obstruction, or breach of the closed drainage system).',
    ev: 'E-32'
  },
  {
    id: 'q325',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A septic ICU patient with localizing costovertebral angle tenderness requires a 10 mL urine specimen for microbiological culture and susceptibility testing. What is the ONLY acceptable aseptic method to collect this culture specimen from an indwelling catheter system?',
    opts: [
      'Drain fresh urine directly from the bottom spigot of the collection bag after wiping the spout with alcohol',
      'Briefly disconnect the Foley-to-tubing junction over a sterile specimen cup to catch free-flowing ureteral urine',
      'Puncture the soft latex shaft of the catheter distally with a 21-gauge hypodermic needle and aspirate',
      'Scrub the needleless sampling port on the catheter tubing with disinfectant, allow to dry, and aspirate urine with a sterile syringe/adapter'
    ],
    ans: 3,
    expl: 'Never collect urine cultures from the drainage bag (stagnant polymicrobial multiplication) and never break the closed catheter-tubing junction! Aspirate small-volume microbiological specimens through the disinfected needleless sampling port (large volumes for non-culture special chemistry tests may be drawn aseptically from the bag).',
    ev: 'E-32'
  },
  {
    id: 'q326',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During evening rounds, a nurse reports that an afebrile, hemodynamically stable trauma patient with a Foley catheter has dark, foul-smelling urine with visible mucus threads, but zero suprapubic tenderness, flank pain, or mental status change. Under 2023 SHEA CAUTI diagnostic stewardship, what is the appropriate action?',
    opts: [
      'Send an immediate stat urine culture and initiate empiric intravenous ceftriaxone pending 48-hour results',
      'Do NOT send a urine culture based on odor, cloudiness, or sediment alone; assess hydration status and review whether the Foley can be removed',
      'Replace the Foley catheter immediately and send paired cultures from both the old and new catheters',
      'Order urinalysis with automatic reflex to urine culture whenever leukocyte esterase exceeds trace positivity'
    ],
    ans: 1,
    expl: 'Urine odor, cloudiness, concentration, and asymptomatic pyuria are unreliable indicators of infection in catheterized patients (nearly 100% develop bacteriuria by 30 days at 3%-10%/day). Culturing odor/cloudiness without clinical signs drives unnecessary antibiotics, C. difficile, and false-positive surveillance CAUTIs.',
    ev: 'E-61'
  },
  {
    id: 'q327',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient whose indwelling Foley catheter has been in place for 14 days develops urosepsis (39.3 C, rigor, new hypotension, CVA tenderness, negative chest and line workup). Ongoing hourly output monitoring remains necessary during resuscitation. When and how should the urine culture be obtained?',
    opts: [
      'Aspirate the culture from the 14-day-old catheter port first, start meropenem, and keep the old catheter in place to avoid bacteremia',
      'Start intravenous antibiotics immediately and wait 24 hours for defervescence before exchanging the catheter and culturing',
      'Remove the biofilm-laden 14-day catheter first, insert a fresh sterile catheter (since ongoing catheterization is clinically required), and collect the urine culture through the newly placed catheter port before starting empiric antimicrobials',
      'Collect urine from the existing drainage bag and flush the 14-day catheter with amphotericin B solution'
    ],
    ans: 2,
    expl: 'Indwelling catheters in place >7-14 days harbor dense polymicrobial intraluminal biofilm that does not accurately reflect true bladder tissue pathogens and shields organisms from antibiotics. Replacing the old catheter BEFORE collecting the culture and starting therapy improves clinical resolution and prevents treating misleading biofilm colonizers.',
    ev: 'E-61'
  },
  {
    id: 'q328',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A medical ICU revises its oral-care protocol for mechanically ventilated adults in accordance with the landmark 2022 SHEA/IDSA/APIC VAP/VAE Compendium update. Which change accurately reflects the updated evidence on oral chlorhexidine versus daily toothbrushing?',
    opts: [
      'Perform daily oral care with mechanical toothbrushing WITHOUT routine oral chlorhexidine (oral CHG was moved to Not Recommended due to lack of mortality benefit and potential harm)',
      'Increase oral chlorhexidine concentration from 0.12% to 2.0% every 6 hours while discontinuing toothbrushing to prevent gingival bacteremia',
      'Replace both toothbrushing and chlorhexidine with topical non-absorbable polymyxin-colistin-amphotericin oral paste in all US ICUs',
      'Perform oral care strictly once every 72 hours using tap water from the bedside handwashing sink'
    ],
    ans: 0,
    expl: 'A major clinical paradigm shift in the 2022 SHEA/IDSA/APIC Compendium moved routine oral chlorhexidine in ventilated patients to "Not Recommended" after meta-analyses showed no mortality reduction and concerning signals of increased ICU mortality (likely ARDS/mucosal toxicity from microaspirated CHG), elevating daily mechanical toothbrushing (with sterile/clean water, never contaminated sink splash) to an Essential Practice!',
    ev: 'E-60'
  },
  {
    id: 'q329',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An alert adult arrives in the ICU with acute hypercapnic COPD exacerbation (pH 7.29, PaCO2 64 mmHg, intact airway reflexes, hemodynamically stable). Why does the 2022 SHEA VAE Compendium prioritize noninvasive positive-pressure ventilation (NIPPV)—or high-flow nasal cannula in hypoxemic respiratory failure—when clinically safe?',
    opts: [
      'Positive pressure across a full-face mask sterilizes oropharyngeal Streptococcus pneumoniae via desiccation',
      'High-flow nasal prongs allow routine administration of deep continuous midazolam infusions without respiratory depression',
      'NIPPV eliminates the need to elevate the head of the bed above 10 degrees during enteral tube feeding',
      'Avoiding endotracheal intubation and preventing reintubation eliminates the artificial airway conduit for subglottic microaspiration and biofilm formation'
    ],
    ans: 3,
    expl: 'Endotracheal intubation impairs cough, mucociliary clearance, and glottic closure—hence "Ventilator-Associated" pneumonia is fundamentally "Intubation-Associated" pneumonia. Using NIPPV or HFNC in appropriate candidates avoids intubation/reintubation and strongly reduces VAP, VAE, and mortality.',
    ev: 'E-60'
  },
  {
    id: 'q330',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Which sedation management strategy is recommended as an Essential Practice in the 2022 SHEA/IDSA/APIC Compendium to shorten mechanical ventilation duration and prevent Ventilator-Associated Events (VAEs)?',
    opts: [
      'Minimize sedation using multimodal target-light sedation protocols and avoid benzodiazepines in favor of analgesia-first or non-benzodiazepine agents (e.g., propofol or dexmedetomidine)',
      'Maintain deep continuous lorazepam or midazolam sedation (RASS -4) for the first 5 ventilator days to prevent patient-ventilator dyssynchrony',
      'Administer prophylactic neuromuscular blockade for 48 hours in all intubated sepsis patients regardless of PaO2/FiO2 ratio',
      'Withhold all analgesics during mechanical ventilation so spontaneous cough reflexes remain maximally stimulated'
    ],
    ans: 0,
    expl: 'Deep sedation and continuous benzodiazepine infusions prolong mechanical ventilation, increase delirium, and elevate VAE rates. Minimizing sedation via multimodal protocols targeting alertness/light sedation and avoiding benzodiazepines is an Essential Practice.',
    ev: 'E-60'
  },
  {
    id: 'q331',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How should daily Spontaneous Awakening Trials (SATs, daily sedation interruption) and Spontaneous Breathing Trials (SBTs) be coordinated in mechanically ventilated ICU patients without contraindications?',
    opts: [
      'Perform SATs in the morning and re-sedate deeply before running SBTs on the night shift 12 hours later',
      'Pair daily SATs directly with SBTs ("Wake Up and Breathe") so readiness to extubate is tested while sedatives are held and the patient is awake',
      'Defer both SATs and SBTs until FiO2 reaches 0.21 and PEEP is 0 cm H2O for 48 consecutive hours',
      'Perform SBTs continuously while maintaining full-dose sedative infusions to blunt tachypnea during weaning'
    ],
    ans: 1,
    expl: 'Landmark trials (e.g., ABC trial) and the 2022 SHEA Compendium confirm that pairing daily Spontaneous Awakening Trials directly with Spontaneous Breathing Trials results in more ventilator-free days, shorter ICU length of stay, fewer VAEs, and improved survival compared with uncoupled weaning.',
    ev: 'E-60'
  },
  {
    id: 'q332',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intubated medical ICU patient on Day 2 of mechanical ventilation requires FiO2 0.35, PEEP 5 cm H2O, and zero vasopressors. Physical therapy proposes progressive bedside dangling and assisted standing, but a nurse worries the endotracheal tube mandates strict bedrest until extubation. What does the 2022 SHEA Compendium state?',
    opts: [
      'Strict supine bedrest must be maintained until 24 hours post-extubation to prevent ventilator circuit disconnection',
      'Only passive ankle range-of-motion exercises are safe while an endotracheal tube is in the trachea',
      'Early progressive exercise and mobilization of ventilated patients is an Essential Practice that shortens ventilation duration and ICU stay',
      'Early mobilization is classified as an Unresolved Issue reserved exclusively for tracheostomized rehabilitation patients'
    ],
    ans: 2,
    expl: 'Early exercise and mobilization in mechanically ventilated patients improves mucociliary secretion clearance, preserves diaphragmatic and peripheral muscle strength, reduces delirium, shortens time to extubation, and is classified as an Essential Practice in the 2022 SHEA Compendium.',
    ev: 'E-60'
  },
  {
    id: 'q333',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult trauma patient with severe bilateral pulmonary contusions is intubated in the ICU and expected to require mechanical ventilation for at least 5 days. Which specialized endotracheal tube design is recommended in the 2022 SHEA Compendium for patients expected to remain intubated >48 to 72 hours?',
    opts: [
      'An endotracheal tube with an integrated dorsal subglottic secretion drainage port positioned above the cuff',
      'An uncuffed polyvinyl chloride endotracheal tube that allows continuous upward airflow to blow secretions into the pharynx',
      'A double-lumen endobronchial tube routinely exchanged every 48 hours over an airway bougie',
      'A silicone-coated nasotracheal tube passed via the middle nasal meatus to promote sinus drainage'
    ],
    ans: 0,
    expl: 'Contaminated oropharyngeal secretions pool immediately above the inflated endotracheal tube cuff and seep downward through microscopic cuff folds into the lower airways. Subglottic secretion drainage ETTs evacuate these pooled secretions and significantly reduce VAP in patients ventilated >48-72 hours.',
    ev: 'E-60'
  },
  {
    id: 'q334',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During routine respiratory care rounds, a therapist measures endotracheal tube cuff pressure with a handheld manometer. What cuff pressure range balances prevention of subglottic microaspiration against prevention of tracheal mucosal ischemia?',
    opts: [
      '5 to 12 cm H2O',
      '12 to 18 cm H2O',
      '35 to 50 cm H2O',
      '20 to 30 cm H2O'
    ],
    ans: 3,
    expl: 'Maintaining ETT cuff pressure at 20 to 30 cm H2O prevents gross aspiration of pooled subglottic secretions (which accelerates sharply when cuff pressure drops <20 cm H2O) without exceeding tracheal capillary perfusion pressure (>30 cm H2O causes mucosal ischemia, ulceration, and tracheal stenosis).',
    ev: 'E-34'
  },
  {
    id: 'q335',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A mechanically ventilated patient is receiving continuous nasogastric enteral tube feedings and has no spinal injury, pelvic fracture, or hemodynamic instability. To what angle should the head of the bed be elevated under VAP/VAE bundle guidance?',
    opts: [
      'Flat supine (0 degrees) rotated side-to-side every 2 hours',
      '10 to 15 degrees to minimize sacral shear forces entirely',
      '30 to 45 degrees (semi-recumbent position)',
      'Reverse Trendelenburg at 60 degrees continuously'
    ],
    ans: 2,
    expl: 'Supine positioning (0-10 degrees) in ventilated patients—especially during enteral feeding—substantially increases gastroesophageal reflux and aspiration into the lower respiratory tract. Elevating the head of the bed to 30-45 degrees when not medically contraindicated is a core VAP/VAE bundle standard.',
    ev: 'E-34'
  },
  {
    id: 'q336',
    mod: 'm10',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital\'s respiratory therapy policy currently mandates changing ventilator breathing circuits on every intubated ICU patient every 72 hours. How should this policy be updated to comply with CDC and 2022 SHEA Compendium Essential Practices?',
    opts: [
      'Extend scheduled routine ventilator circuit replacement to once every 7 calendar days',
      'Change the ventilator breathing circuit ONLY if visibly soiled or mechanically malfunctioning—never on a routine scheduled interval',
      'Shorten scheduled circuit replacement to every 48 hours whenever heated humidification is used instead of an HME',
      'Change circuits daily solely for patients colonized with carbapenem-resistant Acinetobacter baumannii'
    ],
    ans: 1,
    expl: 'Multiple randomized trials prove that routine scheduled ventilator circuit changes (every 2 days or every 7 days) do NOT decrease VAP—in fact, frequent circuit breaks spill contaminated condensate toward the airway and increase VAP risk and cost. Replace circuits ONLY when visibly soiled or malfunctioning.',
    ev: 'E-60'
  },
  {
    id: 'q337',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Condensate water collects inside a low loop of corrugated ventilator tubing connected to a heated pass-over humidifier. Which water source and condensate-management rules prevent waterborne VAP and Legionella/Burkholderia transmission?',
    opts: [
      'Fill the humidifier reservoir with potable filtered ward tap water and evaporate tubing condensate by raising heater wire temperature',
      'Fill with non-sterile distilled jug water and tilt tubing gently back toward the heated humidifier pot to conserve water',
      'Use ONLY sterile water to fill respiratory humidifiers, and periodically drain tubing condensate away from the patient (and never back into the humidifier) using gloves followed by hand hygiene',
      'Add 500 ppm sodium hypochlorite to humidifier water so condensate draining toward the endotracheal tube remains disinfected'
    ],
    ans: 2,
    expl: 'Tap water and non-sterile distilled water may harbor Legionella, Burkholderia cepacia, Pseudomonas, and nontuberculous mycobacteria that aerosolize or aspirate into alveoli. Always fill respiratory humidifiers exclusively with sterile water via closed systems, and drain colonized tubing condensate away from both the patient and the humidifier pot.',
    ev: 'E-60'
  },
  {
    id: 'q338',
    mod: 'm10',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A respiratory therapist administers an inhaled bronchodilator via a single-patient small-volume medication nebulizer cup in a ward patient\'s room and leaves the wet cup sitting beside the handwashing sink, planning to rinse it under tap water before the next 4-hour dose. What is the correct CDC respiratory equipment procedure?',
    opts: [
      'Between treatments on the same patient, clean, disinfect, rinse with sterile water (NEVER tap water), and air-dry the nebulizer—and use only sterile fluid dispensed aseptically for nebulization',
      'Rinse with hot tap water >45 C and wipe dry with a non-sterile paper towel before storing inside a sealed plastic bag',
      'Soak the nebulizer cup continuously between doses in a bedside cup of benzalkonium chloride without rinsing',
      'Reuse the wet nebulizer cup unwashed for up to 7 days because inhaled bronchodilators contain bacteriostatic preservatives'
    ],
    ans: 0,
    expl: 'Small-volume medication nebulizers generate fine 1-5 micron aerosols that deposit directly into terminal bronchioles and alveoli; rinsing them in tap water or leaving wet residual droplets causes severe Gram-negative and Legionella nosocomial pneumonia. Clean, disinfect, rinse with sterile water, and air-dry between treatments on the same patient.',
    ev: 'E-60'
  },
  {
    id: 'q339',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU resident proposes ordering intravenous pantoprazole and oral Lactobacillus probiotics for every low-risk intubated surgical patient specifically to prevent VAP. How does the 2022 SHEA/IDSA/APIC Compendium classify routine probiotics and stress-ulcer prophylaxis given solely for VAP prevention?',
    opts: [
      'Both are Essential Practices for all intubated adults regardless of gastrointestinal bleeding risk or immune status',
      'Both are NOT recommended for VAP/VAE prevention: probiotics risk bloodstream infection without proven VAE benefit, and acid-suppressive agents raise gastric pH—reserve stress-ulcer prophylaxis for true GI bleeding indications',
      'Probiotics are an Essential Practice in immunocompromised ICU patients, whereas pantoprazole reduces gastric Gram-negative colonization',
      'Routine pantoprazole prevents VAP when paired with oral chlorhexidine, whereas probiotics are reserved for burn patients'
    ],
    ans: 1,
    expl: 'The 2022 SHEA Compendium explicitly classifies probiotics (risk of Lactobacillus/Saccharomyces fungemia/bacteremia in ICU lines and lack of benefit in large trials like PROSPECT) and stress-ulcer prophylaxis used solely for VAP prevention (gastric alkalinization promotes Gram-negative overgrowth) as generally NOT recommended for VAP prevention.',
    ev: 'E-60'
  },
  {
    id: 'q340',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A critically ill ventilated trauma patient has a functional gastrointestinal tract without bowel ischemia or obstruction. Why does the 2022 SHEA Compendium list early enteral nutrition over parenteral nutrition among Essential Practices in ventilated patients?',
    opts: [
      'Enteral formulas sterilize the stomach via osmotic hypertonicity within 12 hours of initiation',
      'Total parenteral nutrition directly inhibits alveolar macrophage phagocytosis via amino acid chelation',
      'Enteral nutrition eliminates the need for head-of-bed elevation and subglottic secretion suctioning',
      'Early enteral nutrition preserves gut mucosal barrier integrity, lowers overall nosocomial infectious complications, and avoids central-line TPN bloodstream risks'
    ],
    ans: 3,
    expl: 'Providing early enteral nutrition rather than parenteral nutrition in ventilated patients with functional GI tracts maintains gut-associated lymphoid tissue and mucosal integrity, reducing bacterial translocation, infectious complications, and TPN-associated CLABSI.',
    ev: 'E-60'
  },
  {
    id: 'q341',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Hospital surveillance reveals that non-ICU medical-surgical wards generate twice as many hospital-acquired pneumonia cases—with comparable 15%-30% mortality—as ICU ventilator-associated pneumonia. Under the 2022 SHEA Compendium, which multimodal bundle forms the foundation of Non-Ventilator Hospital-Acquired Pneumonia (NV-HAP) prevention?',
    opts: [
      'Twice-daily 0.12% oral chlorhexidine rinses, routine prophylactic proton-pump inhibitors, and strict bedrest',
      'Regular oral care (daily mechanical toothbrushing), early/frequent patient mobilization, and dysphagia screening with aspiration precautions',
      'Empiric 3-day oral azithromycin on admission for all patients >65 years old plus daily incentive spirometry alone',
      'Placing prophylactic nasogastric tubes in all elderly inpatients to suction nocturnal gastric secretions'
    ],
    ans: 1,
    expl: 'NV-HAP is one of the most common and lethal HAIs, driven by heavy dental plaque bioburden, immobility/atelectasis, and silent or overt dysphagia microaspiration. The 2022 SHEA Compendium prioritizes daily oral care (toothbrushing), early mobilization, and dysphagia diagnosis/management.',
    ev: 'E-60'
  },
  {
    id: 'q342',
    mod: 'm10',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 76-year-old patient arrives on the stroke unit with acute right hemiparesis and mild dysarthria (or was just extubated after 7 days of ICU mechanical ventilation) and asks for a cup of water and oral aspirin. What NV-HAP safeguard must occur FIRST?',
    opts: [
      'Give crushed aspirin mixed in thin water while lying at 15 degrees so cough response can be observed informally',
      'Administer 15 mL of oral chlorhexidine rinse to disinfect the pharynx before offering thin liquids',
      'Keep the patient NPO until a validated bedside dysphagia/swallow screen is passed, then enforce upright positioning (>=30-90 degrees) during and after oral intake',
      'Insert a surgical gastrostomy tube immediately in every stroke admission before speech pathology evaluation'
    ],
    ans: 2,
    expl: 'Acute stroke and prolonged endotracheal intubation (>48h) cause high rates of silent aspiration. Enforcing a formal validated swallow screen BEFORE any oral fluids, food, or oral medications—paired with speech-language therapy diet modifications and upright meal positioning—prevents aspiration NV-HAP.',
    ev: 'E-60'
  },
  {
    id: 'q343',
    mod: 'm10',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An NV-HAP point-prevalence audit on an orthopedic-geriatric ward finds that 65% of patients lack toothbrushes at the bedside and removable dentures are soaking in uncovered cups sitting on handwashing sink ledges. Which operational intervention directly targets this reservoir?',
    opts: [
      'Soak all ward dentures overnight in 5,000 ppm household bleach to dissolve acrylic plaque biofilm',
      'Instruct patients to keep dentures continuously in their mouths 24 hours a day throughout hospitalization',
      'Eliminate bedside water cups entirely and substitute dry lemon-glycerin oral swabs twice daily',
      'Standardize admission oral-care kits (soft toothbrush, toothpaste, clean labeled denture container kept away from sink splash), remove/clean dentures daily, and audit daily brushing + mobility'
    ],
    ans: 3,
    expl: 'Unbrushed teeth and uncleaned dentures become colonized within 48 hours of hospital admission by enteric Gram-negative bacilli and S. aureus, and open denture cups beside handwashing sinks receive P-trap Pseudomonas splash. Supplying quality toothbrushes and clean denture care away from sinks cuts NV-HAP.',
    ev: 'E-60'
  },
  {
    id: 'q344',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC NHSN adult Ventilator-Associated Event (VAE) surveillance, an intubated patient has 3 calendar days of stable daily minimum PEEP (5 cm H2O) and FiO2 (0.30). What minimum sustained ventilator setting increase over >=2 consecutive calendar days triggers the baseline tier of Ventilator-Associated Condition (VAC)?',
    opts: [
      'An increase in daily minimum PEEP of >=3 cm H2O OR an increase in daily minimum FiO2 of >=0.20 (20 percentage points) sustained for >=2 calendar days',
      'A new radiographic infiltrate on portable chest X-ray accompanied by temperature >38.3 C for 24 hours',
      'Any transient 2-hour increase in PEEP of >=2 cm H2O during endotracheal suctioning or bronchoscopy',
      'An increase in daily minimum FiO2 of >=0.10 (10 percentage points) plus >=4 days of new intravenous antibiotics'
    ],
    ans: 0,
    expl: 'NHSN replaced subjective chest-radiograph adult VAP definitions with objective VAE tiers: after >=2 calendar days of stable or decreasing daily minimum PEEP or FiO2, a sustained rise for >=2 calendar days in daily minimum PEEP by >=3 cm H2O OR daily minimum FiO2 by >=0.20 (20 points) defines VAC (progressing to IVAC with fever/WBC + >=4 days new antimicrobials, and PVAP with microbiological evidence).',
    ev: 'E-60'
  },
  {
    id: 'q345',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intubated trauma patient has stable PEEP 5 cm H2O and FiO2 0.30 on Ventilator Days 1-3, receives 5 liters of crystalloid resuscitation with positive fluid balance, and requires PEEP 8 cm H2O and FiO2 0.50 on Days 4-5 while remaining afebrile with normal WBC and zero antibiotics. How is this classified in NHSN VAE surveillance, and what clinical insight does it underscore?',
    opts: [
      'Excluded from VAE surveillance because chest computed tomography confirms cardiogenic pulmonary edema rather than bacterial pneumonia',
      'Meets objective Ventilator-Associated Condition (VAC) criteria—highlighting that conservative fluid management, lung-protective ventilation, and early weaning prevent non-infectious as well as infectious VAEs',
      'Classified as Infection-related Ventilator-Associated Complication (IVAC) because PEEP rose by exactly 3 cm H2O',
      'Classified as Possible VAP (PVAP) unless endotracheal aspirate cultures prove sterile within 48 hours'
    ],
    ans: 1,
    expl: 'VAC intentionally captures all sustained severe respiratory deteriorations on mechanical ventilation—chiefly pneumonia, pulmonary edema/fluid overload, ARDS, and atelectasis—without subjective chest X-ray exclusion. Consequently, conservative fluid management (when hemodynamically safe) paired with SAT/SBT reduces overall VAEs.',
    ev: 'E-60'
  },
  {
    id: 'q346',
    mod: 'm10',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do NICU ventilator-associated pneumonia prevention bundles in preterm neonates differ from adult VAE bundles regarding subglottic suction endotracheal tubes and oral chlorhexidine?',
    opts: [
      'Subglottic drainage ETTs are physically unavailable/unsuited for tiny neonatal airways and oral CHG lacks neonatal safety/efficacy; NICU bundles focus on noninvasive CPAP, sterile humidifier water, hand hygiene, colostrum/gentle oral care, and avoiding unplanned extubation',
      'Preterm neonates require 2% oral chlorhexidine every 4 hours because maternal IgG blocks salivary lysozyme',
      'Adult VAC PEEP/FiO2 thresholds are applied identically in Level III NICUs instead of PedVAE mean airway pressure/FiO2 criteria',
      'Neonatal ventilator circuits must be changed every 24 hours due to higher incubator ambient humidity'
    ],
    ans: 0,
    expl: 'In preterm neonates, small-bore tubes lack subglottic drainage channels and oral CHG is avoided due to mucosal absorption/safety concerns (and NHSN uses distinct PedVAE FiO2 >=0.25 or MAP >=4 cm H2O criteria in pediatric/neonatal locations). NICU respiratory IPC centers on noninvasive CPAP, sterile humidifier water, strict hand/circuit asepsis, and preventing reintubation.',
    ev: 'E-60'
  },

  // --- Module m11: Surgical Site Infection (SSI) & Operating Room Asepsis [q347-q379] ---
  {
    id: 'q347',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An adult without drug allergies is scheduled for elective total knee arthroplasty using standard parenteral cefazolin prophylaxis and a pneumatic thigh tourniquet. What is the optimal timing for cefazolin administration?',
    opts: [
      'Begin the infusion exactly at the moment of surgical skin incision so serum levels peak during wound closure',
      'Infuse 2 to 4 hours prior to skin incision in the surgical admission lounge before operating room transfer',
      'Administer within 60 minutes prior to surgical skin incision, completing infusion before tourniquet inflation and incision',
      'Withhold preoperative dosing and infuse the first dose immediately after bone cement polymerization'
    ],
    ans: 2,
    expl: 'Standard parenteral cephalosporin prophylaxis (e.g., cefazolin) must be administered within 60 minutes before surgical skin incision—and completely infused prior to limb tourniquet inflation—so bactericidal tissue and bone concentrations are already present when skin is incised.',
    ev: 'E-33'
  },
  {
    id: 'q348',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient undergoing open cardiac valve replacement has documented anaphylaxis to beta-lactams and nasal MRSA colonization, requiring intravenous vancomycin prophylaxis (or a urologic patient requires parenteral fluoroquinolone prophylaxis). Within what preoperative window should vancomycin or fluoroquinolone infusion begin?',
    opts: [
      'Within 15 minutes prior to skin incision as a rapid intravenous push',
      'Immediately after cardiopulmonary bypass cannulation inside the operating room',
      '4 to 6 hours before incision on the evening nursing shift',
      'Within 120 minutes (typically initiated 60 to 120 minutes) prior to surgical skin incision'
    ],
    ans: 3,
    expl: 'Because vancomycin and fluoroquinolones require prolonged 60-to-90-minute infusion times to prevent histamine-mediated infusion reactions and arrhythmia/hypotension while achieving adequate tissue distribution, WHO, CDC, and SHEA allow initiation within 120 minutes before incision.',
    ev: 'E-33'
  },
  {
    id: 'q349',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 134 kg patient (BMI 42 kg/m2) with normal kidney function arrives in the operating room for open ventral hernia mesh repair, and the default anesthesia order displays 1 g IV cefazolin. What weight-adjusted prophylactic dose is indicated?',
    opts: [
      '1 g IV cefazolin is sufficient because beta-lactams do not distribute into subcutaneous adipose tissue',
      '3 g IV cefazolin for adults weighing >=120 kg (compared with 2 g IV for standard adult weight <120 kg)',
      '500 mg IV cefazolin paired with 500 mg oral cephalexin given with a sip of water preoperatively',
      '6 g IV cefazolin infused as a single bolus followed by 48 hours of postoperative dosing'
    ],
    ans: 1,
    expl: 'Underdosing obese patients produces subtherapeutic incisional tissue concentrations and doubles SSI rates. Consensus surgical prophylaxis guidelines specify 2 g IV cefazolin for adults <120 kg and 3 g IV cefazolin for patients weighing >=120 kg (and weight-based 15 mg/kg for vancomycin).',
    ev: 'E-33'
  },
  {
    id: 'q350',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with normal renal function received 2 g IV cefazolin (serum half-life ~1.8-2 hours) 30 minutes before incision for complex spinal fusion. Under which intraoperative conditions is an intraoperative redose of cefazolin required?',
    opts: [
      'Whenever operative duration exceeds two half-lives of the prophylactic agent (~4 hours from the preoperative cefazolin dose) OR estimated intraoperative blood loss exceeds 1,500 mL',
      'Only if operative duration exceeds 10 hours or blood loss exceeds 4,000 mL',
      'Every 60 minutes throughout surgery regardless of half-life or renal function',
      'Intraoperative redosing is unnecessary if antimicrobial irrigation is poured into the wound before closure'
    ],
    ans: 0,
    expl: 'To maintain bactericidal serum and tissue levels throughout the entire period the surgical wound is open, redose prophylactic antibiotics intraoperatively when procedure duration exceeds 2 drug half-lives (~4 h for cefazolin, ~2 h for cefoxitin) or when acute blood loss exceeds 1,500 mL.',
    ev: 'E-33'
  },
  {
    id: 'q351',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Following primary closure of an uncomplicated clean total hip arthroplasty, a closed-suction surgical drain is left in the deep hip space for 24 hours. The surgeon requests continuing IV cefazolin every 8 hours until the drain is pulled tomorrow. What do WHO 2018, CDC 2017, and SHEA 2023 SSI guidelines recommend?',
    opts: [
      'Continue IV cefazolin for 24 hours after drain removal to sterilize retrograde skin flora along the drain tract',
      'Switch from IV cefazolin to oral cephalexin until postoperative Day 5 whenever a surgical drain or prosthesis is present',
      'Instill gentamicin solution retrograde through the closed-suction surgical drain bulb every 12 hours',
      'Discontinue surgical antibiotic prophylaxis immediately upon incision closure in the operating room, even in the presence of a surgical drain'
    ],
    ans: 3,
    expl: 'WHO 2018, CDC 2017 (Cat IA), and the 2023 SHEA SSI Compendium strongly recommend AGAINST continuing surgical antibiotic prophylaxis after incision closure in the operating room—even when surgical drains remain in place—because post-closure doses confer zero SSI reduction while increasing C. difficile, acute kidney injury, and antimicrobial resistance.',
    ev: 'E-33'
  },
  {
    id: 'q352',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient in active labor requires an urgent cesarean delivery after membrane rupture. Which combination of antibiotic prophylaxis timing and mucosal preparation aligns with WHO maternal peripartum and 2023 SHEA SSI Compendium guidelines?',
    opts: [
      'Withhold IV cefazolin until after neonatal umbilical cord clamping and avoid vaginal cleansing to protect neonatal microbiome',
      'Administer single-dose IV prophylaxis 30-60 minutes BEFORE skin incision AND perform pre-cesarean vaginal cleansing with povidone-iodine (or approved low-alcohol mucosal CHG)',
      'Shave the suprapubic hair with a safety razor and irrigate the uterine cavity with vancomycin powder after placenta delivery',
      'Administer oral metronidazole 2 hours postoperatively without preoperative intravenous beta-lactam prophylaxis'
    ],
    ans: 1,
    expl: 'Giving IV prophylaxis 30-60 minutes BEFORE cesarean skin incision (rather than waiting for umbilical cord clamping) substantially reduces postpartum endometritis and incisional SSI without harming the neonate, and pre-cesarean povidone-iodine vaginal antisepsis further lowers endometritis—especially after membrane rupture or labor.',
    ev: 'E-64'
  },
  {
    id: 'q353',
    mod: 'm11',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Dense chest hair physically interferes with adhesive draping and sternotomy incision for coronary artery bypass surgery. Which preoperative hair-management practice complies with WHO and CDC SSI guidelines?',
    opts: [
      'Shave the chest with a fresh disposable safety razor on the ward the night before surgery so minor nicks heal overnight',
      'Shave the incision line inside the operating room immediately after induction using sterile shaving foam and a straight blade',
      'Clip hair only where necessary using electric clippers with a single-use head shortly before surgery—outside the operating room',
      'Apply industrial depilatory cream inside the open sterile field 2 minutes before alcoholic chlorhexidine skin prep'
    ],
    ans: 2,
    expl: 'Hair should NOT be removed unless it interferes with surgery; when necessary, never use razors (microscopic epidermal abrasions harbor multiplying bacteria and double-to-triple SSI risk, especially when shaved the night before). Clip shortly before surgery using single-use clipper heads outside the OR so loose hair does not contaminate sterile tables.',
    ev: 'E-33'
  },
  {
    id: 'q354',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'For intact abdominal skin preparation prior to exploratory laparotomy (with no mucosal or open-wound contact), which preoperative skin antiseptic formulation is specified as an Essential Practice in the 2023 SHEA SSI Compendium and WHO/CDC guidelines?',
    opts: [
      'A dual-agent alcohol-based antiseptic solution combining 70% alcohol with either chlorhexidine gluconate or an iodophor',
      'Aqueous 10% povidone-iodine paint used alone without alcohol because alcohol evaporates too rapidly in laminar air',
      '70% isopropyl alcohol alone without a residual antiseptic agent',
      'Aqueous 0.05% chlorhexidine cetrimide solution wiped dry with sterile laparotomy sponges before draping'
    ],
    ans: 0,
    expl: 'Unless contraindicated (e.g., mucous membranes, cornea/conjunctiva, inner ear, neural tissue), dual-agent alcohol-based skin preps (alcohol + CHG or alcohol + iodophor) combine alcohol\'s rapid immediate log-kill with CHG or iodine\'s persistent residual suppression across multi-hour operations.',
    ev: 'E-62'
  },
  {
    id: 'q355',
    mod: 'm11',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'After prepping an obese patient\'s abdomen with 26 mL of 2% chlorhexidine gluconate in 70% isopropyl alcohol, the surgeon asks to apply adhesive drapes after 45 seconds and activate monopolar electrocautery immediately. Why must the circulating nurse invoke a hard safety stop?',
    opts: [
      'Monopolar electrocautery ionizes chlorhexidine into chlorine gas if activated within 120 seconds of skin contact',
      'Flammable alcohol liquid pooling in the umbilicus/skin folds or trapped vapor beneath drapes ignites instantly on cautery spark—prevent pooling, remove soaked materials, and enforce >=3 minutes full air-dry time (longer in hair)',
      'Adhesive surgical incise drapes require wet liquid alcohol underneath to polymerize securely to skin lipids',
      'Shortening dry time below 10 minutes converts isopropyl alcohol into acetone, causing full-thickness chemical burns'
    ],
    ans: 1,
    expl: 'Alcohol-based skin preps fuel devastating operating-room surgical fires when ignition sources (electrocautery, lasers, fiberoptic light cables) encounter trapped alcohol vapor in oxygen-enriched fields. Prevent pooling (blot umbilicus), remove prep-soaked pads before draping, and strictly verify >=3 minutes complete evaporation (up to 1 hour in unclipped dense hair).',
    ev: 'E-33'
  },
  {
    id: 'q356',
    mod: 'm11',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What preoperative patient hygiene instruction is recommended by CDC 2017 and WHO 2018 guidelines prior to elective surgical procedures?',
    opts: [
      'Avoid showering for 48 hours preoperatively so natural skin sebum protects the stratum corneum during incision',
      'Perform full-body immersion in diluted 0.5% sodium hypochlorite bathwater on the morning of surgery',
      'Shower or bathe the full body with soap (antimicrobial or non-antimicrobial) or an antiseptic agent on at least the night before the operative day',
      'Scrub only the planned 10 cm incision line with a stiff surgical nail brush in the preoperative holding bay'
    ],
    ans: 2,
    expl: 'Both CDC (Cat IB) and WHO recommend advising patients to perform a full-body shower or bath with plain or antimicrobial soap (or CHG antiseptic wash per local bundle) at least the night before surgery to lower transient and resident skin microbial counts.',
    ev: 'E-33'
  },
  {
    id: 'q357',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A cardiac surgery program experiences deep sternal SSIs caused by BOTH methicillin-susceptible Staphylococcus aureus (MSSA) and MRSA. Which preoperative decolonization bundle aligns with WHO 2018 and 2023 SHEA SSI Compendium guidance for cardiothoracic and orthopedic implant procedures?',
    opts: [
      'Screen/decolonize S. aureus nasal carriers (both MSSA and MRSA) using intranasal mupirocin (or preoperative nasal iodophor) bundled with CHG body washes',
      'Restrict nasal mupirocin exclusively to patients with documented prior MRSA bacteremia, ignoring MSSA nasal carriers',
      'Administer 5 days of oral vancomycin capsules preoperatively to eradicate nasopharyngeal staphylococcal carriage',
      'Apply mupirocin ointment directly into the closed sternotomy incision for 14 days postoperatively'
    ],
    ans: 0,
    expl: 'Over 80% of S. aureus surgical site infections arise endogenously from the patient\'s own anterior nares flora—and MSSA causes just as devastating prosthetic/mediastinal infections as MRSA. Bundled nasal mupirocin (2x daily x 5 days, or nasal povidone-iodine) plus CHG bathing significantly lowers S. aureus SSIs in cardiac and arthroplasty surgery.',
    ev: 'E-62'
  },
  {
    id: 'q358',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a 3-hour open hemicolectomy in a cool operating room (20 C), an un-warmed patient\'s core esophageal temperature drops to 34.7 C. Through what physiological mechanisms does perioperative hypothermia (<36.0 C) increase SSI risk, and what is the required target?',
    opts: [
      'Hypothermia accelerates hepatic beta-lactam metabolism; maintain core temperature >=38.0 C with radiant heat lamps',
      'Hypothermia stimulates excessive neutrophil degranulation that digests absorbable fascial sutures; target 35.0 C',
      'Hypothermia increases cutaneous sweat gland secretion without altering wound perfusion; warm only after PACU arrival',
      'Hypothermia triggers thermoregulatory subcutaneous vasoconstriction (dropping wound oxygen tension needed for neutrophil oxidative killing) and impairs coagulation; actively maintain normothermia >=36.0 C'
    ],
    ans: 3,
    expl: 'Even mild intraoperative hypothermia (1-1.5 C drop below 36.0 C) causes peripheral vasoconstriction—starving incisional neutrophils of molecular oxygen required for NADPH-oxidase bactericidal superoxide generation—and increases blood loss/transfusion. Active warming (forced-air blankets, warmed fluids) to keep core temperature >=36.0 C is mandatory.',
    ev: 'E-33'
  },
  {
    id: 'q359',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 59-year-old patient WITHOUT a prior diagnosis of diabetes mellitus undergoes emergency colectomy and has a recovery-room blood glucose of 228 mg/dL due to surgical stress catechols and cortisol. How do CDC 2017 and the 2023 SHEA SSI Compendium address perioperative glycemic control here?',
    opts: [
      'Implement perioperative glycemic control in BOTH diabetic and non-diabetic surgical patients, targeting <200 mg/dL per CDC and 110-150 mg/dL (<180 mg/dL) postoperatively per 2023 SHEA Compendium',
      'Treat hyperglycemia ONLY in patients with preoperative HbA1c >=7.5%, because stress hyperglycemia in non-diabetics is protective',
      'Drive blood glucose aggressively to 60-80 mg/dL via continuous insulin infusion in all general surgery cases',
      'Withhold insulin unless capillary blood glucose exceeds 300 mg/dL accompanied by urinary ketones'
    ],
    ans: 0,
    expl: 'Acute perioperative hyperglycemia impairs neutrophil chemotaxis, phagocytosis, and intracellular killing regardless of prior diabetes history! Both CDC (<200 mg/dL in diabetic and non-diabetic patients, Cat IA) and SHEA 2023 (postoperative target 110-150 mg/dL, <180 mg/dL, avoiding <110 mg/dL hypoglycemia) require active glucose control in all surgical patients.',
    ev: 'E-62'
  },
  {
    id: 'q360',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How do updated WHO (2018) and SHEA (2023) guidelines position high-fraction supplemental oxygen (80% FiO2) for SSI prevention in adults undergoing general anesthesia with endotracheal intubation?',
    opts: [
      'Strictly contraindicated above 30% FiO2 in all abdominal operations due to universal hyperoxic absorptive pneumothorax',
      'Mandatory for 48 hours via non-rebreather mask in all regional neuraxial and local-anesthesia outpatient surgeries',
      'Sufficient as a standalone substitute for preoperative intravenous antibiotic prophylaxis in clean-contaminated surgery',
      'WHO 2018 downgraded 80% FiO2 (intraoperatively and 2-6 h postop in intubated general anesthesia patients) from strong to a conditional recommendation, emphasizing concurrent normothermia and normovolemia to ensure tissue oxygen delivery'
    ],
    ans: 3,
    expl: 'Following independent trial re-evaluation in 2018, WHO updated perioperative 80% FiO2 in intubated general anesthesia patients to a conditional recommendation (and SHEA notes optimizing tissue oxygenation via normothermia/volume alongside institutional anesthesia safety judgment).',
    ev: 'E-33'
  },
  {
    id: 'q361',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient is scheduled for elective anterior resection of the rectosigmoid colon. In addition to parenteral IV antimicrobial prophylaxis within 60 minutes before incision, which preoperative bowel preparation regimen is an Essential Practice under WHO 2018 and the 2023 SHEA SSI Compendium?',
    opts: [
      'Mechanical polyethylene glycol bowel cleansing alone WITHOUT oral antibiotics',
      'Combined preoperative oral antimicrobials (e.g., neomycin plus erythromycin or metronidazole) WITH mechanical bowel preparation',
      'Rectal povidone-iodine enemas on the operating table alone without mechanical or oral antibiotic preparation',
      'Five days of preoperative intravenous meropenem without mechanical bowel cleansing'
    ],
    ans: 1,
    expl: 'Mechanical bowel preparation (MBP) alone does NOT reduce colorectal SSI and may cause mucosal inflammation/dehydration; however, combining preoperative non-absorbable/targeted ORAL antibiotics WITH mechanical bowel preparation (plus standard IV prophylaxis) cuts colorectal SSI, anastomotic leak, and ileus by ~40%-50%!',
    ev: 'E-62'
  },
  {
    id: 'q362',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During open pancreaticoduodenectomy and open colectomy procedures, which physical barrier device placed across the laparotomy incision edges is supported by WHO 2018 and the 2023 SHEA SSI Compendium to reduce incisional contamination?',
    opts: [
      'Cyanoacrylate liquid skin sealant sprayed directly onto exposed peritoneal loops',
      'Dry non-woven cotton laparotomy towels clipped with towel clamps for 4 hours without moistening',
      'An impervious plastic (single- or dual-ring) wound-edge protector retractor',
      'Adhesive iodophor plastic incise film applied over unprepped skin instead of alcoholic CHG'
    ],
    ans: 2,
    expl: 'Impervious plastic wound-edge protectors physically shield subcutaneous adipose and fascial edges from enteric bacteria and desiccation during open gastrointestinal and biliary tract surgeries—whereas plastic adhesive incise drapes over skin do NOT reduce SSI.',
    ev: 'E-62'
  },
  {
    id: 'q363',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgeon arrives at the scrub sink with visibly clean hands and short natural fingernails (<6 mm, zero artificial nails) before first-case orthopedic arthroplasty. Which surgical hand preparation method meets WHO and CDC standards?',
    opts: [
      'Vigorous 5-minute scrubbing of forearms and palms with a stiff sterilized nylon bristle brush and non-medicated bar soap',
      'Donning double sterile surgical gloves directly after a 10-second ward-grade handrub applied only to the palms',
      'Washing with antimicrobial soap followed immediately by applying surgical alcohol handrub onto dripping-wet forearms',
      'Either scrubbing with antimicrobial soap and clean water (without harsh skin brushes) OR rubbing visibly clean, dry hands and forearms with an approved sustained-activity surgical alcohol-based handrub until completely dry before gowning'
    ],
    ans: 3,
    expl: 'WHO and CDC endorse either antimicrobial surgical hand scrub OR an approved surgical ABHR (ASTM E1115 / EN 12791) on clean, dry hands/forearms. Harsh bristle skin brushes are discouraged because they damage corneocytes and increase bacterial shedding, and sequential soap-scrub + immediate wet ABHR impairs alcohol concentration and causes dermatitis.',
    ev: 'E-33'
  },
  {
    id: 'q364',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During open femoral fracture plating, the orthopedic surgeon wearing a colored-underglove double-gloving system notices a green fluid indicator spot on the left index finger just before handling the sterile titanium plate. What is the correct intraoperative action?',
    opts: [
      'Pull a third sterile glove directly over the perforated outer glove to save operative time before touching the plate',
      'Step back from the sterile field, promptly remove the perforated glove(s) using aseptic technique, and don fresh sterile gloves before handling the implant',
      'Wipe the gloved finger with a 70% isopropyl alcohol pad because surgical latex self-seals micro-punctures',
      'Continue plating uninterrupted because the colored inner indicator glove still appears intact'
    ],
    ans: 1,
    expl: 'Double-gloving with perforation-indicator undergloves reduces inner-glove breaches by >70% and enables early detection of occult micro-perforations from bone spicules/wires. Whenever perforation is detected—and routinely prior to handling prosthetic implants—contaminated gloves must be replaced immediately; NEVER sanitize or layer over torn gloves.',
    ev: 'E-18'
  },
  {
    id: 'q365',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Facilities engineering commissions a renovated general operating room. Which HVAC pressure relationship, minimum air-change rate, and airflow geometry are required under CDC Environmental Infection Control guidelines?',
    opts: [
      'Positive air pressure relative to adjacent corridors/sub-sterile zones, >=15 total air changes per hour (>=3 ACH outdoor air), with ceiling-level unidirectional supply and low near-floor exhaust',
      'Negative air pressure (-2.5 Pa) relative to corridors, >=12 ACH, with floor-level supply diffusers and ceiling return grilles',
      'Neutral balanced pressure (0 Pa) with >=6 ACH recirculated through window split-unit air conditioners',
      'Positive pressure only during terminal night cleaning, switching to negative pressure whenever electrocautery smoke is generated'
    ],
    ans: 0,
    expl: 'Operating rooms must maintain positive pressure relative to corridors and adjacent areas to push corridor contaminants out, >=15 total ACH (>=20 ACH in many modern facility codes) including >=3 ACH outdoor air, HEPA/high-efficiency MERV 14+ filtration, ceiling supply over the surgical table, and near-floor exhaust returns.',
    ev: 'E-46'
  },
  {
    id: 'q366',
    mod: 'm11',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with smear-positive cavitary pulmonary tuberculosis suffers an acute perforated duodenal ulcer requiring emergency laparotomy in a positive-pressure operating room without an airborne-isolation anteroom. Which bundle protects staff, other patients, and the sterile surgical field?',
    opts: [
      'Reverse the operating room HVAC into negative pressure so corridor air flows across the open abdominal incision',
      'Have the surgical team wear N95 respirators WITH exhalation valves over the open abdomen and recover the patient in the open multi-bed PACU',
      'Keep OR doors closed with minimal staff wearing fit-tested NON-valved N95s (or surgical N95s), place a bacterial/viral HEPA filter on the anesthesia breathing circuit, recover the patient directly in an AIIR, and observe ACH airborne clearance time before unmasked EVS entry',
      'Have staff wear ASTM Level 3 surgical masks alone because general endotracheal anesthesia eliminates all M. tuberculosis aerosols'
    ],
    ans: 2,
    expl: 'Never reverse OR positive pressure (causes corridor dust SSI!) and NEVER wear valved respirators over a sterile surgical field (unfiltered exhaled air jets onto the open wound!). Use fit-tested non-valved surgical N95 respirators, bacterial filters on anesthesia circuits, strict door closure, recovery inside an AIIR (not open PACU), and full ACH air-clearance wait before unmasked terminal cleaning.',
    ev: 'E-46'
  },
  {
    id: 'q367',
    mod: 'm11',
    tracks: ['all', 'clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An IPC audit during prosthetic hip arthroplasty records 52 operating-room corridor door openings over 90 minutes as staff enter to retrieve suture boxes, check schedules, and take break handoffs. Why is strict OR traffic and door-opening discipline critical to SSI prevention?',
    opts: [
      'Repeated door openings overload ceiling HEPA filters with excess carbon dioxide from adjacent hallways',
      'Frequent door openings transiently collapse OR positive-pressure differentials, create turbulent air currents, and increase airborne skin-squame CFU settling into the implant wound',
      'Corridor air raises operating room relative humidity above 60%, preventing bone cement from hardening',
      'Door swings cause barometric drift in anesthesia vaporizers without affecting surgical wound bioburden'
    ],
    ans: 1,
    expl: 'Airborne bacterial counts in the operating room correlate directly with the number of people present (each person sheds ~10^4 skin squames/min) and frequency of door openings, which disrupt unidirectional airflow and positive pressure within seconds. Pre-stage supplies, limit headcount to essential staff, and keep doors closed.',
    ev: 'E-33'
  },
  {
    id: 'q368',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How are (1) an elective open inguinal hernia mesh repair without bowel entry and (2) an elective laparoscopic cholecystectomy for chronic symptomatic gallstones without acute inflammation or bile spillage classified under standard CDC Surgical Wound Classification?',
    opts: [
      'Inguinal hernia repair = Class I (Clean); Elective non-inflamed cholecystectomy = Class II (Clean-Contaminated)',
      'Both procedures = Class I (Clean) because laparoscopic trocars maintain closed abdominal insufflation',
      'Inguinal hernia repair = Class II (Clean-Contaminated); Cholecystectomy = Class III (Contaminated)',
      'Inguinal hernia repair = Class I (Clean); Cholecystectomy = Class IV (Dirty-Infected)'
    ],
    ans: 0,
    expl: 'Class I (Clean) wounds are uninfected operative wounds with no inflammation in which the respiratory, alimentary, genital, or uninfected urinary tracts are NOT entered (e.g., hernia, thyroid, joint arthroplasty). Class II (Clean-Contaminated) wounds enter those tracts under controlled conditions without unusual contamination (e.g., elective biliary, colorectal, vaginal/cesarean, or thoracic surgery).',
    ev: 'E-39'
  },
  {
    id: 'q369',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Distinguish CDC Surgical Wound Class III (Contaminated) from Class IV (Dirty-Infected) across two emergency laparotomies: Patient A has a fresh (<2-hour) penetrating stab wound with gross spillage from a small-bowel laceration; Patient B has a 3-day-old perforated sigmoid diverticulitis with feculent purulence and pelvic abscess found on opening.',
    opts: [
      'Both Patient A and Patient B are Class IV (Dirty-Infected) whenever enteric contents touch the peritoneum',
      'Patient A is Class II (Clean-Contaminated) and Patient B is Class III (Contaminated)',
      'Patient A is Class IV (Dirty-Infected) and Patient B is Class III (Contaminated)',
      'Patient A is Class III (Contaminated: fresh open trauma, gross GI spillage, or major sterile break); Patient B is Class IV (Dirty-Infected: preexisting clinical infection/purulence, preoperatively perforated viscera, or old devitalized trauma)'
    ],
    ans: 3,
    expl: 'Class III (Contaminated) encompasses open fresh accidental wounds, major breaks in sterile technique, acute non-purulent inflammation, or gross intraoperative GI spillage. Class IV (Dirty-Infected) denotes old traumatic wounds with retained devitalized tissue OR preexisting clinical infection/purulence or preoperatively perforated viscera—meaning the causative organisms were already infecting the field before surgery.',
    ev: 'E-39'
  },
  {
    id: 'q370',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An orthopedic surgeon schedules four consecutive arthroscopies with only two wrapped arthroscopy trays in inventory and instructs staff to run unwrapped Immediate-Use Steam Sterilization (IUSS, formerly "flash sterilization") between every case—including a tray containing a metallic interference screw implant. What is the mandatory IPC/CSSD policy?',
    opts: [
      'Permit routine IUSS between scheduled cases provided a Class 1 external process indicator tape turns dark',
      'Allow IUSS of implants routinely if cooled rapidly in a basin of sterile room-temperature saline before insertion',
      'Prohibit routine IUSS for scheduling convenience or inadequate instrument inventory, and NEVER use IUSS for implantable devices except a documented dire clinical emergency with full CI + BI monitoring and quarantine/tracking',
      'Substitute 10-minute manual ortho-phthalaldehyde (OPA) soaking for arthroscopic shavers and interference screws'
    ],
    ans: 2,
    expl: 'IUSS lacks protective sterile packaging during transport to the field, carries elevated wet/burn/contamination risk, and is strictly barred as a workaround for insufficient instrument sets. Implantable devices require full wrapped terminal sterilization quarantined until biological indicator (Geobacillus stearothermophilus) verification.',
    ev: 'E-27'
  },
  {
    id: 'q371',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'While opening wrapped surgical instrument trays for an abdominal vascular graft case, the scrub technologist discovers condensed water droplets inside a rigid sterilization container ("wet pack") beneath the inner basket, even though the external chemical indicator changed color and the autoclave printout passed. What must happen next?',
    opts: [
      'Blot the wet instruments dry with a sterile laparotomy sponge and proceed because steam droplets inside an autoclave are sterile',
      'Use the instruments only after verifying the internal Class 5 integrating chemical indicator strip reached the accept zone',
      'Consider the entire container contaminated, remove it immediately from the OR without touching the sterile field, obtain a dry replacement tray, and investigate sterilizer steam quality/loading with CSSD',
      'Place the opened tray under a radiant warming lamp for 10 minutes until visible moisture evaporates'
    ],
    ans: 2,
    expl: 'Moisture remaining inside or outside a sterilized pack after cooling ("wet pack") acts as a capillary wick drawing microorganisms through filter media, seals, or wraps during handling and storage. Any wet pack, torn wrap, or compromised seal is automatically considered NON-STERILE and rejected completely.',
    ev: 'E-29'
  },
  {
    id: 'q372',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'During a lengthy abdominal procedure, a scrubbed resident rests gloved hands casually in the axillary folds of the sterile surgical gown and reaches down below the edge of the draped Mayo stand to adjust a dropped suction tubing clamp. Which sterile-field principles were violated?',
    opts: [
      'Only the suction clamp contact was a breach; axillary folds of an AAMI Level 4 gown remain sterile throughout surgery',
      'Gowns remain sterile from hairline to shoe covers, whereas draped tables remain sterile down to 30 cm below the tabletop',
      'Neither action requires regloving if the resident wears double surgical gloves and does not touch skin directly',
      'On a surgical gown, ONLY the front from chest to the level of the sterile field and sleeves from 2 inches above the elbow to the cuff are considered sterile (axillae, neckline, shoulders, and below-tabletop drape hangs are non-sterile!)'
    ],
    ans: 3,
    expl: 'Axillary regions perspire and experience friction, while anything falling below tabletop/field height cannot be continuously visualized and enters non-sterile air currents. Hands must remain in view between chest and sterile-field waist level; touching the axillae or below table level requires immediate regowning/regloving.',
    ev: 'E-20'
  },
  {
    id: 'q373',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Prior to closing fascia and skin in a clean-contaminated laparotomy, the surgeon asks whether to irrigate the incisional wound with topical cefazolin/vancomycin antibiotic solution or diluted sterile aqueous povidone-iodine, and whether antimicrobial sutures offer benefit. How do WHO 2018 and CDC 2017 guidelines advise?',
    opts: [
      'Consider intraoperative incisional irrigation with sterile diluted aqueous iodophor solution and triclosan-coated absorbable sutures, while recommending AGAINST antibiotic wound irrigation',
      'Irrigate routinely with high-concentration topical vancomycin + gentamicin solution and avoid triclosan-coated sutures',
      'Irrigate deep subcutaneous tissues with 2% chlorhexidine in 70% isopropyl alcohol prior to subcuticular closure',
      'Avoid all wound irrigation including saline or aqueous iodophor, and soak silk sutures in bacitracin ointment'
    ],
    ans: 0,
    expl: 'Both WHO 2018 and CDC 2017 conditionally support intraoperative incisional irrigation with sterile diluted aqueous povidone-iodine before closure and use of triclosan-coated sutures to lower SSI, while explicitly recommending AGAINST incisional antibiotic irrigation (unproven benefit + antimicrobial resistance/anaphylaxis risk).',
    ev: 'E-33'
  },
  {
    id: 'q374',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with severe rheumatoid arthritis controlled on low-dose methotrexate requires elective bowel surgery, and a colleague suggests abruptly stopping all systemic immunosuppressive medications 4 weeks preoperatively solely to prevent SSI. What does the WHO 2018 Global SSI Guideline recommend?',
    opts: [
      'Mandate abrupt cessation of all corticosteroids and DMARDs 30 days preoperatively ( risking adrenal crisis and disease flare)',
      'Do NOT discontinue systemic immunosuppressive medications solely for the purpose of preventing SSI; coordinate individualized perioperative specialist management weighing flare/adrenal risk',
      'Double the postoperative antibiotic prophylaxis course to 7 days whenever an immunosuppressed patient undergoes clean surgery',
      'Cancel all elective operations permanently in patients taking any biologic or disease-modifying agent'
    ],
    ans: 1,
    expl: 'WHO 2018 explicitly recommends AGAINST discontinuing immunosuppressive medication prior to surgery solely to prevent SSI (low-quality evidence shows methotrexate/steroid continuation can be managed safely whereas abrupt cessation triggers severe disease flares or adrenal crisis; biologic timing is coordinated individually with rheumatology/transplant specialists).',
    ev: 'E-33'
  },
  {
    id: 'q375',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'How do WHO 2018 and 2023 SHEA SSI guidelines direct postoperative dressing management over primarily closed surgical incisions, including high-risk incisions (e.g., high-BMI re-operative laparotomy or vascular groin incisions)?',
    opts: [
      'Protect primarily closed incisions with a sterile dressing for 24-48 hours; use standard dressings on routine incisions, and consider prophylactic negative-pressure wound therapy (pNPWT) over closed high-risk incisions',
      'Leave all surgical incisions completely uncovered immediately upon leaving the operating room to promote dry scab oxygenation',
      'Keep the original blood-saturated OR gauze sealed under waterproof tape for 10 consecutive days without inspection',
      'Apply silver-alginate hydrocolloid dressings routinely over every low-risk clean thyroidectomy and hernia incision'
    ],
    ans: 0,
    expl: 'Primarily closed incisions re-epithelialize a water-resistant fibrin seal within 24-48 hours and should remain covered with a sterile standard dressing during that window. While expensive advanced dressings offer no advantage over standard gauze on routine wounds, closed-incision prophylactic NPWT reduces superficial SSI in selected high-risk procedures.',
    ev: 'E-33'
  },
  {
    id: 'q376',
    mod: 'm11',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Between two scheduled surgical cases in Operating Room 2, what environmental cleaning scope is required before opening sterile supplies for the next patient?',
    opts: [
      'Dry-sweep suture remnants with a push broom and fog the air with aerosolized quaternary ammonium spray while opening the next sterile back table',
      'Skip surface disinfection between Clean (Class I) cases and perform cleaning only at the end of the 24-hour surgical schedule',
      'Clean and disinfect the operating table, straps, anesthesia machine/cart high-touch controls, IV poles, Mayo/prep stands, lights, and visibly soiled/perimeter floor using fresh hospital disinfectant wipes/mops for full wet contact time (plus full terminal cleaning after the day\'s final case)',
      'Mop only the center 1-meter floor circle using the same string-mop bucket across all six operating rooms without wiping anesthesia controls'
    ],
    ans: 2,
    expl: 'Between every surgical case, EVS and OR staff must clean and disinfect all patient-zone and anesthesia high-touch surfaces, surgical lights/tables, and the affected floor perimeter using fresh single-use/laundered cloths and mops—never dry-sweeping or spraying aerosols near sterile packs—followed by wall-to-wall terminal cleaning each operating day.',
    ev: 'E-22'
  },
  {
    id: 'q377',
    mod: 'm11',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An outbreak of postoperative bacterial bloodstream and wound infections traces back to the anesthesia workspace. Which three anesthesia infection-control breaches commonly drive OR transmission, and what is required instead?',
    opts: [
      'Using single-dose propofol vials once per patient, wiping IV ports with 70% alcohol, and high-level disinfecting laryngoscope blades',
      'Wearing clean exam gloves during endotracheal intubation, discarding gloves immediately after airway placement, and using ABHR before touching the anesthesia cart',
      'Dedicating IV fluid bags to a single patient, labeling drawn syringes, and disinfecting reusable laryngoscope handles between every case',
      'Splitting single-dose propofol/fentanyl vials across multiple patients, touching anesthesia supply-cart drawers with saliva-contaminated intubation gloves, and wiping reusable laryngoscope blades with a low-level alcohol pad instead of minimum HLD/sterilization'
    ],
    ans: 3,
    expl: 'Single-dose anesthesia vials lack antimicrobial preservatives and are strictly ONE-PATIENT-ONLY; soiled airway gloves rapidly contaminate anesthesia machine knobs and cart drawers unless doffed immediately + hand hygiene; and laryngoscope blades contact mucous membranes (Spaulding semicritical -> minimum HLD or steam sterilization, with handles also disinfected per IFU!).',
    ev: 'E-08'
  },
  {
    id: 'q378',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An anesthesiologist prepares to administer single-shot lumbar spinal bupivacaine for a hip fracture repair using sterile gloves and chlorhexidine skin prep, but is not wearing a surgical facemask while speaking to the resident over the spinal needle. Which CDC Standard Precaution applies?',
    opts: [
      'A surgical facemask is optional during single-shot spinal injections and required only when tunneling long-term epidural catheters',
      'Wearing a surgical facemask is a mandatory CDC Category IB Standard Precaution whenever placing a catheter or injecting material into the spinal canal or subdural/epidural space',
      'Only the patient needs to wear a facemask so exhaled patient breath does not drift posteriorly toward the lumbar spine',
      'A face shield alone without a surgical mask satisfies neuraxial procedure droplet containment'
    ],
    ans: 1,
    expl: 'Clusters of devastating iatrogenic bacterial meningitis (chiefly Streptococcus salivarius and other oral viridans streptococci genetically matched to the operator\'s oropharynx) prompted CDC\'s mandatory Standard Precaution rule: ALWAYS wear a surgical facemask during myelograms, lumbar punctures, and spinal/epidural anesthesia.',
    ev: 'E-08'
  },
  {
    id: 'q379',
    mod: 'm11',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Fifty-two days after total knee arthroplasty, a patient presents with fever, joint effusion, and synovial fluid aspirate growing Staphylococcus epidermidis from deep periprosthetic tissue at reoperation. How does CDC NHSN classify the SSI depth and surveillance follow-up period for prosthetic joint arthroplasty?',
    opts: [
      'Superficial incisional SSI, which carries a 90-day surveillance window for all operative procedures',
      'Not reportable as an SSI because all NHSN surgical site infection windows terminate strictly at 30 calendar days post-procedure',
      'Deep incisional or Organ/Space (prosthetic joint) SSI within the mandatory 90-day NHSN surveillance window designated for specific high-risk procedures (including hip/knee arthroplasty, CABG, craniotomy, breast, hernia, and spinal fusion)',
      'Hospital-onset primary bloodstream infection rather than an SSI because onset exceeded 30 days'
    ],
    ans: 2,
    expl: 'In NHSN SSI surveillance, ALL Superficial incisional SSIs are monitored for 30 days, whereas Deep incisional and Organ/Space SSIs carry either a 30-day window (e.g., colectomy, appendectomy, cesarean, hysterectomy) OR a 90-day window for designated implant/deep procedures such as knee/hip prosthesis, CABG, cardiac, craniotomy, hernia, and spinal fusion.',
    ev: 'E-39'
  },

  // --- Module m12: WASH FIT, Waste, Sharps Safety & Laundry [q380-q411] ---
  {
    id: 'q380',
    mod: 'm12',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Which seven primary domains and two cross-cutting themes structure the WHO/UNICEF Water and Sanitation for Health Facility Improvement Tool (WASH FIT, 2nd edition, 2022)?',
    opts: [
      'Domains: Water, Sanitation, Hand Hygiene, Health Care Waste, Environmental Cleaning, Energy & the Environment, and Management & Workforce—cross-cut by Climate Resilience and Gender Equality, Disability & Social Inclusion (GEDSI)',
      'Domains: ICU Bundles, Antibiotic Formulary, Surgical Sterilization, Lab Biosafety, Dietary Kitchens, Mortuary Care, and Payroll—cross-cut by Telehealth and Insurance Billing',
      'Domains: Borehole Drilling, Incinerator Ash, Linen Ironing, Mosquito Netting, Ambulance Fuel, Vaccine Cold Chain, and Fire Sprinklers alone',
      'Domains: Municipal Sewage, Rainwater Gutters, Soap Procurement, Sharps Boxes, Bleach Mixing, Floor Waxing, and Security Guards'
    ],
    ans: 0,
    expl: 'WASH FIT (2nd ed., 2022) evaluates and improves 7 core facility domains—Water, Sanitation, Hand Hygiene, Health Care Waste, Environmental Cleaning, Energy/Environment, and Management/Workforce—while integrating climate resilience and GEDSI across every indicator.',
    ev: 'E-36'
  },
  {
    id: 'q381',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A district hospital launches WASH FIT to address intermittent water outages and overflowing waste bins. What is the correct sequence of the 5-step WHO WASH FIT risk-based continuous improvement cycle?',
    opts: [
      '(1) Purchase a new incinerator, (2) Dismiss non-compliant cleaners, (3) Apply for external accreditation, (4) Audit toilets once, (5) Archive the report',
      '(1) Sample every tap for E. coli, (2) Shut down outpatient clinics, (3) Rebuild plumbing from scratch, (4) Reopen wards, (5) Repeat in 5 years',
      '(1) Write a national WASH policy, (2) Hire external consultants, (3) Score indicators without frontline staff, (4) Wait for capital budget, (5) Publish annual metrics',
      '(1) Establish & train the multidisciplinary WASH FIT team and document the facility, (2) Assess the facility, (3) Conduct hazard/risk assessment to prioritize risks, (4) Develop & implement an incremental improvement plan, (5) Continuously monitor, review & adapt'
    ],
    ans: 3,
    expl: 'WASH FIT is a practical, facility-led 5-step risk-management cycle modelled on Water Safety Plans: assemble/train a multidisciplinary team (including leadership, IPC, nurses, and EVS/facilities!), assess indicators, prioritize risks by hazard severity/likelihood, execute incremental quick wins + long-term upgrades, and monitor/adapt continuously.',
    ev: 'E-36'
  },
  {
    id: 'q382',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Facilities staff measure free residual chlorine (FRC) at the farthest clinical tap of the hospital\'s treated piped drinking-water network (pH 7.3, turbidity <5 NTU). What point-of-use FRC concentration meets WHO routine healthcare water standards, and how does the target change during a cholera or acute watery diarrhea outbreak?',
    opts: [
      'Routine: 0.01-0.05 mg/L; Cholera outbreak: 0.1 mg/L',
      'Routine: 0.2 to 0.5 mg/L (ppm) after >=30 min contact time; Cholera/diarrheal outbreak: 0.5 to 1.0 mg/L (ppm)',
      'Routine: 5.0 mg/L (ppm); Cholera outbreak: 500 mg/L (ppm) in drinking water',
      'Routine: 0 mg/L so chlorine taste does not deter hydration; Cholera outbreak: 20,000 mg/L in drinking cups'
    ],
    ans: 1,
    expl: 'WHO WASH in Health Care Facilities specifies maintaining 0.2-0.5 mg/L (ppm) free residual chlorine at point-of-use taps under routine conditions to protect against recontamination in distribution pipes, escalating to 0.5-1.0 mg/L at taps/water points during cholera or acute diarrheal outbreaks.',
    ev: 'E-36'
  },
  {
    id: 'q383',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Heavy monsoon rains interrupt municipal water delivery to a 120-bed rural hospital, and emergency river water pumped into raw storage tanks shows high muddy turbidity (28 NTU). Why must this water undergo sedimentation/coagulation and filtration BEFORE chlorine dosing, and what onsite safe-water storage buffer does WASH FIT recommend?',
    opts: [
      'Turbidity raises water temperature above 60 C; maintain a 4-hour emergency storage tank',
      'Suspended silt converts sodium hypochlorite into peracetic acid; maintain a 12-hour water reserve',
      'Turbid water corrodes plastic storage tanks unless boiled prior to filtration; store 30 days of bottled water only',
      'Suspended organic/clay particles (>5 NTU) physically shield microbes and rapidly consume free chlorine ("chlorine demand"); clarify/filter first before chlorination, and maintain an onsite safe-water reserve sufficient for 48-72 hours of uninterrupted care'
    ],
    ans: 3,
    expl: 'When raw water turbidity exceeds 5 NTU, suspended solids exert intense chlorine demand and shield embedded bacteria/protozoa from disinfection. Clarifying via sedimentation/flocculation and filtration prior to chlorination restores efficacy, while 48-72 hour emergency safe-water storage prevents clinical shutdowns.',
    ev: 'E-36'
  },
  {
    id: 'q384',
    mod: 'm12',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Under WHO/UNICEF JMP and WASH FIT global service ladders, which dual placement requirement defines a "Basic" hand hygiene service level in a healthcare facility?',
    opts: [
      'A single central handwashing sink at the main hospital gate and reusable cloth towels in outpatient rooms',
      'Alcohol-based handrub locked inside the matron\'s office and foot-operated sinks exclusively in operating theatres',
      'Functional hand hygiene stations (ABHR or water and soap) at ALL points of care AND functional handwashing stations with water and soap within 5 meters of all toilets',
      'Chlorinated 0.05% hand-dipping bowls on maternity wards without soap near patient latrines'
    ],
    ans: 2,
    expl: 'To achieve Basic hand hygiene service under WHO/UNICEF WASH FIT benchmarks, facilities must maintain functional hand hygiene stations (either ABHR or running water + soap) at every point of care AND running water + soap (not ABHR alone, given spore/fecal soiling!) within 5 meters of all toilets.',
    ev: 'E-36'
  },
  {
    id: 'q385',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a WASH FIT assessment of outpatient and inpatient sanitation blocks, which set of toilet features is required to satisfy Basic sanitation and Gender Equality, Disability, and Social Inclusion (GEDSI) criteria?',
    opts: [
      'Communal unisex pit latrines shared equally by staff, visitors, and infectious isolation patients without door locks',
      'Usable improved toilets separated for patients vs staff, separated with privacy for women/girls (equipped for menstrual hygiene management: water, soap, covered bin, lighting, lockable door), and at least one accessible toilet for people with limited mobility',
      'Staff-only flush toilets paired with open drainage trenches for ambulatory outpatients',
      'Locked VIP toilets opened only during daytime clinic hours without handrails or wheelchair ramps'
    ],
    ans: 1,
    expl: 'WASH FIT 2.0 integrates GEDSI directly into sanitation standards: usable improved toilets (~1 per 20 inpatients) must separate staff from patients, provide safe private female facilities with menstrual hygiene provisions, and ensure physical accessibility (handrails, wide doors, level access) for users with disabilities.',
    ev: 'E-36'
  },
  {
    id: 'q386',
    mod: 'm12',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A hematology wing reopens after 10 weeks of low occupancy during plumbing repairs. Which water-management controls prevent nosocomial Legionella pneumophila and sink-drain Gram-negative outbreaks?',
    opts: [
      'Implement a Water Safety Plan maintaining hot water circulation >=51-60 C (storage >=60 C) and cold water <20 C, eliminate dead-leg piping, flush stagnant outlets, and keep clean medication/IV prep >=1 m (or behind splash guards) away from sinks',
      'Maintain building hot water loops at 32-38 C to prevent scalding while shutting off chlorine injection during low-census months',
      'Place sterile central-line dressing kits on handwashing sink counters so nurses remember handwashing before procedure prep',
      'Install decorative aerator screens on every transplant-unit faucet without point-of-use 0.2-micron filters during Legionella alerts'
    ],
    ans: 0,
    expl: 'Legionella proliferates rapidly in stagnant lukewarm building plumbing (25-42 C) and dead legs where disinfectant residual decays, while sink P-traps splash Pseudomonas/CRE onto nearby counters. Thermal/disinfectant loop control, flushing, removing flow-straightener/aerator biofilm traps (or using 0.2 um filters), and separating clean prep from sinks are essential.',
    ev: 'E-38'
  },
  {
    id: 'q387',
    mod: 'm12',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An audit reveals that a 250-bed hospital discards paper packaging, cardboard boxes, and uncontaminated food wrappers into yellow biohazard bags alongside blood-soaked dressings. According to the WHO Blue Book on healthcare waste, approximately what proportion of total healthcare waste is actually general non-hazardous versus hazardous?',
    opts: [
      '~50% general non-hazardous waste and ~50% hazardous infectious/chemical waste',
      '~85% general non-hazardous domestic-type waste and ~15% hazardous waste (~10% infectious/pathological and ~5% chemical/pharmaceutical/radioactive)',
      '~20% general non-hazardous waste and ~80% hazardous biohazard waste requiring incineration',
      '~98% general non-hazardous waste and ~2% sharps-only waste'
    ],
    ans: 1,
    expl: 'WHO establishes that roughly 85% of all waste generated in healthcare facilities is non-hazardous general waste comparable to domestic waste, while ~15% is hazardous. Mixing general trash into yellow biohazard bags inflates hazardous treatment costs and emissions five- to six-fold.',
    ev: 'E-37'
  },
  {
    id: 'q388',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At every clinical point of waste generation, what is the minimum WHO 3-bin segregation and color-coding standard?',
    opts: [
      'Green bag for sharps, blue bag for blood-soaked gauze, and white bag for cytotoxic chemotherapy vials',
      'Red bag for office paper, black bag for anatomical placentas, and cardboard shoeboxes for used needles',
      'Transparent bag for infectious waste, yellow bag for kitchen scraps, and purple bin for general ward wrappers',
      'Black container/bag for general non-hazardous waste; Yellow leak-proof biohazard bag/container for non-sharp infectious waste; Yellow (or red) rigid puncture-resistant container for sharps'
    ],
    ans: 3,
    expl: 'Point-of-generation segregation into at least three clearly color-coded streams—Black (general non-hazardous), Yellow with biohazard symbol (infectious non-sharp), and rigid Yellow/Red sharps box (plus Brown/Purple where chemical/pharmaceutical/cytotoxic waste is generated)—is the universal WHO minimum requirement.',
    ev: 'E-37'
  },
  {
    id: 'q389',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A nurse cares for a patient admitted for uncomplicated hypertension (Standard Precautions, no isolation, no visible blood) and removes an empty sterile 0.9% sodium chloride plastic IV bag (disconnected from any needle) and paper syringe wrappers. Into which waste stream should these items be segregated under WHO guidance?',
    opts: [
      'General non-hazardous waste (black bin—or clean plastics recycling where verified), NOT yellow infectious incineration bags or sharps containers',
      'Rigid sharps container because the plastic IV port was previously spiked by an infusion set',
      'Purple cytotoxic waste container because intravenous polyvinyl chloride contains plasticizers',
      'Yellow pathological waste pit reserved for anatomical tissues and blood transfusion bags'
    ],
    ans: 0,
    expl: 'Empty non-blood IV saline/dextrose bags (without sharps attached) and clean paper/plastic wrappers from patients not on infectious isolation contain no infectious hazard and belong in general non-hazardous waste (black stream); burning PVC IV bags unnecessarily generates toxic dioxins and wastes autoclave/incinerator capacity.',
    ev: 'E-37'
  },
  {
    id: 'q390',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'At what fill threshold must sharps containers and yellow clinical infectious waste bags be sealed and replaced, and what action is strictly prohibited during replacement?',
    opts: [
      'Seal only when 100% full to the lid rim, gently tapping the sharps box vertically on the floor to settle needles lower',
      'Empty reusable plastic sharps boxes into a larger drum at 90% capacity and return the plastic box to the phlebotomy cart',
      'Seal, lock, and replace strictly when 3/4 (75%) full—never reach inside, shake down, compress bags by hand, or decant sharps from one container into another',
      'Replace sharps containers strictly once every 24 hours even when <10% full to prevent bacterial odor'
    ],
    ans: 2,
    expl: 'Overfilled sharps boxes (>3/4 full) are a leading cause of percutaneous needlesticks when protruding needles pierce fingers during disposal, and manually compressing clinical waste bags causes concealed sharps injuries. Seal and replace strictly at the 3/4 (75%) fill line.',
    ev: 'E-37'
  },
  {
    id: 'q391',
    mod: 'm12',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A clinician administers an intramuscular injection using a conventional needle when safety-engineered syringes are temporarily out of stock. Which post-injection sharps handling rule applies?',
    opts: [
      'Never recap using two hands, bend, or break needles; drop the uncapped needle+syringe unit directly into an arm\'s-reach sharps box immediately (using a one-handed scoop or mechanical block ONLY in rare procedures where brief recapping is clinically unavoidable)',
      'Always recap every needle firmly using both hands before walking down the hallway to the central treatment room sharps bin',
      'Pull the bare steel needle hub off the syringe barrel with gloved fingers so the plastic barrel can enter black waste',
      'Insert used needles temporarily into the patient\'s mattress corner until all bedside medications are finished'
    ],
    ans: 0,
    expl: 'Positioning rigid sharps boxes within arm\'s reach at the point of care eliminates carrying exposed needles and eliminates recapping. Two-handed recapping, bending, cutting, or manually detaching needles from syringes is strictly prohibited.',
    ev: 'E-09'
  },
  {
    id: 'q392',
    mod: 'm12',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Hospital procurement evaluates WHO-recommended safety-engineered injection devices. How does a Reuse-Prevention (RUP) feature differ functionally from a Sharps-Injury-Protection (SIP) feature?',
    opts: [
      'RUP shields the needle tip after withdrawal, whereas SIP dissolves the plastic barrel in autoclave steam',
      'RUP disables the plunger/barrel after a single injection to prevent patient-to-patient syringe reuse, whereas SIP shields or retracts the sharp needle immediately after use to prevent healthcare-worker and waste-handler needlesticks (WHO recommends syringes combining both)',
      'RUP applies exclusively to intravenous catheters, whereas SIP applies exclusively to immunization auto-disable syringes',
      'RUP allows up to 5 sterile uses on the same patient, whereas SIP requires two-handed manual cap locking'
    ],
    ans: 1,
    expl: 'WHO\'s 2015/2016 safety-engineered syringe guideline distinguishes RUP (plunger locks/breaks to stop deadly multi-patient syringe reuse) from SIP (sliding sheath, hinged guard, or retractable needle to stop occupational needlesticks), recommending devices engineered with both protections for therapeutic injections.',
    ev: 'E-09'
  },
  {
    id: 'q393',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A legacy glass mercury sphygmomanometer breaks in an outpatient exam room, scattering silver elemental mercury droplets across the vinyl floor. Which cleanup action is SAFE and compliant with WHO hazardous chemical waste rules?',
    opts: [
      'Vacuum the droplets promptly using the ward\'s standard dry canister vacuum cleaner and discard the bag into yellow waste',
      'Sweep mercury beads down the floor drain with hot water and 0.5% chlorine bleach',
      'Ventilate the area, evacuate occupants, don nitrile gloves, gather beads using stiff card/eyedropper and sulfur/zinc amalgamation powder from a mercury spill kit into an airtight labeled plastic container for hazardous chemical recovery—NEVER vacuum, sweep, drain, or incinerate!',
      'Collect the mercury on cotton gauze and place it into the hospital clinical waste incinerator to vaporize heavy metals'
    ],
    ans: 2,
    expl: 'Vacuuming or incinerating elemental mercury vaporizes neurotoxic mercury gas into indoor/community air, and sweeping shatters beads into micro-droplets. Use a dedicated mercury spill kit into sealed non-porous hazardous chemical containment and transition facilities to mercury-free digital/aneroid devices.',
    ev: 'E-37'
  },
  {
    id: 'q394',
    mod: 'm12',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'An oncology infusion unit generates empty bags, IV tubing, gloves, and absorbent pads contaminated with cytotoxic antineoplastic agents (e.g., cyclophosphamide, doxorubicin). How must this cytotoxic waste stream be segregated and treated?',
    opts: [
      'Autoclave at 121 C for 30 minutes alongside infectious ward dressings and shred into municipal landfill',
      'Neutralize in a bucket of 0.1% household bleach and pour residual liquid into the clinical utility sink',
      'Burn in a single-chamber brick incinerator operating at 450 C behind the hospital laundry',
      'Segregate at point of use (wearing ASTM D6978 chemotherapy double gloves) into dedicated leak-proof purple/brown cytotoxic containers for return-to-supplier, validated chemical degradation, or dual-chamber high-temperature incineration (>=1,200 C secondary chamber with flue-gas scrubbing)'
    ],
    ans: 3,
    expl: 'Mutagenic/carcinogenic cytotoxic drugs are NOT destroyed by steam autoclaving (which actually aerosolizes toxic drug vapors!) or low-temperature burning (<1,000 C releases intact/partially degraded toxins). Dedicated cytotoxic containment and >=1,200 C dual-chamber incineration (or supplier return/encapsulation fallback) are mandatory.',
    ev: 'E-37'
  },
  {
    id: 'q395',
    mod: 'm12',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A rural maternity center delivers 90 babies per month and lacks access to a high-temperature municipal crematorium or pathological incinerator. Which onsite method safely disposes of anatomical placenta waste under WHO WASH/waste standards?',
    opts: [
      'Processing whole placentas through a non-shredding tabletop gravity steam sterilizer and discarding into black trash bins',
      'Disposing into a dedicated, fenced, watertight concrete-capped placenta pit sited >=1.5 m above the high groundwater table and >=30 m away from any drinking-water source',
      'Burying shallowly (<20 cm) in unlined sandy soil directly beside the hospital hand-pump borehole',
      'Submerging placentas in 0.05% chlorine solution for 10 minutes before placing into open communal waste skips'
    ],
    ans: 1,
    expl: 'Standard autoclaves fail to penetrate dense anatomical tissues and remain culturally/aesthetically unacceptable without dedicated rendering. Engineered lined/concrete-slabbed placenta pits sited safely above the water table and >=30 m from water sources enable safe anaerobic biodegradation while preventing scavenger access and groundwater contamination.',
    ev: 'E-37'
  },
  {
    id: 'q396',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do WHO healthcare waste and WASH FIT guidelines strongly favor steam-based non-burn treatment technologies (autoclaves/microwaves with shredding) over low-temperature single-chamber incineration or open-pit burning for routine infectious waste?',
    opts: [
      'Steam autoclaving reduces waste weight by 99% into sterile mineral ash without requiring electricity or water',
      'Autoclaves safely destroy volatile cytotoxic drugs, heavy metals, and radioactive isotopes in a single cycle',
      'Incomplete low-temperature combustion (<850-1,100 C without flue-gas cleaning)—especially of chlorinated PVC plastics like blood/IV tubing—emits carcinogenic persistent organic pollutants (dioxins and furans) and toxic particulate matter',
      'Open-pit burning fails to melt hypodermic stainless-steel needles unless kerosene is mixed with chlorine powder'
    ],
    ans: 2,
    expl: 'Under Stockholm Convention environmental health obligations integrated into WHO WASH FIT, burning PVC plastics and halogen disinfectants at low temperatures without pollution controls generates bioaccumulative dioxins and furans. Non-burn steam sterilization renders infectious waste safe without toxic combustion emissions.',
    ev: 'E-37'
  },
  {
    id: 'q397',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'According to the WHO Blue Book, unless refrigerated storage (3-8 C) is provided, what are the maximum permissible onsite storage times for untreated infectious healthcare waste in temperate versus warm/tropical climates?',
    opts: [
      'Maximum 48 hours in cool/temperate winter (72 hours summer max) and maximum 24 hours in warm/tropical climates (48 hours cool season max)',
      'Up to 14 days in temperate climates and up to 7 days in tropical climates if bags are double-knotted',
      'Up to 30 days year-round provided rodent bait stations are placed outside the waste shed',
      'Maximum 4 hours in all climates regardless of refrigeration or sealed wheeled bins'
    ],
    ans: 0,
    expl: 'Untreated infectious waste undergoes rapid putrefaction, odor generation, and microbial amplification in heat. WHO specifies maximum unrefrigerated storage limits of 48 hours in temperate cool seasons (24-48 h warm) and strictly 24 hours during hot seasons in warm/tropical climates inside secure, ventilated, pest-proof storage rooms.',
    ev: 'E-37'
  },
  {
    id: 'q398',
    mod: 'm12',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Hospital pharmacy cleans out expired inventory containing bulk liquid ciprofloxacin bottles and pressurized salbutamol metered-dose inhaler canisters. Which two disposal errors must be prevented?',
    opts: [
      'Encapsulating expired solid tablets in cement-lime drums and returning inhalers to the distributor',
      'Logging batch numbers in pharmacy waste manifests and wearing nitrile gloves during sorting',
      'Separating cardboard outer boxes into black general recycling before sealing inner vials',
      'Pouring bulk antibiotics into sinks/sewers (drives environmental AMR and kills biological sewage-treatment flora!) and putting pressurized canisters into incinerators or autoclaves (severe explosion hazard!)'
    ],
    ans: 3,
    expl: 'Active antimicrobials must never be discharged into septic systems or surface waters where they kill essential wastewater-treatment bacteria and select for environmental resistance genes, and pressurized aerosol canisters explode violently if heated in incinerators or steam autoclaves.',
    ev: 'E-37'
  },
  {
    id: 'q399',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'While stripping bedsheets soiled with liquid stool from an isolation bed, an aide shakes the top sheet briskly to dislodge crumbs, piles the wet sheets on the ward floor to count them, and rinses gross stool out in the patient\'s handwashing sink before bagging. Which CDC linen-handling rules replace all three unsafe steps?',
    opts: [
      'Spray dry sheets with aerosol disinfectant first, count soiled pieces in the dirty utility corridor, and soak in ward sinks',
      'Autoclave all diarrhea-soiled sheets inside the ward treatment room before sending them to the central laundry',
      'Roll soiled linen inward gently with minimal agitation, NEVER sort or rinse soiled linen in patient-care areas (or hand sinks!), hold away from uniform using PPE, and place directly into leak-resistant bags at the point of use',
      'Incinerate every linen sheet used by patients on Contact Precautions rather than laundering reusable textiles'
    ],
    ans: 2,
    expl: 'Shaking soiled linen disperses infectious aerosols/spores/squames (e.g., S. aureus, C. difficile, Mpox, Norovirus), floor-counting contaminates surfaces, and rinsing stool in ward hand sinks splashes enteric pathogens across the room. Roll gently inward with minimal agitation and bag leak-resistant right at the bedside.',
    ev: 'E-38'
  },
  {
    id: 'q400',
    mod: 'm12',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward supervisor asks whether bedsheets from patients under Contact Precautions for MRSA or VRE require a separate high-sterilization autoclave cycle or incineration instead of standard hospital hygienic laundering. What do CDC Environmental Infection Control guidelines state?',
    opts: [
      'Standard hygienic healthcare laundering processes safely render all reusable hospital textiles hygienically clean regardless of isolation status (excluding extreme VHF protocols); handle all soiled linen using Standard Precautions with minimal agitation and leak-resistant containment',
      'MRSA and VRE bedsheets must undergo wrapped prevacuum steam sterilization at 132 C before reuse on medical wards',
      'All isolation rooms must exclusively use disposable single-use spunbond polypropylene sheets that are incinerated daily',
      'Isolation linen must sit quarantined in sealed drums for 14 days so vegetative bacteria die before washing'
    ],
    ans: 0,
    expl: 'Decades of CDC epidemiologic evidence confirm that standard healthcare laundering cycles (combining dilution, detergent, thermal or chemical disinfection, rinsing, souring, and high-heat drying) effectively eliminate vegetative bacteria, viruses, and spores/soil from isolation and non-isolation textiles alike.',
    ev: 'E-38'
  },
  {
    id: 'q401',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'When designing or auditing a central hospital laundry facility, what physical workflow and ventilation pressure relationship are required between the soiled-linen receiving/sorting zone and the clean-linen folding/storage zone?',
    opts: [
      'Open shared single-room layout with ceiling fans blowing air from sorting tables toward clean folding shelves',
      'Positive air pressure in the soiled sorting zone and negative air pressure in the clean folding zone',
      'Identical neutral air pressure in one room provided staff change aprons between morning sorting and afternoon folding',
      'Functional physical barrier separation with strict one-way workflow (pass-through washer-extractors) and negative air pressure in the soiled receiving/sorting zone relative to positive pressure in the clean processing zone'
    ],
    ans: 3,
    expl: 'Recontamination of freshly washed damp textiles by airborne lint and aerosols from soiled sorting is a major cause of laundry-associated outbreaks (e.g., Bacillus cereus, Rhizopus). Functional wall barriers, pass-through washers, dedicated clean vs soiled carts, and negative pressure on the soiled side are essential.',
    ev: 'E-38'
  },
  {
    id: 'q402',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'What minimum water temperature and wash-cycle duration are specified by CDC Environmental Infection Control guidelines for hot-water (thermal) healthcare laundering when low-temperature chemical germicides are not relied upon?',
    opts: [
      'At least 45 C (113 F) for 10 minutes',
      'At least 71 C (160 F) for a minimum of 25 minutes with detergent',
      'At least 100 C (212 F) boiling for 60 minutes',
      'At least 55 C (131 F) for 5 minutes without detergent'
    ],
    ans: 1,
    expl: 'CDC hot-water healthcare laundry guidelines establish washing with detergent at >=71 C (160 F) for >=25 minutes—combined with serial rinse dilution, souring (lowering pH from ~10-12 to ~5-6.5 to prevent skin irritation and inactivate residual organisms), and hot air drying/ironing—as the classic thermal disinfection benchmark.',
    ev: 'E-38'
  },
  {
    id: 'q403',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'To reduce boiler fuel consumption and fabric wear, a hospital switches to low-temperature washer-extractors operating at 38-45 C (100-113 F). Under what condition does CDC recognize low-temperature healthcare laundering (22-50 C) as microbiologically equivalent to >=71 C thermal laundering?',
    opts: [
      'When cold wash cycles extend mechanical tumbling to 90 minutes using plain water without detergent or bleach',
      'When textiles are hung outdoors in shaded corridors to dry slowly over 24 hours',
      'When fabric softener is doubled during the final rinse cycle to coat cotton fibers',
      'When properly dosed chemical laundry bleach (50-150 ppm chlorine residual, or activated oxygen-based bleach for chlorine-incompatible/flame-retardant fabrics) is matched to water temperature, detergent cycles, and high-heat tumble drying'
    ],
    ans: 3,
    expl: 'Low-temperature laundering (22-50 C / 71-122 F) achieves comparable 7+ log microbial reduction when paired with controlled chemical disinfection (chlorine or activated oxygen bleach per fabric compatibility), mechanical dilution rinses, souring, and thermal tumble drying/calendering.',
    ev: 'E-38'
  },
  {
    id: 'q404',
    mod: 'm12',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Three neutropenic hematology patients develop invasive cutaneous mucormycosis (Rhizopus species) beneath ECG leads and elasticated bedsheets. Investigation finds freshly washed sheets were transported uncovered across an outdoor loading dock and stacked slightly damp in a humid basement closet. Which clean-linen storage rules prevent fungal spore contamination?',
    opts: [
      'Spray clean folded ward sheets daily with 70% isopropyl alcohol before making transplant beds',
      'Ensure textiles are completely dried before folding, keep clean linen covered during transport and ward storage, and store in clean, dry, dust-free enclosed rooms/shelving elevated off floors and away from damp pipes or loading docks',
      'Store clean sheets uncovered on open hallway carts adjacent to soiled-linen hampers for rapid bed turnover',
      'Eliminate final tumble drying so damp sheets can be ironed at the bedside by nursing staff'
    ],
    ans: 1,
    expl: 'Environmental mold spores (Rhizopus, Mucor, Aspergillus) settle onto uncovered clean carts and proliferate rapidly in slightly damp cotton textiles stored in humid or dusty areas, causing fatal cutaneous mucormycosis in burn and immunocompromised hosts. Complete drying, covered transport, and clean dry enclosed storage are critical.',
    ev: 'E-38'
  },
  {
    id: 'q405',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Two laundry workers sorting soiled surgical drapes sustain percutaneous lacerations from forgotten suture needles and towel clips tangled inside linen bags. How does IPC assign shared accountability and occupational protection across clinical units and laundry staff?',
    opts: [
      'Install handheld metal detectors in laundry bags while exempting OR staff from sharps counts',
      'Require laundry sorters to shake out surgical linen vigorously over floor grates using thin vinyl exam gloves',
      'Hold clinical/OR staff strictly accountable for clearing all sharps and instruments at the point of use before bagging linen, while equipping soiled-linen sorters with heavy-duty puncture-resistant utility gloves, fluid-resistant gowns, eye/face protection, and Hepatitis B immunization',
      'Wash sealed plastic bags directly inside washer-extractors without opening or sorting so sharps go through tumble dryers'
    ],
    ans: 2,
    expl: 'Preventing laundry sharps injuries requires upstream elimination at the bedside/OR table (instrument & sharps counts before gathering drapes) combined with engineering/PPE protections (thick utility gloves, gowns, Hepatitis B immunity, and accessible sharps boxes) in the soiled-linen receiving bay.',
    ev: 'E-38'
  },
  {
    id: 'q406',
    mod: 'm12',
    tracks: ['evs', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During terminal discharge cleaning of an ICU bed, an EVS technician finds a 4 cm split in the polyurethane mattress cover with brown fluid staining inside the underlying foam core, which someone previously patched with white surgical adhesive tape. What is the mandatory action?',
    opts: [
      'Remove the compromised mattress/cover from clinical service immediately for intact cover replacement or disposal—NEVER patch torn mattress covers with tape, because contaminated foam cores harbor persistent MDROs that wick back onto clean sheets',
      'Wipe over the surgical tape with 5,000 ppm sodium hypochlorite for 10 minutes and remake the bed for the next admission',
      'Flip the mattress upside down so the taped split faces the metal bed deck away from the patient',
      'Encase the wet stained mattress inside a plastic trash bag sealed with duct tape for continued ICU use'
    ],
    ans: 0,
    expl: 'Damaged, cracked, or zipper-compromised mattress and pillow covers allow body fluids and disinfectants to saturate inner polyurethane foam, creating an unreachable reservoir for Acinetobacter, Pseudomonas, C. auris, and C. difficile that expresses fluid upward under patient weight. Tape cannot be disinfected; remove damaged mattresses immediately.',
    ev: 'E-38'
  },
  {
    id: 'q407',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A glass suction canister drops and shatters on a surgical ward floor, spilling ~150 mL of bloody drainage (>10 mL large blood spill). Which step-by-step protocol complies with CDC/ICAN blood-spill disinfection guidelines?',
    opts: [
      'Don PPE (utility/double gloves, gown/apron, mask + eye protection), pick up glass shards with forceps/tongs/cardboard into a sharps box, absorb bulk blood with disposable towels into yellow biohazard waste, clean visible soil with detergent and water, and apply freshly diluted 0.5% (5,000 ppm) sodium hypochlorite for >=10 minutes wet contact',
      'Pour undiluted 5% bleach directly onto the thick pool of blood and broken glass, then sweep everything into a dustpan after 60 seconds',
      'Mop the 150 mL blood pool directly with a reusable string mop dipped in quaternary ammonium disinfectant and return the mop to the ward closet',
      'Spray 70% ethyl alcohol mist over the blood pool and pick up glass fragments carefully using double latex exam gloves'
    ],
    ans: 0,
    expl: 'Never touch broken contaminated glass with hands (even gloved!), and never pour disinfectant onto bulk organic blood without absorbing/cleaning first because proteins rapidly neutralize free chlorine (and alcohol fixes blood proteins!). For large spills (>10 mL), absorb bulk fluid, clean with detergent/water, and disinfect with 0.5% (5,000 ppm) chlorine for >=10 minutes.',
    ev: 'E-23'
  },
  {
    id: 'q408',
    mod: 'm12',
    tracks: ['all', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Environmental Services receives a new shipment of liquid sodium hypochlorite labeled 3.5% available chlorine (instead of 5.0% bleach) and needs to prepare 7 liters of a 0.5% (5,000 ppm) large-blood-spill disinfectant solution. What exact mixing ratio and storage rule apply?',
    opts: [
      'Mix 1 L of 3.5% bleach + 9 L of hot water (1:10) in a clear glass bottle valid for 7 days',
      'Mix 0.5 L of 3.5% bleach + 6.5 L of warm water mixed with pine-ammonia detergent for simultaneous cleaning',
      'Mix 2 L of 3.5% bleach + 5 L of water in a galvanized steel bucket kept in direct sunlight',
      'Mix 1 L of 3.5% bleach + 6 L of clean cool water (parts water = [3.5 / 0.5] - 1 = 6; total 7 L), label in an opaque non-metallic container, replace every 24 hours, and NEVER mix with ammonia or acids'
    ],
    ans: 3,
    expl: 'Using the standard dilution formula: Parts water to 1 part stock = (% stock / % target) - 1 = (3.5 / 0.5) - 1 = 6 parts water to 1 part bleach (1 L bleach + 6 L cool water = 7 L of 0.5% / 5,000 ppm chlorine). Prepare fresh every 24 hours in opaque non-metallic containers (heat/UV degrade chlorine; acids/ammonia release lethal chlorine/chloramine gas).',
    ev: 'E-24'
  },
  {
    id: 'q409',
    mod: 'm12',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'In an emergency Cholera Treatment Center (CTC), staff prepare three distinct daily chlorine concentrations in labeled non-metallic containers. Which pairing of chlorine concentration and clinical application matches CDC and WHO/GTFCC cholera IPC guidelines?',
    opts: [
      '0.5% for oral rehydration water, 0.05% for cholera stool buckets, and 2% for routine bare-skin hand dipping',
      '2% (20,000 ppm) for direct disinfection of rice-water stool/vomit buckets and corpse preparation; 0.2% (2,000 ppm) for floors, cholera cots, latrines, and reusable aprons/boots; and 0.05% (500 ppm) ONLY as an emergency hand-rinsing fallback when both soap+water and >=60% ABHR are unavailable',
      '0.1% (1,000 ppm) across all buckets, floors, drinking water, and handwashing stations uniformly',
      '5% undiluted bleach for mopping floors and 0.2% chlorine added to intravenous Ringer\'s lactate warmers'
    ],
    ans: 1,
    expl: 'Cholera IPC relies on three strict tiers: 2% (20,000 ppm) mixed 1:1 into stool/vomit collection buckets and for dead-body care; 0.2% (2,000 ppm) for environmental surfaces, cots, footbaths/boots, and pre-soaking linen; and 0.05% (500 ppm) strictly as a last-resort hand rinse when neither soap+water nor ABHR exists.',
    ev: 'E-58'
  },
  {
    id: 'q410',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'A coastal community hospital located on a seasonal floodplain conducts a climate-resilience risk assessment under WHO WASH FIT (2nd ed., 2022). Which infrastructure modification directly builds climate-resilient WASH and IPC continuity?',
    opts: [
      'Constructing unlined septic soakaways directly uphill from the shallow dug well to accelerate drainage',
      'Replacing autoclave waste treatment with open flood-zone burn pits operated during rainy months',
      'Elevating water treatment tanks, septic/latrine superstructures, waste storage bays, and solar/backup power generators above peak flood levels with backflow-prevention valves on sewer lines',
      'Shutting off all inpatient handwashing taps from 18:00 to 06:00 daily during dry seasons'
    ],
    ans: 2,
    expl: 'WASH FIT 2.0 emphasizes climate-resilient engineering: raising critical water, sanitation, waste containment, and clean backup energy (e.g., solar microgrids for water pumps, lighting, and autoclaves) above floodplains with non-return sewage valves prevents catastrophic waterborne outbreaks during extreme weather.',
    ev: 'E-36'
  },
  {
    id: 'q411',
    mod: 'm12',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'During a baseline WHO WASH FIT assessment across 25 applicable core indicators (`2` = meets target, `1` = partially meets target, `0` = does not meet target), a health center scores `2` on 12 indicators, `1` on 8 indicators, and `0` on 5 indicators. What is the facility\'s overall WASH FIT percentage score, and how should Step 3-4 action planning proceed?',
    opts: [
      '48.0% (12 / 25); defer all improvements until donor funding covers every indicator simultaneously',
      '80.0% (20 / 25); count both partial and full indicators as 100% compliant',
      '64.0% ([(12 x 2) + (8 x 1) + (5 x 0)] / [25 x 2] = 32 / 50); risk-rank the 0- and 1-scored hazards and launch immediate low-cost "quick wins" alongside phased capital upgrades',
      '32.0% (32 / 100); close the facility immediately whenever any WASH FIT score falls below 75%'
    ],
    ans: 2,
    expl: 'Each WASH FIT indicator has a maximum score of 2 points (total denominator = 25 x 2 = 50; earned = 24 + 8 + 0 = 32; 32 / 50 = 64.0%). WASH FIT uses scores constructively—never punitively—to risk-prioritize zero-scored hazards (e.g., missing soap/sharps boxes) via immediate facility-level quick wins while budgeting longer-term infrastructure fixes.',
    ev: 'E-36'
  },

  // --- Module m13: HAI Surveillance, DUR & SIR [q412-q444] ---
  {
    id: 'q412',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical department relies on ward physicians voluntarily filling out a paper complication slip at discharge whenever they judge a wound to be infected, capturing less than one-quarter of actual SSIs. In surveillance methodology, what is this flawed approach called, and what should replace it?',
    opts: [
      'Syndromic sentinel surveillance; replace it with annual billing-code claims audits by finance clerks',
      'Passive clinician self-reporting (prone to severe underreporting and subjective bias); replace it with active surveillance led by trained Infection Preventionists reviewing microbiology, readmissions, reoperations, and standardized definitions',
      'Prospective incidence density surveillance; replace it with retrospective autopsy review alone',
      'Active laboratory-based surveillance; replace it with anonymous patient satisfaction questionnaires'
    ],
    ans: 1,
    expl: 'Passive self-reporting by busy clinical providers consistently misses 50%-80% of true HAIs and introduces severe inter-clinician bias. High-quality IPC programs rely on active surveillance conducted systematically by trained IPC professionals using objective standardized case definitions.',
    ev: 'E-39'
  },
  {
    id: 'q413',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A 350-bed regional hospital employs two full-time Infection Preventionists and lacks automated electronic surveillance software. Which surveillance strategy makes the most effective, sustainable use of IPC staff time under WHO Core Component 4 and CDC guidance?',
    opts: [
      'Manual daily chart review of every inpatient across all low-risk psychiatric, obstetric, and medical wards for every minor skin or ear infection',
      'Suspending all ongoing ICU surveillance and conducting a single hospital-wide survey once every 5 years',
      'Tracking raw monthly positive laboratory culture counts hospital-wide without distinguishing colonization or community onset',
      'Combining continuous targeted (priority-directed) prospective incidence surveillance in high-risk units/procedures (e.g., ICU device HAIs, selected SSIs) with periodic hospital-wide Point-Prevalence Surveys (PPS)'
    ],
    ans: 3,
    expl: 'Total continuous manual hospital-wide surveillance consumes excessive IP hours on low-preventability events, leaving zero time for bedside prevention. Pairing continuous targeted incidence surveillance on high-risk units/devices with periodic facility-wide Point-Prevalence Surveys balances precision and breadth.',
    ev: 'E-39'
  },
  {
    id: 'q414',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU attending initiates empiric cefepime for suspected early ventilator-associated pneumonia based on purulent secretions and a subtle chest X-ray shadow, while daily minimum PEEP (5 cm H2O) and FiO2 (0.30) remain completely unchanged. The IP determines the episode does NOT meet NHSN VAE criteria. How should this discrepancy be explained?',
    opts: [
      'Standardized surveillance definitions prioritize objective, reproducible epidemiologic benchmarking across time and facilities—they are NOT bedside clinical diagnostic criteria and do not override clinical treatment judgment',
      'The IP must report every clinician-diagnosed pneumonia as a VAE even when ventilator settings remain flat',
      'The attending must immediately stop antibiotics whenever an infection fails to meet NHSN surveillance thresholds',
      'Subjective portable chest radiographs remain the sole gold standard for adult NHSN VAE reporting'
    ],
    ans: 0,
    expl: 'Epidemiologic surveillance definitions (such as NHSN protocols) intentionally enforce strict, objective, reproducible thresholds to ensure valid longitudinal and inter-hospital comparisons; clinical care requires individualized bedside judgment that legitimately differs from surveillance classification.',
    ev: 'E-39'
  },
  {
    id: 'q415',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient arrives in the inpatient medical ward at 23:15 on Monday, October 10 (Admission = Calendar Day 1). Under CDC NHSN surveillance rules, on or after which calendar date must the first diagnostic element of an infection occur within its Infection Window Period to be classified as a Healthcare-Associated Infection (HAI) rather than Present on Admission (POA)?',
    opts: [
      'Monday, October 10 (Calendar Day 1)',
      'Tuesday, October 11 (Calendar Day 2)',
      'Wednesday, October 12 (Calendar Day 3—on or after Hospital Calendar Day 3)',
      'Friday, October 14 (strictly after 96 elapsed clock hours from admission)'
    ],
    ans: 2,
    expl: 'NHSN replaced legacy 48-hour clock-time counting with calendar-day counting (where the date of inpatient admission = Calendar Day 1 regardless of arrival hour). Infections whose Date of Event falls on Calendar Day 1 or Day 2 are Present on Admission (POA); those with Date of Event on or after Calendar Day 3 are Healthcare-Associated (HAI).',
    ev: 'E-39'
  },
  {
    id: 'q416',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An internal jugular CVC is inserted for the first time at 09:00 on Thursday (Line Day 1) in a patient admitted 5 days earlier. At 14:00 on Friday (Line Day 2), peripheral blood cultures grow Serratia marcescens with no other source. Why is this hospital-onset bloodstream infection NOT classified as an NHSN CLABSI?',
    opts: [
      'Serratia marcescens is categorized as a skin commensal requiring two separate blood culture sets',
      'Internal jugular catheters are classified as midline devices rather than central lines under NHSN',
      'Blood cultures drawn from peripheral veins cannot be used to satisfy CLABSI laboratory criteria',
      'To be an eligible central line for CLABSI, the CVC must have been in place for >2 consecutive calendar days (at least through Calendar Day 3 of line placement, where insertion date = Line Day 1)'
    ],
    ans: 3,
    expl: 'Under NHSN rules, a hospital-onset LCBI (occurring >= Admission Day 3) is only device-associated (CLABSI) if an eligible central line was in place for >2 consecutive calendar days (i.e., through Line Day 3 or later) on the Date of Event or the calendar day before.',
    ev: 'E-39'
  },
  {
    id: 'q417',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU patient had a subclavian CVC in place continuously from June 1 through June 9 (9 line-days), when the CVC was removed at 11:00. On June 10 at 17:00, the patient spikes a fever of 39.0 C and blood cultures grow Candida glabrata with no secondary infection site. How does NHSN classify this bloodstream event?',
    opts: [
      'Non-central-line hospital-onset BSI, because central-line attribution ends the exact minute the catheter tip exits the skin',
      'Attributable CLABSI, because the eligible CVC (>2 calendar days in place) was present on the Date of Event OR the calendar day before the Date of Event',
      'Present on Admission fungemia, because Candida species colonize the gastrointestinal tract prior to hospitalization',
      'Secondary bloodstream infection attributable to catheter exit-site skin colonization'
    ],
    ans: 1,
    expl: 'Bacteremia or fungemia seeded from intraluminal biofilm or fibrin sheath disruption during/shortly after line dwell often manifests the day after removal. NHSN attributes an LCBI as a CLABSI if an eligible central line was in place on the Date of Event OR the calendar day before removal/event.',
    ev: 'E-39'
  },
  {
    id: 'q418',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A patient with an indwelling Foley catheter and CVC stays in the Surgical ICU for 7 days, transfers to Orthopedic Ward 5A at 14:00 on Tuesday, and develops a fever with positive E. coli (>100,000 CFU/mL) urine culture collected at 08:00 on Wednesday (the calendar day after transfer). To which unit is this CAUTI attributed under the NHSN Transfer Rule?',
    opts: [
      'Split 0.5 CAUTI to Surgical ICU and 0.5 CAUTI to Orthopedic Ward 5A',
      'Orthopedic Ward 5A, because the positive culture was physically drawn on Ward 5A',
      'Surgical ICU (the transferring unit), because the Date of Event occurred on the day of transfer or the next calendar day',
      'Emergency Department, where the patient originally entered the hospital 8 days ago'
    ],
    ans: 2,
    expl: 'Under the NHSN Transfer Rule, if the Date of Event of an HAI occurs on the date of an inpatient location transfer or the very next calendar day, the infection is attributed to the transferring location (Surgical ICU) where exposure/incubation occurred rather than penalizing the receiving ward.',
    ev: 'E-39'
  },
  {
    id: 'q419',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ventilated patient with a femoral CVC develops acute cholangitis on Hospital Day 8; percutaneous biliary drainage pus grows Klebsiella pneumoniae, and peripheral blood cultures drawn 12 hours later grow the exact matching K. pneumoniae within the Secondary BSI Attribution Period. How is this bloodstream infection classified?',
    opts: [
      'Secondary bloodstream infection attributable to the primary Intra-Abdominal/Biliary infection—NOT a primary CLABSI',
      'Primary CLABSI, because any positive blood culture in a patient with a femoral line automatically overrides organ-space sources',
      'Dual reporting as both an Intra-Abdominal HAI and a separate reportable CLABSI event',
      'Mucosal Barrier Injury LCBI regardless of neutrophil count or biliary obstruction'
    ],
    ans: 0,
    expl: 'Primary CLABSI is strictly a primary bloodstream infection NOT secondary to an NHSN site-specific infection at another body site. When blood isolate organisms match culture-confirmed site-specific infection criteria (and satisfy imaging/clinical elements within the Secondary BSI Attribution Period), it is a secondary BSI, not a CLABSI.',
    ev: 'E-39'
  },
  {
    id: 'q420',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A febrile inpatient (38.5 C) with a tunneled CVC has two paired blood culture sets drawn on Monday: Set #1 grows coagulase-negative Staphylococcus epidermidis in 1 of 2 bottles, while Set #2 remains completely negative through 5 days of incubation. Does this satisfy NHSN Laboratory-Confirmed Bloodstream Infection (LCBI 2) criteria for CLABSI?',
    opts: [
      'No—common commensals (e.g., coagulase-negative staphylococci, Corynebacterium, Cutibacterium) require at least TWO matching blood cultures drawn on separate occasions (same or consecutive calendar days) plus compatible clinical signs',
      'Yes—any single bottle growing Staphylococcus epidermidis in a febrile patient with a CVC is a confirmed CLABSI',
      'Yes—if the clinician prescribes >=4 days of empiric intravenous vancomycin, NHSN classifies single-bottle commensals as CLABSI',
      'No—Staphylococcus epidermidis can never cause a reportable NHSN CLABSI even when 4 of 4 bottles turn positive'
    ],
    ans: 0,
    expl: 'NHSN no longer uses physician antibiotic treatment to adjudicate bloodstream infections. Recognized pathogens (S. aureus, E. coli, Candida, Enterococcus, etc.) require only ONE positive blood culture (LCBI 1), whereas common skin commensals strictly require >=2 positive matching cultures collected on separate occasions plus fever (>38.0 C), chills, or hypotension (LCBI 2).',
    ev: 'E-39'
  },
  {
    id: 'q421',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An acute myeloid leukemia patient with profound chemotherapy-induced neutropenia (ANC <100 cells/mm3 for 6 days) and a PICC line develops Viridans group streptococcal bacteremia without another localized source. Why does NHSN sub-classify this event as a Mucosal Barrier Injury LCBI (MBI-LCBI)?',
    opts: [
      'To permanently exempt oncology units from implementing chlorhexidine bathing or hub disinfection bundles',
      'Because Viridans streptococci represent skin contamination introduced during bone marrow biopsy',
      'To distinguish bloodstream infections arising from gut/oral mucosal translocation across severely damaged mucosa in neutropenic/GVHD hosts from preventable catheter-care CLABSIs in SIR benchmarking',
      'Because PICC lines inserted in hematology wards are excluded from central-line denominator counts'
    ],
    ans: 2,
    expl: 'In severely neutropenic or allogeneic HSCT patients with severe GI graft-versus-host disease, enteric/oral organisms (Enterobacterales, Viridans streptococci, Candida, Enterococcus) frequently translocate across denuded gut mucosa regardless of impeccable line care; NHSN tracks MBI-LCBI separately from standard CLABSI SIRs.',
    ev: 'E-39'
  },
  {
    id: 'q422',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An ICU patient meets NHSN CAUTI criteria on July 4 (Date of Event = RIT Day 1) with >100,000 CFU/mL Escherichia coli and fever. On July 12 (Day 9 of the 14-day Repeat Infection Timeframe), the catheterized patient spikes a new fever and a fresh urine culture grows >100,000 CFU/mL Pseudomonas aeruginosa. How is the July 12 culture handled in NHSN?',
    opts: [
      'Report a second independent CAUTI event on July 12 because the bacterial genus changed',
      'Cancel the original July 4 E. coli CAUTI and replace it with a July 12 P. aeruginosa CAUTI',
      'Report the July 12 P. aeruginosa isolate as a primary bloodstream infection',
      'Do NOT report a new CAUTI event during the 14-day Repeat Infection Timeframe (July 4-July 17); add P. aeruginosa as an additional pathogen to the July 4 CAUTI event'
    ],
    ans: 3,
    expl: 'The NHSN 14-day Repeat Infection Timeframe (RIT, where the initial Date of Event = Day 1) locks in the infection type for 14 calendar days: no new event of the same HAI category is reported during the RIT, and additional eligible pathogens recovered from that site within those 14 days are appended to the initial event.',
    ev: 'E-39'
  },
  {
    id: 'q423',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'At the fixed daily 08:00 denominator census in an adult Cardiothoracic ICU, a post-transplant patient simultaneously has TWO separate central venous lines in place: a right internal jugular Swan-Ganz introducer/catheter AND a left subclavian triple-lumen CVC. How many patient-days and central-line days does this patient contribute for that calendar day?',
    opts: [
      '1 patient-day and 2 central-line days',
      '1 patient-day and 1 central-line day',
      '2 patient-days and 2 central-line days',
      '1 patient-day and 3 central-line days (counting each individual lumen)'
    ],
    ans: 1,
    expl: 'Under standard NHSN ICU/ward denominator rules, a patient with one OR MORE central lines present at the daily count time contributes exactly ONE central-line day (and one patient-day) for that date—never multiply by the number of simultaneous catheters or lumens (note only specialty oncology permanent vs temporary Stratification splits type, still max 1 per category).',
    ev: 'E-39'
  },
  {
    id: 'q424',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During Quarter 2, an adult Medical ICU documents 6 attributable CLABSIs, 1,500 central-line days, and 2,400 total patient-days. What is the ICU\'s CLABSI incidence density rate for Quarter 2?',
    opts: [
      '2.5 CLABSIs per 1,000 central-line days',
      '0.4 CLABSIs per 100 central-line days',
      '4.0 CLABSIs per 1,000 central-line days ([6 / 1,500] x 1,000)',
      '6.25 CLABSIs per 1,000 patient-days'
    ],
    ans: 2,
    expl: 'Device-associated infection incidence density divides new device-associated infections by specific device-days and multiplies by 1,000: (6 CLABSIs / 1,500 central-line days) x 1,000 = 4.0 per 1,000 central-line days (whereas 6 / 2,400 x 1,000 = 2.5 per 1,000 patient-days measures overall unit population burden).',
    ev: 'E-50'
  },
  {
    id: 'q425',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Over 3 months, a Neurosurgical ICU logs 3 CAUTIs, 1,200 indwelling urinary catheter-days, and 1,600 patient-days. Calculate BOTH the CAUTI incidence density rate and the Urinary Catheter Device Utilization Ratio (DUR).',
    opts: [
      'CAUTI rate = 2.5 per 1,000 catheter-days; Urinary Catheter DUR = 0.75 (75%)',
      'CAUTI rate = 1.88 per 1,000 catheter-days; Urinary Catheter DUR = 1.33 (133%)',
      'CAUTI rate = 3.0 per 1,000 catheter-days; Urinary Catheter DUR = 0.25 (25%)',
      'CAUTI rate = 4.0 per 1,000 catheter-days; Urinary Catheter DUR = 0.80 (80%)'
    ],
    ans: 0,
    expl: 'CAUTI incidence density = (3 / 1,200) x 1,000 = 2.5 per 1,000 urinary catheter-days. Device Utilization Ratio (DUR) = Device-days / Patient-days = 1,200 / 1,600 = 0.75 (meaning 75% of patient-days in the Neuro-ICU involved an indwelling urinary catheter).',
    ev: 'E-50'
  },
  {
    id: 'q426',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Before a nurse-driven Foley removal initiative, a ward had 6 CAUTIs across 2,000 catheter-days and 2,500 patient-days (CAUTI rate = 3.0/1,000 catheter-days; DUR = 0.80). After removing unnecessary low-risk catheters, the ward records 3 CAUTIs across 800 catheter-days and 2,500 patient-days (CAUTI rate = 3.75/1,000 catheter-days; DUR = 0.32). Hospital executives worry the program "failed" because 3.75 > 3.0. What is the correct epidemiologic interpretation?',
    opts: [
      'Abandon the nurse-driven removal protocol and re-catheterize low-risk patients to dilute the denominator back to 2,000 catheter-days',
      'The program succeeded—total harmed patients and population CAUTI rate per 10,000 patient-days fell by 50% (from 24.0 to 12.0 per 10,000 patient-days)! Removing low-risk catheters concentrates the remaining catheter-days in high-acuity patients ("denominator-shrinkage paradox")',
      'The rise from 3.0 to 3.75 proves nurses contaminated catheters during early removal',
      'DUR changes never influence device-day incidence rates unless patient-days also decline'
    ],
    ans: 1,
    expl: 'This classic CAUTI/CLABSI "denominator paradox" occurs when successful device stewardship eliminates low-risk device-days: total infections drop in half (6 -> 3) and population CAUTI rate per 10,000 patient-days drops 50% (24 -> 12), while the remaining smaller denominator comprises higher-intrinsic-risk ICU/retention patients. Always evaluate device rate alongside DUR/SUR and population rate!',
    ev: 'E-50'
  },
  {
    id: 'q427',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Comparing two adult medical wards with identical case mix: Ward East has a central-line DUR of 0.68 (peer median 0.30) and a CLABSI rate of 0.5/1,000 line-days; Ward West has a central-line DUR of 0.24 and a CLABSI rate of 4.6/1,000 line-days. How should IPC tailor prevention priorities for each ward?',
    opts: [
      'Apply identical hand-hygiene posters to both wards without auditing insertion or necessity practices',
      'Target hub-scrubbing audits on Ward East and target line-removal stop-orders on Ward West',
      'Praise Ward West for low DUR without action and mandate antibiotic-coated lines on Ward East',
      'On Ward East (high DUR, low rate), focus on insertion appropriateness and daily prompt line removal; on Ward West (low DUR, high rate), audit aseptic insertion checklists, CHG dressing integrity, and needleless hub disinfection'
    ],
    ans: 3,
    expl: 'Pairing DUR with device-associated infection rates pinpoints root mechanisms: high DUR + low rate signals good maintenance asepsis but overuse of lines in low-need patients, whereas low DUR + high rate signals disciplined line selection undermined by insertion or maintenance bundle breaches.',
    ev: 'E-50'
  },
  {
    id: 'q428',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Over a 12-month period, a tertiary teaching hospital observes 12 hospital-onset CLABSIs across its ICUs and wards, while the NHSN risk-adjusted regression model predicts 8.0 CLABSIs based on unit types, bed size, and medical school affiliation. What is the hospital\'s Standardized Infection Ratio (SIR), and what does it indicate?',
    opts: [
      'SIR = 1.50 (12 / 8.0), indicating 50% MORE CLABSIs were observed than predicted relative to the national baseline',
      'SIR = 0.67 (8.0 / 12), indicating 33% fewer CLABSIs were observed than predicted',
      'SIR = 4.0 (12 - 8.0), indicating 4 excess infections per 1,000 line-days',
      'SIR = 1.20, indicating a 20% reduction from prior-year internal hospital performance'
    ],
    ans: 0,
    expl: 'Standardized Infection Ratio (SIR) = Observed HAIs / Predicted HAIs = 12 / 8.0 = 1.50. An SIR > 1.0 indicates more HAIs were observed than predicted after risk adjustment (specifically 50% above predicted at 1.50), whereas SIR = 1.0 matches predicted and SIR < 1.0 indicates fewer HAIs than predicted.',
    ev: 'E-50'
  },
  {
    id: 'q429',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'After implementing combined oral antibiotic + mechanical bowel prep and dual-agent skin antisepsis, a colorectal surgery program observes 3 deep/organ-space SSIs over one year while the risk-adjusted NHSN procedure model predicts 7.5 SSIs. What is the colorectal SSI SIR, and what percent reduction below predicted does this represent?',
    opts: [
      'SIR = 2.50; 150% above predicted benchmark',
      'SIR = 0.60; 40% fewer infections than predicted',
      'SIR = 0.40 (3 / 7.5); 60% fewer SSIs observed than predicted ([1 - 0.40] x 100%)',
      'SIR = 0.00; statistically suppressed because observed count is under 5'
    ],
    ans: 2,
    expl: 'SIR = Observed / Predicted = 3 / 7.5 = 0.40 (since Predicted = 7.5 >= 1.0, SIR is valid regardless of small Observed count—even Observed = 0 gives a valid SIR = 0.00 when Predicted >= 1.0!). An SIR of 0.40 means 60% fewer infections occurred than predicted.',
    ev: 'E-50'
  },
  {
    id: 'q430',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A 25-bed rural critical-access hospital logs 1 CAUTI during Quarter 1 while its NHSN risk-adjusted predicted CAUTI count for that quarter is 0.35. Why does NHSN suppress (decline to calculate) the quarterly SIR here, and what should the IP do?',
    opts: [
      'NHSN suppresses SIR whenever Observed infections equal 1; delete the CAUTI from quarterly reports',
      'NHSN does not calculate SIR when Predicted HAIs < 1.0 because tiny expected denominators create extreme statistical instability (1 / 0.35 = 2.86 from a single case); aggregate longer time intervals (e.g., full year) or track device-days/days-between-events',
      'Critical-access hospitals are permanently prohibited from calculating any epidemiologic ratios',
      'Predicted counts <1.0 prove with 99% certainty that the laboratory misidentified asymptomatic bacteriuria'
    ],
    ans: 1,
    expl: 'Notice the crucial distinction: SIR CAN be calculated when Observed = 0 as long as Predicted >= 1.0 (giving SIR = 0.0), but NHSN suppresses SIR whenever Predicted < 1.0 because fractional denominators <1.0 produce wildly unstable ratios from single sporadic events. Pooling 4 quarters often raises Predicted >= 1.0.',
    ev: 'E-50'
  },
  {
    id: 'q431',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Reviewing annual state HAI reports: Facility Alpha has CLABSI SIR = 1.42 (95% CI: 0.79 - 2.35, p = 0.24), while Facility Beta has CLABSI SIR = 1.26 (95% CI: 1.05 - 1.50, p = 0.014). Which statement accurately interprets the statistical precision and significance of these two SIRs?',
    opts: [
      'Facility Alpha has proven significantly worse performance than Facility Beta because 1.42 exceeds 1.26',
      'Both facilities have statistically significant excess infections because both point estimates exceed 1.00',
      'Neither facility differs significantly from national baseline unless the SIR exceeds 2.00',
      'Facility Alpha\'s 95% CI includes 1.0 (not statistically significant, wider CI reflecting smaller denominator), whereas Facility Beta\'s 95% CI lies entirely above 1.0, demonstrating statistically significantly more CLABSIs than predicted'
    ],
    ans: 3,
    expl: 'For ratio metrics (SIR, SAAR, Relative Risk, Odds Ratio), the null value of "no difference" is 1.0. When the 95% confidence interval crosses 1.0 (0.79 to 2.35, p > 0.05), random variation cannot be excluded; when the entire 95% CI sits above 1.0 (1.05 to 1.50, p < 0.05), excess risk is statistically significant.',
    ev: 'E-50'
  },
  {
    id: 'q432',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Over one calendar year, a hospital performs 400 cesarean deliveries; 4 Superficial SSIs are diagnosed prior to maternity discharge and 6 additional Superficial/Endometritis Organ-Space SSIs are diagnosed on emergency department or outpatient clinic return within 30 days. What is the cesarean SSI rate, and why is post-discharge surveillance vital?',
    opts: [
      '1.0 SSI per 1,000 patient-days; outpatient SSIs are excluded from inpatient hospital metrics',
      '1.0% (4 / 400 x 100); readmission and clinic cases count toward community clinic denominators only',
      '25.0 per 1,000 procedures; SSI denominators use total maternity bed-days',
      '2.5 SSIs per 100 operative procedures ([10 / 400] x 100 = 2.5%); because short postoperative stays mean >50% of SSIs manifest after initial discharge, omitting post-discharge/readmission surveillance misses the majority of true SSIs'
    ],
    ans: 3,
    expl: 'Unlike continuous indwelling devices (measured as incidence density per 1,000 device-days), surgical exposure is a discrete procedure measured as cumulative incidence per 100 operative procedures: ([4 + 6] / 400) x 100 = 2.5 per 100 procedures. Active readmission/reoperation/clinic surveillance is essential to avoid severe post-discharge undercount.',
    ev: 'E-39'
  },
  {
    id: 'q433',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A health ministry compares unadjusted crude hospital-wide CLABSI rates per 1,000 patient-days between a national referral burn/oncology/trauma center and an elective ambulatory orthopedic hospital, penalizing the referral center. What fundamental epidemiologic error occurred?',
    opts: [
      'Confounding by intrinsic patient/unit case-mix severity and device exposure—rates must be stratified by specific clinical location type (e.g., Burn ICU vs Orthopedic Ward) or risk-adjusted via SIR',
      'Selection bias caused by active microbiological culturing in the orthopedic hospital',
      'Lead-time bias from earlier postoperative mobilization in orthopedic arthroplasty patients',
      'Ecological fallacy resulting from dividing infections by 1,000 instead of 100,000'
    ],
    ans: 0,
    expl: 'Crude unstratified hospital-wide HAI rates heavily penalize tertiary/quaternary centers caring for ventilated burn, transplant, and trauma patients with high intrinsic vulnerability and device need. Valid benchmarking requires unit-stratified device-day rates or multivariable risk-adjusted SIRs.',
    ev: 'E-50'
  },
  {
    id: 'q434',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An ICU audits 60 ventilated patient-days for its 4-element VAE prevention bundle: HOB 30-45 degrees (57/60 = 95%), daily toothbrushing without CHG (54/60 = 90%), paired SAT+SBT evaluation (48/60 = 80%), and mobility assessment (51/60 = 85%). Across all 60 patient-days, 42 patient-days had EVERY applicable element completed simultaneously. Under standard IHI/CDC "all-or-nothing" bundle measurement, what is the unit\'s overall bundle compliance?',
    opts: [
      '87.5% (the arithmetic mean of 95%, 90%, 80%, and 85%)',
      '95.0% (the highest-performing bundle element)',
      '70.0% (42 / 60 x 100—counting only encounters where 100% of eligible bundle elements were delivered together)',
      '80.0% (the lowest single bundle component score)'
    ],
    ans: 2,
    expl: 'Care bundles work synergistically only when every evidence-based element is reliably delivered to the patient on the same day. All-or-nothing process measurement scores a patient-day as compliant ONLY if every non-contraindicated element was performed (42 / 60 = 70.0%), preventing high component averages (87.5%) from masking partial care.',
    ev: 'E-50'
  },
  {
    id: 'q435',
    mod: 'm13',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A ward nurse manager wearing a bright clipboard vest announces "Monthly Hand Hygiene Audit!" and observes 15 opportunities over 8 minutes, reporting 100% compliance—yet unit ABHR procurement dropped 40% and MRSA acquisitions doubled. Which bias distorted this audit, and what does the WHO Hand Hygiene Technical Reference Manual recommend?',
    opts: [
      'Recall bias; replace all direct observation with annual staff self-reported compliance surveys',
      'Hawthorne (observation) bias compounded by tiny sample size (n = 15); use trained unobtrusive observers collecting ~200 opportunities per unit/period across ~20-minute sessions, triangulated with ABHR consumption (L per 1,000 patient-days)',
      'Berkson\'s admission bias; count multiple simultaneous indications at one moment as two separate opportunities',
      'Survivorship bias; audit exclusively night-shift physicians during surgical dressing rounds'
    ],
    ans: 1,
    expl: 'Announced self-audits of <20 opportunities suffer severe Hawthorne bias (temporary behavior change under overt scrutiny) and wide binomial confidence intervals. WHO recommends ~20-minute standardized sessions totaling ~200 opportunities per unit observation period for stable comparisons, cross-checked against objective soap/ABHR product volume.',
    ev: 'E-05'
  },
  {
    id: 'q436',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'A small 8-bed pediatric ICU goes 4 to 7 months at a time with ZERO CLABSIs, making standard monthly rate charts show flat zeros punctuated by single-case spikes. Which Statistical Process Control (SPC) chart types correctly match: (1) monthly CLABSI rate per 1,000 line-days in large ICUs, (2) % bundle compliance, and (3) rare HAI events separated by long zero streaks?',
    opts: [
      '(1) p-chart; (2) u-chart; (3) scatter plot',
      '(1) u-chart (counts per varying exposure denominator); (2) p-chart (proportions/percentages); (3) g-chart or t-chart (line-days, procedures, or calendar days BETWEEN rare infections)',
      '(1) Pareto chart; (2) Ishikawa diagram; (3) pie chart',
      '(1) c-chart with fixed denominator; (2) histogram; (3) survival Kaplan-Meier curve'
    ],
    ans: 1,
    expl: 'In SPC methodology: u-charts plot Poisson count rates across unequal monthly device-day denominators; p-charts plot binomial proportions (bundle compliance %, SSI %); and g-charts (opportunities/procedures between events) or t-charts (time/line-days between rare events) provide sensitive real-time feedback and celebratory "days since last CLABSI" tracking in low-volume units!',
    ev: 'E-50'
  },
  {
    id: 'q437',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An IPC committee reviews a 24-month hospital-onset C. difficile u-chart (center line mean = 4.2 per 10,000 patient-days, 3-sigma Upper Control Limit = 8.5). Which pattern signals "special-cause" (non-random) variation requiring immediate epidemiologic investigation rather than routine "common-cause" noise?',
    opts: [
      'Monthly rates fluctuating randomly between 3.1 and 5.6 across alternate months inside the 3-sigma limits',
      'A single month rising from 3.9 to 4.8 while remaining well below the 8.5 Upper Control Limit',
      'Two consecutive months at 4.4 and 4.6 per 10,000 patient-days',
      'A single data point exceeding the +3-sigma Upper Control Limit (e.g., 9.4) OR a sustained non-random shift such as >=8 consecutive monthly points falling strictly on one side (above) the center line'
    ],
    ans: 3,
    expl: 'Standard Shewhart/IHI SPC rules distinguish common-cause random system variation (points bouncing inside +/-3 sigma without runs) from special-cause variation: 1 point beyond +/-3 sigma control limits, >=8 consecutive points on the same side of the center line (indicating a true sustained process shift!), or >=6 consecutive steadily increasing/decreasing points.',
    ev: 'E-50'
  },
  {
    id: 'q438',
    mod: 'm13',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient arrives from home with 4 watery stools on Admission Day 1, but nurses wait until Hospital Calendar Day 4 to collect and send the unformed stool specimen that tests positive for Clostridioides difficile toxin. How is this classified under NHSN LabID Event surveillance, and what operational lesson does it teach?',
    opts: [
      'Classified as Hospital-Onset CDI (HO-CDI, specimen collected >= Calendar Day 4)—demonstrating why prompt admission nurse-driven diarrhea screening/collection on Days 1-3 is vital so community-onset CDI is isolated immediately and not misclassified as hospital-onset!',
      'Classified as Community-Onset CDI because nursing admission notes verbally mentioned loose stools on Day 1',
      'Excluded from LabID surveillance whenever laxatives were withheld for 48 hours',
      'Classified as Healthcare Facility-Associated only if a colonoscopy confirms pseudomembranes'
    ],
    ans: 0,
    expl: 'NHSN LabID CDI relies purely on objective specimen collection calendar dates without manual chart symptom back-dating: specimens collected <= Calendar Day 3 are Community-Onset (CO), whereas specimens collected >= Calendar Day 4 are Hospital-Onset (HO-CDI)! Prompt Day 1-2 testing + preemption Contact Precautions protects roommates AND prevents false HO-CDI penalties.',
    ev: 'E-62'
  },
  {
    id: 'q439',
    mod: 'm13',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Before opening a newly built ambulatory endoscopy suite, the IPC lead convenes CSSD, nursing, engineering, and gastroenterology to map every reprocessing step, score potential failure modes by Severity x Occurrence x Detectability, and redesign error-proof barriers BEFORE the first patient arrives. Which Quality Improvement methodology is being applied?',
    opts: [
      'Retrospective Root Cause Analysis (RCA)',
      'Case-control outbreak investigation',
      'Prospective Failure Modes and Effects Analysis (FMEA)',
      'Interrupted time-series Poisson regression'
    ],
    ans: 2,
    expl: 'Whereas Root Cause Analysis (RCA) investigates backward ("what & why did this sentinel event happen?"), Failure Modes and Effects Analysis (FMEA) is a proactive, forward-looking engineering safety tool that calculates Risk Priority Numbers (Severity x Occurrence x Detectability) to eliminate latent failure traps before harm occurs.',
    ev: 'E-50'
  },
  {
    id: 'q440',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Using the WHO Infection Prevention and Control Assessment Framework (IPCAF, 2018; 8 Core Components x 100 points each = 800 maximum), a regional hospital scores a total of 520 points (including 45/100 in Core Component 7: Workload, Staffing and Bed Occupancy due to hallway floor beds). Into which WHO IPCAF maturity level does 520 fall?',
    opts: [
      'Inadequate (0-200 points)',
      'Basic (201-400 points)',
      'Intermediate (401-600 points—with Advanced defined as 601-800 points)',
      'Advanced (501-800 points)'
    ],
    ans: 2,
    expl: 'WHO IPCAF classifies facility IPC maturity across 800 total points into four tiers: Inadequate (0-200), Basic (201-400), Intermediate (401-600), and Advanced (601-800). Component sub-scores immediately highlight structural bottlenecks like bed occupancy >100% or nurse-to-patient understaffing.',
    ev: 'E-49'
  },
  {
    id: 'q441',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'During an annual one-day hospital Point-Prevalence Survey (PPS), trained auditors survey all 300 eligible inpatients present at 08:00 and identify 18 patients meeting active HAI definitions. What is the HAI point prevalence, and what inherent epidemiologic property distinguishes PPS from prospective incidence surveillance?',
    opts: [
      '0.06% HAI prevalence; PPS systematically over-represents ultra-short 24-hour infections that discharge rapidly',
      '6.0% HAI point prevalence ([18 / 300] x 100); PPS exhibits "length-biased sampling," disproportionately capturing longer-duration HAIs (e.g., deep surgical or ICU infections that prolong hospital stay)',
      '18.0 per 1,000 patient-days; PPS directly yields risk-adjusted Standardized Infection Ratios without denominators',
      '60.0 per 1,000 admissions; PPS eliminates seasonal respiratory virus fluctuations'
    ],
    ans: 1,
    expl: 'Point prevalence = (Active HAI cases on survey day / Total eligible patients surveyed) x 100 = (18 / 300) x 100 = 6.0%. Because Prevalence ~ Incidence x Duration, a cross-sectional snapshot disproportionately captures infections that stay hospitalized longer (length-biased sampling).',
    ev: 'E-50'
  },
  {
    id: 'q442',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An IPC informatics team validates an automated EHR screening algorithm designed to flag candidate SSIs for IP chart review among 500 operative patients (20 true SSIs confirmed by gold-standard audit): the algorithm flags 45 patients—19 of the 20 true SSIs plus 26 non-infected patients—and clears 455 patients (including 1 missed true SSI). What are the algorithm\'s Sensitivity and Positive Predictive Value (PPV), and is it suited for first-stage screening?',
    opts: [
      'Sensitivity = 42.2%, PPV = 95.0%; reject because screening algorithms require 100% PPV',
      'Sensitivity = 94.5%, PPV = 99.8%; deploy to auto-report to NHSN without human review',
      'Sensitivity = 5.0%, PPV = 57.8%; abandon electronic triggers in favor of passive surgeon cards',
      'Sensitivity = 95.0% (19 / 20) and PPV = 42.2% (19 / 45); highly effective first-stage triage tool—catching 95% of true SSIs while eliminating manual chart review on 91% (455 / 500) of surgical patients!'
    ],
    ans: 3,
    expl: 'Sensitivity = TP / (TP + FN) = 19 / (19 + 1) = 95.0%; PPV = TP / (TP + FP) = 19 / 45 = 42.2%. Semi-automated surveillance prioritizes high Sensitivity (~95%-100%) so virtually no true HAI is missed while slashing total charts reviewed by IPs from 500 down to just 45!',
    ev: 'E-39'
  },
  {
    id: 'q443',
    mod: 'm13',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'When exporting quarterly aggregate IPC training completion and surveillance summary metrics into a national DHIS2 health management information system (`dataValueSets` JSON or 10-column Flat CSV), which data-governance and security safeguards apply in this toolkit?',
    opts: [
      'Enforce strict zero-PHI aggregation (facility orgUnit + ISO period like 2026Q4 + aggregate numeric values—zero patient names, MRNs, or staff IDs) and neutralize spreadsheet formula-injection prefixes (=, +, -, @, |)',
      'Embed full patient medical record numbers and staff national ID numbers inside the DHIS2 comment column for auditability',
      'Transmit raw unencrypted line-level clinical notes via public unauthenticated HTTP endpoints',
      'Prepend "=CMD|" macros into CSV headers so national spreadsheets auto-calculate averages upon opening'
    ],
    ans: 0,
    expl: 'Aggregate HMIS reporting via DHIS2 dataValueSets requires strict zero-PHI data minimization (only facility orgUnit, ISO monthly YYYYMM or quarterly YYYYQn period, dataElement UIDs, and aggregate counts/rates) alongside OWASP CSV formula-injection neutralization.',
    ev: 'E-74'
  },
  {
    id: 'q444',
    mod: 'm13',
    tracks: ['all', 'clinical', 'evs', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'An IP spends 30 hours each month compiling accurate CLABSI, CAUTI, and hand-hygiene rates, then files them in a password-protected folder viewed only once a year by hospital accreditation inspectors. Which core principle of WHO Core Components 4 & 6 and CDC Core Practices is missing?',
    opts: [
      'Publicly naming and fining individual nurses whenever a single HAI occurs on their shift',
      'Suppressing unfavorable quarterly trend graphs so frontline clinical morale is never challenged',
      'Replacing unit-specific feedback with a single unstratified hospital-wide annual index number',
      'Regular, timely, non-punitive feedback of unit-specific HAI outcome rates and process/bundle compliance trends directly to frontline clinical staff, support teams, and leadership to drive action'
    ],
    ans: 3,
    expl: 'Surveillance is "information for action": collecting data without timely, transparent, non-punitive unit-level feedback to frontline nurses, physicians, EVS, and executives fails to change clinical behavior or reduce HAIs.',
    ev: 'E-01'
  },

  // --- Module m14: Outbreak Investigation & Epidemiologic Math [q445-q476] ---
  {
    id: 'q445',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In hospital epidemiology, an outbreak is defined as an occurrence of cases in excess of expected endemic baseline for a specific place and time. Under which circumstance does EVEN A SINGLE hospital-onset case mandate an immediate outbreak investigation?',
    opts: [
      'One blood culture bottle growing Staphylococcus epidermidis in an emergency department trauma patient',
      'A single hospital-onset case of a novel, high-consequence, or zero-baseline healthcare pathogen—such as Candida auris, plasmid-mediated NDM carbapenemase-producing CRE, nosocomial Legionnaires\' disease, or postoperative Group A Streptococcus',
      'One uncomplicated community-onset Escherichia coli cystitis diagnosed on Admission Day 1',
      'A single pediatric inpatient admitted during winter with respiratory syncytial virus bronchiolitis'
    ],
    ans: 1,
    expl: 'When the expected facility baseline for a high-consequence or novel healthcare-transmitted pathogen is zero (e.g., nosocomial Legionella, C. auris, novel CP-CRE, healthcare-associated measles, or postoperative Group A Strep), 1 case > 0 expected—constituting an immediate sentinel cluster/outbreak alert!',
    ev: 'E-39'
  },
  {
    id: 'q446',
    mod: 'm14',
    tracks: ['clinical', 'cssd', 'ipc_lead'],
    bank: 'extended',
    q: 'Over one week, bronchoalveolar lavage (BAL) cultures from 6 consecutive pulmonary clinic outpatients grow Mycobacterium abscessus—yet all 6 patients are afebrile with resolving symptoms, unchanged chest CT scans, and shared the same flexible bronchoscope and automated endoscope reprocessor (AER). What phenomenon is most likely, and why must IPC act immediately?',
    opts: [
      'Community-wide airborne nontuberculous mycobacterial bioterrorism requiring citywide quarantine',
      'Laboratory proficiency-testing sample mix-up that requires zero inspection of the bronchoscopy suite',
      'A pseudo-outbreak (clustering of real positive cultures WITHOUT clinical infection, classically from a damaged bronchoscope channel or contaminated AER final-rinse water filter)—requiring immediate scope quarantine because the next immunocompromised patient could suffer true invasive infection!',
      'Propagated person-to-person droplet transmission in the pulmonary clinic waiting room'
    ],
    ans: 2,
    expl: 'A pseudo-outbreak is an increase in positive microbiological cultures or surveillance artifacts without true clinical disease in patients—classically caused by tap-water/biofilm recontamination of bronchoscopes during AER rinsing or damaged biopsy channels. Always investigate urgently because contaminated scopes rapidly transition from pseudo-outbreak to lethal true infection!',
    ev: 'E-69'
  },
  {
    id: 'q447',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Hospital-onset Clostridioides difficile rates appear to double overnight across every medical and surgical ward simultaneously starting March 1—the exact date the clinical laboratory switched from a standalone toxin A/B enzyme immunoassay (EIA) to an unguided standalone PCR (NAAT) assay without changing laxative rules. What should the IP check FIRST before declaring a hospital-wide transmission outbreak?',
    opts: [
      'Verify the diagnosis and rule out a surveillance/diagnostic artifact caused by switching to a far more sensitive molecular assay that detects asymptomatic C. difficile colonization',
      'Close every hospital ward to new admissions and replace all mattresses simultaneously',
      'Administer prophylactic oral vancomycin to every hospitalized patient over age 65',
      'Culture the noses and hands of all kitchen staff for Clostridioides difficile spores'
    ],
    ans: 0,
    expl: 'Step 1-2 of CDC outbreak investigation ("Confirm diagnosis and verify that an outbreak is truly occurring") explicitly checks whether an apparent spike reflects changes in laboratory test sensitivity, specimen submission volume, or surveillance case definitions rather than increased biological transmission.',
    ev: 'E-39'
  },
  {
    id: 'q448',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Textbooks list CDC\'s systematic outbreak investigation steps sequentially from Step 1 (Prepare / Verify outbreak) through descriptive and analytic studies to Step 11-12 (Implement control and prevention measures) and Step 13 (Communicate findings). In real-world acute-care outbreak management, WHEN must practical infection control measures be initiated?',
    opts: [
      'Strictly after whole-genome sequencing and multivariable logistic regression yield p < 0.001',
      'Only after external ministry epidemiologists sign off on the final written outbreak report',
      'Immediately—as soon as an outbreak is suspected and plausible transmission pathways exist (implementing empiric isolation, cohorting, enhanced cleaning, or sequestering a suspected lot in parallel with ongoing investigation!)',
      'Never before completing a prospective randomized trial of candidate disinfectants on the affected ward'
    ],
    ans: 2,
    expl: 'In clinical epidemiology, protecting patients comes first: immediate pragmatic control measures (empiric Contact/Droplet/Airborne isolation, hand hygiene/cleaning reinforcement, halting a suspect multi-dose vial or scope) are instituted immediately at Step 1-2 and refined iteratively as analytic results emerge.',
    ev: 'E-39'
  },
  {
    id: 'q449',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Following three cases of acute bacterial endophthalmitis after cataract surgery at an ambulatory eye center, the IP drafts an outbreak case definition. Which four foundational elements must every standard epidemiologic case definition specify?',
    opts: [
      'Clinical/laboratory criteria, Person (who is at risk), Place (facility/unit/OR), and Time (defined exposure/onset window)—often tiered into Confirmed, Probable, and Suspect',
      'Confirmed root cause, legal liability assignment, antibiotic treatment regimen, and hospital financial cost',
      'Patient full name, home street address, attending surgeon\'s license number, and insurance carrier',
      'Odds ratio threshold, whole-genome SNP cutoff, environmental culture result, and media press release'
    ],
    ans: 0,
    expl: 'A sound epidemiologic case definition objectively specifies Clinical/Laboratory features, Person, Place, and Time—and NEVER includes the unproved hypothesis/exposure under test (otherwise circular reasoning biases the analytic study!).',
    ev: 'E-39'
  },
  {
    id: 'q450',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Why do outbreak investigators intentionally deploy a broad, high-sensitivity "Suspect/Probable" case definition during initial bedside case-finding and isolation, yet restrict their analytic Case-Control study to strict, high-specificity "Confirmed" cases?',
    opts: [
      'Sensitive definitions save microbiology laboratory reagents, whereas specific definitions enlarge sample size',
      'Suspect cases are used solely to inflate attack rates in grant applications',
      'Analytic case-control studies require including false-positive non-cases to stabilize confidence intervals',
      'High sensitivity early catches all potentially infectious cases so transmission stops on the ward, whereas high specificity in analytic studies prevents misclassified non-cases from diluting the Odds Ratio toward the null (1.0)'
    ],
    ans: 3,
    expl: 'Missing a mildly symptomatic contagious case on a ward perpetuates transmission (hence broad early sensitivity for isolation), whereas accidentally mixing unrelated background infections into the "Case" group of an analytic study obscures the true shared exposure (hence strict laboratory/clonal specificity for analytics).',
    ev: 'E-39'
  },
  {
    id: 'q451',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'During a neonatal ICU bloodstream cluster, the IP constructs a structured table in which each row represents one affected infant (coded `Case-01`..`Case-07` without PHI) and columns record birthweight, bed space, admission date, culture date, isolate antibiogram, CVC type, TPN lot, medication exposures, and outcome. What is this essential descriptive epidemiologic tool?',
    opts: [
      'A cumulative hospital antibiogram',
      'An outbreak Line Listing',
      'A Statistical Process Control g-chart',
      'A Failure Modes and Effects matrix'
    ],
    ans: 1,
    expl: 'A Line Listing organizes key demographic, clinical, temporal, spatial, and exposure variables row-by-row across cases, enabling rapid visual hypothesis generation across Person, Place, and Time and directly feeding epidemic curves.',
    ev: 'E-39'
  },
  {
    id: 'q452',
    mod: 'm14',
    tracks: 'ipc_lead' ? ['clinical', 'ipc_lead'] : ['ipc_lead'],
    bank: 'extended',
    q: 'When plotting an Epidemic Curve (histogram of new case counts on the Y-axis by date/time of symptom onset on the X-axis) for an acute ward norovirus outbreak (average incubation period ~24 to 36 hours), what X-axis time-bin width follows CDC epidemiologic convention?',
    opts: [
      'Approximately 1/4 to 1/3 of the pathogen\'s average incubation period (e.g., 6-to-8-hour or 12-hour intervals for norovirus)',
      'Monthly intervals so seasonal trends appear smooth',
      '14-day biweekly intervals matching NHSN Repeat Infection Timeframes',
      'Exact 5-minute intervals regardless of pathogen incubation period'
    ],
    ans: 0,
    expl: 'Setting the epidemic curve X-axis time unit to roughly 1/4 to 1/3 (and never wider than 1/2) of the average incubation period resolves sharp point-source peaks versus secondary propagated waves; using weekly bins for a 24-hour pathogen collapses distinct transmission generations into one unreadable bar.',
    ev: 'E-39'
  },
  {
    id: 'q453',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Twenty-eight surgical staff and inpatients develop acute staphylococcal foodborne emesis, producing an epidemic curve with a steep rapid upslope peaking 4 hours after Wednesday\'s noon hospital cafeteria meal and falling back to zero within 8 hours—all within a single incubation period. Which outbreak pattern does this curve demonstrate?',
    opts: [
      'Propagated person-to-person transmission',
      'Continuous common-source exposure over weeks',
      'Endemic seasonal background drift',
      'Point-source common exposure (single brief shared exposure window)'
    ],
    ans: 3,
    expl: 'A steep rise to a sharp peak followed by a rapid tail—with all cases confined within a single minimum-to-maximum incubation span—is pathognomonic of a Point-Source outbreak (such as a single contaminated meal or single contaminated batch administered during one shift).',
    ev: 'E-39'
  },
  {
    id: 'q454',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An epidemic curve of Ralstonia pickettii bloodstream infections across a pediatric oncology clinic shows 2 to 4 new cases appearing steadily every week for 7 consecutive weeks—forming an extended elevated plateau—until a contaminated lot of prefilled heparin lock flush is recalled, after which cases abruptly drop to zero. Which epidemic curve type is this?',
    opts: [
      'Single-shift point-source outbreak',
      'Continuous (or intermittent) common-source outbreak',
      'Purely airborne propagated outbreak',
      'Pseudo-outbreak without clinical bacteremia'
    ],
    ans: 1,
    expl: 'When exposure to a shared contaminated reservoir (e.g., an ongoing contaminated multi-dose/prefilled fluid batch, colonized sink, or cardiac heater-cooler unit) continues beyond a single incubation period, the epidemic curve stretches into a prolonged plateau (continuous common-source) or irregular device-linked spikes (intermittent common-source).',
    ev: 'E-39'
  },
  {
    id: 'q455',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On a long-term inpatient rehabilitation ward, an unrecognized index case of scabies (or measles in a non-immune ward) is followed by a sequence of progressively taller case clusters separated roughly by one incubation period each. What transmission mode does this epidemic curve reflect?',
    opts: [
      'Point-source intrinsic drug contamination',
      'Laboratory media contamination pseudo-outbreak',
      'Propagated (person-to-person or staff-hand-mediated) transmission',
      'Waterborne municipal chlorine failure'
    ],
    ans: 2,
    expl: 'Successive waves/peaks separated by approximately one incubation period—often growing broader and overlapping over later generations—characterize a Propagated outbreak driven by person-to-person spread.',
    ev: 'E-39'
  },
  {
    id: 'q456',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Fifteen staff members fall ill with norovirus gastroenteritis 28 hours after sharing a contaminated fruit platter in the breakroom (sharp initial spike), and 36-48 hours later a second wave of 11 cases erupts among bedbound ward patients cared for by two symptomatic staff who worked before calling out sick. How is this epidemic curve classified?',
    opts: [
      'Pure continuous common-source curve',
      'Mixed outbreak (initial point-source common exposure followed by secondary person-to-person propagated transmission)',
      'Length-biased point-prevalence artifact',
      'Vector-borne environmental cluster'
    ],
    ans: 1,
    expl: 'Mixed outbreaks begin with a classic sharp point-source exposure (contaminated food/fluid) and then propagate secondarily from infected index hosts to contacts via hands, droplets, or shared surfaces.',
    ev: 'E-39'
  },
  {
    id: 'q457',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'All 80 infants cared for in a NICU during April form a complete defined cohort during a Serratia marcescens bloodstream outbreak. Chart review shows 20 infants received compounded IV calcium gluconate from Vial Lot Z (12 developed Serratia BSI), whereas 60 infants did NOT receive Vial Lot Z (3 developed Serratia BSI). Calculate the Exposed Attack Rate, Unexposed Attack Rate, and Relative Risk (RR).',
    opts: [
      'Exposed AR = 15.0%, Unexposed AR = 5.0%, RR = 3.0',
      'Exposed AR = 60.0%, Unexposed AR = 20.0%, RR = 3.0',
      'Exposed AR = 60.0% (12 / 20), Unexposed AR = 5.0% (3 / 60), and Relative Risk (RR) = 12.0 (0.60 / 0.05)',
      'Exposed AR = 80.0%, Unexposed AR = 3.8%, RR = 24.0'
    ],
    ans: 2,
    expl: 'In a retrospective cohort study (where the entire at-risk population is enumerable): Attack Rate_exposed = 12 / 20 = 0.60 (60.0%); Attack Rate_unexposed = 3 / 60 = 0.05 (5.0%); Relative Risk (RR) = AR_exposed / AR_unexposed = 0.60 / 0.05 = 12.0—meaning infants exposed to Lot Z had 12 times the risk of Serratia BSI!',
    ev: 'E-50'
  },
  {
    id: 'q458',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In the NICU cohort above (`AR_exposed = 60%`, `AR_unexposed = 5%`, `RR = 12.0`), a pharmacist questions whether Vial Lot Z can truly be the outbreak vehicle because 3 of the 15 infected infants had no MAR barcode scan for Lot Z. How should the epidemiologist respond?',
    opts: [
      'Act immediately to quarantine Lot Z! An RR of 12.0 (attributable fraction in exposed = [60 - 5] / 60 = 91.7%) is overwhelming epidemiologic evidence; "unexposed" cases commonly reflect undocumented emergency flushes or secondary hand-mediated cross-transmission from index cases',
      'Exonerate Vial Lot Z completely because a true common-source vehicle must account for 100.0% of documented cases with zero exceptions',
      'Wait another 30 days to see whether exposed attack rates reach 100% before removing Lot Z from neonatal carts',
      'Reclassify the 3 unexposed cases as laboratory contaminants without checking clonality'
    ],
    ans: 0,
    expl: 'Epidemiologic associations rarely show 0% unexposed cases in hospital settings: emergency floor-stock borrowing without barcode scanning, shared multi-use syringes, and secondary patient-to-patient spread via staff hands routinely produce a few unexposed cases alongside a massive RR.',
    ev: 'E-50'
  },
  {
    id: 'q459',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Over 9 months across a 1,000-bed academic medical center (34,000 admissions), 12 scattered patients on 5 different wards develop rare Burkholderia contaminans pneumonia. Why is a Case-Control study preferred over a Cohort study here, and which measure of association is calculated?',
    opts: [
      'Cohort study is preferred and calculates Sensitivity divided by Specificity',
      'Cross-sectional prevalence survey is preferred and calculates Device Utilization Ratio',
      'Ecological study is preferred and calculates Standardized Infection Ratio',
      'Case-Control study is preferred when the outcome is rare across a massive dynamic hospital population (avoiding manual chart abstraction on 34,000 non-cases by comparing the 12 cases against e.g. 36-48 sampled controls at 1:3-1:4), calculating the Odds Ratio (OR)'
    ],
    ans: 3,
    expl: 'When cases are rare across thousands of admissions over many months, abstracting granular procedure/product exposures for the entire 34,000-patient denominator is impractical; a Case-Control design efficiently compares all cases to a representative sample of uninfected controls (1:3 or 1:4 ratio boosts statistical power when cases <20) using the Odds Ratio (OR = ad / bc).',
    ev: 'E-50'
  },
  {
    id: 'q460',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'In a Case-Control investigation of 15 patients with postoperative Aspergillus fumigatus wound infection (`Cases`) and 45 uninfected surgical patients from the same month (`Controls`): 12 of 15 Cases (`a = 12, c = 3`) versus 9 of 45 Controls (`b = 9, d = 36`) underwent surgery in Operating Room 6 adjacent to an unsealed ceiling renovation shaft. Calculate the Odds Ratio (OR).',
    opts: [
      'OR = 4.0',
      'OR = 8.0',
      'OR = 16.0 ([12 x 36] / [9 x 3] = 432 / 27)',
      'OR = 1.33'
    ],
    ans: 2,
    expl: 'In a 2x2 Case-Control table: Exposed Cases (a) = 12, Unexposed Cases (c) = 15 - 12 = 3; Exposed Controls (b) = 9, Unexposed Controls (d) = 45 - 9 = 36. Odds Ratio = (a x d) / (b x c) = (12 x 36) / (9 x 3) = 432 / 27 = 16.0—implicating OR 6 construction dust breaching ICRA barriers!',
    ev: 'E-50'
  },
  {
    id: 'q461',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'An outbreak Case-Control study tests three candidate exposures: Shared ultrasound gel bottle (`OR = 9.2, 95% CI: 2.4 - 35.1, p = 0.001`), Central venous catheter (`OR = 1.8, 95% CI: 0.5 - 6.4, p = 0.36`), and Enteral tube feeding (`OR = 0.8, 95% CI: 0.2 - 3.1, p = 0.74`). Which conclusion correctly guides Step 8 targeted microbiological sampling?',
    opts: [
      'Shared ultrasound gel shows a strong, statistically significant association (OR = 9.2, 95% CI excludes 1.0, p = 0.001)—immediately sequester and culture the implicated gel bottles while replacing with single-use sterile packets!',
      'Central venous catheters are the proven outbreak source because 1.8 exceeds 1.0 regardless of confidence interval',
      'All three exposures are non-significant because the ultrasound gel confidence interval is wider than 5 units',
      'Enteral feeding prevents infection and should be prescribed to every patient on the ward'
    ],
    ans: 0,
    expl: 'Exposure to shared ultrasound gel yields both a large effect size (OR = 9.2) and statistical significance (95% CI 2.4-35.1 lies wholly above 1.0; p = 0.001 < 0.05), directly justifying immediate product removal and targeted microbiological confirmation.',
    ev: 'E-50'
  },
  {
    id: 'q462',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'On Hospital Day 11, a patient sharing a 4-bed medical bay (never isolated) has a clinical urine culture newly identified as Candida auris (or NDM-producing Klebsiella pneumoniae). After immediately placing the index patient in a single room on Contact Precautions (and switching room cleaning to an EPA List P / sporicidal agent), what active colonization screening strategy does CDC recommend?',
    opts: [
      'No screening of roommates unless they develop septic shock with positive blood cultures',
      'Collect anterior nares swabs only on healthcare workers assigned to the medical bay',
      'Perform throat swabs exclusively on patients admitted to other floors of the hospital',
      'Conduct concentric "ring screening" (axilla+groin composite swabs for C. auris; rectal/perirectal swabs for CRE) of all current and recent roommates/shared-care contacts, expanding to a unit-wide point-prevalence survey when exposure was prolonged or any contact tests positive'
    ],
    ans: 3,
    expl: 'Clinical cultures detect only the "tip of the iceberg" (~1 in 5 to 1 in 10 colonized patients) for C. auris and CP-CRE. Ring screening of roommates/epi-linked contacts—using bilateral axilla/groin swabs for C. auris and rectal swabs for CRE—and unit point-prevalence surveys uncover silent reservoirs perpetuating transmission.',
    ev: 'E-53'
  },
  {
    id: 'q463',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A unit-wide point-prevalence rectal survey during an OXA-48 carbapenemase-producing Klebsiella outbreak identifies 4 silently colonized patients, all of whom are immediately isolated/cohorted under Contact Precautions with dedicated staff. Can the IP stop active screening now?',
    opts: [
      'Yes—one prevalence round identifies 100% of colonized patients including those exposed earlier that morning',
      'No—repeat serial unit point-prevalence screening (e.g., weekly or every 1-2 weeks) until at least TWO consecutive rounds yield ZERO new acquisitions',
      'Yes—re-swabbing previously negative roommates violates NHSN Repeat Infection Timeframe rules',
      'No—re-test ONLY the 4 already-positive patients weekly so Contact Precautions can be discontinued after one negative rectal swab'
    ],
    ans: 1,
    expl: 'Patients colonized within 24-72 hours prior to Round 1 often have bacterial loads below swab detection sensitivity ("eclipse window") and turn positive on Round 2. CDC CRE/C. auris guidance mandates repeating periodic unit-wide prevalence surveys until >=2 consecutive rounds confirm zero ongoing transmission.',
    ev: 'E-53'
  },
  {
    id: 'q464',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a surge when all single isolation rooms are occupied, the ICU must cohort carbapenem-resistant Enterobacterales (CRE) patients in multi-bed bays. Patient 1 carries KPC-producing Klebsiella pneumoniae and Patient 2 carries NDM-producing Klebsiella pneumoniae. May Patients 1 and 2 be cohorted together in the same room?',
    opts: [
      'NO—cohort ONLY patients colonized/infected with the exact same organism AND the same carbapenemase mechanism (cohorted with dedicated nursing staff and dedicated equipment); mixing KPC and NDM patients risks conjugative plasmid exchange creating pan-resistant dual-carbapenemase strains!',
      'Yes—any two patients with Klebsiella pneumoniae may share a room regardless of resistance mechanism',
      'Yes—all Gram-negative MDROs (CRE, CRAB, and CRPsA) can safely share one unified "MDRO cohort bay"',
      'Yes—provided beds are spaced 1.5 meters apart without dedicated nursing staff'
    ],
    ans: 0,
    expl: 'WHO (2017) and CDC CRE guidelines strictly warn against cohorting patients with discordant carbapenemase genes (e.g., blaKPC vs blaNDM vs blaOXA-48) or different MDRO species (e.g., C. auris with CRE) because cross-transmission produces untreatable dual-mechanism superbugs (e.g., NDM+KPC resistant to ceftazidime-avibactam!).',
    ev: 'E-52'
  },
  {
    id: 'q465',
    mod: 'm14',
    tracks: ['evs', 'ipc_lead'],
    bank: 'extended',
    q: 'After three MRSA wound infections occur on a general surgery floor, a hospital executive demands immediate "shotgun" microbiological swabbing of 300 corridor walls, ceiling tiles, air-return grilles, and cafeteria tables without an epidemiologic hypothesis. How do WHO and CDC guidelines address environmental culturing?',
    opts: [
      'Perform monthly routine settle-plate air and wall cultures across all hospital wards as a core QA benchmark',
      'Swab every floor tile weekly and close any ward where benign Bacillus species grow',
      'Substitute ATP bioluminescence meters to speciate carbapenemase genes on dry walls',
      'Avoid random untargeted environmental culturing; perform targeted environmental sampling (e.g., implicated sink drains, shared equipment, suspect fluids) ONLY when guided by epidemiologic hypotheses linking those reservoirs to cases'
    ],
    ans: 3,
    expl: 'Normal hospital floors and walls are NOT sterile; untargeted "shotgun" swabbing wastes microbiology resources and generates uninterpretable environmental flora noise without linking reservoirs to transmission. Both CDC and WHO Recommendation 7 (CRE/CRAB/CRPsA) restrict environmental cultures to targeted, epidemiologically indicated investigations.',
    ev: 'E-52'
  },
  {
    id: 'q466',
    mod: 'm14',
    tracks: ['clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Descriptive bed-mapping and WGS link 5 VIM-producing Pseudomonas aeruginosa ICU infections over 4 months sequentially to Room 4 and Room 5—even after bleach terminal room cleaning and curtain changes. Observation shows faucet water jets directly into the sink drain strainer 40 cm beside clean IV/tracheostomy supplies, and staff pour leftover tube feedings and bath basin water down the handwashing sink. What explains persistent transmission, and what engineering/practice bundle resolves it?',
    opts: [
      'Airborne spread through negative-pressure exhaust ducts; seal ceiling vents with plastic sheeting',
      'Persistent P-trap sink-drain biofilm nourished by dumped nutrient fluids and dispersed up to 1-2 m by faucet-on-strainer splash—prohibit non-handwashing fluid disposal in hand sinks (use hoppers/sluice), move clean supplies >1-2 m away or install splash guards, offset faucet streams from the drain opening, and apply targeted drain remediation',
      'Contaminated municipal drinking water upstream of the city treatment plant; boil all patient drinking water',
      'Faulty steam autoclaves in CSSD; switch all ICU tracheostomy care to clean tap water'
    ],
    ans: 1,
    expl: 'Handwashing sink P-traps harbor tenacious multi-species Gram-negative biofilms (CRPsA, Klebsiella, Acinetobacter, Stenotrophomonas) that survive surface room terminal cleaning, thrive on discarded enteral feeds/antibiotics, and aerosolize/splash droplets onto adjacent counters whenever faucet water hits the drain grate directly.',
    ev: 'E-52'
  },
  {
    id: 'q467',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While routine mass culturing of healthcare workers is discouraged in most Gram-negative outbreaks, which specific surgical outbreak scenario classically warrants confidential, targeted occupational health carriage screening (throat, anterior nares, skin lesions, and rectal/vaginal sites) of epidemiologically linked OR personnel?',
    opts: [
      'Two cases of community-acquired perforated appendicitis growing Bacteroides fragilis',
      'A cluster of hospital-onset Clostridioides difficile colitis on a geriatric ward',
      'A cluster of severe early-onset postoperative Group A Streptococcus (Streptococcus pyogenes) surgical site or postpartum infections epidemiologically linked to a shared surgical/obstetric team',
      'Isolated asymptomatic Escherichia coli bacteriuria in three catheterized neurosurgical patients'
    ],
    ans: 2,
    expl: 'Asymptomatic pharyngeal, nasal, skin, anal, or vaginal carriage of Group A Streptococcus (S. pyogenes) by a single operating-room or labor-and-delivery team member is a well-documented cause of explosive, life-threatening necrotizing/deep postoperative GAS clusters—resolved by confidential epi-linked screening, non-punitive temporary furlough, and eradication therapy.',
    ev: 'E-39'
  },
  {
    id: 'q468',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'Core-genome Whole-Genome Sequencing (WGS) is performed on five carbapenem-resistant Acinetobacter baumannii (CRAB) isolates collected in a Trauma ICU during May (`Isolates 1, 2, 3` from Bay A patients; `Isolate 4` from a shared portable wound-vac machine; `Isolate 5` from a newly admitted transfer patient). Pairwise SNP distances show `Isolates 1, 2, 3, and 4` differ by `0 to 2 SNPs`, whereas `Isolate 5` differs from the others by `1,140 SNPs`. What is the correct genomic conclusion?',
    opts: [
      'All five isolates belong to one clonal outbreak because they share the same bacterial species name and carbapenem resistance phenotype',
      'Zero transmission occurred in Bay A because 2 SNPs rules out nosocomial spread',
      'Isolate 5 is the ancestral index case that mutated 1,140 SNPs overnight to infect Patients 1-3',
      'Patients 1-3 and the shared wound-vac machine (`0-2 SNPs`) represent a single clonal nosocomial transmission cluster implicating shared equipment, whereas Patient 5 (`1,140 SNPs`) represents an unrelated independent importation'
    ],
    ans: 3,
    expl: 'Phenotypic antibiograms alone cannot separate identical endemic clones from true transmission or exclude unrelated imports. High-resolution WGS SNP analysis confirms recent clonal transmission when isolates differ by very few core SNPs (typically ~0-5/10 SNPs depending on species/clock rate) while ruling out distantly diverged (>hundreds of SNPs) sporadic introductions.',
    ev: 'E-39'
  },
  {
    id: 'q469',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Within 3 weeks on one transplant ward, microbiology reports blaIMP-4 carbapenemase in Serratia marcescens (Bed 2), Enterobacter hormaechei (Bed 3), and Klebsiella oxytoca (Bed 5). Why would traditional species-only outbreak triggers miss this cluster, and what mechanism is occurring?',
    opts: [
      'Three unrelated community infections occurred by coincidence because bacterial genera cannot share DNA',
      'Horizontal plasmid/transposon-mediated outbreak—a mobile conjugative plasmid carrying blaIMP-4 is jumping across multiple Enterobacterales species inside shared patient/sink reservoirs, demanding full CP-CRE outbreak containment!',
      'Laboratory cross-contamination caused by MALDI-TOF laser calibration drift',
      'Bacteriophage lysis converting Klebsiella into Serratia inside blood culture bottles'
    ],
    ans: 1,
    expl: 'Carbapenemase genes (blaNDM, blaKPC, blaIMP, blaVIM, blaOXA-48) reside on mobile plasmids and transposons capable of horizontal inter-species conjugation within patient guts and sink P-traps. Tracking carbapenemase mechanism—not just organism species—is essential to catch plasmid outbreaks.',
    ev: 'E-53'
  },
  {
    id: 'q470',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Four outpatients across two oncology clinics develop Elizabethkingia / Burkholderia cepacia bacteremia within 6 hours of port flushing; line listing reveals all four received newly opened factory-sealed syringes from Lot `#882-K`. Suspecting intrinsic manufacturer-level contamination, how must remaining unopened syringes of Lot `#882-K` be handled?',
    opts: [
      'Autoclave all remaining Lot #882-K syringes and return them to clinical use to avoid supply shortages',
      'Flush every remaining unopened syringe down the pharmacy sink immediately so zero evidence remains onsite',
      'Immediately halt clinical use, quarantine and securely preserve unopened units of Lot #882-K for reference public-health/regulatory microbiological testing, and report urgently to public health and national drug/device authorities',
      'Continue using Lot #882-K in non-oncology wards until an internal randomized trial confirms contamination'
    ],
    ans: 2,
    expl: 'Intrinsic contamination at the manufacturing plant threatens thousands of patients regionally or globally! Immediately remove the lot from clinical care, securely sequester UNOPENED intact units (essential for FDA/MoH/CDC reference labs to prove intrinsic vs local extrinsic contamination), and notify public health authorities.',
    ev: 'E-08'
  },
  {
    id: 'q471',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Two preterm neonates in a special-care nursery develop lethal Cronobacter sakazakii bacteremia and necrotizing meningitis. Investigation discovers night-shift staff reconstituted commercial powdered infant formula using warm 40 C water dispenser taps and rinsed breast-pump collection kits in the nursery handwashing sink. Which WHO/CDC bundle prevents Cronobacter neonatal outbreaks?',
    opts: [
      'Use sterile ready-to-feed liquid infant formula for high-risk neonates (or when powdered formula is unavoidable, reconstitute with water heated >=70 C to kill Cronobacter, cool rapidly, use promptly/discard within 2 h), and NEVER wash infant feeding or breast-pump parts in clinical handwashing sinks',
      'Reconstitute powdered infant formula with cold 4 C sterile water and hang continuously in neonatal feeding bags for 24 hours',
      'Microwave reconstituted formula bottles for 90 seconds to create localized boiling pockets before feeding',
      'Add 0.2 mg/L free chlorine directly into expressed maternal breastmilk before gavage feeding'
    ],
    ans: 0,
    expl: 'Powdered infant formula is NOT a sterile product and can harbor intrinsic low-level Cronobacter sakazakii and Salmonella. High-risk neonates should receive sterile liquid formula (or pasteurized donor/maternal milk with strict 2-identifier checks and sink-free dedicated cleaning/sterilization of pump kits); if powder must be prepared, water >=70 C inactivates Cronobacter.',
    ev: 'E-73'
  },
  {
    id: 'q472',
    mod: 'm14',
    tracks: ['all', 'clinical', 'evs', 'ipc_lead'],
    bank: 'extended',
    q: 'Fourteen patients and six staff on Geriatric Ward 2 develop acute projectile vomiting and non-bloody watery diarrhea over 36 hours; stool PCR confirms Norovirus GII. Which comprehensive outbreak control bundle is required?',
    opts: [
      'Rely exclusively on 70% alcohol handrub, clean rooms with standard quaternary ammonium wipes, keep the ward open to transfers, and return staff to work as soon as vomiting stops for 6 hours',
      'Initiate Contact Precautions (single room or symptomatic cohort, plus surgical mask + eye protection around active vomiting), prioritize soap-and-water handwashing, disinfect with 1,000-5,000 ppm sodium hypochlorite (or EPA List G virucide), suspend new ward admissions/transfers, and furlough ill staff until >=48 hours completely symptom-free',
      'Place all patients in negative-pressure Airborne Infection Isolation Rooms with N95 respirators and prescribe oral metronidazole',
      'Administer live rotavirus vaccine to all elderly contacts and cohort asymptomatic unexposed roommates with actively vomiting cases'
    ],
    ans: 1,
    expl: 'Non-enveloped norovirus has an ultra-low infectious dose (~18 viral particles!), resists standard quats and shows reduced susceptibility to alcohol alone, aerosolizes locally during projectile vomiting (warranting mask + eye protection), and continues shedding acutely—requiring soap-and-water handwashing, bleach/List G disinfection, unit closure/cohorting, and strict >=48h post-symptom staff furlough.',
    ev: 'E-12'
  },
  {
    id: 'q473',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an ongoing ICU Candida auris outbreak, a medically stable contact who screened positive for asymptomatic C. auris skin colonization is ready for discharge to a regional chronic ventilator nursing facility. What public-health action is mandatory BEFORE patient transport?',
    opts: [
      'Direct standardized written and verbal inter-facility infection control transfer communication notifying the receiving facility of C. auris colonization and required isolation/List P disinfection precautions prior to arrival (without refusing medically needed transfer)',
      'Withholding colonization status from the receiving nursing home so admission placement is not delayed',
      'Keeping the patient hospitalized indefinitely until three consecutive weekly blood cultures turn negative',
      'Administering 14 days of intravenous echinocandin therapy to eradicate asymptomatic skin colonization before transfer'
    ],
    ans: 0,
    expl: 'Silent inter-facility patient transfers between acute hospitals, LTACHs, ventilator units, and dialysis centers are the primary engine of regional MDRO amplification (note: systemic antifungals are NOT used to decolonize asymptomatic C. auris carriage!). Direct pre-transfer IPC communication is mandatory.',
    ev: 'E-53'
  },
  {
    id: 'q474',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An internal audit discovers that a temporary outpatient diabetes educator used multi-dose prefilled insulin pens across 46 clinic patients over 4 weeks—changing the disposable pen needle before each patient, but reusing the same insulin pen barrel. Why is an urgent patient look-back notification and bloodborne pathogen testing (HBV, HCV, HIV) required?',
    opts: [
      'No look-back is needed because changing the disposable needle prevents any fluid contamination of the pen barrel',
      'Look-back testing is only required for bacterial Staphylococcus aureus skin abscesses within 7 days',
      'Only patients who developed acute jaundice within 14 days need notification',
      'Microscopic retrograde backflow of blood/tissue fluid enters the insulin pen cartridge during injection pressure release even when a new needle is attached—mandating ethical, transparent look-back notification and baseline + follow-up HBV, HCV, and HIV testing for all 46 exposed patients!'
    ],
    ans: 3,
    expl: 'Insulin pens, lancing pens, and medication cartridges are strictly single-patient-only ("One Pen, One Patient"): post-injection plunger decompression aspirates microscopic blood cells retrograde into the cartridge, transmitting HBV, HCV, and HIV to subsequent patients even when needles are changed every time.',
    ev: 'E-08'
  },
  {
    id: 'q475',
    mod: 'm14',
    tracks: ['ipc_lead'],
    bank: 'extended',
    q: 'At the conclusion of a hospital outbreak investigation (CDC Final Step: Communicate findings), what structure and governance principles define an effective formal outbreak report?',
    opts: [
      'Identify infected patients by bed and full name alongside disciplinary termination letters for frontline nurses',
      'Keep root-cause findings strictly verbal so no written corrective action plan is discoverable during future audits',
      'Maintain strict zero-PHI confidentiality while documenting background, case definition, descriptive/analytic epidemiology, lab/environmental evidence, root causes, implemented controls, and ongoing sustainability audit metrics for leadership, frontline teams, and public health',
      'Publish only positive bundle scores while omitting the epidemic curve and implicated reservoir'
    ],
    ans: 2,
    expl: 'A clear, objective, zero-PHI written outbreak report serves as an institutional learning record, fulfills statutory public health reporting obligations, aligns executive resources behind permanent engineering/system fixes, and establishes ongoing audit metrics to verify sustained control.',
    ev: 'E-39'
  },
  {
    id: 'q476',
    mod: 'm14',
    tracks: ['clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Following isolation of the last case and full implementation of control measures during a hospital ward viral outbreak with a known maximum incubation period of 14 days, how long do epidemiologists typically maintain heightened active outbreak surveillance with zero new nosocomial cases before officially declaring the outbreak over?',
    opts: [
      '24 hours after terminal disinfection of the index patient\'s room',
      'Half of one average incubation period (e.g., 3-4 days)',
      'Exactly 7 calendar days regardless of the pathogen\'s biology',
      'At least TWO full maximum incubation periods (e.g., 28 days for a 14-day maximum incubation pathogen) after the last case\'s infectious exposure ended, confirming missed subclinical/incubating chains have terminated'
    ],
    ans: 3,
    expl: 'Waiting two full maximum incubation periods after the last potential exposure (paired with >=2 negative unit prevalence rounds for silent bacterial/fungal MDROs) ensures that even an undetected mildly symptomatic intermediary generation could not still be incubating a subsequent clinical case.',
    ev: 'E-39'
  },
  // --- Module m15: Occupational Health, Immunization, TB Screening & Exposure PEP [q477-q508] ---
  {
    id: 'q477',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An occupational health committee is redesigning its hospital-wide bloodborne pathogen prevention plan using the NIOSH/WHO hierarchy of controls. Which sequence orders sharps-injury interventions from MOST effective to LEAST effective?',
    opts: [
      'Eliminating unnecessary parenteral injections via oral alternatives -> deploying passive safety-engineered syringes and needleless IV connectors -> enforcing no-recapping and point-of-use sharps disposal -> wearing examination gloves',
      'Wearing double latex gloves -> reminding nurses not to recap needles -> purchasing retractable syringes -> switching routine vitamin injections to oral tablets',
      'Posting needlestick warning posters in breakrooms -> issuing thicker nitrile gloves -> placing sharps bins in central utility rooms -> eliminating intramuscular analgesics',
      'Mandating post-exposure antiretroviral starter packs -> requiring annual competency quizzes -> adopting needleless IV ports -> discontinuing unnecessary phlebotomy draws'
    ],
    ans: 0,
    expl: 'Under the occupational hierarchy of controls, hazard elimination (removing unnecessary injections/sharps) sits at the top, followed by passive engineering controls (SIP syringes, needleless IV systems), administrative/work-practice controls (no recapping, point-of-use sharps containers), and PPE (gloves, which reduce blood inoculum wipe-off but cannot stop hollow-bore penetration).',
    ev: 'E-09'
  },
  {
    id: 'q478',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the WHO Guideline on the Use of Safety-Engineered Syringes for intramuscular, intradermal, and subcutaneous injections, how does a Sharps-Injury-Protection (SIP) feature differ functionally from a Reuse-Prevention (RUP) feature?',
    opts: [
      'SIP syringes dissolve the stainless-steel cannula in saline after 60 seconds, whereas RUP syringes can be steam-autoclaved up to five times',
      'SIP syringes are restricted exclusively to central venous line flushing, whereas RUP syringes are designed for arterial blood gas sampling',
      'RUP mechanisms disable or break the plunger after a single injection to block patient-to-patient syringe reuse, whereas SIP mechanisms shield or retract the contaminated needle immediately after injection to prevent healthcare worker needlesticks',
      'RUP mechanisms filter bloodborne viruses out of multi-dose vials, whereas SIP mechanisms color-code syringes by antibiotic class'
    ],
    ans: 2,
    expl: 'WHO recommends transitioning to syringes combining Reuse Prevention (RUP—plunger lock/breakage preventing downstream patient-to-patient reuse) with Sharps Injury Protection (SIP—sliding sheath or retractable needle shielding staff from percutaneous injury immediately after withdrawal).',
    ev: 'E-09'
  },
  {
    id: 'q479',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'General surgery records 14 percutaneous suture-needle and scalpel injuries among scrub nurses and residents over two quarters, mostly during abdominal fascial closure and hand-to-hand instrument passing. Which intraoperative bundle directly targets both root mechanisms?',
    opts: [
      'Requiring scrub nurses to recap scalpel blades manually with heavy hemostats and banning surgical trainees from closing fascia',
      'Adopting blunt-tip suture needles for muscle and fascial closure, establishing a hands-free neutral-zone passing tray with verbal sharps announcements, and wearing double gloves with perforated-indicator undergloves',
      'Soaking surgical gloves in povidone-iodine every 30 minutes and switching from braided absorbable sutures to monofilament wire',
      'Replacing disposable scalpels with reusable non-shielded handles and placing sharps containers outside the operating theater doors'
    ],
    ans: 1,
    expl: 'Blunt-tip suture needles markedly cut percutaneous injuries during fascial/muscle closure without compromising wound integrity, hands-free neutral-zone passing eliminates simultaneous two-person contact with scalpels/needles, and indicator double-gloving cuts inner-glove blood exposure by >70%.',
    ev: 'E-39'
  },
  {
    id: 'q480',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During an inpatient safety walk-round, an IPC lead inspects wall-mounted rigid sharps disposal containers across adult medical wards. Which installation and replacement standard prevents disposal-related percutaneous injuries?',
    opts: [
      'Mount containers 2.0 meters high out of visitors\' reach and replace them once needles touch the lid',
      'Place open-top sharps buckets on the floor beside bedsides and empty loose needles into a larger central drum weekly',
      'Keep a single locked sharps container inside the dirty utility room and seal it only at 100% capacity',
      'Mount puncture-resistant containers at point of care within arm\'s reach at standing eye-visible height so the opening is clearly seen, and lock/replace strictly at the 3/4-full (75%) fill line'
    ],
    ans: 3,
    expl: 'Disposal-phase needlesticks surge when staff carry uncapped needles down hallways, reach blindly into containers mounted above eye level, or force sharps into overfilled bins; point-of-use placement with clear sightlines and strict replacement at 75% capacity eliminates protruding-needle strikes.',
    ev: 'E-09'
  },
  {
    id: 'q481',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A phlebotomist sustains a deep percutaneous injury to the left index finger from a blood-filled 21-gauge butterfly needle just removed from an inpatient\'s antecubital vein. What is the correct IMMEDIATE local wound-care step?',
    opts: [
      'Aggressively milk and squeeze blood from the fingertip for 3 minutes, then soak the puncture in 1:10 sodium hypochlorite',
      'Incise the puncture tract 2 mm wider with a sterile lancet to flush out residual venous blood before applying povidone-iodine paste',
      'Wash the puncture site immediately and thoroughly with soap and running water without squeezing, milking, incising, or applying caustic bleach/disinfectants into the wound',
      'Seal the puncture immediately under cyanoacrylate tissue glue to trap any viral particles inside the dermis before reporting'
    ],
    ans: 2,
    expl: 'CDC occupational post-exposure guidance directs immediate washing of percutaneous injuries with soap and water; forceful squeezing/incising or pouring bleach/caustic antiseptics into puncture wounds causes tissue trauma and hyperemia that can facilitate—rather than reduce—bloodborne pathogen entry.',
    ev: 'E-39'
  },
  {
    id: 'q482',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'While disconnecting a pressurized arterial catheter line without a face shield, an ICU nurse receives a direct splash of blood into both eyes and across the lips. Which immediate decontamination action is indicated before reporting to Occupational Health?',
    opts: [
      'Irrigate both eyes copiously and continuously for 10–15 minutes at an eyewash station with sterile 0.9% saline or clean running water (removing contact lenses once initial flushing starts) and rinse the mouth repeatedly with clean water',
      'Instill 2% chlorhexidine gluconate drops into the conjunctival sacs and gargle with 70% isopropyl alcohol for 30 seconds',
      'Keep eyelids tightly shut without irrigation until baseline HIV and HCV serologies are drawn in the emergency department',
      'Flush the eyes briefly with diluted 0.05% sodium hypochlorite solution followed by topical gentamicin ointment'
    ],
    ans: 0,
    expl: 'Mucous membrane and ocular exposures require immediate, copious gentle irrigation with sterile normal saline or clean tap water; chlorhexidine (especially >=2%) and alcohols cause severe corneal ulceration and permanent ocular toxicity and must never contact the eyes.',
    ev: 'E-39'
  },
  {
    id: 'q483',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: "A worker reports a blood-contaminated needlestick. How should published average transmission estimates inform the first response?",
    opts: [
      "Use the lowest estimate to decide whether to report",
      "Wait for symptoms before reporting",
      "Use one percentage for all routes of exposure",
      "Report urgently and let occupational health assess the route, source and worker factors"
    ],
    ans: 3,
    expl: "Transmission estimates are population summaries. CDC advises timely assessment and pathogen-specific follow-up after occupational exposure.",
    ev: 'E-39'
  },
  {
    id: 'q484',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An emergency nurse suffers a blood-contaminated needlestick from an HBsAg-positive, HBeAg-positive patient. Employee health records verify a completed 3-dose HepB vaccine series 9 years ago with a post-series anti-HBs titer of 112 mIU/mL, but an unscheduled anti-HBs drawn today reads 5 mIU/mL. What HBV post-exposure prophylaxis is indicated?',
    opts: [
      'Administer 1 dose of HBIG (0.06 mL/kg IM) plus a full 3-dose repeat HepB vaccination series',
      'No HBIG and no HepB vaccine booster are needed; immunocompetent healthcare workers with documented prior post-vaccination anti-HBs >=10 mIU/mL retain durable anamnestic B-cell protection even when circulating antibodies wane',
      'Administer 2 doses of HBIG spaced 30 days apart and restrict the nurse from clinical duty for 6 weeks',
      'Start oral tenofovir disoproxil fumarate monotherapy for 28 days because anti-HBs fell below 10 mIU/mL'
    ],
    ans: 1,
    expl: 'In immunocompetent HCP with written proof of a previous post-series anti-HBs >=10 mIU/mL, cellular and memory B-cell immunity rapidly mounts an anamnestic response upon HBV exposure; CDC recommends neither routine anti-HBs retesting nor HBIG/booster doses after exposure.',
    ev: 'E-39'
  },
  {
    id: 'q485',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly onboarded environmental services technician who has never received Hepatitis B vaccination is stuck through a trash bag by a discarded lancet traced directly to an HBsAg-positive patient. Which post-exposure regimen must be initiated promptly?',
    opts: [
      'Initiate the 3-dose HepB vaccine series alone, reserving HBIG only if HBsAg turns positive at 6 months',
      'Administer 1 dose of HBIG alone and defer active HepB vaccination for 6 months so passive antibodies do not neutralize the vaccine',
      'Prescribe oral entecavir for 14 days without administering HBIG or recombinant vaccine',
      'Administer 1 dose of HBIG (0.06 mL/kg IM, ideally within 24 hours) AND simultaneously administer Dose 1 of the HepB vaccine series at a separate anatomical site (deltoid), then complete the full vaccine series'
    ],
    ans: 3,
    expl: 'For unvaccinated HCP exposed percutaneously or mucosally to an HBsAg-positive source, combined passive-active immunoprophylaxis (HBIG 0.06 mL/kg IM within 24h [up to 7 days] + HepB vaccine in the opposite deltoid) reduces clinical HBV infection by >90%.',
    ev: 'E-39'
  },
  {
    id: 'q486',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A surgical technologist has written occupational health documentation of completing TWO full 3-dose recombinant Hepatitis B vaccine series (6 doses total), with post-second-series anti-HBs measured at 2 mIU/mL (documented vaccine non-responder). Today she suffers a suture-needle puncture from an HBsAg-positive patient. What HBV PEP is indicated?',
    opts: [
      'Administer a third 3-dose HepB vaccine series without HBIG',
      'Administer 2 doses of HBIG (0.06 mL/kg IM): the first dose as soon as possible (within 24 hours) and the second dose 1 month later, with no additional HepB vaccine doses',
      'Administer 1 dose of HBIG plus 1 intradermal booster dose of HepB vaccine',
      'No intervention is possible once 6 vaccine doses have failed to elicit anti-HBs >=10 mIU/mL'
    ],
    ans: 1,
    expl: 'Documented non-responders who failed to achieve anti-HBs >=10 mIU/mL after two complete HepB vaccine series (6 doses) are unlikely to respond to further vaccination and require passive protection via TWO doses of HBIG given 1 month apart (Day 0 and Day 30) after an HBsAg-positive exposure.',
    ev: 'E-39'
  },
  {
    id: 'q487',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An intern vaccinated with 3 doses of Hepatitis B vaccine in infancy (with NO documented post-vaccination anti-HBs titer on file) sustains a hollow-bore needlestick from an HBsAg-positive patient. Stat baseline testing shows the intern\'s anti-HBs is 4 mIU/mL (<10 mIU/mL). What is the correct CDC management and follow-up testing rule?',
    opts: [
      'Administer 1 dose of HBIG (0.06 mL/kg IM) plus 1 booster dose of HepB vaccine immediately at separate sites, complete revaccination per protocol, and wait at least 6 months after HBIG before checking post-vaccination anti-HBs',
      'Withhold HBIG, give 1 vaccine booster, and recheck anti-HBs at 72 hours to verify anamnestic seroconversion',
      'Treat the intern as a confirmed vaccine responder because childhood 3-dose completion guarantees lifelong immunity without testing',
      'Give 2 doses of HBIG 1 week apart and check anti-HBs 4 weeks after the second HBIG injection'
    ],
    ans: 0,
    expl: 'When a previously vaccinated HCW has no prior post-series titer and tests <10 mIU/mL at the time of an HBsAg-positive exposure, give 1 dose of HBIG + vaccine immediately; post-vaccination anti-HBs testing must wait >=6 months after HBIG so residual passive HBIG antibodies do not produce a false-positive protective reading.',
    ev: 'E-39'
  },
  {
    id: 'q488',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly hired medical student completes a primary 3-dose recombinant Hepatitis B vaccine series on schedule at Employee Health. When should serologic testing be performed to confirm vaccine response, and what threshold defines seroprotection?',
    opts: [
      'Check HBsAg and IgM anti-HBc 14 days after Dose 2; any detectable IgM confirms vaccine take',
      'Check total anti-HBc 12 months after Dose 3; a reactive anti-HBc confirms recombinant surface-antigen immunity',
      'Measure quantitative anti-HBs 1–2 months after the final vaccine dose; a concentration >=10 mIU/mL confirms seroprotection',
      'Defer all serologic testing unless the student later experiences an HBsAg-positive sharps injury'
    ],
    ans: 2,
    expl: 'CDC/ACIP requires post-vaccination anti-HBs testing 1–2 months after the final dose of the HepB series for all healthcare personnel at risk of blood or body-fluid exposure, with >=10 mIU/mL establishing documented lifelong immunologic responder status (note: vaccine induces ONLY anti-HBs, never anti-HBc).',
    ev: 'E-39'
  },
  {
    id: 'q489',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A resident physician sustains a percutaneous hollow-bore needlestick while drawing blood from a patient with untreated chronic Hepatitis C (HCV RNA 2.8 million IU/mL; HBsAg negative; HIV Ag/Ab negative). Which post-exposure management and testing schedule aligns with CDC guidance?',
    opts: [
      'Administer intramuscular immune globulin within 24 hours plus a 28-day prophylactic course of sofosbuvir/velpatasvir',
      'Administer neither immune globulin nor antiviral PEP; obtain baseline HCW anti-HCV, then perform quantitative HCV RNA nucleic acid testing at 3–6 weeks post-exposure (with final anti-HCV follow-up at 4–6 months) to enable curative DAA therapy if acute infection occurs',
      'Furlough the resident from clinical procedures for 6 months and test only serum ALT monthly without viral assays',
      'Wait 6 months before ordering the first HCV test because HCV RNA remains undetectable throughout acute infection'
    ],
    ans: 1,
    expl: 'Neither immunoglobulin nor prophylactic direct-acting antivirals (DAAs) are recommended for HCV PEP; instead, baseline anti-HCV followed by sensitive HCV RNA PCR testing at 3–6 weeks catches acute viremia months before antibody seroconversion, enabling >95% cure with modern DAAs.',
    ev: 'E-39'
  },
  {
    id: 'q490',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In CDC/USPHS occupational HIV exposure risk stratification, how does mucous-membrane splash risk compare with percutaneous needlestick risk, and which quartet of exposure features markedly elevates percutaneous transmission probability above the ~0.3% average?',
    opts: [
      'Mucous-membrane risk is ~3.0% (tenfold higher than percutaneous), driven primarily by room humidity and glove powder',
      'Mucous-membrane risk and intact-skin splash risk both equal ~0.3%, regardless of needle gauge or source viral load',
      'Mucous-membrane risk is zero unless corneal abrasion is present, and solid suture needles carry higher risk than hollow-bore needles',
      'Mucous-membrane splash risk is ~0.09% (versus ~0.3% percutaneous), and percutaneous risk rises sharply with a deep injury, visible blood on the device, a hollow-bore needle placed directly in the source\'s vein/artery, and high source HIV viral load'
    ],
    ans: 3,
    expl: 'Classic CDC case-control epidemiology identified four independent inoculum/viral-titer multipliers for percutaneous HIV transmission: deep tissue penetration, visible blood on the sharp, prior placement directly in an artery or vein, and high source viremia (acute seroconversion or untreated late-stage disease).',
    ev: 'E-39'
  },
  {
    id: 'q491',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: "A worker reports a substantial occupational exposure to HIV. What should the team do first?",
    opts: [
      "Wait for routine staff screening",
      "Schedule a discussion for the next shift",
      "Arrange urgent occupational health assessment using the current local HIV exposure protocol",
      "Wait for source results before making contact"
    ],
    ans: 2,
    expl: "The 2025 U.S. Public Health Service guidance prioritizes prompt assessment and early prophylaxis when indicated. Later high-risk presentations may need expert consultation.",
    ev: 'E-39'
  },
  {
    id: 'q492',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A trauma nurse takes Dose 1 of a starter 3-drug HIV oPEP pack 40 minutes after a hollow-bore needlestick from an unidentified, unresponsive motor-vehicle trauma patient. Three hours later, the source patient\'s laboratory 4th-generation HIV-1/2 p24 Ag/Ab assay returns non-reactive and history confirms no acute retroviral syndrome or window-period risk. What is the correct next step?',
    opts: [
      'Discontinue HIV oPEP immediately to spare the nurse 28 days of unnecessary medication toxicity and document the negative source result in the confidential occupational health record',
      'Continue the full 28-day 3-drug oPEP course because starter packs may never be stopped once Dose 1 is swallowed',
      'Switch to 2-drug prophylaxis for 14 days while placing the source patient on Contact Precautions',
      'Order daily HIV viral loads on the nurse for 10 consecutive days before stopping tenofovir-emtricitabine'
    ],
    ans: 0,
    expl: 'Empiric Dose 1 should never be delayed while awaiting source testing, but once a laboratory 4th-generation HIV Ag/Ab test confirms the source is HIV-negative (without clinical suspicion of acute window-period infection), oPEP should be stopped immediately.',
    ev: 'E-39'
  },
  {
    id: 'q493',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: "Which follow-up source should an educator use when updating a U.S. occupational HIV exposure lesson?",
    opts: [
      "A fixed schedule copied from a historical handout",
      "A schedule for unrelated routine staff screening",
      "The 2025 U.S. Public Health Service occupational guideline and the approved local protocol",
      "A single schedule applied to every type of occupational exposure"
    ],
    ans: 2,
    expl: "Current occupational guidance specifies final HIV testing at 12 weeks and limits interim testing to certain circumstances. Use the local approved pathway for real exposures.",
    ev: 'E-39'
  },
  {
    id: 'q494',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Cerebrospinal fluid from a patient admitted 6 hours ago confirms Neisseria meningitidis before Droplet Precautions were initiated. Four unvaccinated/unmasked staff interacted with the patient: (1) an anesthesia fellow who performed endotracheal intubation and open airway suctioning 25 cm from the mouth; (2) a nurse who checked an IV pump 1.5 m from the bed; (3) a porter who wheeled the stretcher while wearing a surgical mask; and (4) a clerk who handed forms at the doorway. Who requires antimicrobial meningococcal PEP?',
    opts: [
      'Only the anesthesia fellow who had unprotected close face-to-face exposure to respiratory secretions during endotracheal intubation and open suctioning',
      'All four staff members plus every patient admitted to the same emergency corridor during that 6-hour shift',
      'Both the IV-pump nurse and the doorway clerk because N. meningitidis spreads via long-range airborne droplet nuclei',
      'None of the staff unless nasopharyngeal throat swabs collected at 48 hours grow N. meningitidis'
    ],
    ans: 0,
    expl: 'Healthcare meningococcal chemoprophylaxis is NOT warranted for casual room entry or routine care without direct mucosal droplet exposure; it is indicated strictly for staff with unprotected intensive face-to-face airway contact (intubation, open suctioning, bronchoscopy, mouth-to-mouth resuscitation) prior to 24 hours of effective patient therapy.',
    ev: 'E-12'
  },
  {
    id: 'q495',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A respiratory therapist at 18 weeks\' gestation performed unmasked bag-valve-mask ventilation and open endotracheal suctioning on an emergency patient subsequently diagnosed with meningococcal bacteremia. Which meningococcal post-exposure prophylaxis regimen is safe and effective for this pregnant healthcare worker?',
    opts: [
      'Ciprofloxacin 500 mg PO single dose',
      'Rifampin 600 mg PO every 12 hours for 2 days (4 doses)',
      'Doxycycline 100 mg PO twice daily for 7 days',
      'Ceftriaxone 250 mg IM as a single dose'
    ],
    ans: 3,
    expl: 'Standard meningococcal PEP options are ciprofloxacin (single 500 mg PO dose), rifampin (600 mg PO q12h x 4 doses), or ceftriaxone (single 250 mg IM dose); in pregnancy, fluoroquinolones and rifampin are avoided, making single-dose IM ceftriaxone 250 mg the regimen of choice.',
    ev: 'E-39'
  },
  {
    id: 'q496',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A neonatal ICU nurse who received a Tdap booster 3 years ago spent 30 minutes unmasked feeding and suctioning a 5-week-old infant transferred from the ED before PCR confirmed Bordetella pertussis. How should Occupational Health manage this nurse?',
    opts: [
      'Take no action because a Tdap booster within the past 10 years provides 100% sterilizing mucosal immunity against pertussis',
      'Administer post-exposure macrolide prophylaxis (e.g., 5-day oral azithromycin, or TMP-SMX if macrolide-intolerant) because she cares for high-risk neonates, monitor daily for 21 days, and immediately furlough for testing and 5-day treatment if any cough develops',
      'Administer intramuscular pertussis immune globulin and exclude the asymptomatic nurse from work for 21 full days',
      'Order a chest radiograph at 8 weeks and allow the nurse to continue working even if a mild afebrile cough begins'
    ],
    ans: 1,
    expl: 'Acellular pertussis (Tdap) immunity wanes rapidly and does not reliably prevent asymptomatic nasopharyngeal carriage; CDC recommends macrolide PEP (azithromycin x 5d) for unprotected close-contact HCP who work around neonates or pregnant patients, plus 21-day symptom surveillance and immediate 5-day antibiotic furlough if cough onset occurs.',
    ev: 'E-12'
  },
  {
    id: 'q497',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 26-year-old triage nurse with zero prior MMR vaccinations and a negative baseline measles IgG shared an examination room without respiratory protection with a contagious measles patient yesterday (Day 1). Today (36 hours post-exposure) Occupational Health administers Dose 1 of live MMR vaccine. What work-restriction rule applies under CDC healthcare personnel guidelines?',
    opts: [
      'Exclude the nurse from all healthcare facilities from Day 5 after first exposure through Day 21 after last exposure, REGARDLESS of having received post-exposure MMR vaccine within 72 hours (or immune globulin)',
      'Allow uninterrupted bedside duty wearing a surgical mask because MMR administered within 72 hours guarantees 100% protection in healthcare settings',
      'Furlough the nurse immediately from Day 1 through Day 4 only, returning her to full duty on Day 5',
      'Reassign the nurse to the neonatal ICU from Day 5 to Day 21 provided daily oral temperatures remain <38.0°C'
    ],
    ans: 0,
    expl: 'While MMR within 72 hours (or IG within 6 days for pregnant/immunocompromised staff) reduces clinical measles risk, post-exposure prophylaxis is NOT 100% protective and subclinical/modified contagious measles can still devastate vulnerable hospital patients—so CDC mandates strict work furlough from Day 5 after first exposure through Day 21 after last exposure.',
    ev: 'E-12'
  },
  {
    id: 'q498',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During pre-employment onboarding at an acute-care hospital, which record satisfies CDC/ACIP criteria for presumptive immunity to measles (rubeola) in a newly hired healthcare worker born in 1989?',
    opts: [
      'A signed parental affidavit recalling a classic febrile maculopapular childhood rash at age 4',
      'An outpatient clinic note from 1995 diagnosing clinical measles without viral PCR or IgM/IgG serology',
      'Written documentation of 2 doses of live measles-containing vaccine (MMR) administered >=28 days apart on or after the first birthday, OR laboratory serologic evidence of measles IgG immunity / lab-confirmed disease',
      'Written documentation of a single MMR dose received at 9 months of age during a community campaign'
    ],
    ans: 2,
    expl: 'Clinical or verbal history of measles without laboratory confirmation is unacceptable for healthcare personnel; ACIP requires written proof of 2 valid live MMR doses (>=28 days apart, >=12 months of age) or positive laboratory measles IgG / lab-confirmed infection.',
    ev: 'E-39'
  },
  {
    id: 'q499',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A pregnant, varicella-IgG-negative oncology nurse had prolonged unprotected contact on Monday (Day 1) with a patient whose generalized vesicular rash was confirmed as disseminated varicella-zoster before Airborne + Contact Precautions started. Because live varicella vaccine is contraindicated in pregnancy, she receives VariZIG on Day 3. What mandatory work-furlough window applies?',
    opts: [
      'No work furlough is needed because VariZIG neutralizes viremia within 12 hours',
      'Exclude from work starting Day 8 after first exposure through Day 28 after last exposure (extended from Day 21 to Day 28 because passive VariZIG/IVIG prolongs the varicella incubation period)',
      'Exclude from work from Day 1 through Day 7, returning to the oncology ward on Day 8',
      'Exclude from work from Day 10 through Day 14 only unless vesicular skin lesions erupt'
    ],
    ans: 1,
    expl: 'Susceptible HCP exposed to varicella or disseminated zoster are normally furloughed from Day 8 after first exposure through Day 21 after last exposure; however, whenever VariZIG or IVIG is administered, passive antibody can extend incubation by 7 days, requiring mandatory furlough from Day 8 through Day 28!',
    ev: 'E-12'
  },
  {
    id: 'q500',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An immunocompetent orthopedic ward nurse presents to Occupational Health with a localized 4-cm cluster of unilateral T7 dermatomal herpes zoster (shingles) vesicles on her lateral trunk that can be completely covered by a sealed sterile dressing. Which work assignment aligns with CDC guidance?',
    opts: [
      'Permit unrestricted bedside assignments in the neonatal ICU and bone-marrow transplant unit as long as she wears a gown',
      'Furlough every immunocompetent healthcare worker with covered localized zoster for 28 days regardless of patient population',
      'Leave the thoracic vesicles uncovered to air-dry under scrubs while working normal surgical shifts',
      'Restrict her from caring for high-risk patients (neonates, pregnant patients, severely immunocompromised hosts) until all lesions have dried and crusted, while allowing care of non-high-risk patients ONLY if lesions remain completely covered and strict hand hygiene is followed'
    ],
    ans: 3,
    expl: 'Localized zoster in an immunocompetent HCW poses far lower risk than disseminated zoster or chickenpox when completely covered, so CDC permits assignment to standard patients with sealed dressings while strictly excluding care of high-risk susceptible/immunocompromised patients until all lesions crust (whereas disseminated zoster or zoster in immunocompromised HCP mandates complete work exclusion until crusted).',
    ev: 'E-12'
  },
  {
    id: 'q501',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During a winter ward outbreak of confirmed norovirus gastroenteritis, both a staff nurse and a hospital kitchen tray-assembly worker develop acute vomiting and watery diarrhea that resolve completely at 08:00 on Wednesday without antimotility drugs. What is the earliest time they may return to patient-care or food-handling duty?',
    opts: [
      'Immediately at 14:00 Wednesday once nausea subsides and oral rehydration is tolerated',
      'Not earlier than 08:00 on Friday—at least 48 hours after complete resolution of vomiting and diarrhea—accompanied by rigorous soap-and-water handwashing upon return',
      'After 24 hours symptom-free provided they double-sanitize gloved hands with 70% ethanol handrub',
      'Only after three consecutive stool RT-PCR tests turn negative over 3 weeks'
    ],
    ans: 1,
    expl: 'CDC and WHO norovirus guidelines require excluding ill healthcare and food-service personnel during acute illness and for >=48 hours after symptoms completely resolve (without waiting weeks for PCR negativity, since low-level asymptomatic RNA shedding persists while peak infectious risk drops sharply after 48h paired with soap-and-water hand hygiene).',
    ev: 'E-12'
  },
  {
    id: 'q502',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Root-cause analysis of a nosocomial influenza A cluster across a geriatric rehabilitation unit reveals that three symptomatic healthcare aides worked febrile shifts because hospital HR deducts quarterly attendance bonuses for any unscheduled sick call. Why does CDC Core Practices classify non-punitive sick leave as an essential IPC control?',
    opts: [
      'Punitive attendance policies selectively eliminate bacterial MDROs while encouraging viral herd immunity',
      'Sick-leave policies are purely labor-relations benefits with no measurable impact on nosocomial attack rates',
      'Presenteeism affects only non-clinical office clerks because bedside clinicians wear gloves during patient contact',
      'Punitive sick-leave penalties drive infectious presenteeism—forcing febrile or coughing staff to work around vulnerable patients—making non-punitive sick leave and clear symptom-exclusion rules foundational administrative IPC controls'
    ],
    ans: 3,
    expl: 'CDC Core Infection Prevention and Control Practices explicitly identify non-punitive, flexible sick-leave policies as an organizational administrative requirement because financial or disciplinary penalties compel contagious staff to report to work and seed healthcare outbreaks.',
    ev: 'E-39'
  },
  {
    id: 'q503',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under updated 2019 CDC/NTCA recommendations for Tuberculosis Screening, Testing, and Treatment of Healthcare Personnel in low-TB-transmission facilities, what replaced mandatory routine annual TST/IGRA testing for all clinical staff?',
    opts: [
      'Baseline individual TB risk assessment, symptom evaluation, and IGRA (or two-step TST) upon hire, followed by annual TB education and post-exposure testing—without routine serial annual TST/IGRA testing unless ongoing transmission or specific occupational risk exists',
      'Routine annual posteroanterior chest radiographs for every employee instead of blood or skin tests',
      'Complete elimination of pre-employment baseline TB testing, testing staff only when hemoptysis develops',
      'Quarterly sputum Xpert MTB/RIF testing of all emergency and intensive-care nurses'
    ],
    ans: 0,
    expl: 'Because routine annual TST/IGRA testing in low-incidence US/high-income settings yielded high false-positive rates and wasted resources, CDC/NTCA 2019 retained universal baseline onboarding testing (risk assessment + symptom screen + IGRA/TST), replaced routine serial testing with annual TB symptom/risk education + targeted post-exposure testing, and prioritized treating existing LTBI.',
    ev: 'E-72'
  },
  {
    id: 'q504',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly hired surgical fellow received intradermal Mycobacterium bovis BCG vaccination in infancy and presents for baseline pre-employment TB screening. Why do CDC and WHO guidelines prefer a blood Interferon-Gamma Release Assay (IGRA) over a tuberculin skin test (TST) in this clinician?',
    opts: [
      'IGRAs distinguish active cavitary pulmonary tuberculosis from latent TB infection without requiring a chest radiograph',
      'TSTs cause anaphylactic skin necrosis in 40% of adults previously immunized with infant BCG',
      'IGRAs measure T-cell interferon-gamma release to M. tuberculosis-specific antigens (ESAT-6 and CFP-10) absent from all BCG vaccine strains and most environmental mycobacteria, avoiding BCG false-positives in a single blood draw',
      'IGRAs confer passive humoral immunity that boosts waning childhood BCG protection for 5 years'
    ],
    ans: 2,
    expl: 'Purified protein derivative (PPD) used in TST contains shared mycobacterial antigens present in BCG, causing false-positive induration; IGRAs (QuantiFERON-TB Gold Plus, T-SPOT.TB) target RD1-region antigens ESAT-6 and CFP-10 deleted from all M. bovis BCG strains and require no 48–72h return reading visit.',
    ev: 'E-72'
  },
  {
    id: 'q505',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A rural hospital uses tuberculin skin testing (TST) for onboarding. A newly hired nurse with no TST in the past 5 years has an initial baseline TST read at 48 hours as 3 mm induration (negative). Why does Occupational Health schedule a second-step TST 1 to 3 weeks later?',
    opts: [
      'A single 0.1-mL PPD injection sensitizes naive T-cells to cause false-positive conversions in 50% of unexposed adults',
      'The first TST takes 21 days to migrate from forearm lymphatics to the dermis',
      'Two consecutive PPD injections act as an attenuated vaccine against multidrug-resistant M. tuberculosis',
      'Wanings of remote prior mycobacterial or BCG sensitization can be immunologically recalled ("boosted") by the first PPD test; catching a boosted positive reaction at baseline prevents misinterpreting a future post-exposure TST as a newly acquired occupational conversion'
    ],
    ans: 3,
    expl: 'Two-step baseline TST detects the immunologic booster phenomenon (waned remote LTBI or BCG reactivity stimulated by Step 1 PPD and appearing positive on Step 2 at 1–3 weeks) so true baseline positives are not miscounted later as healthcare-associated TB transmission.',
    ev: 'E-72'
  },
  {
    id: 'q506',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Nine emergency department staff with documented negative baseline IGRAs cared for an unmasked patient with unrecognized cavitary AFB-smear-positive pulmonary TB over an 8-hour boarding period. Immediate post-exposure symptom screens and IGRAs drawn 3 days later are negative in all nine staff. What follow-up protocol is mandatory?',
    opts: [
      'Close the exposure investigation immediately because modern IGRAs turn positive within 48 hours of M. tuberculosis inhalation',
      'Repeat IGRA (or TST) testing 8–10 weeks after the last unprotected exposure ended to cover the cellular-immunity window period, while instructing staff to report immediately earlier if cough, fever, night sweats, or weight loss develop',
      'Place all nine asymptomatic staff on Airborne Precautions and four-drug RIPE therapy for 8 weeks',
      'Wait 12 months until next annual performance review before repeating TB testing'
    ],
    ans: 1,
    expl: 'Cell-mediated T-lymphocyte sensitization to M. tuberculosis takes 2 to 8–10 weeks after inhalation to become detectable by IGRA or TST; a negative test immediately post-exposure only confirms baseline negativity and MUST be repeated at 8–10 weeks post-exposure.',
    ev: 'E-72'
  },
  {
    id: 'q507',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A newly hired ICU nurse has a positive baseline QuantiFERON-TB Gold Plus assay, denies cough, fever, hemoptysis, night sweats, or weight loss, and has a completely normal two-view chest radiograph. What is the correct work-clearance and clinical recommendation?',
    opts: [
      'Furlough the nurse until three induced morning sputum smears are negative for acid-fast bacilli and 2 weeks of RIPE therapy are completed',
      'Clear the nurse to work only if she wears a fit-tested N95 respirator continuously throughout every shift to protect patients',
      'Clear the asymptomatic nurse for immediate unrestricted clinical duty (latent TB infection is completely non-contagious) and strongly encourage short-course rifamycin-based LTBI preventive treatment (e.g., 3HP or 4R) to prevent future reactivation',
      'Repeat QuantiFERON testing monthly because LTBI clearance requires seroreversion to a negative IGRA'
    ],
    ans: 2,
    expl: 'Once active pulmonary/laryngeal TB is ruled out by negative symptom review and normal chest radiography, Latent TB Infection (LTBI) poses zero transmission risk during work; CDC/NTCA 2019 strongly encourages short-course rifamycin LTBI regimens (3 months weekly isoniazid-rifapentine [3HP] or 4 months daily rifampin [4R]) and advises never repeating IGRAs after a confirmed positive.',
    ev: 'E-72'
  },
  {
    id: 'q508',
    mod: 'm15',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A labor-and-delivery nurse develops acute febrile exudative pharyngitis with a positive rapid Group A Streptococcus (Streptococcus pyogenes) test—the day after an epidemiological alert for two postpartum Group A streptococcal endometritis cases on the unit. What occupational exclusion rule applies?',
    opts: [
      'Exclude the nurse immediately from patient care until she has completed at least 24 hours of effective antimicrobial therapy and acute symptoms have resolved, plus coordinate epidemiologic screening/clearance with IPC because of the postpartum cluster',
      'Allow the nurse to continue assisting vaginal deliveries immediately if she wears two surgical masks',
      'Restrict the nurse for 21 days regardless of penicillin or amoxicillin therapy',
      'Group A Streptococcus causes disease only in school-aged children and requires no healthcare work restriction'
    ],
    ans: 0,
    expl: 'Healthcare personnel with acute Group A streptococcal pharyngitis or draining skin lesions can seed devastating postpartum endometritis and necrotizing surgical-site outbreaks; CDC requires work exclusion until >=24 hours of effective antibiotic therapy and clinical improvement (with microbiologic clearance when epidemiologically linked to patient clusters).',
    ev: 'E-12'
  },
  // --- Module m16: Antimicrobial & Diagnostic Stewardship [q509-q540] ---
  {
    id: 'q509',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 350-bed hospital creates an Antibiotic Stewardship Policy binder and names an unpaid volunteer chair with zero protected clinical hours, no pharmacist allocation, and no EHR consumption reports. Under the CDC 7 Core Elements of Hospital Antibiotic Stewardship Programs (2019 update), which foundational element is missing first?',
    opts: [
      'Outpatient Retail Coupon Tracking, which CDC added as Core Element #1 in 2019',
      'Mandatory Pharmaceutical Industry Sponsorship, required to fund hospital antibiograms',
      'Hospital Leadership Commitment—providing dedicated protected clinician/pharmacist FTE time, financial budget, and IT/analytics support alongside Accountability, Pharmacy Expertise, Action, Tracking, Reporting, and Education',
      'Universal Preauthorization of Oral Amoxicillin, the sole requirement of CDC Core Elements'
    ],
    ans: 2,
    expl: 'The 7 CDC Hospital AMS Core Elements are (1) Hospital Leadership Commitment, (2) Accountability, (3) Pharmacy Expertise, (4) Action, (5) Tracking, (6) Reporting, and (7) Education; without formal executive commitment of dedicated FTE salary time and IT data infrastructure, downstream stewardship actions stagnate.',
    ev: 'E-55'
  },
  {
    id: 'q510',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'In the 2019 update to the CDC Core Elements of Hospital Antibiotic Stewardship Programs, Core Element #3 was renamed from "Drug Expertise" (2014) to "Pharmacy Expertise." What operational governance model do Core Elements #2 (Accountability) and #3 (Pharmacy Expertise) specifically endorse?',
    opts: [
      'Assigning sole stewardship authority to hospital supply-chain purchasing clerks without physician involvement',
      'Appointing formal physician and clinical-pharmacist co-leaders (ideally infectious-diseases trained) who jointly direct daily stewardship operations, formulary protocols, and executive outcome reporting',
      'Replacing clinical pharmacists with automated EHR pop-up alerts managed exclusively by external software vendors',
      'Rotating accountability weekly among first-year interns without a permanent pharmacist lead'
    ],
    ans: 1,
    expl: 'CDC upgraded "Drug Expertise" to "Pharmacy Expertise" in 2019 to highlight that effective hospital ASPs rely on empowered clinical pharmacists co-leading daily prospective audit, PK/PD dosing, IV-to-PO conversion, and tracking in partnership with an accountable physician champion.',
    ev: 'E-55'
  },
  {
    id: 'q511',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under the 2022 WHO AWaRe (Access, Watch, Reserve) Antibiotic Book classification, which set correctly matches all three antimicrobials to their WHO AWaRe group?',
    opts: [
      'Access: meropenem | Watch: colistin | Reserve: amoxicillin',
      'Access: ciprofloxacin | Watch: nitrofurantoin | Reserve: cefazolin',
      'Access: linezolid | Watch: amoxicillin-clavulanate | Reserve: azithromycin',
      'Access: amoxicillin (and cefazolin/nitrofurantoin) | Watch: ceftriaxone (and ciprofloxacin/meropenem/vancomycin) | Reserve: ceftazidime-avibactam (and colistin/linezolid)'
    ],
    ans: 3,
    expl: 'WHO AWaRe classifies narrow-spectrum first/second-line workhorses with low resistance selection (amoxicillin, cefazolin, nitrofurantoin, TMP-SMX, gentamicin, metronidazole) as Access; broader high-resistance/C. diff drivers (3rd-gen cephalosporins, fluoroquinolones, macrolides, carbapenems, vancomycin) as Watch; and last-resort MDR agents (colistin, linezolid, ceftazidime-avibactam, cefiderocol) as Reserve.',
    ev: 'E-54'
  },
  {
    id: 'q512',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'What minimum proportion of total human antibiotic consumption did WHO\'s 13th General Programme of Work (GPW13) set for Access-group antibiotics, and to what global 2030 target was that benchmark raised at the 2024 UN General Assembly (UNGA) High-Level Meeting on AMR?',
    opts: [
      'At least >=60% Access-group consumption under WHO GPW13, raised to >=70% of global human antibiotic use by 2030 in the 2024 UNGA Political Declaration on AMR',
      'At least >=20% Access-group consumption under GPW13, raised to >=35% by 2030',
      'At least >=50% Watch-group consumption under GPW13, raised to >=75% Reserve-group consumption by 2030',
      'Exactly 95% Access-group consumption in tertiary ICU settings and 10% in primary care'
    ],
    ans: 0,
    expl: 'WHO GPW13 established the foundational national target of >=60% Access-group share of total antibiotic consumption, and world leaders at the September 2024 UNGA High-Level Meeting on AMR elevated the global human health commitment so >=70% of antibiotics used globally belong to the WHO Access group by 2030.',
    ev: 'E-54'
  },
  {
    id: 'q513',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An outpatient and district-hospital network dispenses 12,000 Defined Daily Doses (DDDs) of systemic antibiotics in Quarter 1: 4,500 DDDs of amoxicillin, nitrofurantoin, and doxycycline; 6,900 DDDs of ceftriaxone, azithromycin, and ciprofloxacin; and 600 DDDs of linezolid. What is the network\'s WHO Access percentage, and how does it compare with WHO/UNGA benchmarks?',
    opts: [
      '57.5% Access—just shy of the 60% GPW13 target because linezolid belongs to the Access group',
      '37.5% Access (4,500 / 12,000)—substantially below both the >=60% WHO GPW13 minimum and >=70% UNGA 2030 global target, driven by 57.5% Watch-group prescribing',
      '82.5% Access—exceeding both WHO GPW13 and UNGA 2030 benchmarks',
      '95.0% Access—because only Reserve-group linezolid (5.0%) counts against the Access denominator'
    ],
    ans: 1,
    expl: 'Amoxicillin, nitrofurantoin, and doxycycline are Access agents (4,500 / 12,000 = 37.5%), whereas ceftriaxone, azithromycin, and ciprofloxacin are Watch agents (6,900 / 12,000 = 57.5%) and linezolid is Reserve (5.0%)—signaling urgent need to curb empiric Watch macrolide/fluoroquinolone/ceftriaxone overuse.',
    ev: 'E-54'
  },
  {
    id: 'q514',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A previously healthy 38-year-old adult presents to an urgent-care clinic with 5 days of cough productive of yellowish sputum following nasal congestion, T 37.1°C, HR 76/min, RR 16/min, SpO2 99%, and clear lung fields without consolidation (uncomplicated acute bronchitis). Under the 2022 WHO AWaRe Antibiotic Book, which antimicrobial plan is recommended?',
    opts: [
      'Prescribe a 5-day Watch-group course of oral azithromycin because yellow sputum proves bacterial superinfection',
      'Administer a single IM dose of ceftriaxone followed by 7 days of oral levofloxacin',
      'Prescribe 3 days of oral amoxicillin-clavulanate to prevent progression to lobar pneumonia',
      'Prescribe NO antibiotic ("No antibiotic care" in WHO AWaRe), explain that sputum color reflects airway neutrophils during viral bronchitis, and provide symptomatic relief plus clear red-flag return instructions'
    ],
    ans: 3,
    expl: 'The WHO AWaRe Antibiotic Book explicitly designates acute uncomplicated bronchitis, viral pharyngitis/URTIs, and mild non-bloody acute watery diarrhea in immunocompetent adults as "No antibiotic" syndromes where antibiotics confer zero meaningful clinical benefit while driving AMR and C. difficile.',
    ev: 'E-54'
  },
  {
    id: 'q515',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'CDC Core Element #4 (Action) highlights Preauthorization and Prospective Audit and Feedback (PAF) as the two highest-priority hospital stewardship interventions. How should a hospital balance these two strategies for septic shock versus last-resort Reserve agents?',
    opts: [
      'Allow immediate unrestricted first-dose access to facility sepsis-guideline empiric regimens so life-saving septic-shock therapy is never delayed, pair those Watch agents with 48–72h Prospective Audit and Feedback, and apply Preauthorization to protect Reserve agents (e.g., colistin, cefiderocol, ceftazidime-avibactam)',
      'Require formal telephone preauthorization before the very first empiric antibiotic dose can be hung for hypotensive septic shock at 02:00',
      'Eliminate pharmacist review after Dose 1 because preauthorization alone optimizes downstream de-escalation once cultures finalize',
      'Apply Prospective Audit and Feedback only on Day 14 of hospitalization after antibiotic courses are already complete'
    ],
    ans: 0,
    expl: 'Preauthorization prevents unnecessary initiation of last-resort Reserve drugs immediately, whereas Prospective Audit and Feedback ("handshake stewardship" at 48–72h) avoids dangerous delays in urgent sepsis Dose 1 and leverages finalized culture/clinical stability data to de-escalate and shorten duration.',
    ev: 'E-55'
  },
  {
    id: 'q516',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Six months after a hospital requires strict infectious-disease preauthorization exclusively for meropenem—without auditing any other beta-lactams—meropenem DOT drops 55%, but cefepime and piperacillin-tazobactam DOT surge 70% along with cefepime-resistant Pseudomonas isolates. What classic stewardship pitfall occurred, and what corrects it?',
    opts: [
      'Seasonal laboratory media drift; switching from DOT to raw vial purchases eliminates the trend',
      'Successful WHO AWaRe shifting; substituting Watch cefepime for Watch meropenem achieves the 70% Access goal',
      '"Squeezing the balloon" (compensatory substitution of equally broad unrestricted Watch agents); pairing targeted restriction with broad Prospective Audit and Feedback and syndrome-specific treatment guidelines prevents lateral shift',
      'Under-dosing of meropenem; doubling empiric meropenem doses for all ward patients restores susceptibility'
    ],
    ans: 2,
    expl: 'Restricting a single drug class in isolation ("squeezing the balloon") routinely pushes prescribers toward unrestricted broad-spectrum alternatives, shifting rather than reducing selective pressure unless supported by syndrome guidelines and prospective audit across Watch spectrum tiers.',
    ev: 'E-55'
  },
  {
    id: 'q517',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 58-year-old ICU patient admitted with septic shock from a drained forearm abscess was started empirically on IV vancomycin plus IV meropenem. At the 48-hour Antibiotic Time-Out, norepinephrine is off, T is 36.9°C, and 2 of 2 peripheral blood cultures plus pus grow methicillin-susceptible Staphylococcus aureus (MSSA; oxacillin MIC <=0.5 ug/mL) in a patient with no beta-lactam allergy. What is the optimal stewardship action?',
    opts: [
      'Discontinue meropenem and continue IV vancomycin to complete therapy because vancomycin covers both MRSA and MSSA equally well',
      'Continue both IV vancomycin and IV meropenem for 14 days because septic shock initially required vasopressors',
      'Switch immediately to oral doxycycline monotherapy on Day 2 to facilitate early hospital discharge',
      'Discontinue BOTH vancomycin and meropenem and de-escalate to targeted IV cefazolin (or an anti-staphylococcal penicillin such as oxacillin/nafcillin), which narrows spectrum AND lowers MSSA bacteremia mortality compared with continuing vancomycin'
    ],
    ans: 3,
    expl: 'Beta-lactams (cefazolin or nafcillin/oxacillin) exhibit faster bactericidal killing and significantly lower relapse and mortality rates in MSSA bacteremia than glycopeptides; continuing vancomycin once MSSA is confirmed is both inferior clinical care and unnecessary Watch glycopeptide exposure.',
    ev: 'E-55'
  },
  {
    id: 'q518',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An automated pharmacy stewardship rule flags all inpatient medication profiles containing concurrent IV piperacillin-tazobactam (or meropenem) PLUS IV metronidazole in patients without Clostridioides difficile infection or amebic liver abscess. Why is this combination a high-yield stewardship target?',
    opts: [
      'Piperacillin-tazobactam and carbapenems already possess >99% intrinsic bactericidal activity against Bacteroides fragilis and enteric anaerobes, making added metronidazole redundant double-anaerobic therapy that increases neurotoxicity/GI toxicity and gut microbiome disruption without added efficacy',
      'Metronidazole chemically precipitates beta-lactam rings inside central venous catheters within 10 minutes',
      'Concurrent metronidazole blocks renal tubular secretion of tazobactam and causes acute interstitial nephritis in 50% of patients',
      'Anaerobic bacteria cannot survive inside perforated intra-abdominal abscesses once surgical drainage occurs'
    ],
    ans: 0,
    expl: 'Eliminating redundant double-anaerobic coverage (e.g., adding metronidazole to piperacillin-tazobactam, carbapenems, or ampicillin-sulbactam outside fulminant C. difficile ileus or specific parasitic infections) is a classic, zero-cost CDC pharmacy stewardship intervention.',
    ev: 'E-55'
  },
  {
    id: 'q519',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 49-year-old medical-ward patient on Day 3 of IV therapy for complicated pyelonephritis is afebrile for 36 hours, hemodynamically normal, tolerating regular meals with normal GI absorption, and has an isolate susceptible only to agents on the hospital IV-to-PO protocol. Which group lists antimicrobials with ~90%–100% oral bioavailability suitable for systemic IV-to-PO conversion—and correctly excludes oral vancomycin?',
    opts: [
      'Oral vancomycin, oral gentamicin, oral colistin, and oral meropenem',
      'Oral ceftriaxone, oral piperacillin-tazobactam, oral daptomycin, and oral cefepime',
      'Oral levofloxacin/ciprofloxacin, linezolid, metronidazole, fluconazole, trimethoprim-sulfamethoxazole, and doxycycline (whereas oral vancomycin has ~0% systemic absorption and treats ONLY intraluminal C. difficile)',
      'Oral amikacin, oral polymyxin B, oral vancomycin, and oral caspofungin'
    ],
    ans: 2,
    expl: 'Fluoroquinolones, linezolid, metronidazole, fluconazole, TMP-SMX, and doxycycline achieve systemic serum exposures orally comparable to IV dosing—cutting PIV/CVC line days, phlebitis, nursing workload, and CLABSI risk—whereas oral vancomycin is non-absorbed and never treats systemic infection.',
    ev: 'E-55'
  },
  {
    id: 'q520',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A stroke patient receiving continuous calcium-, magnesium-, and iron-fortified nasogastric tube feeding is switched from IV ciprofloxacin 400 mg q12h to crushed/suspension enteral ciprofloxacin 500 mg q12h for Pseudomonas urinary tract infection without pausing tube feeds. Forty-eight hours later, fever recurs. What pharmacokinetic error caused treatment failure?',
    opts: [
      'Gastric hydrochloric acid hydrolyzes fluoroquinolones unless co-administered with aluminum-magnesium antacids',
      'Divalent and trivalent cations (Ca2+, Mg2+, Fe2+, Al3+, Zn2+) in enteral feeds, supplements, and antacids chelate oral fluoroquinolones and tetracyclines in the gut lumen, slashing systemic bioavailability by >50%–70% unless feeds/cations are held cleanly around each dose',
      'Ciprofloxacin requires pancreatic lipase from high-fat bolus meals to cross intestinal enterocytes',
      'Oral ciprofloxacin achieves high concentrations in lung tissue but is never excreted into human urine'
    ],
    ans: 1,
    expl: 'Pharmacy IV-to-PO protocols must enforce strict spacing (holding enteral tube feeds 1–2 hours before and 2 hours after fluoroquinolone dosing and separating Ca/Mg/Fe/Al/sucralfate products) to prevent insoluble chelation complexes and subtherapeutic serum exposures that breed resistance.',
    ev: 'E-55'
  },
  {
    id: 'q521',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An inpatient receives IV ceftriaxone 2 g once daily on Hospital Days 1 through 5 (5 days) concurrently with IV metronidazole 500 mg every 8 hours on Hospital Days 1 through 4 (4 days), then receives oral amoxicillin-clavulanate 875 mg every 12 hours alone on Days 6 and 7 (2 days), and no antibiotics on Day 8. What are this patient\'s total Days of Therapy (DOT) and Length of Therapy (LOT)?',
    opts: [
      'Total DOT = 11 (5 ceftriaxone + 4 metronidazole + 2 amoxicillin-clavulanate) and LOT = 7 calendar days',
      'Total DOT = 21 (counting every individual q8h and q12h infusion bag separately) and LOT = 11 days',
      'Total DOT = 7 and LOT = 7, because concurrent combination antibiotics merge into 1 DOT per calendar day',
      'Total DOT = 15 (multiplying ceftriaxone 2 g by 2 DDDs/day) and LOT = 8 days'
    ],
    ans: 0,
    expl: 'Under CDC/NHSN Antimicrobial Use definitions, receiving >=1 dose of a specific antimicrobial on a given calendar day equals 1 DOT for that agent regardless of dose size or dosing frequency (5 + 4 + 2 = 11 DOT), while Length of Therapy (LOT = 7 days) counts calendar days on any systemic antibiotic regardless of combination count.',
    ev: 'E-55'
  },
  {
    id: 'q522',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'During November, a 24-bed surgical ICU logs 600 days present. Electronic barcode medication administration (BCMA) records 210 DOT of piperacillin-tazobactam, 90 DOT of meropenem, and 150 DOT of IV vancomycin. What is the unit\'s combined antimicrobial use rate across these three Watch agents in DOT per 1,000 days present?',
    opts: [
      '450 DOT per 1,000 days present',
      '270 DOT per 1,000 days present',
      '1,333 DOT per 1,000 days present',
      '750 DOT per 1,000 days present ([210 + 90 + 150] / 600 * 1,000)'
    ],
    ans: 3,
    expl: 'Summing agent-specific DOT (210 + 90 + 150 = 450 DOT) and standardizing by 600 days present yields (450 / 600) * 1,000 = 750 DOT per 1,000 days present (350 pip-tazo + 150 meropenem + 250 vancomycin DOT/1,000 days present).',
    ev: 'E-55'
  },
  {
    id: 'q523',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does CDC Core Element #5 (Tracking) prefer Days of Therapy (DOT per 1,000 days present) over WHO Defined Daily Dose (DDD per 1,000 patient-days) when benchmarking inpatient antibiotic use in pediatric units and nephrology/hemodialysis wards?',
    opts: [
      'DDD cannot be calculated for oral tablets and applies only to continuous intravenous infusions',
      'DDD divides total grams dispensed by a fixed adult normal-renal daily maintenance mass, which artificially underestimates antibiotic exposure days in children (weight-based mg/kg dosing) and renal-impairment patients (renally reduced mg/day dosing), whereas DOT accurately counts every exposure day regardless of dose weight',
      'DOT automatically adjusts for local ESBL prevalence without needing microbiology data',
      'DDD counts topical bacitracin ointments and chlorhexidine mouthwashes alongside IV carbapenems'
    ],
    ans: 1,
    expl: 'Because WHO DDD assumes a fixed adult daily gram dose (e.g., meropenem 3 g/day), a hemodialysis patient receiving renally adjusted meropenem 500 mg q24h for 6 days registers only 1.0 DDD despite 6 full days of gut microbiome selection—whereas DOT registers all 6 days accurately.',
    ev: 'E-55'
  },
  {
    id: 'q524',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A medical ICU\'s quarterly NHSN Standardized Antimicrobial Administration Ratio (SAAR) for Anti-MRSA Agents is 1.38 (Observed = 276 DOT; Predicted = 200 DOT; p < 0.001). How should the hospital Antimicrobial Stewardship Program interpret and act on a SAAR of 1.38?',
    opts: [
      'Exactly 38% of patients in the medical ICU colonized with MRSA developed vancomycin-intermediate S. aureus',
      'The ICU used 38% LESS anti-MRSA therapy than predicted, confirming optimal de-escalation',
      'The ICU administered 38% MORE anti-MRSA days of therapy than statistically predicted for a peer ICU of matching facility/unit characteristics—serving as a risk-adjusted signal to audit empiric vancomycin duration, nasal MRSA PCR de-escalation, and 48h time-outs',
      'Hospital reimbursement is automatically penalized unless all vancomycin orders in the ICU are banned immediately'
    ],
    ans: 2,
    expl: 'Like NHSN\'s HAI Standardized Infection Ratio (SIR), SAAR divides Observed DOT by risk-adjusted Predicted DOT (1.0 = as predicted); SAAR >1.0 does not prove individual doses were inappropriate, but pinpoints high-use units/classes where targeted audit (e.g., MRSA nares PCR negative-predictive stopping rules) yields maximum stewardship impact.',
    ev: 'E-55'
  },
  {
    id: 'q525',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 64-year-old inpatient admitted with moderate community-acquired pneumonia (negative blood cultures, no empyema or lung abscess, no S. aureus or Pseudomonas) becomes afebrile on Day 2 with normal heart rate, respiratory rate, blood pressure, and SpO2 95% on room air by Day 3. Under evidence-based CDC hospital stewardship duration guidance, what total antibiotic duration is recommended?',
    opts: [
      '14 full days to prevent rebound beta-lactam resistance in nasopharyngeal flora',
      '5 days total therapy once clinical stability criteria are met for 48–72 hours, achieving cure rates equivalent to 10–14 days while significantly reducing C. difficile and MDRO selection',
      '21 days whenever chest radiograph infiltrates have not yet completely cleared on Day 5',
      'Discontinue antibiotics immediately at 24 hours as soon as the first fever spike breaks'
    ],
    ans: 1,
    expl: 'Randomized clinical trials confirm that 5 days of effective therapy cures uncomplicated community-acquired pneumonia in clinically stable patients just as effectively as legacy 10–14 day courses (note: radiographic consolidation normally lags clinical cure by weeks), while each excess antibiotic day raises C. diff and resistance risk by ~4%–9%.',
    ev: 'E-55'
  },
  {
    id: 'q526',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An AMS pharmacist and microbiology director are compiling the hospital\'s annual cumulative inpatient antibiogram to update empiric sepsis guidelines. Which methodology prevents statistical distortion of reported percent-susceptible rates?',
    opts: [
      'Include every daily repeat blood and sputum isolate from long-stay ICU patients plus all active rectal CRE and nasal MRSA admission screening swabs',
      'Report percent susceptibility without warning notes even when only 6 isolates of a species were recovered all year',
      'Include ONLY the first diagnostic clinical isolate per patient per organism species during the analysis period, exclude surveillance screening swabs, and require >=30 isolates per species for reliable standard susceptibility percentages',
      'Pool outpatient primary-care urine isolates with burn-ICU ventilator isolates into a single unstratified row'
    ],
    ans: 2,
    expl: 'Standard CLSI M39 / CDC antibiogram rules include only the first clinical isolate per patient per species (preventing chronically hospitalized MDR patients tested 15 times from skewing unit resistance upward), exclude colonization screening swabs, and require >=30 isolates for statistically stable percentages.',
    ev: 'E-55'
  },
  {
    id: 'q527',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Orthopedic surgeons at a community hospital routinely continue IV cefazolin for 72 hours postoperatively "until surgical suction drains are pulled" after clean primary total knee arthroplasty. Under 2023 SHEA/IDSA/APIC SSI Compendium and CDC AMS standards, what surgical prophylaxis rule applies?',
    opts: [
      'Extend postoperative cefazolin to 5 days and add oral rifampin whenever a closed-suction surgical drain remains in situ',
      'Switch postoperative drain coverage from Access-group cefazolin to Watch-group IV vancomycin for 48 hours',
      'Withhold pre-incision cefazolin altogether and administer the first antibiotic dose in the recovery room',
      'Administer weight-based IV cefazolin within 60 minutes prior to surgical incision (redosing intraoperatively if duration exceeds 4 hours or blood loss >1,500 mL) and DISCONTINUE prophylactic antibiotics at skin closure—even when surgical drains remain in place'
    ],
    ans: 3,
    expl: 'Continuing surgical prophylaxis after skin incision closure—including while surgical drains remain in place—provides zero reduction in surgical-site infection while measurably increasing acute kidney injury, C. difficile infection, and antimicrobial resistance.',
    ev: 'E-62'
  },
  {
    id: 'q528',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does CDC Core Element #4 (Action) endorse structured beta-lactam allergy assessment and de-labeling for the ~10% of hospitalized patients carrying an unverified EHR "penicillin allergy" flag?',
    opts: [
      'Over 90% of patients labeled "penicillin-allergic" lack true IgE-mediated allergy (often reflecting childhood GI upset or remote benign rashes) and safely tolerate cefazolin or graded amoxicillin challenge—sparing inferior Watch/Reserve vancomycin, fluoroquinolone, and aztreonam substitutions that raise SSI, C. diff, MRSA, and VRE rates',
      'Cefazolin shares an identical R1 side chain with penicillin G and causes anaphylaxis in 45% of patients with childhood nausea',
      'Penicillin skin testing is permitted only in outpatient allergy clinics 6 months after hospital discharge',
      'Patients with true anaphylaxis to amoxicillin should receive full-dose IV piperacillin-tazobactam without testing'
    ],
    ans: 0,
    expl: 'Unverified penicillin allergy labels drive massive unnecessary broad-spectrum non-beta-lactam prescribing and carry ~50% higher surgical-site infection risk (when vancomycin/clindamycin replaces cefazolin, which lacks cross-reactive R1 side chains with penicillins) plus higher C. difficile and VRE incidence.',
    ev: 'E-55'
  },
  {
    id: 'q529',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Emergency department blood culture contamination reaches 5.6% (predominantly single-bottle coagulase-negative Staphylococcus), triggering dozens of unnecessary empiric IV vancomycin courses. Which diagnostic-stewardship collection bundle drives contamination below the <3% benchmark (and toward the <=1.0% best-practice target)?',
    opts: [
      'Draw one 5-mL pediatric bottle through newly inserted peripheral IV catheters without delaying triage throughput',
      'Scrub skin with aqueous povidone-iodine for 3 seconds, palpate the vein again with non-sterile gloves, and inject 2 mL blood per bottle',
      'Collect 2 separate peripheral venipuncture sets (8–10 mL blood per adult bottle; 40 mL total across 4 bottles) BEFORE antibiotics after 2% alcoholic CHG skin prep with full drying, 70% alcohol bottle-septum disinfection, no vein repalpation, and optional initial-specimen diversion devices',
      'Hold all blood cultures in febrile septic shock until 24 hours after empiric meropenem and vancomycin have sterilized skin flora'
    ],
    ans: 2,
    expl: 'Drawing blood cultures through PIV hubs at insertion, skipping alcoholic CHG dry time, failing to disinfect bottle septa with 70% alcohol, and repalpating veins drive skin-plug contamination above 3%; two dedicated peripheral venipunctures (40 mL total adult blood volume) plus initial-diversion devices slash false-positives while maximizing pathogen yield.',
    ev: 'E-55'
  },
  {
    id: 'q530',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why do both the 2022 CLABSI Compendium and hospital diagnostic stewardship guidelines discourage ordering solitary ("single-set") adult blood cultures or routinely drawing surveillance blood cultures from central venous catheters without clinical sepsis?',
    opts: [
      'Modern automated blood-culture incubators cannot detect Gram-negative rods unless exactly 4 bottles are loaded simultaneously',
      'Single-set blood cultures miss ~25%–35% of true adult bloodstream infections due to insufficient blood volume AND make it impossible to distinguish single-bottle coagulase-negative Staphylococcus skin/hub colonization from true bacteremia—fueling false CLABSI counts and unnecessary vancomycin',
      'Drawing blood from peripheral veins causes higher coagulase-negative Staphylococcus contamination than drawing from colonized CVC hubs',
      'Aerobic and anaerobic blood culture bottles neutralize each other unless separated by 6 hours'
    ],
    ans: 1,
    expl: 'Total cultured blood volume (two 20-mL sets = 40 mL) is the primary determinant of adult bacteremia sensitivity, while paired sets provide essential clinical specificity when commensal skin organisms grow in only 1 of 4 bottles versus multiple independent venipunctures.',
    ev: 'E-61'
  },
  {
    id: 'q531',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 79-year-old woman on Stroke Unit Day 7 with an indwelling Foley catheter for acute urinary retention is afebrile (36.8°C), hemodynamically stable, alert at baseline, and without suprapubic or flank tenderness, when an aide notes cloudy, foul-smelling urine in the drainage tubing and requests a urinalysis and urine culture. Under the 2023 SHEA/IDSA/APIC CAUTI Compendium, what is the correct action?',
    opts: [
      'Do NOT order urinalysis, urine culture, or antibiotics; cloudy/malodorous urine and asymptomatic pyuria in catheterized patients reflect benign biofilm colonization—instead assess daily whether the Foley catheter can be removed immediately',
      'Send a urine culture from the Foley drainage bag and start empiric oral ciprofloxacin for 7 days',
      'Order a reflex urinalysis and treat with IV ceftriaxone if leukocyte esterase is positive or >10 WBC/hpf are present',
      'Instill povidone-iodine into the urinary bladder via three-way irrigation to clear the urine odor'
    ],
    ans: 0,
    expl: 'Bacteriuria develops at 3%–8% per catheter-day (~100% by 30 days) alongside universal asymptomatic pyuria; culturing cloudy or foul-smelling urine in asymptomatic catheterized patients mislabels harmless asymptomatic bacteriuria (ASB) as CAUTI and is one of the largest drivers of inappropriate hospital antibiotic use.',
    ev: 'E-61'
  },
  {
    id: 'q532',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Four asymptomatic adults have >=10^5 CFU/mL Escherichia coli on a clean-catch urine culture obtained during outpatient visits, with zero dysuria, urgency, fever, or flank pain. Under IDSA and diagnostic stewardship guidelines, ONLY which patient requires screening and targeted antibiotic treatment for asymptomatic bacteriuria (ASB)?',
    opts: [
      'An 82-year-old woman with type 2 diabetes living in a skilled nursing facility',
      'A 44-year-old man with T6 paraplegia managing neurogenic bladder via clean intermittent catheterization',
      'A 68-year-old woman undergoing preoperative clearance 1 week before elective total hip arthroplasty',
      'A pregnant patient at her first-trimester prenatal screen (or a patient scheduled for an endoscopic urologic procedure with expected mucosal bleeding such as transurethral resection of the prostate [TURP])'
    ],
    ans: 3,
    expl: 'Screening and treating asymptomatic bacteriuria harms diabetic, elderly, spinal-cord/catheterized, and non-urologic orthopedic patients (driving MDR superinfection and C. diff without reducing UTIs or prosthetic joint infections), and is indicated essentially ONLY in pregnancy (preventing pyelonephritis/preterm birth) and mucosal-trauma urologic procedures.',
    ev: 'E-61'
  },
  {
    id: 'q533',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A patient with a chronic neurogenic bladder whose indwelling urethral catheter has been in place for 22 days develops high fever (39.1°C), rigors, and right costovertebral angle tenderness with no alternative infection source (suspected true urosepsis/CAUTI). How should the urine culture specimen be collected BEFORE starting empiric antibiotics?',
    opts: [
      'Remove the 22-day biofilm-colonized catheter, insert a fresh sterile catheter (if indwelling drainage remains strictly necessary), and aspirate urine aseptically from the new catheter\'s disinfected needleless sampling port—never from the drainage bag',
      'Drain 20 mL of urine directly from the bottom spigot of the existing 22-day collection bag into a sterile cup',
      'Disconnect the closed catheter-tubing junction over a kidney basin and catch free-flowing urine from the old catheter lumen',
      'Clip off the silicone catheter tip with non-sterile scissors and submit the tip for broth culture'
    ],
    ans: 0,
    expl: 'Catheters indwelling >14 days harbor polymicrobial intraluminal biofilms that do not accurately reflect bladder/renal parenchymal pathogens; replacing the old catheter prior to aseptic sampling-port aspiration improves microbiologic accuracy AND accelerates clinical defervescence (and Foley tips or drainage-bag urine must never be cultured).',
    ev: 'E-61'
  },
  {
    id: 'q534',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An orthopedic postoperative patient who received oral senna-docusate and polyethylene glycol twice yesterday for opioid constipation passes two loose stools today (T 36.7°C, WBC 6.8 x 10^9/L, soft non-tender abdomen). Under the 2023 SHEA/IDSA/APIC Clostridioides difficile Compendium, should a stool C. difficile test be ordered?',
    opts: [
      'Yes—order standalone tcdB NAAT immediately because every hospitalized patient passing loose stool requires C. diff exclusion',
      'Yes—send three consecutive daily stool specimens for C. diff PCR to maximize diagnostic sensitivity',
      'Order empiric oral vancomycin 125 mg four times daily first and send a formed stool 48 hours later',
      'No—hold laxatives and do NOT test; C. difficile diagnostic stewardship restricts testing strictly to patients with unexplained clinically significant diarrhea (>=3 unformed stools within 24 hours) WITHOUT laxative administration in the preceding 48 hours'
    ],
    ans: 3,
    expl: 'EHR hard-stops or nurse/pharmacist gatekeeping cancelling C. diff orders in patients with <3 unformed stools/24h or laxatives within 48h prevent misdiagnosing laxative diarrhea in asymptomatic C. diff carriers—slashing inappropriate oral vancomycin use and false hospital-onset CDI LabID events.',
    ev: 'E-62'
  },
  {
    id: 'q535',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Why does relying on a standalone Clostridioides difficile nucleic acid amplification test (tcdB NAAT/PCR) WITHOUT strict clinical pre-test diarrhea criteria—or routinely testing infants under 12 months of age—cause widespread overdiagnosis and antibiotic harm?',
    opts: [
      'NAAT cross-reacts with harmless dietary Lactobacillus species present in hospital yogurt',
      'Asymptomatic C. difficile colonization occurs in ~5%–15% of hospitalized adults and up to 40%–50% of infants <12 months (who lack mature functional toxin pathology/clinical CDI); standalone PCR detects the toxin gene DNA rather than active in-vivo free toxin, misclassifying harmless colonization as disease and driving VRE selection via unnecessary oral vancomycin',
      'Standalone PCR has <20% sensitivity and misses most toxigenic ribotype 027 strains',
      'Oral fidaxomicin eradicates asymptomatic C. difficile spore carriage permanently after a single dose'
    ],
    ans: 1,
    expl: 'Because tcdB PCR amplifies DNA from non-toxin-expressing dormant spores/colonization, testing formed/laxative stools or infants <12 months old (in whom routine C. diff testing is contraindicated) generates massive false-clinical positives, unnecessary Contact Isolation, VRE emergence, and distorted HAI surveillance.',
    ev: 'E-62'
  },
  {
    id: 'q536',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A hospital microbiology laboratory uses a multistep C. difficile diagnostic algorithm: Glutamate Dehydrogenase (GDH) antigen + Free Toxin A/B EIA, arbitrated by tcdB NAAT when discordant. A patient\'s unformed stool returns GDH positive / Free Toxin A/B EIA negative / reflex tcdB NAAT positive. How does this multistep report aid clinical stewardship?',
    opts: [
      'It proves the isolate is a non-toxigenic C. difficile strain lacking the Pathogenicity Locus entirely',
      'It mandates immediate surgical total colectomy regardless of WBC count or abdominal exam',
      'It indicates a toxigenic C. difficile strain is present (GDH+/NAAT+) WITHOUT detectable fecal free toxin by EIA—prompting careful clinical evaluation to distinguish asymptomatic carriage with an alternate cause of diarrhea from early/mild true CDI before reflexively prescribing treatment',
      'It confirms laboratory specimen cross-contamination and requires three repeat stool samples within 24 hours'
    ],
    ans: 2,
    expl: 'Multistep GDH + Toxin EIA (arbitrated by NAAT) separates patients with high active fecal toxin levels (Toxin EIA+, strongly linked to true colitis and complications) from GDH+/Toxin-/NAAT+ patients, who frequently represent low-burden toxigenic colonization requiring thoughtful clinical judgment.',
    ev: 'E-62'
  },
  {
    id: 'q537',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'A 72-year-old patient completes 10 days of oral fidaxomicin for severe Clostridioides difficile infection; diarrhea completely resolved 4 days ago (passing 1 normal formed stool daily). A skilled nursing facility requests a negative "test-of-cure" stool C. diff PCR before accepting discharge transfer. What is the correct IPC and diagnostic stewardship response?',
    opts: [
      'Submit the patient\'s formed stool for tcdB PCR and prescribe 14 days of oral vancomycin if PCR remains positive',
      'Administer a saline enema to liquefy the stool so the microbiology lab\'s automated pipette accepts the specimen',
      'Keep the patient in an acute hospital bed on IV metronidazole until weekly stool PCRs turn negative',
      'Refuse "test-of-cure" testing (microbiology labs must reject formed stools and block repeat tests within 7 days of a positive), educating the receiving facility that >50% of clinically cured patients shed C. diff DNA/spores for weeks and asymptomatic post-treatment positivity must NEVER be retreated'
    ],
    ans: 3,
    expl: 'Both CDC and 2023 SHEA/IDSA Compendium guidelines strictly prohibit C. difficile "test of cure" after clinical resolution (and routine repeat testing within 7 days of an episode), because persistent asymptomatic spore/DNA shedding is expected after cure and retreating asymptomatic carriers actually disrupts microbiome recovery and precipitates relapse.',
    ev: 'E-62'
  },
  {
    id: 'q538',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC\'s Core Elements of Hospital Antibiotic Stewardship Programs, frontline bedside nurses are recognized as vital daily stewardship partners. Which set of daily clinical actions exemplifies nursing-driven antimicrobial and diagnostic stewardship?',
    opts: [
      'Clarifying true beta-lactam reaction details on admission, drawing 2 clean peripheral blood culture sets BEFORE hanging first-dose sepsis antibiotics, questioning reflex urine/C. diff orders when patients lack symptoms or took laxatives, and flagging oral diet tolerance on rounds for IV-to-PO switch',
      'Independently discontinuing vasopressors and Reserve carbapenems at midnight without notifying the medical team',
      'Sending routine weekly surveillance cultures from every Foley drainage bag and wound surface on Friday mornings',
      'Holding scheduled piperacillin-tazobactam infusions whenever a patient is transported to radiology'
    ],
    ans: 0,
    expl: 'Nurses sit at the exact operational hub of diagnostic pre-analytics (preventing contaminated blood cultures, asymptomatic urine cultures, and laxative C. diff tests), allergy verification, timely sepsis antibiotic hang-time, and daily bedside clinical-stability recognition for IV-to-PO transition and catheter removal.',
    ev: 'E-55'
  },
  {
    id: 'q539',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'An antimicrobial stewardship lead uses an offline audit tracker to export quarterly stewardship metrics (unit DOT per 1,000 days present, WHO Access %, 48h time-out adherence, and laxative C. diff cancellation counts) for a multi-hospital collaborative quality review. Under zero-PHI privacy governance, what data rule is mandatory?',
    opts: [
      'Include patient full names and medical record numbers in free-text note fields so external reviewers can audit charts remotely',
      'Embed prescribing physicians\' home phone numbers and employee HR disciplinary codes inside exported CSV rows',
      'Enforce strict zero-PHI data minimization—recording ONLY aggregated or anonymized unit, syndrome, and drug-group metrics with zero patient names, MRNs, birth/admission dates, or staff personal identifiers',
      'Upload raw unredacted pharmacy dispensing databases to public cloud spreadsheets for open peer benchmarking'
    ],
    ans: 2,
    expl: 'Zero-PHI governance aligned with HIPAA Safe Harbor data-minimization principles ensures portable IPC and AMS audit files never contain personal patient identifiers, MRNs, dates of birth, or HR staff records—protecting privacy even if local JSON/CSV files are shared across quality teams.',
    ev: 'E-40'
  },
  {
    id: 'q540',
    mod: 'm16',
    tracks: ['all', 'clinical', 'ipc_lead'],
    bank: 'extended',
    q: 'Under CDC Core Elements #6 (Reporting) and #7 (Education), an ASP finds that emailing an annual 40-page generic antibiotic slide deck to staff achieved 0% change in prolonged 10-day pneumonia prescribing. Which combined Reporting + Education redesign has strong evidence for changing prescriber behavior?',
    opts: [
      'Stop sharing unit antimicrobial data with clinicians so prescribers do not feel scrutinized during ward rounds',
      'Pair regular, concise unit-/service-specific feedback reports (e.g., 5-day CAP duration adherence, Access/Watch share, SAAR trends) with interactive case-based "handshake" coaching and peer comparison during clinical rounds',
      'Post individual interns\' names on cafeteria bulletin boards whenever a Watch-group cephalosporin is ordered',
      'Replace clinical feedback entirely with a mandatory 5-question multiple-choice onboarding quiz once every 3 years'
    ],
    ans: 1,
    expl: 'Passive didactic flyers or infrequent slide decks rarely alter clinical habits; CDC Core Elements emphasize pairing actionable, local unit/service metric reporting (guideline adherence, DOT/SAAR, antibiogram trends) with interactive case-based academic detailing ("handshake stewardship") integrated into real patient rounds.',
    ev: 'E-55'
  }
);
