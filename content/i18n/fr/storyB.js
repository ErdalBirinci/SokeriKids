// Histoire B\u202F: Sparky pose des questions. Pour 6-8 ans (8 pages) et 9-12 ans (10 pages), note finale comprise.
// L’enfant répond avec les faits F1-F5 et F8 seulement.
// Le fait F1 est formulé ici sans le mot médical, qui n’apparaît que dans facts.js.
export default {
  title: 'Sparky pose des questions',
  versions: {
    '6-8': {
      pages: [
        { text: 'Un jour, Sparky a eu envie de jouer. Sparky a une forme de petite étoile et un grand sourire. Sparky m’a demandé\u202F: Qu’est-ce que le diabète de type 1\u202F?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Je lui ai dit\u202F: Ça veut dire que mon corps ne fabrique pas assez d’aide spéciale tout seul. Cette aide permet à mon corps d’utiliser le sucre et d’avoir de l’énergie.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky m’a demandé\u202F: Est-ce que tu me l’as attrapé\u202F? Je lui ai dit\u202F: Non. Le diabète de type 1 ne s’attrape pas d’une autre personne.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky m’a demandé\u202F: Pourquoi c’est arrivé\u202F? Je lui ai dit\u202F: Le diabète de type 1 n’est pas causé par quelque chose que j’ai fait, mangé ou pas fait. Ce n’est la faute de personne.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky m’a demandé\u202F: Qui t’aide\u202F? Je lui ai dit\u202F: J’ai une équipe de diabétologie et un plan de soins. Les adultes m’aident à suivre mon plan.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky m’a demandé\u202F: Que peux-tu encore faire\u202F? Je lui ai dit\u202F: Je peux aller à l’école, jouer et faire du sport. Je peux aussi passer du temps avec mes amis et amies, et mon équipe m’aide à organiser.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky a eu un grand sourire chaleureux. Ensuite Sparky et moi avons joué au ballon jusqu’au coucher du soleil. Nous avons passé tout l’après-midi à nous amuser.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Une note pour les adultes',
          prompts: [
            'Lis l’histoire en famille et laisse ton enfant prendre le rôle de l’enfant.',
            'L’enfant de cette histoire utilise seulement les faits F1 à F5 et F8.',
            'Demande\u202F: Quelle question aimerais-tu qu’on te pose\u202F?',
            'Invite ton enfant à dessiner Sparky et à ajouter une nouvelle question.',
            'Suis le plan de ton équipe de diabétologie. Cette histoire ne donne pas de consignes médicales.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Un après-midi, Sparky a eu envie de me voir pendant que je dessinais à table. Sparky a une forme de petite étoile, avec un sourire chaleureux et curieux. Sparky avait beaucoup de questions et j’ai eu du plaisir à répondre.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky m’a demandé\u202F: Qu’est-ce que le diabète de type 1\u202F? Je lui ai dit\u202F: Le diabète de type 1 veut dire que mon corps ne fabrique pas assez d’aide spéciale tout seul. Cette aide permet à mon corps d’utiliser le sucre et d’avoir de l’énergie. C’est l’explication simple.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky m’a demandé\u202F: Est-ce que c’est quelque chose que j’ai mangé qui l’a causé\u202F? Je lui ai dit\u202F: Non. Le diabète de type 1 n’est pas causé par quelque chose qu’un enfant a fait, mangé ou pas fait. Rien de ce que tu as mangé ne l’a causé non plus.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky m’a demandé\u202F: Est-ce que je peux l’attraper de toi\u202F? Je lui ai dit\u202F: Non. Le diabète de type 1 ne s’attrape pas d’une autre personne. Il ne se transmet à personne. Alors on peut encore partager une table et jouer ensemble.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky m’a demandé\u202F: À qui la faute\u202F? Je lui ai dit\u202F: Le diabète de type 1 n’est la faute de personne. Ce n’est la faute ni de l’enfant ni des parents. Personne n’a rien fait de mal.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Sparky m’a demandé\u202F: Qui t’aide\u202F? Je lui ai dit\u202F: J’ai une équipe de diabétologie et un plan de soins. Les adultes à la maison et à l’école m’aident à suivre le plan.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Sparky m’a demandé\u202F: Que peux-tu encore faire\u202F? Je lui ai dit\u202F: Avec le soutien et l’organisation de mon équipe, je peux aller à l’école, jouer et faire du sport. Je peux aussi passer du temps avec mes amis et amies. Je fais toutes ces choses.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Sparky a écouté avec attention. Sparky m’a dit\u202F: Merci de me l’avoir expliqué. Maintenant, je comprends mieux. J’ai eu de la joie que Sparky pose ces questions, et répondre m’a donné de la fierté.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Ensuite Sparky et moi avons joué au ballon jusqu’au coucher du soleil. Nous avons ri et inventé un jeu avec trois règles rigolotes. J’ai retrouvé la maison avec un grand sourire et une sensation chaleureuse.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Une note pour les adultes',
          prompts: [
            'Lis l’histoire en famille ou invite ton enfant à la lire à voix haute.',
            'L’enfant de cette histoire utilise seulement les faits F1 à F5 et F8.',
            'Demande\u202F: Quelle question les amis posent-ils le plus souvent, à ton avis\u202F?',
            'Demande\u202F: Comment pourrais-tu répondre à cette question avec tes propres mots\u202F?',
            'Invite ton enfant à ajouter une nouvelle question pour Sparky et à y répondre.',
            'Suis le plan de ton équipe de diabétologie. Cette histoire ne donne pas de consignes médicales.'
          ]
        }
      ]
    }
  }
};
