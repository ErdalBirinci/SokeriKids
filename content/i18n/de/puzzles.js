// Wortlisten und Situationen für die Rätsel.
export default {
  words: {
    easy: ['STERN', 'MUT', 'TEAM', 'SPIEL', 'FREUNDE'],
    medium: ['STERN', 'MUT', 'TEAM', 'SPIEL', 'FREUNDE', 'FAMILIE', 'SCHULE'],
    hard: ['STERN', 'MUT', 'TEAM', 'SPIEL', 'FREUNDE', 'FAMILIE', 'SCHULE', 'LÄCHELN', 'GLÜCK']
  },
  situations: [
    { id: 's1', text: 'Ich fahre zum ersten Mal Fahrrad.', feeling: 'proud' },
    { id: 's2', text: 'Ich lese ein Buch in einer ruhigen Ecke.', feeling: 'calm' },
    { id: 's3', text: 'Ich teile mein Spielzeug mit jemandem.', feeling: 'happy' },
    { id: 's4', text: 'Ich sage einem neuen Kind in der Klasse Hallo.', feeling: 'brave' },
    { id: 's5', text: 'Jemand, den ich mag, zieht in eine andere Stadt.', feeling: 'sad' },
    { id: 's6', text: 'Ich sehe ein großes Geschenk auf dem Tisch.', feeling: 'excited' },
    { id: 's7', text: 'Ich spreche zum ersten Mal mit jemandem.', feeling: 'shy' },
    { id: 's8', text: 'Ich muss vor der Klasse laut vorlesen.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
