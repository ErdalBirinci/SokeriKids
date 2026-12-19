// Kielletty sisältö: suomi (L1-L14).
// Vain turvaverkko: tämä tarkistus ei korvaa äidinkielen puhujan eikä ammattilaisen tarkistusta.
// Kuviot etsitään pieniksi muunnetusta tekstistä (locale fi).
export default {
  locale: 'fi',
  insulin: /\binsuliin(?:i|ia|in|it|eja|iksi)?\b/,
  terms: {
    // L1: annos / yksikkö / pistosohjeet
    L1: [
      /\bannos(?:ta|ten|tuksia)?\b/,
      /\byksikkö(?:ä|jä|n)?\b/,
      /\binjektio(?:n|ta|ita)?\b/,
      /\bneula(?:n|a|t)?\b/,
      /\bruisku(?:n|a|t)?\b/,
      /\bpiikki(?:ä|n)?\b/
    ],
    // L2: sokeri-yksiköt ja mittausarvot
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bglukoosi\b/,
      /\bverensokeri(?:n)? (?:mittaus|mittari|arvo|arvoja|lukema)\b/,
      /\bsokerin mittaus\b/
    ],
    // L3: hyvä tai huono ruoka
    L3: [
      /\b(?:hyvä|hyvät|hyvää) (?:ruoka|ruoat|ruokaa|ateria)\b/,
      /\b(?:huono|huonot|huonoa) (?:ruoka|ruoat|ruokaa|ateria)\b/,
      /\b(?:kielletyt|epäterveelliset) (?:ruoat|ruoka-aineet)\b/,
      /\bterveellinen ruoka\b/
    ],
    // L4: hyvät tai huonot arvot, luvut, tulokset
    L4: [
      /\b(?:hyvä|hyvät|huono|huonot) (?:arvo|arvot|lukema|lukemat|tulos|tulokset)\b/,
      /\b(?:korkea|korkeat|matala|matalat) (?:arvo|arvot|lukema|lukemat)\b/,
      /\btäydellinen (?:päivä|päivät|arvo|arvot)\b/,
      /\btäydellisiä päiviä\b/
    ],
    // L5: huijaaminen, ilkeily, kielletyt herkut
    L5: [
      /\bhuijata\b/,
      /\bhuijaa(?:a|minen|malla|nut)\b/,
      /\bkielletty(?:jä|t)?\b/,
      /\bepärehellinen\b/
    ],
    // L6: ”diabeetikko” substantiivina ihmisestä
    L6: [
      /\bdiabeetikko\b/,
      /\bdiabeetikot\b/,
      /\bdiabeetikkolapsi\b/
    ],
    // L7: ”potilas” substantiivina
    L7: [
      /\bpotila(?:s|an|at|sta|alle|iden|ita)\b/,
      /\bpotilas(?:kortti|tapaus)\b/,
      /\bpotilaan\b/
    ],
    // L8: sairas
    L8: [
      /\bsairas\b/,
      /\bsairaan\b/,
      /\bsairaat\b/,
      /\bsairastu(?:a|i|nut|matta)?\b/,
      /\bsairastaa\b/,
      /\bsairastelu\b/
    ],
    // L9: sairaus / tauti
    L9: [
      /\bsairaus\b/,
      /\bsairauden\b/,
      /\bsairaudet\b/,
      /\btauti(?:n|a)?\b/
    ],
    // L10: kärsiminen
    L10: [
      /\bkärs(?:iä|ii|inyt|iminen|imystä|imys)\b/,
      /\bkärsimy(?:s|stä|ksen|ksiä)\b/,
      /\bpiin(?:aa|asta|a)\b/
    ],
    // L11: uhri
    L11: [
      /\buhri(?:n|a|ksi)?\b/,
      /\buhrit\b/,
      /\buhreja\b/,
      /\bsyntipukki\b/
    ],
    // L12: taakka / kuorma
    L12: [
      /\btaakka(?:a|na|ka)?\b/,
      /\btaakaksi\b/,
      /\btaakat\b/,
      /\bkuorma(?:a|na)?\b/
    ],
    // L13: paraneminen / katoaminen / hoito-ohjeet
    L13: [
      /\bparant(?:aa|ua|uminen|uisin)\b/,
      /\bparanee\b/,
      /\bparanevat\b/,
      /\bkatoaa\b/,
      /\bkatoaisi\b/,
      /\bmene(?:e)? ohi\b/
    ],
    // L14: syytös lasta tai vanhempia kohtaan
    L14: [
      /\bsinun syytäsi\b/,
      /\bsinun syysi\b/,
      /\bteidän syytänne\b/,
      /\b(?:johtuu|johtui) (?:sinusta|teistä|lapsesta|vanhemmista)\b/,
      /\baiheutit\b/,
      /\baiheutitte\b/,
      /\b(?:sinun|teidän) takiasi\b/,
      /\b(?:sinun|teidän) vuoksesi\b/,
      /\bkoska (?:sinä|te) (?:söit|söitte|teit|teitte)\b/
    ]
  }
};
