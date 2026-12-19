// Yasaklı içerik terimleri: Türkçe (L1-L14).
// Yalnızca güvenlik ağıdır; bu kontrol ana dili konuşan ya da uzman incelemesinin yerini tutmaz.
// Desenler, Türkçe küçük harfe çevrilmiş metin üzerinde aranır (tr: İ -> i, I -> ı).
export default {
  locale: 'tr',
  insulin: /\binsülin(?:i|in|ler|leri)?\b/,
  terms: {
    // L1: doz / ünite / enjeksiyon talimatı
    L1: [
      /\bdoz(?:aj|u|lar|ları)?\b/,
      /\bünite(?:si|leri)?\b/,
      /\benjeksiyon(?:u|lar|ları)?\b/,
      /\biğne(?:si|ler|leri|yle)?\b/,
      /\bşırınga(?:sı|lar|ları)?\b/
    ],
    // L2: şeker ölçüm birimleri ve ölçüm sözcükleri
    L2: [
      /\bmg\s*\/\s*dl\b/,
      /\bmmol\s*\/\s*l\b/,
      /\bkan şekeri (?:ölçüm|ölçer|değer|değeri|sayı|sayısı|seviye|seviyesi)\b/,
      /\bşeker ölç(?:üm|er|me|mek)\b/,
      /\bglukoz\b/,
      /\bglikoz\b/
    ],
    // L3: iyi ya da kötü yiyecek
    L3: [
      /\b(?:iyi|kötü) (?:yiyecek|yemek|besin|gıda)/,
      /\b(?:zararlı|yasak) (?:yiyecek|yemek|besin|gıda)/,
      /\bsağlıklı (?:yiyecek|yemek|besin|gıda)/,
      /\bşeker (?:yemek|yemesi|yedi|yiyor)\b/
    ],
    // L4: iyi ya da kötü sayı, değer, sonuç
    L4: [
      /\b(?:iyi|kötü) (?:sayı|değer|sonuç)/,
      /\b(?:yüksek|düşük) (?:sayı|değer|sonuç|şeker)\b/,
      /\bkötü (?:gün|günler|kontrol)\b/,
      /\bmükemmel (?:gün|günler|kontrol)\b/
    ],
    // L5: hile, yaramazlık, yasak yiyecek
    L5: [
      /\bhile(?:ci|siz|cilik)?\b/,
      /\byaramaz(?:lık|lar|dı)?\b/,
      /\byasak (?:yiyecek|yemek|besin)/,
      /\bkaçamak\b/
    ],
    // L6: kişi için "diyabetik" ya da "şeker hastası" adı
    L6: [
      /\bdiyabetik(?:ler)?\b/,
      /\bşeker hastası\b/,
      /\bdiyabetliler\b/,
      /\b(?:bir|bu|o|benim|bizim|senin) diyabetli\b/
    ],
    // L7: kişi olarak "hasta"
    L7: [
      /\bhasta(?:lar|ları|sı|nın|ya|yı)?\b/,
      /\bhasta (?:bakım|eğitim|dosya|kayıt)/,
      /\b(?:bir|bu|o|benim) hasta\b/
    ],
    // L8: hasta / hastalık / keyifsiz
    L8: [
      /\bhastal(?:ık|ıklar|ığı|ıklı)\b/,
      /\bhasta\b/,
      /\brahatsızlan(?:ma|mak|dı|ıyor)\b/,
      /\bkeyifsiz(?:lik)?\b/
    ],
    // L9: hastalık adı olarak
    L9: [
      /\bhastalık(?:lar)?\b/,
      /\brahatsızlık(?:lar)?\b/,
      /\bsendrom\b/
    ],
    // L10: acı çekme
    L10: [
      /\b(?:acı|sıkıntı|zorluk) çek(?:iyor|en|mek|tiği)\b/,
      /\bıstırap\b/,
      /\bperişan\b/
    ],
    // L11: kurban / mağdur
    L11: [
      /\bmağdur(?:lar|u|iyet)?\b/,
      /\bkurban(?:lar|ı)?\b/,
      /\bmazlum\b/
    ],
    // L12: yük olma
    L12: [
      /\byük ol(?:mak|ur|uyor|du)\b/,
      /\bkendini yük\b/,
      /\bailesine yük\b/,
      /\bağırlık (?:yapıyor|oluyor|veriyor)\b/
    ],
    // L13: tedavi / iyileşme / geçer
    L13: [
      /\btedavi(?:si|ye|siyle|siz)?\b/,
      /\biyileş(?:ir|ecek|ti|me|mez|iyor)\b/,
      /\bgeçer\b/,
      /\bgeçecek\b/,
      /\bkaybolur\b/,
      /\byok olur\b/,
      /\bşifa\b/,
      /\bçare\b/
    ],
    // L14: çocuğu ya da anne babayı suçlayan ifadeler
    L14: [
      /\bsenin (?:suçun|yüzünden|hatan)\b/,
      /\bsizin (?:suçunuz|yüzünden|hatanız)\b/,
      /\b(?:çocuğun|annenin|babanın|ailenin) yüzünden\b/,
      /\bsuçla(?:ma|mak|mayın|dı|dılar)\b/,
      /\b(?:sen|siz) (?:yaptın|yaptınız|neden oldun|neden oldunuz)\b/,
      /\b(?:yeseydi|yemeseydi|yapsaydı|yapmasaydı)\b/
    ]
  }
};
