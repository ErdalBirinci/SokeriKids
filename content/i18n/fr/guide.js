// Guide de bienvenue pour les familles\u202F: 8 pages imprimables pour les parents et les proches.
// Types de blocs\u202F: p (paragraphe), h (sous-titre), list (éléments), examples (éléments avec âge et texte),
// lines (étiquettes avec ligne), questions (questions), note (encadré).
// Sans consignes médicales. Les phrases de santé utilisent seulement les faits F1-F8.
export default {
  title: 'Guide de bienvenue pour les familles',
  pages: [
    {
      id: 'welcome',
      title: 'Bienvenue\u202F: d’autres familles vivent la même chose',
      blocks: [
        { type: 'p', text: 'Le diagnostic de diabète de type 1 apporte beaucoup de choses nouvelles en même temps. Ce guide est un point de départ calme pour les adultes qui entourent un enfant.' },
        { type: 'p', text: 'D’autres familles sont passées par là avant vous, et votre équipe de diabétologie est là pour vous aider.' },
        { type: 'h', text: 'Les émotions sont normales' },
        { type: 'p', text: 'Il est normal de ressentir de l’inquiétude, de la tristesse, de la fatigue ou même de la colère après un diagnostic. Votre enfant peut ressentir tout cela aussi, parfois dans la même journée.' },
        { type: 'list', items: ['Avancez un jour à la fois.', 'Demandez de l’aide quand vous en avez besoin.', 'Gardez des routines simples et prévisibles quand c’est possible.'] },
        { type: 'note', text: 'Ce guide offre du réconfort et des idées. Il ne remplace pas les conseils de votre équipe de diabétologie.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'Quoi dire à votre enfant',
      blocks: [
        { type: 'p', text: 'Les enfants comprennent plus qu’on ne le pense et remarquent quand les adultes s’inquiètent. Des mots simples et vrais aident un enfant à se sentir en sécurité.' },
        { type: 'h', text: '3-5 ans' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Ton corps a besoin d’un coup de main de son équipe de soins, et on va faire ça ensemble.' },
            { band: '3-5', text: 'Ce n’est pas à cause de quelque chose que tu as fait ou dit.' },
            { band: '3-5', text: 'Tu peux encore jouer, recevoir des câlins et rester toi-même.' }
          ]
        },
        { type: 'h', text: '6-8 ans' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'Le diabète de type 1 veut dire que ton corps ne fabrique pas assez d’aide spéciale tout seul. Cette aide permet à ton corps d’utiliser le sucre et d’avoir de l’énergie.' },
            { band: '6-8', text: 'Ce n’est pas toi qui as causé ça, et nous non plus.' },
            { band: '6-8', text: 'Certaines choses vont changer, et on va les apprendre avec notre équipe.' },
            { band: '6-8', text: 'Tu peux me parler de tout, même des émotions difficiles.' }
          ]
        },
        { type: 'h', text: '9-12 ans' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'Le diabète de type 1 est quelque chose que ton corps a, ce n’est pas qui tu es.' },
            { band: '9-12', text: 'Rien de ce que tu as mangé, fait ou dit ne l’a causé, et personne ne peut l’attraper de toi.' },
            { band: '9-12', text: 'Ton équipe a un plan pour toi, et on va apprendre à le suivre ensemble.' },
            { band: '9-12', text: 'Tu peux encore aller à l’école, faire du sport et voir tes amis et amies.' }
          ]
        },
        { type: 'p', text: 'Utilisez vos propres mots. Des phrases courtes et vraies suffisent.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Émotions après le diagnostic',
      blocks: [
        { type: 'p', text: 'L’inquiétude, la culpabilité et la fatigue sont fréquentes chez les parents après un diagnostic. Certains jours pèsent lourd. Cela ne veut pas dire que vous faites quelque chose de mal.' },
        {
          type: 'list',
          items: [
            'Inquiétude\u202F: vous pensez peut-être à votre enfant tout le temps. Écrire vos questions pour l’équipe peut aider.',
            'Culpabilité\u202F: il est facile de se demander ce qu’on aurait pu faire autrement. Le diabète de type 1 n’est la faute de personne.',
            'Fatigue\u202F: les nuits coupées et les nouvelles routines sont dures. Demandez une aide pratique à votre entourage et à vos amis et amies.'
          ]
        },
        { type: 'p', text: 'Du soutien existe. Dites à votre équipe de diabétologie comment vous vous sentez. Demandez de l’aide pour les émotions, un accompagnement ou des groupes de parents. Beaucoup d’équipes ont une personne qui sait écouter.' },
        { type: 'p', text: 'Vous avez aussi le droit de prendre soin de vous. Un adulte reposé est un soutien plus fort pour un enfant.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Frères et sœurs',
      blocks: [
        { type: 'p', text: 'Les frères et sœurs peuvent ressentir de la fierté, de l’inquiétude, de la jalousie ou trouver que leur place est plus petite. Toutes ces émotions sont normales.' },
        {
          type: 'list',
          items: [
            'Donnez à chaque enfant un moment rien qu’avec vous, même quelques minutes par jour.',
            'Laissez les frères et sœurs poser des questions et répondez simplement.',
            'Invitez-les à aider de petites façons sûres, comme choisir une histoire à lire.',
            'Rappelez-leur que le diabète de type 1 n’est causé par rien de ce que fait ou a fait quiconque.'
          ]
        },
        { type: 'p', text: 'Les frères et sœurs peuvent utiliser la page pour les frères et sœurs de ce kit. Elle explique l’essentiel avec des mots simples et propose une petite activité.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Grands-parents et proches',
      blocks: [
        { type: 'p', text: 'Les grands-parents, les autres membres de la famille, les voisins et les personnes qui gardent l’enfant sont une part importante de son univers. Ils peuvent avoir leurs propres questions et inquiétudes.' },
        { type: 'p', text: 'Donnez aux proches le plan écrit de votre équipe de diabétologie. Donnez aussi la fiche pour les grands-parents et les proches de la section École et entourage. Remplissez les contacts de la famille ensemble.' },
        {
          type: 'list',
          items: [
            'Partagez le plan écrit de votre équipe de diabétologie et demandez aux proches de le suivre.',
            'Remplissez la fiche pour les grands-parents et les proches avec les contacts de la famille.',
            'Dites aux proches ce que l’enfant aime faire pour se réconforter, comme écouter une histoire ou recevoir un câlin.',
            'Invitez les proches à une visite de l’équipe ou à un court appel avec votre équipe s’ils peuvent participer.'
          ]
        },
        { type: 'p', text: 'La fiche pour les grands-parents et les proches a un espace pour les noms des contacts et une ligne étiquetée pour le numéro d’urgence.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'L’école et les amis',
      blocks: [
        { type: 'p', text: 'L’école tient une grande place dans la vie d’un enfant. Une conversation courte et calme avec l’équipe pédagogique peut faciliter les premiers jours.' },
        {
          type: 'list',
          items: [
            'Donnez à l’équipe pédagogique le plan écrit de votre équipe de diabétologie.',
            'Utilisez la note pour l’équipe pédagogique de la section École et entourage comme page de présentation.',
            'Dites à l’équipe pédagogique comment votre enfant aime être accompagné en classe.',
            'Utilisez l’affiche pour ma classe pour aider à comprendre avec des mots simples.',
            'Utilisez la liste de mon sac avec votre équipe pour vous rappeler ce que le plan dit d’apporter.'
          ]
        },
        { type: 'p', text: 'Les amis peuvent poser des questions. Des faits simples et une voix calme aident. La plupart des enfants veulent surtout savoir que leur ami ou amie reste leur ami ou amie.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Questions à poser à votre équipe de diabétologie',
      blocks: [
        { type: 'p', text: 'Écrivez vos questions avant une visite. Vous pouvez aussi utiliser les lignes ci-dessous pour les numéros de téléphone.' },
        {
          type: 'questions',
          items: [
            'Quel est notre plan de soins, en mots simples\u202F?',
            'Qui devons-nous appeler en premier, et à quel numéro\u202F?',
            'Que doit savoir l’école sur le plan\u202F?',
            'Que devons-nous dire aux autres proches\u202F?',
            'Que dit le plan sur les jours de sport et de jeu\u202F?',
            'Que dit le plan sur les sorties scolaires\u202F?',
            'Comment joindre l’équipe la nuit ou le week-end\u202F?',
            'À quoi doit ressembler notre plan d’urgence\u202F?',
            'Pouvons-nous avoir un plan écrit pour l’école et les proches\u202F?',
            'Existe-t-il des groupes de soutien pour les parents que vous recommandez\u202F?',
            'Pouvez-vous nous aider à parler avec l’école de notre enfant\u202F?',
            'Que doivent savoir les frères et sœurs\u202F?',
            'À quelle fréquence sont les contrôles, et qui allons-nous voir\u202F?',
            'Quels formulaires ou courriers faut-il pour l’école\u202F?',
            'Quel est le meilleur moyen de vous envoyer nos questions entre les visites\u202F?'
          ]
        },
        { type: 'lines', items: ['Téléphone de l’équipe de diabétologie', 'Téléphone hors horaires', 'Contact de l’école'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'Comment utiliser ce kit avec votre enfant',
      blocks: [
        { type: 'p', text: 'Laissez votre enfant choisir l’activité qui vient en premier. Les coloriages, les jeux et les histoires sont là pour être choisis librement.' },
        {
          type: 'list',
          items: [
            'Proposez deux ou trois choix et laissez votre enfant décider.',
            'Ne forcez jamais une page ni une conversation. Laissez tomber et revenez plus tard.',
            'Arrêtez quand votre enfant semble fatigué ou veut faire autre chose.',
            'Lisez les histoires dans l’ordre que votre enfant préfère et laissez votre enfant raconter l’histoire avec ses propres mots.',
            'Gardez un ton calme et ludique. Ce kit est là pour le réconfort et le plaisir.'
          ]
        },
        { type: 'p', text: 'Vous pouvez imprimer les pages dont vous avez besoin depuis le Pack à imprimer, ou directement depuis chaque section. N’imprimez que ce que vous allez utiliser.' }
      ]
    }
  ]
};
