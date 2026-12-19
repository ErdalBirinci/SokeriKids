// Términos de contenido prohibido: español (L1-L14).
// Solo es una red de seguridad: este control no sustituye la revisión nativa ni la de un profesional.
// Los patrones se buscan en el texto pasado a minúsculas (locale es).
export default {
  locale: 'es',
  insulin: /\binsulinas?\b/,
  terms: {
    // L1: dosis / unidades / instrucciones de inyección
    L1: [
      /\bdosis?\b/,
      /\bunidad(?:es)?\b/,
      /\binyecci[oó]n(?:es)?\b/,
      /\binyect(?:ar|a|an|amos|ó|aron|ado|ada)\b/,
      /\bjeringa(?:s)?\b/,
      /\baguja(?:s)?\b/
    ],
    // L2: unidades de glucosa y medición
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bglucosa\b/,
      /\bglucemia\b/,
      /\bmedir(?:se)? (?:el )?az[úu]car\b/,
      /\bmedici[oó]n(?:es)? (?:de (?:la )?)?(?:glucosa|az[úu]car)\b/,
      /\bpinchazo(?:s)? (?:en el dedo|en los dedos)\b/
    ],
    // L3: comida buena o mala
    L3: [
      /\b(?:buen[ao]s?|mal[ao]s?) (?:comida|alimento|alimentos)\b/,
      /\bcomida (?:buena|mala)\b/,
      /\b(?:alimento|alimentos|comida)s? (?:prohibid[ao]s?|dañin[ao]s?)\b/,
      /\bcomida (?:sana|saludable)\b/
    ],
    // L4: número, cifra o resultado bueno o malo
    L4: [
      /\b(?:buen[ao]s?|mal[ao]s?) (?:cifra|n[úu]mero|valor|valores|lectura|resultado)\b/,
      /\b(?:cifra|n[úu]mero|valor|valores|lectura|resultado)s? (?:alta|alto|baja|bajo|buena|bueno|mala|malo)\b/,
      /\b(?:d[ií]a|d[ií]as) perfect[ao]s?\b/,
      /\bcontrol perfecto\b/
    ],
    // L5: trampas, travesuras, comida prohibida
    L5: [
      /\bhacer trampa\b/,
      /\btrampos[ao]s?\b/,
      /\btravies[ao]s?\b/,
      /\b(alimento|alimentos|comida)s? prohibid[ao]s?\b/,
      /\bcomer a escondidas\b/
    ],
    // L6: "diabético" como sustantivo para una persona
    L6: [
      /\bdiab[ée]tic[ao]s?\b/,
      /\b(?:el|la|los|las|un|una) diab[ée]tic[ao]\b/,
      /\bsoy diab[ée]tic[ao]\b/
    ],
    // L7: "paciente" como sustantivo
    L7: [
      /\bpacientes?\b/,
      /\b(?:el|la|los|las|un|una|mi|su) paciente\b/,
      /\bpaciente (?:cr[óo]nic[ao]|pedi[áa]tric[ao])\b/
    ],
    // L8: enfermo / malito
    L8: [
      /\benferm(?:[oa]s?|edad|edades)\b/,
      /\bmalit[oa]s?\b/,
      /\bdolencia(?:s)?\b/,
      /\baquejad[oa]s?\b/
    ],
    // L9: enfermedad
    L9: [
      /\benfermedad(?:es)?\b/,
      /\btrastorno(?:s)?\b/,
      /\bpatolog[íi]a(?:s)?\b/,
      /\bafecci[oó]n\b/
    ],
    // L10: sufrir
    L10: [
      /\bsufr(?:e|en|ir|iendo|i[oó]|imiento|imientos?)\b/,
      /\bpad(?:e|ecen|ecer|eciendo|ecimiento)\b/,
      /\bmartirio\b/
    ],
    // L11: víctima
    L11: [
      /\bv[íi]ctima(?:s)?\b/,
      /\bvictimiz(?:a|ar|ado|ada)\b/,
      /\bchivo expiatorio\b/
    ],
    // L12: carga
    L12: [
      /\bcarga(?:s)? para\b/,
      /\b(?:carga|peso) (?:para (?:la familia|los dem[áa]s|ti)|emocional)\b/,
      /\bsoy una carga\b/,
      /\bpesa (?:mucho|sobre)\b/
    ],
    // L13: cura / desaparece
    L13: [
      /\bcur(?:a|ar|arse|aci[oó]n|ativo|ativa|an|ado|ada)\b/,
      /\bdesaparec(?:e|er[áa]|en)\b/,
      /\bse (?:pasa|pasar[áa]|quita|quit[áa])\b/,
      /\bmejorar[áa]? (?:con el tiempo|solo)\b/
    ],
    // L14: culpar a la criatura o a las madres y los padres
    L14: [
      /\b(?:es|fue|ha sido) (?:tu|su|vuestra) culpa\b/,
      /\bculpa (?:tuya|suya|vuestra)\b/,
      /\bpor (?:tu|su|vuestra) culpa\b/,
      /\bporque (?:tú|vosotros) (?:quisiste|quisisteis|comiste|comisteis|hiciste|hicisteis)\b/,
      /\b(?:tú|vosotros) (?:lo |la )?(?:causaste|causasteis|provocaste|provocasteis)\b/,
      /\bla culpa es (?:tuya|suya|de la criatura|de los padres)\b/
    ]
  }
};
