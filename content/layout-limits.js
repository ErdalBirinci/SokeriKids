// Layout and reading limits. All character counts are Unicode code points.
// Limits are defined for English and multiplied by the language's lengthFactor.
// Printed text areas are sized for the longest language (factor 1.3).
export default {
  // Reading rules
  bandWords: { '3-5': 8, '6-8': 12, '9-12': 16 },
  charsPerWord: 7,
  maxSentencesPerPage: { '3-5': 2 },

  // Text-slot limits for English (code points), before lengthFactor scaling
  slots: {
    story: { '3-5': 90, '6-8': 220, '9-12': 380 },
    storyNotePrompt: 120,
    guidePage: 1800,
    feelingPrompt: 90,
    feelingWord: 24,
    certificateTitle: 80,
    situation: 80,
    schoolPart: 1400,
    homeCard: 180,
    fact: 240
  },

  // Longest language factor, used to size printed text areas
  maxLengthFactor: 1.3,

  // Print pack warning threshold
  packWarnPages: 60
};
