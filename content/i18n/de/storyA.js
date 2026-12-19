// Geschichte A: Wobbly kommt zu Besuch. Seitenzahlen mit der letzten Hinweisseite: 8 / 10 / 12.
// Nutzt nur Fakt F6. Keine Behandlungsdetails, Mengen oder Zahlen.
// Wobbly steht ohne Pronomen und ohne Artikel; keine ersten Formen mit Genusmarkierung.
export default {
  title: 'Wobbly kommt zu Besuch',
  versions: {
    '3-5': {
      pages: [
        { text: 'Heute war ein schöner Tag. Ich habe im Park mit meinem Ball gespielt.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Dann war mein Körper ganz wackelig und zittrig. Wobbly hat mir Hallo gesagt.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Ich habe sofort einer erwachsenen Person Bescheid gesagt. Ich habe gesagt: Mein Körper ist wackelig.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Gemeinsam haben wir meinen Plan befolgt. Ich habe mich ausgeruht und eine ruhige Pause gemacht.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly hat zum Abschied gewinkt. Mein Körper hat sich wieder stark angefühlt.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Ich war stolz, weil ich es jemandem gesagt habe. Es hilft, es jemandem zu sagen.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Ich kann auch anderen von Wobbly erzählen. Ich habe ein großes Lächeln.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Ein Hinweis für Erwachsene',
          prompts: [
            'Lies die Geschichte langsam vor. Lass dein Kind auf Wobbly zeigen.',
            'Frage: Wie fühlt sich das Kind, wenn Wobbly zu Besuch kommt?',
            'Frage: Wem kannst du es sagen, wenn sich dein Körper wackelig anfühlt?',
            'Erinnere dein Kind daran: Es jemandem zu sagen ist mutig.',
            'Folge dem Plan deines Diabetesteams. Diese Geschichte gibt keine medizinischen Anweisungen.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Heute war ein schöner Tag. Ich habe im Park mit meinem Ball und meinem Lieblingsluftballon gespielt. Die Sonne war warm und die Wolken zogen langsam.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Nach einer Weile fühlte sich mein Körper anders an. Meine Hände zitterten und meine Beine fühlten sich müde an. Ich fühlte mich wackelig und ein bisschen gereizt.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Dann hat Wobbly mir Hallo gesagt. Wobbly hat eine weiche, runde Form. Wobbly ist neben mir geschwebt und bei mir geblieben.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Ich wusste, was zu tun ist. Ich habe sofort einer erwachsenen Person Bescheid gesagt. Ich habe gesagt: Mein Körper ist wackelig und ich bin müde.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Die erwachsene Person hat mir zugehört und ist bei mir geblieben. Gemeinsam haben wir meinen Plan befolgt. Ich habe mich hingesetzt und mich ausgeruht.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly ist in meiner Nähe geblieben und hat ein kleines, sanftes Winken gemacht. Dann hat Wobbly zum Abschied gewinkt und ist nach Hause geschwebt.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Bald hat sich mein Körper wieder stark angefühlt. Ich war stolz, weil ich es sofort jemandem gesagt habe. Es jemandem zu sagen ist mutig.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Morgen kann ich meinen Freunden und Freundinnen von Wobbly erzählen. Jeder hat manchmal wackelige Tage. Es hilft, über sie zu sprechen.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Jetzt habe ich ein großes Lächeln. Ich weiß, was ich tun kann, wenn Wobbly zu Besuch kommt. Ich sage es einer erwachsenen Person und wir befolgen meinen Plan.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Ein Hinweis für Erwachsene',
          prompts: [
            'Lies die Geschichte gemeinsam und mach nach jeder Seite eine Pause.',
            'Frage: Was hat das Kind getan, als sich sein Körper wackelig angefühlt hat?',
            'Frage: Was könnt ihr tun, wenn Wobbly zu Besuch kommt?',
            'Lade dein Kind ein, Wobbly zu malen und das Bild zur Geschichte zu legen.',
            'Diese Geschichte nutzt nur Fakt F6. Folge dem Plan deines Diabetesteams.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Heute war ein schöner Tag im Park. Ich habe mit meinem Ball und meinem Luftballon gespielt, und die Sonne wärmte mein Gesicht. Ich war fröhlich und voller Energie.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Nach einer Weile hat sich etwas verändert. Meine Hände zitterten und meine Beine fühlten sich schwer an. Mein Körper fühlte sich wackelig an, und ich war ein bisschen gereizt und müde. Ich kannte dieses Gefühl.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Dann hat Wobbly mir Hallo gesagt. Wobbly hat eine weiche, runde Form und ein freundliches Gesicht. Wobbly ist neben mir geschwebt und bei mir geblieben.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Ich habe mir gemerkt, was ich tun kann. Ich habe sofort einer erwachsenen Person Bescheid gesagt. Ich habe gesagt: Mein Körper ist wackelig und ich bin müde. Die erwachsene Person hat mir zugehört und ist ruhig geblieben.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Gemeinsam haben wir meinen Plan befolgt. Ich habe mich auf eine Bank gesetzt und mich ausgeruht. Die erwachsene Person ist in meiner Nähe geblieben und hat mir geholfen.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly ist in meiner Nähe geblieben und hat auf mich aufgepasst. Wobbly hat ein kleines, sanftes Winken gemacht. Es war schön, eine freundliche Wolke in der Nähe zu haben.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'Nach einer Weile hat sich mein Körper wieder stark angefühlt. Ich war ruhig und ausgeglichen. Ich habe die erwachsene Person angelächelt.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly hat zum Abschied gewinkt und ist zurück in den Himmel geschwebt. Ich habe auch gewinkt. Ich war stolz, weil ich es sofort jemandem gesagt habe.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Es jemandem zu sagen ist mutig. Es ist in Ordnung, zu sagen, wie sich dein Körper anfühlt. Erwachsene sind da, um zu helfen.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Später habe ich meinen Freunden und Freundinnen von Wobbly erzählt. Jeder hat manchmal wackelige Tage. Über sie zu sprechen kann helfen.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Jetzt weiß ich, was ich tun kann, wenn Wobbly zu Besuch kommt. Ich sage es einer erwachsenen Person und gemeinsam befolgen wir meinen Plan. Darauf kann ich stolz sein.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Ein Hinweis für Erwachsene',
          prompts: [
            'Lies die Geschichte gemeinsam oder lass dein Kind sie laut vorlesen.',
            'Frage: Warum hilft es, es sofort einer erwachsenen Person zu sagen?',
            'Frage: Wie ging es dem Kind, nachdem es jemandem davon erzählt hat?',
            'Lade dein Kind ein, eine Seite über einen eigenen wackeligen Tag hinzuzufügen.',
            'Diese Geschichte nutzt nur Fakt F6. Folge dem Plan deines Diabetesteams.'
          ]
        }
      ]
    }
  }
};
