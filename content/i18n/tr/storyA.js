// Hikâye A: Titri Ziyarete Geliyor. Sayfa sayıları son not sayfasıyla birlikte: 8 / 10 / 12.
// Yalnızca F6 bilgisini kullanır. Tedavi ayrıntısı, miktar ya da sayı yoktur.
export default {
  title: 'Titri Ziyarete Geliyor',
  versions: {
    '3-5': {
      pages: [
        { text: 'Bugün çok eğlenceli bir gündü. Parkta topumla oynadım.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Sonra vücudum titrek ve halsiz hissetti. Titri merhaba demeye geldi.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Hemen yetişkinime söyledim. Vücudum titriyor gibi, dedim.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Birlikte planımı izledik. Dinlendim ve sakin bir an yaşadım.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Titri el sallayarak vedalaştı. Vücudum yeniden güçlü hissetti.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Birine söylediğim için gurur duydum. Birine söylemek yardımcı olur.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Titri’yi başkalarına da anlatabilirim. Yüzümde kocaman bir gülümseme var.', scene: { name: 'friends', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Yetişkinler için not',
          prompts: [
            'Hikâyeyi yavaşça okuyun. Çocuğunuzun Titri’yi göstermesine izin verin.',
            'Sorun: Titri geldiğinde çocuk ne hissediyor?',
            'Sorun: Vücudunuz titrediğinde kime söyleyebilirsiniz?',
            'Çocuğunuza hatırlatın: bir yetişkine söylemek cesarettir.',
            'Diyabet ekibinizin planını izleyin. Bu hikâye tıbbi talimat vermez.'
          ]
        }
      ]
    },
    '6-8': {
      pages: [
        { text: 'Bugün eğlenceli bir gündü. Parkta topumla ve en sevdiğim balonla oynadım. Güneş ısıtıyordu, bulutlar ise yavaşça süzülüyordu.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Bir süre sonra vücudum farklı hissetti. Ellerim titriyordu ve bacaklarım yorgun hissetti. Kendimi halsiz ve biraz da huysuz hissettim.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Sonra Titri merhaba demeye geldi. Titri yumuşak ve yuvarlaktır. Yanımda süzüldü ve yanımdan ayrılmadı.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Ne yapacağımı biliyordum. Hemen yetişkinime söyledim. Vücudum titriyor ve yorgunum, dedim.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Yetişkinim beni dinledi ve yanımda kaldı. Birlikte planımı izledik. Oturdum ve bir süre dinlendim.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Titri yakınımda kaldı ve küçük, nazik bir el sallama yaptı. Sonra el sallayarak vedalaştı ve evine süzüldü.', scene: { name: 'wobblyBye', expression: 'calm' } },
        { text: 'Çok geçmeden vücudum yeniden güçlü hissetti. Hemen birine söylediğim için gurur duydum. Birine söylemek cesurca bir şeydir.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Yarın arkadaşlarıma Titri’den bahsedebilirim. Herkesin bazen titrek günleri olur. Bunlar hakkında konuşmak iyi gelir.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Şimdi yüzümde kocaman bir gülümseme var. Titri geldiğinde ne yapacağımı biliyorum. Bir yetişkine söylerim ve planımı izleriz.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Yetişkinler için not',
          prompts: [
            'Hikâyeyi birlikte okuyun ve her sayfada kısa bir ara verin.',
            'Sorun: Çocuk vücudu titrediğinde ne yaptı?',
            'Sorun: Titri geldiğinde siz ne yapabilirsiniz?',
            'Çocuğunuzu Titri’yi çizmeye ve çizimi hikâyeye eklemeye davet edin.',
            'Bu hikâye yalnızca F6 numaralı bilgiyi kullanır. Diyabet ekibinizin planını izleyin.'
          ]
        }
      ]
    },
    '9-12': {
      pages: [
        { text: 'Bugün parkta eğlenceli bir gündü. Topumla ve balonumla oynadım, güneş yüzümü ısıttı. Kendimi mutlu ve enerji dolu hissettim.', scene: { name: 'park', expression: 'excited' } },
        { text: 'Bir süre sonra bir şey değişti. Ellerim titredi ve bacaklarım ağırlaştı. Vücudum halsiz hissetti, biraz huysuz ve yorgundum. Bu duyguyu biliyordum.', scene: { name: 'park', expression: 'worried' } },
        { text: 'Sonra Titri merhaba demeye geldi. Titri yumuşak, yuvarlak ve nazik yüzlüdür. Yanımda süzüldü ve yakınımda kaldı.', scene: { name: 'wobblyVisit', expression: 'worried' } },
        { text: 'Ne yapabileceğimi hatırladım. Hemen yetişkinime söyledim. Vücudum titriyor ve yorgunum, dedim. Yetişkinim beni dinledi ve sakin kaldı.', scene: { name: 'tellGrownup', expression: 'brave' } },
        { text: 'Birlikte planımı izledik. Bir banka oturdum ve bir süre dinlendim. Yetişkinim yanımda kaldı ve bana yardım etti.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Titri yakınımda kaldı ve beni kolladı. Titri küçük, nazik bir el sallama yaptı. Yakınımda sevimli bir bulutun olması hoştu.', scene: { name: 'wobblyVisit', expression: 'calm' } },
        { text: 'Bir süre sonra vücudum yeniden güçlü hissetti. Sakin ve dengeli bir hâlim vardı. Yetişkinime gülümsedim.', scene: { name: 'rest', expression: 'calm' } },
        { text: 'Titri el sallayarak vedalaştı ve gökyüzüne doğru süzüldü. Ben de el salladım. Hemen birine söylediğim için gurur duydum.', scene: { name: 'wobblyBye', expression: 'happy' } },
        { text: 'Birine söylemek cesurca bir şeydir. Vücudunun nasıl hissettiğini söylemek iyidir. Yetişkinler yardım etmek için oradadır.', scene: { name: 'proud', expression: 'proud' } },
        { text: 'Sonra arkadaşlarıma Titri’den bahsettim. Herkesin bazen titrek günleri olur. Bunlar hakkında konuşmak iyi gelebilir.', scene: { name: 'friends', expression: 'happy' } },
        { text: 'Artık Titri geldiğinde ne yapacağımı biliyorum. Bir yetişkine söylerim ve birlikte planımı izleriz. Bununla gurur duyabilirim.', scene: { name: 'hello', expression: 'happy' } },
        {
          kind: 'note',
          title: 'Yetişkinler için not',
          prompts: [
            'Hikâyeyi birlikte okuyun ya da çocuğunuzun yüksek sesle okumasına izin verin.',
            'Sorun: Hemen bir yetişkine söylemek neden yardımcı olur?',
            'Sorun: Çocuk birine söyledikten sonra nasıl hissetti?',
            'Çocuğunuzu kendi titrek günü hakkında bir sayfa eklemeye davet edin.',
            'Bu hikâye yalnızca F6 numaralı bilgiyi kullanır. Diyabet ekibinizin planını izleyin.'
          ]
        }
      ]
    }
  }
};
