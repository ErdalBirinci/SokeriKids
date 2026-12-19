// Listas de palabras y situaciones para los pasatiempos.
export default {
  words: {
    easy: ['ESTRELLA', 'VALOR', 'EQUIPO', 'JUEGO', 'BONDAD'],
    medium: ['ESTRELLA', 'VALOR', 'EQUIPO', 'JUEGO', 'BONDAD', 'FAMILIA', 'ESCUELA'],
    hard: ['ESTRELLA', 'VALOR', 'EQUIPO', 'JUEGO', 'BONDAD', 'FAMILIA', 'ESCUELA', 'AMIGOS', 'SONRISA']
  },
  situations: [
    { id: 's1', text: 'Monto en bici por primera vez.', feeling: 'proud' },
    { id: 's2', text: 'Leo un libro en un rincón tranquilo.', feeling: 'calm' },
    { id: 's3', text: 'Comparto mis juguetes con alguien.', feeling: 'happy' },
    { id: 's4', text: 'Saludo a una persona nueva de la clase.', feeling: 'brave' },
    { id: 's5', text: 'Alguien que quiero se muda a otra ciudad.', feeling: 'sad' },
    { id: 's6', text: 'Veo un regalo grande sobre la mesa.', feeling: 'excited' },
    { id: 's7', text: 'Hablo con alguien por primera vez.', feeling: 'shy' },
    { id: 's8', text: 'Tengo que leer en voz alta delante de la clase.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
