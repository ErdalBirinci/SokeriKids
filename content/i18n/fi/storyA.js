// Tarina A: Wobbly tulee kylään. Sivuja huomautussivun kanssa: 8 / 10 / 12.
// Käyttää vain faktaa F6. Ei hoitotietoja, määriä eikä lukuja.
export default {
  title: 'Wobbly tulee kylään',
  versions: {
    '3-5': {
      pages: [
        { text: 'Tänään oli hauska päivä. Leikin puistossa palloni kanssa.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Sitten kehoni tuntui huteralta. Wobbly tuli sanomaan hei.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Kerroin heti aikuiselle. Sanoin: Kehoni tärisee.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Noudatimme suunnitelmaani yhdessä. Lepäsin ja pidin rauhallisen hetken.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly vilkutti hyvästit. Kehoni tuntui taas vahvalta.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Tunsin ylpeyttä, kun kerroin jollekulle. Toiselle kertominen auttaa.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Voin kertoa Wobblystä myös muille. Minulla on iso hymy.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Huomio aikuisille',
          prompts: [
            'Lue tarina hitaasti. Anna lapsesi näyttää Wobbly.',
            'Kysy: Miltä lapsesta tuntuu, kun Wobbly tulee kylään?',
            'Kysy: Kenelle voit kertoa, kun kehosi tuntuu huteralta?',
            'Muistuta lastasi: aikuiselle kertominen on rohkeaa.',
            'Noudata diabetestiimisi suunnitelmaa. Tämä tarina ei anna lääketieteellisiä ohjeita.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Tänään oli hauska päivä. Leikin puistossa palloni ja lempi-ilmapalloni kanssa. Aurinko oli lämmin ja pilvet liikkuivat hitaasti.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Hetken kuluttua kehoni tuntui erilaiselta. Käteni tärisivät ja jalkani tuntuivat väsyneiltä. Tunsin itseni huteraksi ja hieman ärtyneeksi.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Sitten Wobbly tuli sanomaan hei. Wobbly on muodoltaan pehmeä ja pyöreä. Wobbly leijui vieressäni ja pysyi lähelläni.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Tiesin, mitä pitää tehdä. Kerroin heti aikuiselle. Sanoin: Kehoni on hutera ja olen väsynyt.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Aikuinen kuunteli minua ja pysyi lähelläni. Noudatimme suunnitelmaani yhdessä. Istuin alas ja lepäsin hetken.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly pysyi lähelläni ja vilkutti pienen, lempeän vilkutuksen. Sitten Wobbly vilkutti hyvästit ja leijui kotiin.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Pian kehoni tuntui taas vahvalta. Tunsin ylpeyttä, kun kerroin heti jollekulle. Toiselle kertominen on rohkea teko.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Huomenna voin kertoa Wobblystä ystävilleni. Kaikilla on joskus huteria päiviä. Niistä puhuminen auttaa.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Nyt minulla on iso hymy. Tiedän, mitä tehdä, kun Wobbly tulee kylään. Kerron aikuiselle ja noudatamme suunnitelmaani.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Huomio aikuisille',
          prompts: [
            'Lue tarina yhdessä ja pidä tauko jokaisen sivun jälkeen.',
            'Kysy: Mitä lapsi teki, kun keho tuntui huteralta?',
            'Kysy: Mitä voitte tehdä, kun Wobbly tulee kylään?',
            'Kutsu lapsesi piirtämään Wobbly ja lisäämään piirros tarinaan.',
            'Tämä tarina käyttää vain faktaa F6. Noudata diabetestiimisi suunnitelmaa.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Tänään oli hauska päivä puistossa. Leikin pallollani ja ilmapallollani, ja aurinko lämmitti kasvojani. Olin iloinen ja täynnä energiaa.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Hetken kuluttua jokin muuttui. Käteni tärisivät ja jalkani tuntuivat raskailta. Kehoni tuntui huteralta, ja olin hieman ärtynyt ja väsynyt. Tiesin tämän tunteen.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Sitten Wobbly tuli sanomaan hei. Wobbly on muodoltaan pehmeä ja pyöreä, ja Wobblylla on lempeät kasvot. Wobbly leijui vieressäni ja pysyi lähelläni.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Muistin, mitä voin tehdä. Kerroin heti aikuiselle. Sanoin: Kehoni on hutera ja olen väsynyt. Aikuinen kuunteli minua ja pysyi rauhallisena.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Noudatimme suunnitelmaani yhdessä. Istuin penkille ja lepäsin hetken. Aikuinen pysyi lähelläni ja auttoi minua.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly pysyi lähelläni ja valvoi minua. Wobbly vilkutti pienen, lempeän vilkutuksen. Oli mukavaa, kun lähellä oli ystävällinen pilvi.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'Hetken kuluttua kehoni tuntui taas vahvalta. Olin rauhallinen ja tasapainoinen. Hymyilin aikuiselle.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly vilkutti hyvästit ja leijui takaisin taivaalle. Minäkin vilkutin. Tunsin ylpeyttä, kun kerroin heti jollekulle.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Toiselle kertominen on rohkea teko. On hyvä kertoa, miltä kehosta tuntuu. Aikuiset ovat täällä auttamassa.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Myöhemmin kerroin Wobblystä ystävilleni. Kaikilla on joskus huteria päiviä. Niistä puhuminen voi auttaa.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Nyt tiedän, mitä tehdä, kun Wobbly tulee kylään. Kerron aikuiselle ja noudatamme suunnitelmaani yhdessä. Voin olla siitä ylpeä.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Huomio aikuisille',
          prompts: [
            'Lue tarina yhdessä tai anna lapsesi lukea se ääneen.',
            'Kysy: Miksi on hyödyllistä kertoa heti aikuiselle?',
            'Kysy: Miltä lapsesta tuntui, kun hän oli kertonut jollekulle?',
            'Kutsu lapsesi lisäämään sivu omasta huterasta päivästä.',
            'Tämä tarina käyttää vain faktaa F6. Noudata diabetestiimisi suunnitelmaa.'
          ]
        }
      ]
    }
  }
};
