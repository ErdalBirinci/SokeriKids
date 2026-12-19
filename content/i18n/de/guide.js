// Familienratgeber: 8 druckbare Seiten für Eltern und Betreuungspersonen.
// Blocktypen: p (Absatz), h (Untertitel), list (Punkte), examples (Punkte mit Altersgruppe und Text),
// lines (Beschriftungen mit Linie), questions (Fragen), note (hervorgehobener Kasten).
// Keine medizinischen Anweisungen. Gesundheitsaussagen nutzen nur die Fakten F1-F8.
export default {
  title: 'Familienratgeber',
  pages: [
    {
      id: 'welcome',
      title: 'Willkommen: Du bist nicht allein',
      blocks: [
        { type: 'p', text: 'Die Diagnose Typ-1-Diabetes bringt auf einmal viele neue Dinge mit sich. Dieser Leitfaden ist ein ruhiger Startpunkt für die Erwachsenen um ein Kind herum.' },
        { type: 'p', text: 'Du bist nicht allein. Viele Familien sind diesen Weg schon vor dir gegangen, und dein Diabetesteam ist da, um zu helfen.' },
        { type: 'h', text: 'Gefühle sind normal' },
        { type: 'p', text: 'Nach einer Diagnose ist es normal, sich Sorgen zu machen, traurig, müde oder sogar wütend zu sein. Dein Kind kann all das auch fühlen, manchmal am selben Tag.' },
        { type: 'list', items: ['Geh einen Tag nach dem anderen.', 'Bitte um Hilfe, wenn du sie brauchst.', 'Halte Abläufe so einfach und planbar wie möglich.'] },
        { type: 'note', text: 'Dieser Leitfaden bietet Trost und Ideen. Er ersetzt nicht die Ratschläge deines Diabetesteams.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'Was du deinem Kind sagen kannst',
      blocks: [
        { type: 'p', text: 'Kinder verstehen mehr, als wir denken, und sie merken, wenn Erwachsene sich Sorgen machen. Einfache, ehrliche Worte helfen einem Kind, sich sicher zu fühlen.' },
        { type: 'h', text: '3-5 Jahre' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Dein Körper braucht ein bisschen mehr Hilfe von seinem Betreuungsteam, und wir machen das gemeinsam.' },
            { band: '3-5', text: 'Es liegt nicht daran, dass du etwas getan oder gesagt hast.' },
            { band: '3-5', text: 'Du kannst weiter spielen, kuscheln und du selbst sein.' }
          ]
        },
        { type: 'h', text: '6-8 Jahre' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'Typ-1-Diabetes bedeutet, dass dein Körper nicht genug von einer besonderen Hilfe selbst bildet. Diese Hilfe hilft deinem Körper, Zucker als Energie zu nutzen.' },
            { band: '6-8', text: 'Du hast das nicht verursacht, und wir auch nicht.' },
            { band: '6-8', text: 'Manche Dinge werden sich ändern, und wir lernen sie mit unserem Team.' },
            { band: '6-8', text: 'Du kannst mit mir über alles sprechen, auch über schwierige Gefühle.' }
          ]
        },
        { type: 'h', text: '9-12 Jahre' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'Typ-1-Diabetes ist etwas, das dein Körper hat, und nicht, wer du bist.' },
            { band: '9-12', text: 'Nichts, was du gegessen, getan oder gesagt hast, hat es verursacht, und niemand kann es von dir bekommen.' },
            { band: '9-12', text: 'Dein Team hat einen Plan für dich, und wir lernen, ihn gemeinsam zu befolgen.' },
            { band: '9-12', text: 'Du kannst weiter zur Schule gehen, Sport machen und deine Freunde und Freundinnen sehen.' }
          ]
        },
        { type: 'p', text: 'Nutze deine eigenen Worte. Kurze, ehrliche Sätze reichen.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Gefühle nach der Diagnose',
      blocks: [
        { type: 'p', text: 'Sorgen, Schuldgefühle und Müdigkeit sind bei Eltern nach einer Diagnose häufig. Manche Tage sind schwer. Das bedeutet nicht, dass du etwas falsch machst.' },
        {
          type: 'list',
          items: [
            'Sorgen: Du denkst vielleicht ständig an dein Kind. Es kann helfen, Fragen für dein Team aufzuschreiben.',
            'Schuldgefühle: Es ist leicht, sich zu fragen, was du anders hättest machen können. Typ-1-Diabetes ist niemandes Schuld.',
            'Müdigkeit: Unterbrochene Nächte und neue Abläufe sind anstrengend. Bitte Familie und Freunde um praktische Hilfe.'
          ]
        },
        { type: 'p', text: 'Es gibt Unterstützung. Sag deinem Diabetesteam, wie es dir geht, und frag nach emotionaler Unterstützung, Beratung oder Elterngruppen. Viele Teams haben jemanden, der zuhören kann.' },
        { type: 'p', text: 'Du darfst auch auf dich selbst achten. Ein ausgeruhter Erwachsener ist eine stärkere Stütze für ein Kind.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Geschwister',
      blocks: [
        { type: 'p', text: 'Brüder und Schwestern können Stolz, Sorge, Eifersucht oder das Gefühl spüren, zu kurz zu kommen. All diese Gefühle sind normal.' },
        {
          type: 'list',
          items: [
            'Gib jedem Kind Zeit allein mit dir, und sei es nur ein paar Minuten am Tag.',
            'Lass Geschwister Fragen stellen und antworte einfach.',
            'Lade sie ein, auf kleine, sichere Weise zu helfen, zum Beispiel eine Geschichte zum Vorlesen auszuwählen.',
            'Erinnere sie daran, dass Typ-1-Diabetes nicht durch etwas verursacht wird, das jemand getan hat.'
          ]
        },
        { type: 'p', text: 'Geschwister können die Geschwisterseite in diesem Set nutzen. Sie erklärt die Grundlagen in einfachen Worten und enthält eine kleine Aufgabe.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Großeltern und Betreuungspersonen',
      blocks: [
        { type: 'p', text: 'Großeltern, andere Verwandte, Nachbarn und Personen, die das Kind betreuen, sind ein wichtiger Teil seiner Welt. Sie haben vielleicht eigene Fragen und Sorgen.' },
        { type: 'p', text: 'Gib Betreuungspersonen den schriftlichen Plan deines Diabetesteams. Gib auch die Karte für Großeltern und Betreuungspersonen aus dem Bereich Schule und Betreuung. Füllt die Kontakte der Familie gemeinsam aus.' },
        {
          type: 'list',
          items: [
            'Teile den schriftlichen Plan deines Diabetesteams und bitte Betreuungspersonen, ihn zu befolgen.',
            'Fülle die Karte für Großeltern und Betreuungspersonen mit den Kontakten der Familie aus.',
            'Sag Betreuungspersonen, was dem Kind guttut, zum Beispiel eine Geschichte oder eine Umarmung.',
            'Lade Betreuungspersonen zu einem Termin beim Team oder einem kurzen Telefonat mit deinem Team ein, wenn sie Zeit haben.'
          ]
        },
        { type: 'p', text: 'Die Karte für Großeltern und Betreuungspersonen hat Platz für Kontaktnamen und eine beschriftete Zeile für die Notrufnummer.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'Schule und Freunde',
      blocks: [
        { type: 'p', text: 'Die Schule ist ein großer Teil im Leben eines Kindes. Ein kurzes, ruhiges Gespräch mit der Lehrkraft kann die ersten Tage leichter machen.' },
        {
          type: 'list',
          items: [
            'Gib der Lehrkraft den schriftlichen Plan deines Diabetesteams.',
            'Nutze den Hinweis für Lehrkräfte aus dem Bereich Schule und Betreuung als Deckblatt.',
            'Sag der Lehrkraft, wie dein Kind in der Klasse am besten unterstützt wird.',
            'Nutze das Plakat für meine Klasse, um in einfachen Worten zu erklären.',
            'Nutze die Taschenliste gemeinsam mit deinem Team, um dir zu merken, was der Plan zum Mitnehmen sagt.'
          ]
        },
        { type: 'p', text: 'Freunde und Freundinnen stellen vielleicht Fragen. Einfache Fakten und eine ruhige Stimme helfen. Die meisten Kinder wollen nur wissen, dass ihr Freund oder ihre Freundin weiter da ist.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Fragen an dein Diabetesteam',
      blocks: [
        { type: 'p', text: 'Schreibe deine Fragen vor einem Termin auf. Die Zeilen unten kannst du auch für Telefonnummern nutzen.' },
        {
          type: 'questions',
          items: [
            'Wie lautet unser Betreuungsplan in einfachen Worten?',
            'Wen sollen wir zuerst anrufen, und unter welcher Nummer?',
            'Was sollte die Schule über den Plan wissen?',
            'Was sollten wir anderen Betreuungspersonen sagen?',
            'Was sagt der Plan über Sport- und Spieltage?',
            'Was sagt der Plan über Schulausflüge?',
            'Wie erreichen wir das Team nachts oder am Wochenende?',
            'Wie sollte unser Notfallplan aussehen?',
            'Können wir einen schriftlichen Plan für Schule und Betreuung bekommen?',
            'Gibt es Elterngruppen, die du empfehlen kannst?',
            'Kannst du uns helfen, mit der Schule unseres Kindes zu sprechen?',
            'Was sollten Geschwister wissen?',
            'Wie oft sind die Kontrolltermine, und wen sehen wir?',
            'Welche Formulare oder Briefe brauchen wir für die Schule?',
            'Wie schicken wir dir unsere Fragen zwischen den Terminen am besten?'
          ]
        },
        { type: 'lines', items: ['Telefon des Diabetesteams', 'Telefon außerhalb der Sprechzeiten', 'Kontakt der Schule'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'So nutzt du dieses Set mit deinem Kind',
      blocks: [
        { type: 'p', text: 'Lass dein Kind wählen, was zuerst dran ist. Ausmalbilder, Rätsel und Geschichten sind alle zum freien Auswählen da.' },
        {
          type: 'list',
          items: [
            'Biete zwei oder drei Möglichkeiten an und lass dein Kind wählen.',
            'Zwinge nie zu einer Seite oder einem Gespräch. Lass es und komm später zurück.',
            'Hör auf, wenn dein Kind müde wirkt oder etwas anderes machen möchte.',
            'Lies Geschichten in der Reihenfolge, die dein Kind mag, und lass es die Geschichte mit eigenen Worten erzählen.',
            'Bleib ruhig und spielerisch. Dieses Set ist zum Trösten und für Spaß da.'
          ]
        },
        { type: 'p', text: 'Du kannst die Seiten, die du brauchst, im Druckpaket drucken oder direkt in jedem Bereich. Drucke nur, was du wirklich brauchst.' }
      ]
    }
  ]
};
