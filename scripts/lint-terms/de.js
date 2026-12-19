// Verbotene Inhalte: Deutsch (L1-L14).
// Nur ein Sicherheitsnetz: Diese Prüfung ersetzt weder die Muttersprachprüfung noch die fachliche Prüfung.
// Die Muster werden im kleingeschriebenen Text gesucht (Locale de).
export default {
  locale: 'de',
  insulin: /\binsulin(?:s|e|menge|dosen?|gaben?|spritzen?)?\b/,
  terms: {
    // L1: Dosis / Einheiten / Spritz-Anweisungen
    L1: [
      /\bdosis\b/,
      /\bdosen?\b/,
      /\beinheiten?\b/,
      /\binjektion(?:en)?\b/,
      /\bspritz(?:e|en|er|ern)\b/,
      /\bkanülen?\b/,
      /\bspritze\b/
    ],
    // L2: Zucker-Einheiten und Messwerte
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bglukose\b/,
      /\bblutzucker(?:wert|werte|messung|messungen)\b/,
      /\bblutzucker (?:messen|kontrollieren)\b/,
      /\bzuckermessen\b/,
      /\bstech(?:en|t) in den finger\b/
    ],
    // L3: gutes oder schlechtes Essen
    L3: [
      /\b(?:gute|gutes|guter|schlechte|schlechtes|schlechter) (?:essen|lebensmittel|nahrung)\b/,
      /\b(?:verbotene|ungesunde|schlechte) lebensmittel\b/,
      /\bgesundes essen\b/,
      /\bessen (?:ist|war) (?:gut|schlecht)\b/,
      /\bgute lebensmittel\b/
    ],
    // L4: gute oder schlechte Werte, Zahlen, Ergebnisse
    L4: [
      /\b(?:gute|guter|gutes|schlechte|schlechter|schlechtes) (?:werte?|zahlen?|ergebnis(?:se)?)\b/,
      /\b(?:hohe|hoher|hohes|niedrige|niedriger|niedriges) (?:werte?|zahlen?|blutzuckerwerte?)\b/,
      /\bperfekte[rn]? (?:tag|tage|werte|einstellung)\b/,
      /\bwerte? (?:ist|sind|war|waren) (?:gut|schlecht)\b/
    ],
    // L5: Schummeln, Frechsein, verbotenes Essen
    L5: [
      /\bschummel(?:n|t)?\b/,
      /\bbetrüg(?:en|t|st|erin)?\b/,
      /\bfrech(?:e|es|er|en)?\b/,
      /\bverboten(?:e|es|er)?\b/,
      /\bnascherei\b/
    ],
    // L6: „Diabetiker“ als Substantiv für eine Person
    L6: [
      /\bdiabetiker(?:in|innen)?\b/,
      /\b(?:ein|der|die|dieser) diabetiker\b/,
      /\bdiabetisch(?:e|er|es|en)?\b/
    ],
    // L7: „Patient“ als Substantiv
    L7: [
      /\bpatienten\b/,
      /\bpatient(?:in|innen)\b/,
      /\b(?:der|die|ein|eine|mein|meine|unser) patient(?:in)?\b/,
      /\bpatienten(?:akte|verfügung)\b/
    ],
    // L8: krank
    L8: [
      /\bkrank(?:e|er|es|en)?\b/,
      /\bkrankheit(?:en)?\b/,
      /\bkränklich\b/,
      /\bunpässlich\b/
    ],
    // L9: Krankheit
    L9: [
      /\bkrankheit(?:en)?\b/,
      /\berkrankung(?:en)?\b/,
      /\bstörung(?:en)?\b/
    ],
    // L10: leiden
    L10: [
      /\bleiden(?:s)?\b/,
      /\bleide\b/,
      /\bleidet\b/,
      /\bqual(?:en|voll)?\b/
    ],
    // L11: Opfer
    L11: [
      /\bopfer(?:s)?\b/,
      /\bopferrolle\b/,
      /\bbauernopfer\b/
    ],
    // L12: Last / Bürde
    L12: [
      /\blast(?:en)?\b/,
      /\bbürde(?:n)?\b/,
      /\bbelastung\b/,
      /\bzur last\b/
    ],
    // L13: Heilung / Verschwinden / Behandlung
    L13: [
      /\bheil(?:ung|en|t|bar|mittel)?\b/,
      /\bverschwind(?:et|en|e)\b/,
      /\bgeht (?:von selbst )?weg\b/,
      /\bwächst sich aus\b/,
      /\bbehandlung\b/
    ],
    // L14: Schuld beim Kind oder bei den Eltern suchen
    L14: [
      /\bdeine schuld\b/,
      /\bdu bist schuld\b/,
      /\bihr seid schuld\b/,
      /\bschuld (?:bist|ist|sind) (?:du|ihr|er|sie|das kind|die eltern)\b/,
      /\b(?:deinet|euret|unseret|ihret)wegen\b/,
      /\bwegen (?:dir|euch|dem kind|ihm|ihr)\b/,
      /\bdu hast (?:das|es) (?:verursacht|ausgelöst|verschuldet)\b/
    ]
  }
};
