// Puzzle word lists and matching situations.
// Words: positive, neutral vocabulary, at least 3 letters, no health words.
// Situations: neutral everyday scenes, each paired with one feeling id from feelings.js.
export default {
  words: {
    easy: ['STAR', 'BRAVE', 'TEAM', 'PLAY', 'KIND'],
    medium: ['STAR', 'BRAVE', 'TEAM', 'PLAY', 'KIND', 'FAMILY', 'SCHOOL'],
    hard: ['STAR', 'BRAVE', 'TEAM', 'PLAY', 'KIND', 'FAMILY', 'SCHOOL', 'FRIEND', 'SMILE']
  },
  situations: [
    { id: 's1', text: 'I ride my bike for the first time.', feeling: 'proud' },
    { id: 's2', text: 'I read a book in a quiet corner.', feeling: 'calm' },
    { id: 's3', text: 'I share my toys with a friend.', feeling: 'happy' },
    { id: 's4', text: 'I say hello to a new classmate.', feeling: 'brave' },
    { id: 's5', text: 'My friend moves to a new town.', feeling: 'sad' },
    { id: 's6', text: 'I see a big present on the table.', feeling: 'excited' },
    { id: 's7', text: 'I talk to someone for the first time.', feeling: 'shy' },
    { id: 's8', text: 'I must read in front of the class.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
