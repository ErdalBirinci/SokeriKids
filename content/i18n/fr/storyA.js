// Histoire A\u202F: Wobbly vient en visite. Nombre de pages avec la note finale\u202F: 8 / 10 / 12.
// Utilise seulement le fait F6. Pas de détails de traitement, de quantités ni de nombres.
// Aucune forme genrée à la première personne\u202F; Wobbly n’a ni pronom ni article genré.
export default {
  title: 'Wobbly vient en visite',
  versions: {
    '3-5': {
      pages: [
        { text: 'Aujourd’hui, la journée a été très amusante. J’ai joué au parc avec mon ballon.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Ensuite, mon corps a été tout mou et tout tremblant. Wobbly m’a dit bonjour.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'J’ai tout de suite prévenu la personne adulte qui m’accompagne. Je lui ai dit\u202F: Mon corps tremble.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Ensemble, nous avons suivi mon plan. J’ai fait une pause au calme.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly m’a dit au revoir de la main. Mon corps a retrouvé sa force.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'J’ai ressenti de la fierté d’avoir prévenu quelqu’un. Prévenir quelqu’un, ça aide.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Je peux aussi parler de Wobbly aux autres. J’ai un grand sourire.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Une note pour les adultes',
          prompts: [
            'Lis l’histoire lentement. Laisse ton enfant montrer Wobbly.',
            'Demande\u202F: Comment se sent l’enfant quand Wobbly vient en visite\u202F?',
            'Demande\u202F: À qui peux-tu le dire quand ton corps se sent tout mou\u202F?',
            'Rappelle à ton enfant\u202F: prévenir un adulte, c’est courageux.',
            'Suis le plan de ton équipe de diabétologie. Cette histoire ne donne pas de consignes médicales.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Aujourd’hui, la journée a été amusante. J’ai joué au parc avec mon ballon et mon ballon de baudruche préféré. Le soleil était chaud et les nuages avançaient lentement.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Au bout d’un moment, mon corps a été différent. Mes mains tremblaient et mes jambes étaient lourdes. Mon corps était tout mou et j’étais un peu de mauvaise humeur.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Alors Wobbly m’a dit bonjour. Wobbly a une forme douce et ronde. Wobbly a flotté près de moi et m’a tenu compagnie.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Je savais quoi faire. J’ai tout de suite prévenu mon adulte. Je lui ai dit\u202F: Mon corps tremble et je me sens sans force.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Mon adulte m’a écouté et a attendu près de moi. Ensemble, nous avons suivi mon plan. J’ai pris un moment de repos.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly a attendu près de moi et m’a fait un petit signe doux. Ensuite Wobbly m’a dit au revoir de la main et a flotté vers la maison.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Très vite, mon corps a retrouvé de la force. J’ai ressenti de la fierté d’avoir prévenu tout de suite. Prévenir quelqu’un, c’est un geste courageux.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Demain, je peux parler de Wobbly à mes amis et amies. Tout le monde a parfois des journées toutes molles. En parler, ça fait du bien.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Maintenant, j’ai un grand sourire. Je sais quoi faire quand Wobbly vient en visite. Je préviens un adulte et nous suivons mon plan ensemble.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Une note pour les adultes',
          prompts: [
            'Lis l’histoire en famille et fais une pause après chaque page.',
            'Demande\u202F: Qu’est-ce que l’enfant a fait quand son corps était tout mou\u202F?',
            'Demande\u202F: Que pouvez-vous faire quand Wobbly vient en visite\u202F?',
            'Invite ton enfant à dessiner Wobbly et à ajouter le dessin à l’histoire.',
            'Cette histoire utilise seulement le fait F6. Suis le plan de ton équipe de diabétologie.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Aujourd’hui, la journée a été amusante au parc. J’ai joué avec mon ballon et mon ballon de baudruche, et le soleil chauffait mon visage. J’avais de la joie et beaucoup d’énergie.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Au bout d’un moment, quelque chose a changé. Mes mains tremblaient et mes jambes étaient très lourdes. Mon corps était tout mou, et j’avais un peu de mauvaise humeur et de la fatigue. Je connaissais cette sensation.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Alors Wobbly m’a dit bonjour. Wobbly a une forme douce et ronde, avec un visage gentil. Wobbly a flotté à côté de moi et m’a tenu compagnie.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'J’ai retrouvé ce que je peux faire. J’ai tout de suite prévenu mon adulte. Je lui ai dit\u202F: Mon corps tremble et je me sens sans force. Mon adulte m’a écouté et a gardé son calme.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Ensemble, nous avons suivi mon plan. J’ai trouvé une place sur un banc et j’ai pris un moment de repos. Mon adulte a attendu près de moi et m’a apporté son aide.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly a attendu près de moi et a veillé sur moi. Wobbly m’a fait un petit signe doux. C’était agréable d’avoir un nuage amical près de moi.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'Au bout d’un moment, mon corps a retrouvé de la force. J’avais du calme et de la stabilité. J’ai souri à mon adulte.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Wobbly m’a dit au revoir de la main et a flotté vers le ciel. J’ai dit au revoir de la main aussi. J’ai ressenti de la fierté d’avoir prévenu tout de suite.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Prévenir quelqu’un, c’est un geste courageux. C’est bien de dire comment se sent ton corps. Les adultes sont là pour aider.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Plus tard, j’ai parlé de Wobbly à mes amis et amies. Tout le monde a parfois des journées toutes molles. En parler peut aider.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Maintenant, je sais quoi faire quand Wobbly vient en visite. Je préviens un adulte et nous suivons mon plan ensemble. Je peux en ressentir de la fierté.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Une note pour les adultes',
          prompts: [
            'Lis l’histoire en famille ou invite ton enfant à la lire à voix haute.',
            'Demande\u202F: Pourquoi est-ce utile de prévenir tout de suite un adulte\u202F?',
            'Demande\u202F: Comment était l’enfant après avoir prévenu quelqu’un\u202F?',
            'Invite ton enfant à ajouter une page sur une journée où son corps était tout mou.',
            'Cette histoire utilise seulement le fait F6. Suis le plan de ton équipe de diabétologie.'
          ]
        }
      ]
    }
  }
};
