// Forbidden-content terms for English (L1-L14).
// Safety net only: this lint is not a substitute for native or expert review.
// Patterns are matched against lowercased text (Unicode-aware word boundaries).
export default {
  locale: 'en',
  insulin: /\binsulins?\b|\binsulin's\b/,
  terms: {
    // L1: dose / dosage / insulin units / injection instructions
    L1: [
      /\bdos(?:e|es|age|ages)\b/,
      /\bunits?\b/,
      /\binject(?:ion|ions|ed|ing|s)?\b/,
      /\bsyringe(?:s)?\b/,
      /\binsulin (?:dose|shot|amount|units?)\b/
    ],
    // L2: glucose numbers and units
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bglucose (?:number|numbers|reading|readings|level|levels|meter|monitor)\b/,
      /\bglucose\b/
    ],
    // L3: good or bad food
    L3: [
      /\b(?:good|bad) foods?\b/,
      /\b(?:junk|unhealthy|forbidden) foods?\b/,
      /\bhealthy foods?\b/,
      /\bfoods? (?:is|are|was|were) (?:good|bad)\b/
    ],
    // L4: good or bad number / value / reading
    L4: [
      /\b(?:good|bad) (?:numbers?|values?|readings?)\b/,
      /\b(?:high|low) (?:numbers?|values?|readings?)\b/,
      /\bperfect (?:day|days|numbers?|control)\b/,
      /\b(?:numbers?|values?|readings?) (?:is|are|was|were) (?:good|bad)\b/
    ],
    // L5: cheating, naughty, forbidden food
    L5: [
      /\bcheat(?:ing|ed|s|er)?\b/,
      /\bnaughty\b/,
      /\bforbidden foods?\b/,
      /\bbreaking the (?:rules|diet)\b/
    ],
    // L6: "diabetic" as a noun for a person
    L6: [
      /\bdiabetics\b/,
      /\ba diabetic\b/,
      /\bthe diabetic\b/,
      /\b(?:my|our|your|his|her|their) diabetic\b/
    ],
    // L7: patient as a noun for a person (the adjective "was patient today" is allowed)
    L7: [
      /\bpatients\b/,
      /\b(?:a|an|the|my|our|your|this|that|each|every|any|some|no) patient\b/,
      /\bpatient(?:'s)? (?:care|education|guide|support|record|file|information)\b/
    ],
    // L8: sick / ill / illness ("unwell" is allowed where the spec asks for it)
    L8: [
      /\bsick(?:ness)?\b/,
      /\bill\b/,
      /\billness(?:es)?\b/,
      /\bailing\b/
    ],
    // L9: disease
    L9: [
      /\bdisease(?:s)?\b/,
      /\bdisorder(?:s)?\b/,
      /\baffliction(?:s)?\b/
    ],
    // L10: suffer / suffering
    L10: [
      /\bsuffer(?:s|ed|ing)?\b/,
      /\bsuffering\b/,
      /\bsufferer(?:s)?\b/,
      /\bstruggles? with (?:the )?(?:disease|illness)\b/
    ],
    // L11: victim
    L11: [
      /\bvictims?\b/,
      /\bvictimized\b/,
      /\binnocent victim\b/
    ],
    // L12: burden
    L12: [
      /\bburden(?:s|ed|ing)?\b/,
      /\bload on (?:the family|others|you|us)\b/,
      /\bweighs (?:on|down) (?:the family|you|us)\b/
    ],
    // L13: cure / "it will go away"
    L13: [
      /\bcure(?:d|s|ing)?\b/,
      /\bgo(?:es)? away\b/,
      /\bget(?:s|ting)? rid of\b/,
      /\boutgrow(?:s|n)?\b/,
      /\bvanishes?\b/
    ],
    // L14: blame or fault phrases directed at the child or parents
    L14: [
      /\byour fault\b/,
      /\bblame (?:you|yourself|the child|the parents|them)\b/,
      /\b(?:you|the child|the parents?) (?:caused|cause) (?:it|this|type 1 diabetes)\b/,
      /\bbecause of (?:you|the child|the parents)\b/,
      /\byou did this\b/
    ]
  }
};
