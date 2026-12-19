// Hikâye B: Pırıl Soru Soruyor. 6-8 yaş (8 sayfa) ve 9-12 yaş (10 sayfa), not sayfası dahil.
// Çocuk yalnızca F1-F5 ve F8 bilgileriyle yanıt verir.
// F1 bilgisi burada tıbbi yardımcı sözcüğü olmadan anlatılır; o sözcük yalnızca facts.js içinde geçer.
export default {
  title: 'Pırıl Soru Soruyor',
  versions: {
    '6-8': {
      pages: [
        { text: 'Bir gün Pırıl oynamaya geldi. Pırıl kocaman bir gülümsemesi olan küçük bir yıldızdır. Pırıl bana sordu: Tip 1 diyabet nedir?', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Ben de dedim: Bu, vücudumun kendi başına yeterince özel bir yardımcı üretememesi demektir. Bu yardımcı, vücudumun enerji için şekeri kullanmasına yardım eder.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Pırıl sordu: Bu bana birinden mi bulaştı? Ben de dedim: Hayır. Tip 1 diyabet birinden bulaşmaz.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Pırıl sordu: Bu neden oldu? Ben de dedim: Tip 1 diyabet yaptığım, yediğim ya da yapmadığım bir şeyden kaynaklanmaz. Bu kimsenin suçu değildir.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Pırıl sordu: Sana kim yardım ediyor? Ben de dedim: Bir diyabet ekibim ve bir bakım planım var. Yetişkinler planımı izlememe yardım eder.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Pırıl sordu: Hâlâ neler yapabilirsin? Ben de dedim: Okula gidebilirim, oynayabilirim ve spor yapabilirim. Arkadaşlarımla vakit geçirebilirim ve ekibim plan yapmama yardım eder.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Pırıl kocaman, sıcak bir gülümsemeyle gülümsedi. Sonra Pırıl ve ben güneş batana kadar topumla oynadık. Bütün öğleden sonra eğlendik.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Yetişkinler için not',
          prompts: [
            'Hikâyeyi birlikte okuyun ve çocuğunuzun hikâyedeki çocuğun rolünü almasına izin verin.',
            'Bu hikâyedeki çocuk yalnızca F1-F5 ve F8 bilgilerini kullanır.',
            'Sorun: Bir arkadaşınızın hangi soruyu sormasını isterdiniz?',
            'Çocuğunuzu Pırıl’ı çizmeye ve yeni bir soru eklemeye davet edin.',
            'Diyabet ekibinizin planını izleyin. Bu hikâye tıbbi talimat vermez.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Bir öğleden sonra, ben masada resim çizerken Pırıl ziyarete geldi. Pırıl, sıcak ve meraklı bir gülümsemesi olan küçük bir yıldız rehberdir. Pırıl’ın birçok sorusu vardı ve ben bunları yanıtlamaktan memnundum.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Pırıl sordu: Tip 1 diyabet nedir? Ben de dedim: Tip 1 diyabet, vücudumun kendi başına yeterince özel bir yardımcı üretememesi demektir. Bu yardımcı, vücudumun enerji için şekeri kullanmasına yardım eder. Basit açıklaması budur.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Pırıl sordu: Buna yediğim bir şey mi sebep oldu? Ben de dedim: Hayır. Tip 1 diyabet, bir çocuğun yaptığı, yediği ya da yapmadığı hiçbir şeyden kaynaklanmaz. Senin yediğin hiçbir şey de buna sebep olmadı.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Pırıl sordu: Bunu senden kapabilir miyim? Ben de dedim: Hayır. Tip 1 diyabet birinden bulaşmaz. Kimseye de bulaştırılamaz. Yani yine aynı sırayı paylaşabilir ve birlikte oynayabiliriz.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Pırıl sordu: Bu kimin suçu? Ben de dedim: Tip 1 diyabet kimsenin suçu değildir. Ne çocuğun suçudur ne de anne babanın. Kimse yanlış bir şey yapmadı.', scene: { name: 'sparkyQuestions', expression: 'brave' } },
        { text: 'Pırıl sordu: Sana kim yardım ediyor? Ben de dedim: Bir diyabet ekibim ve bir bakım planım var. Evdeki ve okuldaki yetişkinler planı izlememe yardım eder.', scene: { name: 'sparkyQuestions', expression: 'calm' } },
        { text: 'Pırıl sordu: Hâlâ neler yapabilirsin? Ben de dedim: Ekibimin desteği ve planlamasıyla okula gidebilirim, oynayabilirim ve spor yapabilirim. Arkadaşlarımla vakit geçirebilirim. Bunların hepsini yapıyorum.', scene: { name: 'sparkyQuestions', expression: 'happy' } },
        { text: 'Pırıl dikkatle dinledi. Pırıl dedi: Bana anlattığın için teşekkür ederim. Artık daha iyi anlıyorum. Pırıl’ın sormasına sevindim ve soruları yanıtlamak beni gururlandırdı.', scene: { name: 'sparkyQuestions', expression: 'proud' } },
        { text: 'Sonra Pırıl ve ben güneş batana kadar topumla oynadık. Üç komik kurallı bir oyun uydurup güldük. Eve kocaman bir gülümsemeyle ve içim sıcacık dönerek gittim.', scene: { name: 'playTogether', expression: 'excited' } },
        {
          kind: 'note',
          title: 'Yetişkinler için not',
          prompts: [
            'Hikâyeyi birlikte okuyun ya da çocuğunuzun yüksek sesle okumasına izin verin.',
            'Bu hikâyedeki çocuk yalnızca F1-F5 ve F8 bilgilerini kullanır.',
            'Sorun: Arkadaşların en sık hangi soruyu sorduğunu düşünüyorsunuz?',
            'Sorun: Bu soruyu kendi sözlerinizle nasıl yanıtlarsınız?',
            'Çocuğunuzu Pırıl için yeni bir soru eklemeye ve onu yanıtlamaya davet edin.',
            'Diyabet ekibinizin planını izleyin. Bu hikâye tıbbi talimat vermez.'
          ]
        }
      ]
    }
  }
};
