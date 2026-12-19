// Perheopas: 8 tulostettavaa sivua vanhemmille ja hoitajille.
// Lohkotyypit: p (kappale), h (väliotsikko), list (luettelo), examples (ikäryhmä ja teksti),
// lines (nimettyjä rivejä), questions (kysymyksiä), note (korostuslaatikko).
// Ei lääketieteellisiä ohjeita. Terveyslauseet käyttävät vain faktoja F1-F8.
export default {
  title: 'Perheopas',
  pages: [
    {
      id: 'welcome',
      title: 'Tervetuloa: et ole yksin',
      blocks: [
        { type: 'p', text: 'Tyypin 1 diabeteksen diagnoosi tuo mukanaan paljon uutta kerralla. Tämä opas on rauhallinen lähtökohta lapsen ympärillä oleville aikuisille.' },
        { type: 'p', text: 'Et ole yksin. Monet perheet ovat kulkeneet tämän tien ennen sinua, ja diabetestiimisi on täällä auttamassa.' },
        { type: 'h', text: 'Tunteet ovat normaaleja' },
        { type: 'p', text: 'Diagnoosin jälkeen on normaalia tuntea huolta, surua, väsymystä tai jopa vihaa. Lapsesi voi tuntea kaikkia näitä, joskus saman päivän aikana.' },
        { type: 'list', items: ['Etene päivä kerrallaan.', 'Pyydä apua, kun tarvitset sitä.', 'Pidä rutiinit mahdollisimman selkeinä ja ennustettavina.'] },
        { type: 'note', text: 'Tämä opas tarjoaa lohtua ja ideoita. Se ei korvaa diabetestiimisi neuvoja.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'Mitä sanoa lapsellesi',
      blocks: [
        { type: 'p', text: 'Lapset ymmärtävät enemmän kuin luulemme, ja he huomaavat, kun aikuiset ovat huolissaan. Yksinkertaiset, rehelliset sanat auttavat lasta tuntemaan olonsa turvalliseksi.' },
        { type: 'h', text: '3-5-vuotiaat' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Kehosi tarvitsee vähän lisää apua hoitotiimiltäsi, ja teemme sen yhdessä.' },
            { band: '3-5', text: 'Se ei johdu mistään, mitä sinä teit tai sanoit.' },
            { band: '3-5', text: 'Voit silti leikkiä, halata ja olla oma itsesi.' }
          ]
        },
        { type: 'h', text: '6-8-vuotiaat' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'Tyypin 1 diabetes tarkoittaa, että kehosi ei tuota tarpeeksi erityistä apulaista itse. Tämä apulainen auttaa kehoasi käyttämään sokeria energiana.' },
            { band: '6-8', text: 'Sinä et aiheuttanut tätä, emmekä mekään.' },
            { band: '6-8', text: 'Jotkin asiat muuttuvat, ja opimme ne yhdessä tiimimme kanssa.' },
            { band: '6-8', text: 'Voit puhua kanssani mistä tahansa, myös vaikeista tunteista.' }
          ]
        },
        { type: 'h', text: '9-12-vuotiaat' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'Tyypin 1 diabetes on jotain, mitä kehossasi on, ei se, kuka sinä olet.' },
            { band: '9-12', text: 'Mikään, mitä söit, teit tai sanoit, ei aiheuttanut sitä, eikä kukaan voi saada sitä sinusta.' },
            { band: '9-12', text: 'Tiimilläsi on suunnitelma sinua varten, ja opimme noudattamaan sitä yhdessä.' },
            { band: '9-12', text: 'Voit silti käydä koulua, harrastaa liikuntaa ja nähdä ystäviäsi.' }
          ]
        },
        { type: 'p', text: 'Käytä omia sanojasi. Lyhyet, rehelliset lauseet riittävät.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Tunteet diagnoosin jälkeen',
      blocks: [
        { type: 'p', text: 'Huoli, syyllisyys ja väsymys ovat tavallisia vanhemmilla diagnoosin jälkeen. Jotkut päivät tuntuvat raskailta. Se ei tarkoita, että tekisit jotain väärin.' },
        {
          type: 'list',
          items: [
            'Huoli: saatat ajatella lastasi koko ajan. Kysymysten kirjoittaminen tiimille voi auttaa.',
            'Syyllisyys: on helppo kysyä itseltään, mitä olisi voinut tehdä toisin. Tyypin 1 diabetes ei ole kenenkään syytä.',
            'Väsymys: katkonaiset yöt ja uudet rutiinit ovat raskaita. Pyydä käytännön apua perheeltä ja ystäviltä.'
          ]
        },
        { type: 'p', text: 'Apua on olemassa. Kerro diabetestiimillesi, miltä sinusta tuntuu, ja kysy tukea tunteisiin, ohjausta tai vanhempien ryhmiä. Monilla tiimeillä on joku, joka osaa kuunnella.' },
        { type: 'p', text: 'Saat myös pitää itsestäsi huolta. Levännyt aikuinen on vahvempi tuki lapselle.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Sisarukset',
      blocks: [
        { type: 'p', text: 'Sisarukset voivat tuntea ylpeyttä, huolta, kateutta tai jäädä syrjään. Kaikki nämä tunteet ovat normaaleja.' },
        {
          type: 'list',
          items: [
            'Anna jokaiselle lapselle aikaa kanssasi kahdestaan, vaikka vain muutama minuutti päivässä.',
            'Anna sisarusten kysyä kysymyksiä ja vastaa yksinkertaisesti.',
            'Kutsu sisarukset auttamaan pienillä ja turvallisilla tavoilla, esimerkiksi valitsemaan luettava tarina.',
            'Muistuta heitä siitä, että tyypin 1 diabetes ei johdu mistään, mitä joku on tehnyt.'
          ]
        },
        { type: 'p', text: 'Sisarukset voivat käyttää tämän setin sisarussivua. Se selittää perusasiat yksinkertaisin sanoin ja sisältää pienen tehtävän.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Isovanhemmat ja hoitajat',
      blocks: [
        { type: 'p', text: 'Isovanhemmat, muut sukulaiset, naapurit ja lasta hoitavat ihmiset ovat tärkeä osa lapsen maailmaa. Heillä voi olla omia kysymyksiä ja huolia.' },
        { type: 'p', text: 'Anna hoitajille diabetestiimisi kirjallinen suunnitelma ja Koulu ja hoitajat -osion hoitajakortti. Täyttäkää perheen yhteystiedot yhdessä.' },
        {
          type: 'list',
          items: [
            'Jaa diabetestiimisi kirjallinen suunnitelma ja pyydä hoitajia noudattamaan sitä.',
            'Täytä isovanhempien ja hoitajien kortti perheen yhteystiedoilla.',
            'Kerro hoitajille, mistä lapsi pitää lohduttamiseen, esimerkiksi tarinasta tai halauksesta.',
            'Kutsu hoitajat tiimin käynnille tai lyhyeen puheluun tiimisi kanssa, jos he pääsevät mukaan.'
          ]
        },
        { type: 'p', text: 'Isovanhempien ja hoitajien kortissa on tilaa yhteystietojen nimille ja nimetty rivi hätänumerolle.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'Koulu ja ystävät',
      blocks: [
        { type: 'p', text: 'Koulu on suuri osa lapsen elämää. Lyhyt, rauhallinen keskustelu opettajan kanssa voi helpottaa ensimmäisiä päiviä.' },
        {
          type: 'list',
          items: [
            'Anna opettajalle diabetestiimisi kirjallinen suunnitelma.',
            'Käytä Koulu ja hoitajat -osion opettajan ohjetta kansilehtenä.',
            'Kerro opettajalle, miten lapsesi haluaa saada tukea luokassa.',
            'Käytä Juliste luokalleni -julistetta auttamaan ymmärtämisessä yksinkertaisin sanoin.',
            'Käytä repuni listaa yhdessä tiimisi kanssa, jotta muistat, mitä suunnitelma sanoo otettavaksi mukaan.'
          ]
        },
        { type: 'p', text: 'Ystävät voivat kysyä kysymyksiä. Yksinkertaiset faktat ja rauhallinen ääni auttavat. Useimmat lapset haluavat vain tietää, että heidän ystävänsä on yhä heidän ystävänsä.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Kysymyksiä diabetestiimillesi',
      blocks: [
        { type: 'p', text: 'Kirjoita kysymyksesi ennen käyntiä. Voit käyttää alla olevia rivejä myös puhelinnumeroille.' },
        {
          type: 'questions',
          items: [
            'Mikä on hoitosuunnitelmamme yksinkertaisin sanoin?',
            'Kenen pitäisi soittaa ensin ja mihin numeroon?',
            'Mitä koulun pitäisi tietää suunnitelmasta?',
            'Mitä meidän pitäisi kertoa muille hoitajille?',
            'Mitä suunnitelmassa sanotaan liikunta- ja leikkipäivistä?',
            'Mitä suunnitelmassa sanotaan kouluretkeistä?',
            'Miten tavoitan tiimin yöllä tai viikonloppuna?',
            'Millainen hätäsuunnitelmamme pitäisi olla?',
            'Voimmeko saada kirjallisen suunnitelman koululle ja hoitajille?',
            'Onko teillä suosittelemia vanhempien tukiryhmiä?',
            'Voitteko auttaa meitä puhumaan lapsemme koulun kanssa?',
            'Mitä sisarusten pitäisi tietää?',
            'Kuinka usein tarkastukset ovat ja ketä tapaamme?',
            'Mitä lomakkeita tai kirjeitä tarvitsemme koululle?',
            'Mikä on paras tapa lähettää kysymyksemme teille käyntien välissä?'
          ]
        },
        { type: 'lines', items: ['Diabetestiimin puhelin', 'Puhelin aukioloaikojen ulkopuolella', 'Koulun yhteystieto'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'Näin käytät tätä settiä lapsesi kanssa',
      blocks: [
        { type: 'p', text: 'Anna lapsesi valita, mitä tehdään ensin. Värityssivut, tehtävät ja tarinat ovat kaikki vapaasti valittavissa.' },
        {
          type: 'list',
          items: [
            'Tarjoa kaksi tai kolme vaihtoehtoa ja anna lapsesi valita.',
            'Älä pakota sivua tai keskustelua. Jätä se ja palaa myöhemmin.',
            'Lopeta, kun lapsesi näyttää väsyneeltä tai haluaa tehdä jotain muuta.',
            'Lue tarinat siinä järjestyksessä, josta lapsesi pitää, ja anna lapsen kertoa tarina omin sanoin.',
            'Pidä sävy rauhallisena ja leikkisänä. Tämä setti on lohduksi ja iloksi.'
          ]
        },
        { type: 'p', text: 'Voit tulostaa tarvitsemasi sivut Tulostuspaketista tai suoraan mistä tahansa osiosta. Tulosta vain se, mitä käytät.' }
      ]
    }
  ]
};
