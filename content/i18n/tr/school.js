// Okul ve bakım veren sayfaları. Tıbbi talimat içermez.
// Sağlık cümleleri yalnızca F1-F5 ve F8 bilgilerini kullanır.
export default {
  teacher: {
    title: 'Öğretmen notu',
    intro: 'Sınıfınızda tip 1 diyabeti olan bir çocuk var. Bu sayfa sınıf için kısa bir rehberdir. Tıbbi talimat vermez.',
    points: [
      'Aileden, diyabet ekibinin hazırladığı yazılı planı isteyin.',
      'Yazılı planı izleyin. Planı aile ve diyabet ekibi bu çocuk için hazırladı.',
      'Çocuğun, planın anlattığı gibi ihtiyaçlarıyla ilgilenmesine izin verin; sınıfın önünde izin istemesini beklemeyin.',
      'Kendini iyi hissetmeyen bir çocuğu asla yalnız bırakmayın. Bir sınıf arkadaşını başka bir yetişkini çağırmaya gönderin.',
      'Ne yapacağınızdan emin değilseniz aileye ya da yerel acil durum hizmetlerine başvurun.',
      'Sınıf arkadaşları soru sorarsa Sınıfıma anlat afişindeki sade sözleri kullanın.'
    ],
    closing: 'Her zaman ailenin ve diyabet ekibinin yazılı planı yol göstericidir.'
  },
  caregiverCard: {
    title: 'Aile büyükleri ve bakım veren kartı',
    intro: 'Bu kartı aileyle birlikte doldurun. Telefonun yanında ya da çantanızda saklayın.',
    contactLines: ['Aileyle iletişim', 'İkinci aile iletişimi', 'Çocuğun sakinleşmesine yardımcı olan bir şey'],
    emergencyLabel: 'Acil durum numarası',
    planLine: 'Ailenin ve diyabet ekibinin yazılı planını izleyin.',
    note: 'Çocuğa bakmadan önce aileden yazılı planı isteyin.'
  },
  sibling: {
    title: 'Kardeş sayfası',
    intro: 'Kardeşinizde tip 1 diyabet var. Bunun ne anlama geldiğini sade sözlerle burada bulabilirsiniz.',
    facts: [
      'Tip 1 diyabet, vücudun kendi başına yeterince özel bir yardımcı üretememesi demektir. Bu yardımcı, vücudun enerji için şekeri kullanmasına yardım eder.',
      'Buna kardeşinizin yaptığı, yediği ya da yapmadığı hiçbir şey sebep olmadı.',
      'Tip 1 diyabet kardeşinizden size bulaşmaz, siz de ona bulaştıramazsınız.',
      'Bu kimsenin suçu değildir; ne kardeşinizin ne de anne babanızın.',
      'Kardeşiniz yine de oynayabilir, okula gidebilir ve sizinle eğlenebilir.'
    ],
    activityTitle: 'Etkinlik: Takım resmimiz',
    activitySteps: [
      'Ailenizi ve size yardım eden kişileri çizin.',
      'Her kişinin yanına bir kalp ekleyin.',
      'Bu hafta birlikte yapabileceğiniz nazik bir şey seçin.'
    ]
  },
  classPoster: {
    title: 'Sınıfıma anlat afişi',
    heading: 'Sınıf arkadaşımda tip 1 diyabet var',
    facts: [
      'Tip 1 diyabet, vücudun kendi başına yeterince özel bir yardımcı üretememesi demektir. Bu yardımcı, vücudun enerji için şekeri kullanmasına yardım eder.',
      'Buna bir çocuğun yaptığı, yediği ya da yapmadığı hiçbir şey sebep olmaz.',
      'Bu birinden bulaşmaz ve kimse bunu size bulaştıramaz.',
      'Bu kimsenin suçu değildir.',
      'Tip 1 diyabeti olan bir çocuğun bir diyabet ekibi ve bir bakım planı vardır. Yetişkinler planı izlemesine yardım eder.',
      'Tip 1 diyabeti olan çocuklar okula gidebilir, oyun oynayabilir, spor yapabilir ve arkadaşlarıyla vakit geçirebilir.'
    ],
    footer: 'Herkes nazik olarak yardımcı olabilir.'
  },
  bagList: {
    title: 'Çantamın listesi',
    intro: 'Planınızın getirmenizi söylediği şeyleri yazın. Bu listeyi çantanızda saklayın.',
    lineLabel: 'Planımın getirmemi söylediği şeyler',
    lineCount: 8,
    note: 'Bunu diyabet ekibinizle birlikte doldurun.'
  }
};
