// Bulmaca kelime listeleri ve eşleştirme durumları.
export default {
  words: {
    easy: ['YILDIZ', 'CESUR', 'SEVGİ', 'OYUN', 'ARKADAŞ'],
    medium: ['YILDIZ', 'CESUR', 'SEVGİ', 'OYUN', 'ARKADAŞ', 'AİLE', 'OKUL'],
    hard: ['YILDIZ', 'CESUR', 'SEVGİ', 'OYUN', 'ARKADAŞ', 'AİLE', 'OKUL', 'DOST', 'MUTLULUK']
  },
  situations: [
    { id: 's1', text: 'Bisikletimi ilk kez sürüyorum.', feeling: 'proud' },
    { id: 's2', text: 'Sessiz bir köşede kitap okuyorum.', feeling: 'calm' },
    { id: 's3', text: 'Oyuncaklarımı bir arkadaşımla paylaşıyorum.', feeling: 'happy' },
    { id: 's4', text: 'Yeni bir sınıf arkadaşına merhaba diyorum.', feeling: 'brave' },
    { id: 's5', text: 'Arkadaşım başka bir şehre taşınıyor.', feeling: 'sad' },
    { id: 's6', text: 'Masanın üstünde büyük bir hediye görüyorum.', feeling: 'excited' },
    { id: 's7', text: 'Birisiyle ilk kez konuşuyorum.', feeling: 'shy' },
    { id: 's8', text: 'Sınıfın önünde yüksek sesle okumam gerekiyor.', feeling: 'worried' }
  ],
  feelingsForMatching: ['happy', 'proud', 'brave', 'calm', 'sad', 'angry'],
  shadowsProps: ['house', 'sun', 'tree', 'star'],
  dotsShapes: { '3-5': 'star', '6-8': 'heart', '9-12': 'house' }
};
