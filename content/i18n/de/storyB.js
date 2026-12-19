// Geschichte B: Sparky stellt Fragen. Für 6-8 Jahre (8 Seiten) und 9-12 Jahre (10 Seiten), mit Hinweisseite.
// Das Kind antwortet nur mit den Fakten F1-F5 und F8.
// Fakt F1 wird hier ohne das medizinische Wort erzählt, das nur in facts.js vorkommt.
export default {
  title: 'Sparky stellt Fragen',
  versions: {
    '6-8': {
      pages: [
        { text: 'Eines Tages wollte Sparky spielen kommen. Sparky hat die Form eines kleinen Sterns und ein großes Lächeln. Sparky hat mich gefragt: Was ist Typ-1-Diabetes?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Ich habe gesagt: Das bedeutet, dass mein Körper nicht genug von einer besonderen Hilfe selbst bildet. Diese Hilfe hilft meinem Körper, Zucker als Energie zu nutzen.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky hat gefragt: Habe ich es von dir bekommen? Ich habe gesagt: Nein. Typ-1-Diabetes ist nicht ansteckend.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky hat gefragt: Warum ist das passiert? Ich habe gesagt: Typ-1-Diabetes entsteht nicht dadurch, dass ich etwas getan, gegessen oder nicht getan habe. Niemand ist schuld.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky hat gefragt: Wer hilft dir? Ich habe gesagt: Ich habe ein Diabetesteam und einen Betreuungsplan. Erwachsene helfen mir, meinen Plan zu befolgen.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hat gefragt: Was kannst du trotzdem tun? Ich habe gesagt: Ich kann zur Schule gehen, spielen und Sport machen. Ich kann auch Zeit mit Freunden und Freundinnen verbringen, und mein Team hilft mir bei der Planung.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hat ein großes, warmes Lächeln gezeigt. Dann haben Sparky und ich mit meinem Ball gespielt, bis die Sonne unterging. Wir hatten den ganzen Nachmittag Spaß.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Ein Hinweis für Erwachsene',
          prompts: [
            'Lies die Geschichte gemeinsam und lass dein Kind die Rolle des Kindes übernehmen.',
            'Das Kind in dieser Geschichte nutzt nur die Fakten F1 bis F5 und F8.',
            'Frage: Welche Frage würdest du gern von einem Freund oder einer Freundin gestellt bekommen?',
            'Lade dein Kind ein, Sparky zu malen und eine neue Frage hinzuzufügen.',
            'Folge dem Plan deines Diabetesteams. Diese Geschichte gibt keine medizinischen Anweisungen.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Eines Nachmittags wollte Sparky mich besuchen, während ich am Tisch malte. Sparky hat die Form eines kleinen Sterns, mit einem warmen, neugierigen Lächeln. Sparky hatte viele Fragen, und ich habe gern geantwortet.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hat gefragt: Was ist Typ-1-Diabetes? Ich habe gesagt: Typ-1-Diabetes bedeutet, dass mein Körper nicht genug von einer besonderen Hilfe selbst bildet. Diese Hilfe hilft meinem Körper, Zucker als Energie zu nutzen. Das ist die einfache Erklärung.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky hat gefragt: Hat etwas, das ich gegessen habe, das verursacht? Ich habe gesagt: Nein. Typ-1-Diabetes entsteht nicht dadurch, dass ein Kind etwas getan, gegessen oder nicht getan hat. Nichts, was du gegessen hast, hat es verursacht.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky hat gefragt: Kann ich es von dir bekommen? Ich habe gesagt: Nein. Typ-1-Diabetes ist nicht ansteckend. Man kann es nicht auf andere übertragen. Wir können also weiter einen Tisch teilen und zusammen spielen.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hat gefragt: Wessen Schuld ist es? Ich habe gesagt: Typ-1-Diabetes ist niemandes Schuld. Weder das Kind noch die Eltern haben etwas falsch gemacht. Niemand hat etwas falsch gemacht.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky hat gefragt: Wer hilft dir? Ich habe gesagt: Ich habe ein Diabetesteam und einen Betreuungsplan. Erwachsene zu Hause und in der Schule helfen mir, den Plan zu befolgen.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky hat gefragt: Was kannst du trotzdem tun? Ich habe gesagt: Mit Unterstützung und Planung durch mein Team kann ich zur Schule gehen, spielen und Sport machen. Ich kann auch Zeit mit Freunden und Freundinnen verbringen. Ich mache das alles.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky hat aufmerksam zugehört. Sparky hat gesagt: Danke, dass du mir das erklärt hast. Jetzt verstehe ich es besser. Ich war froh, dass Sparky gefragt hat, und das Antworten hat mir ein stolzes Gefühl gegeben.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Dann haben Sparky und ich mit meinem Ball gespielt, bis die Sonne unterging. Wir haben gelacht und uns ein Spiel mit drei lustigen Regeln ausgedacht. Ich bin mit einem großen Lächeln und einem warmen Gefühl nach Hause gegangen.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Ein Hinweis für Erwachsene',
          prompts: [
            'Lies die Geschichte gemeinsam oder lass dein Kind sie laut vorlesen.',
            'Das Kind in dieser Geschichte nutzt nur die Fakten F1 bis F5 und F8.',
            'Frage: Welche Frage stellen Freunde und Freundinnen wohl am häufigsten?',
            'Frage: Wie könntest du diese Frage mit deinen eigenen Worten beantworten?',
            'Lade dein Kind ein, eine neue Frage für Sparky hinzuzufügen und sie zu beantworten.',
            'Folge dem Plan deines Diabetesteams. Diese Geschichte gibt keine medizinischen Anweisungen.'
          ]
        }
      ]
    }
  }
};
