// Listes de mots et situations pour les jeux.
export default {
  words: {
    easy: ['ETOILE', 'COURAGE', 'EQUIPE', 'JEU', 'SOURIRE'],
    medium: ['ETOILE', 'COURAGE', 'EQUIPE', 'JEU', 'SOURIRE', 'FAMILLE', 'ECOLE'],
    hard: ['ETOILE', 'COURAGE', 'EQUIPE', 'JEU', 'SOURIRE', 'FAMILLE', 'ECOLE', 'AMIS', 'CONFIANCE']
  },
  situations: [
    { id: 's1', text: 'Je fais du vélo pour la première fois.', feeling: 'proud' },
    { id: 's2', text: 'Je lis un livre dans un coin tranquille.', feeling: 'calm' },
    { id: 's3', text: 'Je partage mes jouets avec quelqu’un.', feeling: 'happy' },
    { id: 's4', text: 'Je dis bonjour à une nouvelle personne de la classe.', feeling: 'brave' },
    { id: 's5', text: 'Quelqu’un que j’aime déménage dans une autre ville.', feeling: 'sad' },
    { id: 's6', text: 'Je vois un grand cadeau sur la table.', feeling: 'excited' },
    { id: 's7', text: 'Je parle à quelqu’un pour la première fois.', feeling: 'shy' },
    { id: 's8', text: 'Je dois lire à voix haute devant la classe.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
