// Tehtävien sanalistat ja yhdistämistilanteet.
export default {
  words: {
    easy: ['TÄHTI', 'ROHKEA', 'PELI', 'YSTÄVÄ', 'ILO'],
    medium: ['TÄHTI', 'ROHKEA', 'PELI', 'YSTÄVÄ', 'ILO', 'PERHE', 'KOULU'],
    hard: ['TÄHTI', 'ROHKEA', 'PELI', 'YSTÄVÄ', 'ILO', 'PERHE', 'KOULU', 'KAVERI', 'HYMY']
  },
  situations: [
    { id: 's1', text: 'Ajan pyörällä ensimmäistä kertaa.', feeling: 'proud' },
    { id: 's2', text: 'Luen kirjaa rauhallisessa nurkassa.', feeling: 'calm' },
    { id: 's3', text: 'Jaan leluni jonkun kanssa.', feeling: 'happy' },
    { id: 's4', text: 'Sanon hei uudelle luokkatoverille.', feeling: 'brave' },
    { id: 's5', text: 'Joku, josta pidän, muuttaa toiseen kaupunkiin.', feeling: 'sad' },
    { id: 's6', text: 'Näen pöydällä suuren lahjan.', feeling: 'excited' },
    { id: 's7', text: 'Puhun jonkun kanssa ensimmäistä kertaa.', feeling: 'shy' },
    { id: 's8', text: 'Minun täytyy lukea ääneen luokan edessä.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
