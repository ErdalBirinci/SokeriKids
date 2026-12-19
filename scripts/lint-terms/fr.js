// Termes de contenu interdit\u202F: français (L1-L14).
// Filet de sécurité seulement\u202F: ce contrôle ne remplace pas la relecture native ou celle d’un professionnel.
// Les motifs sont cherchés dans le texte en minuscules (locale fr). Apostrophes droites et typographiques acceptées.
export default {
  locale: 'fr',
  insulin: /\binsulines?\b/,
  terms: {
    // L1\u202F: dose / unités / instructions d’injection
    L1: [
      /\bdoses?\b/,
      /\bdosages?\b/,
      /\bunit[ée]s?\b/,
      /\binjections?\b/,
      /\bpiq[ûu]res?\b/,
      /\bseringues?\b/,
      /\baiguilles?\b/
    ],
    // L2\u202F: unités de sucre et mesures
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bglyc[ée]mie\b/,
      /\bglucose\b/,
      /\blecteur de glyc[ée]mie\b/,
      /\bmesurer (?:le |son )?sucre\b/,
      /\bpiquer (?:le |au )?doigt\b/
    ],
    // L3\u202F: bonne ou mauvaise nourriture
    L3: [
      /\b(?:bonne?s?|mauvaise?s?)\s+(?:nourriture|aliments?|repas)\b/,
      /\b(?:aliments?|repas) (?:interdits?|malsains?|mauvais)\b/,
      /\bnourriture (?:saine|mauvaise|bonne)\b/,
      /\b(?:repas|aliment) (?:bon|mauvais)\b/
    ],
    // L4\u202F: bon ou mauvais chiffre, valeur, résultat
    L4: [
      /\b(?:bonne?s?|mauvaise?s?)\s+(?:chiffres?|valeurs?|r[ée]sultats?|lectures?)\b/,
      /\b(?:chiffres?|valeurs?|r[ée]sultats?|lectures?) (?:bons?|mauvais|hauts?|bas)\b/,
      /\b(?:jour|journ[ée]e)s? parfait(?:e)?s?\b/,
      /\bcontr[ôo]le parfait\b/
    ],
    // L5\u202F: tricher, gourmandise interdite, aliment interdit
    L5: [
      /\btricher?\b/,
      /\btriche(?:ur|use)?\b/,
      /\binterdit(?:e)?s?\b/,
      /\b(?:aliment|repas)s? interdits?\b/,
      /\bespi[èe]glerie\b/
    ],
    // L6\u202F: « diabétique » comme nom pour une personne
    L6: [
      /\bdiab[ée]tiques?\b/,
      /\b(?:un|une|le|la|les) diab[ée]tique\b/,
      /\bje suis diab[ée]tique\b/
    ],
    // L7\u202F: « patient » comme nom
    L7: [
      /\bpatients\b/,
      /\b(?:un|une|le|la|les|mon|ma|ce|cette) patiente?s?\b/,
      /\bpatiente?s? (?:chroniques?|p[ée]diatriques?)\b/,
      /\bdossier (?:du|de la) patiente?s?\b/
    ],
    // L8\u202F: malade
    L8: [
      /\bmalades?\b/,
      /\bmaladie(?:s)?\b/,
      /\bpatraque\b/,
      /\bmilou\b/
    ],
    // L9\u202F: maladie
    L9: [
      /\bmaladie(?:s)?\b/,
      /\bpathologies?\b/,
      /\btroubles? (?:m[ée]taboliques?|chroniques?)\b/
    ],
    // L10\u202F: souffrir
    L10: [
      /\bsouffr(?:e|es|ent|ir|ant|ance|ances)\b/,
      /\bendur(?:e|er|ant)\b/,
      /\bsupplice\b/
    ],
    // L11\u202F: victime
    L11: [
      /\bvictimes?\b/,
      /\bvictimisation\b/,
      /\binnocentes? victimes?\b/
    ],
    // L12\u202F: fardeau
    L12: [
      /\bfardeau\b/,
      /\bcharge (?:pour|en plus|mentale|[ée]motionnelle)\b/,
      /\bpeser (?:lourd|sur)\b/,
      /\bune charge\b/
    ],
    // L13\u202F: guérison ou disparition
    L13: [
      /\bgu[ée]ri(?:r|son|t|e|s)?\b/,
      /\btraitements?\b/,
      /\bdispara[îi](?:t|tre|ssent|tra)\b/,
      /\b(?:ça|tout) (?:va|va bien) passer\b/
    ],
    // L14\u202F: blâmer l’enfant ou les parents
    L14: [
      /\bc[’']est (?:ta|sa|votre) faute\b/,
      /\b(?:ta|sa|votre) faute\b/,
      /\bà cause de (?:toi|vous|ton enfant)\b/,
      /\b(?:tu|vous) (?:as|avez) (?:caus[ée]|provoqu[ée])\b/,
      /\bsi (?:tu|vous) (?:n[’']|n')avai(?:s|t) pas (?:mang[ée]|fait)\b/,
      /\bparce que (?:tu|vous) (?:as|avez) (?:mang[ée]|fait)\b/
    ]
  }
};
