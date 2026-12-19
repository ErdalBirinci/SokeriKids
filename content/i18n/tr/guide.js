// Aile Karşılama Rehberi: anne babalar ve bakım verenler için 8 yazdırılabilir sayfa.
// Blok türleri: p (paragraf), h (alt başlık), list (maddeler), examples (yaş grubu + metin),
// lines (doldurma satırları), questions (sorular), note (vurgulu kutu).
// Tıbbi talimat yoktur. Sağlık cümleleri yalnızca F1-F8 bilgilerini kullanır.
export default {
  title: 'Aile Karşılama Rehberi',
  pages: [
    {
      id: 'welcome',
      title: 'Hoş geldiniz: yalnız değilsiniz',
      blocks: [
        { type: 'p', text: 'Tip 1 diyabet tanısı bir anda pek çok yeni şey getirir. Bu rehber, bir çocuğun çevresindeki yetişkinler için sakin bir başlangıç noktasıdır.' },
        { type: 'p', text: 'Yalnız değilsiniz. Sizden önce birçok aile bu yoldan geçti ve diyabet ekibiniz yardım etmek için yanınızda.' },
        { type: 'h', text: 'Duygular normaldir' },
        { type: 'p', text: 'Tanıdan sonra endişeli, üzgün, yorgun hatta öfkeli hissetmek normaldir. Çocuğunuz da bunların hepsini hissedebilir, bazen aynı gün içinde.' },
        { type: 'list', items: ['Her seferinde bir günle ilerleyin.', 'İhtiyaç duyduğunuzda yardım isteyin.', 'Mümkün olduğunca rutinleri sade ve öngörülebilir tutun.'] },
        { type: 'note', text: 'Bu rehber rahatlık ve fikirler sunar. Diyabet ekibinizin önerilerinin yerini tutmaz.' }
      ]
    },
    {
      id: 'what-to-say',
      title: 'Çocuğunuza ne söyleyebilirsiniz',
      blocks: [
        { type: 'p', text: 'Çocuklar sandığımızdan fazlasını anlar ve yetişkinler endişeliyken bunu fark eder. Sade ve dürüst sözler çocuğun kendini güvende hissetmesine yardımcı olur.' },
        { type: 'h', text: '3-5 yaş' },
        {
          type: 'examples',
          items: [
            { band: '3-5', text: 'Vücudunun bakım ekibinden biraz daha yardıma ihtiyacı var ve bunu birlikte yapacağız.' },
            { band: '3-5', text: 'Bu, senin yaptığın ya da söylediğin bir şey yüzünden değil.' },
            { band: '3-5', text: 'Hâlâ oynayabilir, sarılabilir ve sen olmaya devam edebilirsin.' }
          ]
        },
        { type: 'h', text: '6-8 yaş' },
        {
          type: 'examples',
          items: [
            { band: '6-8', text: 'Tip 1 diyabet, vücudunun kendi başına yeterince özel bir yardımcı üretememesi demektir. Bu yardımcı, vücudunun enerji için şekeri kullanmasına yardım eder.' },
            { band: '6-8', text: 'Buna sen sebep olmadın, biz de sebep olmadık.' },
            { band: '6-8', text: 'Bazı şeyler değişecek ve bunları ekibimizle birlikte öğreneceğiz.' },
            { band: '6-8', text: 'Benimle her şey hakkında konuşabilirsin, zor duygular hakkında bile.' }
          ]
        },
        { type: 'h', text: '9-12 yaş' },
        {
          type: 'examples',
          items: [
            { band: '9-12', text: 'Tip 1 diyabet vücudunda olan bir şeydir, senin kim olduğun değil.' },
            { band: '9-12', text: 'Ne yediğin, ne yaptığın ne de söylediğin buna sebep oldu ve kimse bunu senden kapamaz.' },
            { band: '9-12', text: 'Ekibinin senin için bir planı var ve bu planı birlikte izlemeyi öğreneceğiz.' },
            { band: '9-12', text: 'Hâlâ okula gidebilir, spor yapabilir ve arkadaşlarını görebilirsin.' }
          ]
        },
        { type: 'p', text: 'Kendi sözcüklerinizi kullanın. Kısa ve dürüst cümleler yeterlidir.' }
      ]
    },
    {
      id: 'feelings-parents',
      title: 'Tanıdan sonra duygular',
      blocks: [
        { type: 'p', text: 'Endişe, suçluluk ve yorgunluk tanıdan sonra anne babalarda sık görülür. Bazı günler ağır gelir. Bu, yanlış bir şey yaptığınız anlamına gelmez.' },
        {
          type: 'list',
          items: [
            'Endişe: aklınız sürekli çocuğunuzda olabilir. Sorularınızı ekibiniz için yazmak iyi gelebilir.',
            'Suçluluk: kendinize neyi farklı yapabilirdim diye sormak kolaydır. Tip 1 diyabet kimsenin suçu değildir.',
            'Yorgunluk: bölünen geceler ve yeni rutinler zordur. Aileden ve arkadaşlardan pratik yardım isteyin.'
          ]
        },
        { type: 'p', text: 'Destek vardır. Diyabet ekibinize nasıl hissettiğinizi anlatın ve duygusal destek, danışmanlık ya da anne baba grupları hakkında sorun. Birçok ekipte sizi dinleyebilecek biri vardır.' },
        { type: 'p', text: 'Kendinize de bakmanıza izin var. Dinlenmiş bir yetişkin, çocuk için daha güçlü bir destektir.' }
      ]
    },
    {
      id: 'siblings',
      title: 'Kardeşler',
      blocks: [
        { type: 'p', text: 'Kız ve erkek kardeşler gurur, endişe, kıskançlık ya da dışlanmışlık hissedebilir. Bu duyguların hepsi normaldir.' },
        {
          type: 'list',
          items: [
            'Her çocuğa bire bir zaman ayırın, günde birkaç dakika bile olsa.',
            'Kardeşlerin soru sormasına izin verin ve soruları sadece yanıtlayın.',
            'Kardeşleri okunacak bir hikâye seçmek gibi küçük ve güvenli yardımlara davet edin.',
            'Onlara tip 1 diyabete kimsenin yaptığı bir şeyin sebep olmadığını hatırlatın.'
          ]
        },
        { type: 'p', text: 'Kardeşler bu setteki kardeş sayfasını kullanabilir. Sayfa temel bilgileri sade sözlerle anlatır ve küçük bir etkinlik içerir.' }
      ]
    },
    {
      id: 'caregivers',
      title: 'Aile büyükleri ve bakım verenler',
      blocks: [
        { type: 'p', text: 'Büyükanne, büyükbaba, akrabalar, komşular ve çocuk bakıcıları çocuğun dünyasının önemli bir parçasıdır. Onların da kendi soruları ve endişeleri olabilir.' },
        { type: 'p', text: 'Bakım verenlere diyabet ekibinizin yazılı planını ve Okul ve Bakım Verenler bölümündeki bakım veren kartını verin. Aile iletişim bilgilerini birlikte doldurun.' },
        {
          type: 'list',
          items: [
            'Diyabet ekibinizin yazılı planını paylaşın ve bakım verenlerden bu planı izlemelerini isteyin.',
            'Bakım veren kartını aile iletişim bilgileriyle birlikte doldurun.',
            'Bakım verenlere çocuğun rahatlamak için ne yapmayı sevdiğini söyleyin, örneğin bir hikâye ya da sarılma.',
            'Katılabiliyorlarsa bakım verenleri bir ekip ziyaretine ya da ekibinizle kısa bir görüşmeye davet edin.'
          ]
        },
        { type: 'p', text: 'Bakım veren kartında iletişim adları için yer ve acil durum numarası için etiketli bir satır vardır.' }
      ]
    },
    {
      id: 'school-friends',
      title: 'Okul ve arkadaşlar',
      blocks: [
        { type: 'p', text: 'Okul çocuğun hayatının büyük bir parçasıdır. Öğretmenle kısa ve sakin bir konuşma ilk günleri kolaylaştırabilir.' },
        {
          type: 'list',
          items: [
            'Öğretmene diyabet ekibinizin yazılı planını verin.',
            'Okul ve Bakım Verenler bölümündeki öğretmen notunu kapak sayfası olarak kullanın.',
            'Öğretmene çocuğunuzun sınıfta nasıl desteklenmekten hoşlandığını anlatın.',
            'Sınıfıma anlat afişini, sınıf arkadaşlarının sade sözlerle anlamasına yardımcı olmak için kullanın.',
            'Planın getirmeyi söylediği şeyleri hatırlamak için çanta listesini ekibinizle birlikte kullanın.'
          ]
        },
        { type: 'p', text: 'Arkadaşlar soru sorabilir. Sade bilgiler ve sakin bir ses yardımcı olur. Çoğu çocuk sadece arkadaşının hâlâ arkadaşı olduğunu bilmek ister.' }
      ]
    },
    {
      id: 'team-questions',
      title: 'Diyabet ekibinize sorabileceğiniz sorular',
      blocks: [
        { type: 'p', text: 'Sorularınızı bir ziyaretten önce yazın. Telefon numaraları için aşağıdaki satırları da kullanabilirsiniz.' },
        {
          type: 'questions',
          items: [
            'Bakım planımız sade sözlerle nedir?',
            'İlk olarak kimi aramalıyız ve hangi numaradan?',
            'Okul plan hakkında ne bilmeli?',
            'Diğer bakım verenlere ne söylemeliyiz?',
            'Plan spor ve oyun günleri hakkında ne diyor?',
            'Plan okul gezileri hakkında ne diyor?',
            'Ekibe gece ya da hafta sonu nasıl ulaşabiliriz?',
            'Acil durum planımız nasıl olmalı?',
            'Okul ve bakım verenler için yazılı bir plan alabilir miyiz?',
            'Önerebileceğiniz anne baba destek grupları var mı?',
            'Çocuğumuzun okuluyla konuşmamıza yardımcı olabilir misiniz?',
            'Kardeşler ne bilmeli?',
            'Kontroller ne sıklıkla oluyor ve kimi göreceğiz?',
            'Okul için hangi formlara ya da yazılara ihtiyacımız var?',
            'Ziyaretler arasında sorularımızı size göndermenin en iyi yolu nedir?'
          ]
        },
        { type: 'lines', items: ['Diyabet ekibi telefonu', 'Mesai dışı telefon', 'Okul iletişimi'] }
      ]
    },
    {
      id: 'how-to-use',
      title: 'Bu seti çocuğunuzla nasıl kullanırsınız',
      blocks: [
        { type: 'p', text: 'Önce ne yapmak istediğini seçmesine izin verin. Boyama sayfaları, bulmacalar ve hikâyeler özgürce seçilmek için oradadır.' },
        {
          type: 'list',
          items: [
            'İki ya da üç seçenek sunun ve seçimi çocuğunuza bırakın.',
            'Bir sayfayı ya da konuşmayı asla zorlamayın. Bırakın ve sonra tekrar dönün.',
            'Çocuğunuz yorgun göründüğünde ya da başka bir şey yapmak istediğinde durun.',
            'Hikâyeleri çocuğun sevdiği sırayla okuyun ve hikâyeyi kendi sözleriyle anlatmasına izin verin.',
            'Sakin ve oyunlu bir ton koruyun. Bu set rahatlık ve eğlence içindir.'
          ]
        },
        { type: 'p', text: 'İhtiyacınız olan sayfaları Yazdırma Paketi bölümünden ya da doğrudan herhangi bir bölümden yazdırabilirsiniz. Yalnızca kullanacağınız sayfaları yazdırın.' }
      ]
    }
  ]
};
