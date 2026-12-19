// Tarina B: Sparky kysyy kysymyksiä. 6-8-vuotiaille (8 sivua) ja 9-12-vuotiaille (10 sivua), huomautussivu mukaan lukien.
// Lapsi vastaa vain faktoilla F1-F5 ja F8.
// Fakta F1 kerrotaan tässä ilman lääketieteellistä sanaa, joka on vain facts.js-tiedostossa.
export default {
  title: 'Sparky kysyy kysymyksiä',
  versions: {
    '6-8': {
      pages: [
        { text: 'Eräänä päivänä Sparky tuli leikkimään. Sparky on muodoltaan pieni tähti, ja Sparkylla on suuri hymy. Sparky kysyi minulta: Mikä on tyypin 1 diabetes?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sanoin: Se tarkoittaa, että kehoni ei tuota tarpeeksi erityistä apulaista itse. Tämä apulainen auttaa kehoani käyttämään sokeria energiana.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky kysyi: Tarttuuko se minuun sinusta? Sanoin: Ei. Tyypin 1 diabetes ei tartu kenestäkään.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky kysyi: Miksi tämä tapahtui? Sanoin: Tyypin 1 diabetes ei johdu mistään, mitä minä olen tehnyt, syönyt tai jättänyt tekemättä. Se ei ole kenenkään syytä.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky kysyi: Kuka sinua auttaa? Sanoin: Minulla on diabetestiimi ja hoitosuunnitelma. Aikuiset auttavat minua noudattamaan suunnitelmaani.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky kysyi: Mitä voit silti tehdä? Sanoin: Voin käydä koulua, leikkiä ja harrastaa liikuntaa. Voin myös viettää aikaa ystävien kanssa, ja tiimini auttaa minua suunnittelussa.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hymyili suuren, lämpimän hymyn. Sitten Sparky ja minä leikimme pallollani, kunnes aurinko laski. Meillä oli hauskaa koko iltapäivä.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Huomio aikuisille',
          prompts: [
            'Lue tarina yhdessä ja anna lapsesi ottaa lapsen rooli.',
            'Tämän tarinan lapsi käyttää vain faktoja F1-F5 ja F8.',
            'Kysy: Minkä kysymyksen toivoisit ystäväsi kysyvän sinulta?',
            'Kutsu lapsesi piirtämään Sparky ja lisäämään uusi kysymys.',
            'Noudata diabetestiimisi suunnitelmaa. Tämä tarina ei anna lääketieteellisiä ohjeita.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Eräänä iltapäivänä Sparky tuli käymään, kun piirsin pöydän ääressä. Sparky on muodoltaan pieni tähti, ja Sparkylla on lämmin, utelias hymy. Sparkylla oli paljon kysymyksiä, ja vastasin niihin mielelläni.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky kysyi: Mikä on tyypin 1 diabetes? Sanoin: Tyypin 1 diabetes tarkoittaa, että kehoni ei tuota tarpeeksi erityistä apulaista itse. Tämä apulainen auttaa kehoani käyttämään sokeria energiana. Se on yksinkertainen selitys.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky kysyi: Aiheuttiko se, mitä söin? Sanoin: Ei. Tyypin 1 diabetes ei johdu mistään, mitä lapsi on tehnyt, syönyt tai jättänyt tekemättä. Mikään syömäsi ei aiheuttanut sitä.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky kysyi: Voinko saada sen sinusta? Sanoin: Ei. Tyypin 1 diabetes ei tartu kenestäkään. Sitä ei voi tartuttaa keneenkään. Voimme siis jakaa yhä pulpetin ja leikkiä yhdessä.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky kysyi: Kenen syytä se on? Sanoin: Tyypin 1 diabetes ei ole kenenkään syytä. Se ei ole lapsen eikä vanhempien syytä. Kukaan ei tehnyt mitään väärää.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky kysyi: Kuka sinua auttaa? Sanoin: Minulla on diabetestiimi ja hoitosuunnitelma. Kotona ja koulussa aikuiset auttavat minua noudattamaan suunnitelmaa.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky kysyi: Mitä voit silti tehdä? Sanoin: Tiimini tuella ja suunnittelulla voin käydä koulua, leikkiä ja harrastaa liikuntaa. Voin myös viettää aikaa ystävien kanssa. Teen kaikkia näitä asioita.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky kuunteli tarkkaavaisesti. Sparky sanoi: Kiitos, että kerroit minulle. Nyt ymmärrän paremmin. Olin iloinen, että Sparky kysyi, ja vastaaminen täytti minut ylpeydellä.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Sitten Sparky ja minä leikimme pallollani, kunnes aurinko laski. Nauroimme ja keksimme pelin, jossa oli kolme hassua sääntöä. Menin kotiin suuri hymy kasvoillani ja lämmin tunne sydämessäni.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Huomio aikuisille',
          prompts: [
            'Lue tarina yhdessä tai anna lapsesi lukea se ääneen.',
            'Tämän tarinan lapsi käyttää vain faktoja F1-F5 ja F8.',
            'Kysy: Mitä kysymystä ystävät kysyvät useimmin?',
            'Kysy: Miten voisit vastata siihen kysymykseen omin sanoin?',
            'Kutsu lapsesi lisäämään uusi kysymys Sparkylle ja vastaamaan siihen.',
            'Noudata diabetestiimisi suunnitelmaa. Tämä tarina ei anna lääketieteellisiä ohjeita.'
          ]
        }
      ]
    }
  }
};
