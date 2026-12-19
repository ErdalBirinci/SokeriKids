// Pages école et entourage. Sans consignes médicales.
// Les phrases de santé utilisent seulement les faits F1-F5 et F8.
export default {
  teacher: {
    title: 'Note pour l’équipe pédagogique',
    intro: 'Dans ta classe, il y a un enfant qui a le diabète de type 1. Cette page est un petit guide pour la classe. Elle ne donne pas de consignes médicales.',
    points: [
      'Demande à la famille le plan écrit de son équipe de diabétologie.',
      'Suis le plan écrit. La famille et l’équipe de diabétologie l’ont préparé pour cet enfant.',
      'Laisse l’enfant répondre à ses besoins comme le plan le décrit, sans demander la permission devant la classe.',
      'Ne laisse jamais seul un enfant qui ne se sent pas bien. Envoie un camarade chercher un autre adulte.',
      'Contacte la famille ou les services d’urgence locaux quand tu ne sais pas quoi faire.',
      'Si la classe pose des questions, utilise des mots simples de l’affiche pour ma classe.'
    ],
    closing: 'Le plan écrit de la famille et de l’équipe de diabétologie reste toujours le guide.'
  },
  caregiverCard: {
    title: 'Fiche pour les grands-parents et les proches',
    intro: 'Remplis cette fiche avec la famille. Garde-la près du téléphone ou dans ton sac.',
    contactLines: ['Contact de la famille', 'Deuxième contact de la famille', 'Quelque chose qui aide l’enfant à se calmer'],
    emergencyLabel: 'Numéro d’urgence',
    planLine: 'Suis le plan écrit de la famille et de l’équipe de diabétologie.',
    note: 'Demande à la famille le plan écrit avant de t’occuper de l’enfant.'
  },
  sibling: {
    title: 'Page pour les frères et sœurs',
    intro: 'Ta sœur ou ton frère a le diabète de type 1. Voici ce que ça veut dire, avec des mots simples.',
    facts: [
      'Le diabète de type 1 veut dire que le corps ne fabrique pas assez d’aide spéciale tout seul. Cette aide permet au corps d’utiliser le sucre et d’avoir de l’énergie.',
      'Rien de ce que ta sœur ou ton frère a fait, mangé ou pas fait ne l’a causé.',
      'Le diabète de type 1 ne s’attrape pas de ta sœur ou ton frère, et toi non plus tu ne peux pas le lui transmettre.',
      'Ce n’est la faute de personne, ni de ta sœur ou ton frère ni de tes parents.',
      'Ta sœur ou ton frère peut toujours jouer, aller à l’école et s’amuser avec toi.'
    ],
    activityTitle: 'Activité\u202F: Le dessin de notre équipe',
    activitySteps: [
      'Dessine ta famille et les personnes qui t’aident.',
      'Ajoute un cœur à côté de chaque personne.',
      'Choisis une chose gentille que vous pouvez faire ensemble cette semaine.'
    ]
  },
  classPoster: {
    title: 'Affiche pour ma classe',
    heading: 'Dans ma classe, un enfant a le diabète de type 1',
    facts: [
      'Le diabète de type 1 veut dire que le corps ne fabrique pas assez d’aide spéciale tout seul. Cette aide permet au corps d’utiliser le sucre et d’avoir de l’énergie.',
      'Ça n’arrive pas à cause de quelque chose qu’un enfant a fait, mangé ou pas fait.',
      'Ça ne s’attrape pas d’une autre personne et personne ne peut le transmettre.',
      'Ce n’est la faute de personne.',
      'Un enfant qui a le diabète de type 1 a une équipe de diabétologie et un plan de soins. Les adultes aident à suivre le plan.',
      'Les enfants qui ont le diabète de type 1 peuvent aller à l’école, jouer, faire du sport et passer du temps avec leurs amis et amies.'
    ],
    footer: 'Chacun peut aider en étant gentil.'
  },
  bagList: {
    title: 'La liste de mon sac',
    intro: 'Écris les choses que ton plan dit d’apporter. Garde cette liste dans ton sac.',
    lineLabel: 'Les choses que mon plan dit d’apporter',
    lineCount: 8,
    note: 'Remplis-la avec ton équipe de diabétologie.'
  }
};
