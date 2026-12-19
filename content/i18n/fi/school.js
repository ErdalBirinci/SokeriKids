// Sivuja koululle ja hoitajille. Ei lääketieteellisiä ohjeita.
// Terveyslauseet käyttävät vain faktoja F1-F5 ja F8.
export default {
  teacher: {
    title: 'Opettajan ohje',
    intro: 'Luokassasi on lapsi, jolla on tyypin 1 diabetes. Tämä sivu on lyhyt ohje luokalle. Se ei anna lääketieteellisiä ohjeita.',
    points: [
      'Pyydä perheeltä diabetestiimin kirjallinen suunnitelma.',
      'Noudata kirjallista suunnitelmaa. Perhe ja diabetestiimi tekivät sen tätä lasta varten.',
      'Anna lapsen hoitaa tarpeensa suunnitelman kuvaamalla tavalla kysymättä lupaa luokan edessä.',
      'Älä koskaan jätä yksin lasta, joka ei voi hyvin. Lähetä luokkatoveri hakemaan toista aikuista.',
      'Ota yhteyttä perheeseen tai paikallisiin hätäpalveluihin, kun et ole varma, mitä pitää tehdä.',
      'Jos luokkatoverit kysyvät, käytä yksinkertaisia sanoja luokan julisteesta.'
    ],
    closing: 'Perheen ja diabetestiimin kirjallinen suunnitelma on aina ohjeena.'
  },
  caregiverCard: {
    title: 'Isovanhempien ja hoitajien kortti',
    intro: 'Täytä tämä kortti perheen kanssa. Pidä se puhelimen lähellä tai laukussasi.',
    contactLines: ['Perheen yhteystieto', 'Toinen perheen yhteystieto', 'Jokin, mikä auttaa lasta rauhoittumaan'],
    emergencyLabel: 'Hätänumero',
    planLine: 'Noudata perheen ja diabetestiimin kirjallista suunnitelmaa.',
    note: 'Pyydä perheeltä kirjallinen suunnitelma ennen kuin hoidat lasta.'
  },
  sibling: {
    title: 'Sisarussivu',
    intro: 'Sisaruksellasi on tyypin 1 diabetes. Tässä kerrotaan yksinkertaisin sanoin, mitä se tarkoittaa.',
    facts: [
      'Tyypin 1 diabetes tarkoittaa, että keho ei tuota tarpeeksi erityistä apulaista itse. Tämä apulainen auttaa kehoa käyttämään sokeria energiana.',
      'Mikään, mitä sisaruksesi on tehnyt, syönyt tai jättänyt tekemättä, ei aiheuttanut sitä.',
      'Tyypin 1 diabetes ei tartu sisaruksestasi sinuun, etkä sinä voi tartuttaa sitä sisarukseesi.',
      'Se ei ole kenenkään syytä, ei sisaruksesi eikä vanhempiesi syytä.',
      'Sisaruksesi voi silti leikkiä, käydä koulua ja pitää hauskaa kanssasi.'
    ],
    activityTitle: 'Tehtävä: Tiimimme kuva',
    activitySteps: [
      'Piirrä perheesi ja sinua auttavat ihmiset.',
      'Lisää sydän jokaisen ihmisen viereen.',
      'Valitse yksi ystävällinen asia, jonka voitte tehdä yhdessä tällä viikolla.'
    ]
  },
  classPoster: {
    title: 'Juliste luokalleni',
    heading: 'Luokkatoverillani on tyypin 1 diabetes',
    facts: [
      'Tyypin 1 diabetes tarkoittaa, että keho ei tuota tarpeeksi erityistä apulaista itse. Tämä apulainen auttaa kehoa käyttämään sokeria energiana.',
      'Se ei johdu mistään, mitä lapsi on tehnyt, syönyt tai jättänyt tekemättä.',
      'Se ei tartu kenestäkään, eikä kukaan voi tartuttaa sitä.',
      'Se ei ole kenenkään syytä.',
      'Lapsella, jolla on tyypin 1 diabetes, on diabetestiimi ja hoitosuunnitelma. Aikuiset auttavat suunnitelman noudattamisessa.',
      'Lapset, joilla on tyypin 1 diabetes, voivat käydä koulua, leikkiä, harrastaa liikuntaa ja viettää aikaa ystävien kanssa.'
    ],
    footer: 'Jokainen voi auttaa olemalla ystävällinen.'
  },
  bagList: {
    title: 'Repuni lista',
    intro: 'Kirjoita asiat, jotka suunnitelmasi mukaan pitää ottaa mukaan. Pidä tämä lista repussasi.',
    lineLabel: 'Asiat, jotka suunnitelmani mukaan pitää ottaa mukaan',
    lineCount: 8,
    note: 'Täytä lista yhdessä diabetestiimisi kanssa.'
  }
};
