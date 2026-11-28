/**
 * Öğrenci Rehberi Veri Modeli
 * 
 * Öğrencilerin yurt seçimi, sözleşmeler, bütçe yönetimi ve üniversite yaşamı rehberleri.
 */

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Yurt Seçimi" | "Fiyat & Bütçe" | "Sözleşme & Haklar" | "Üniversite Yaşamı";
  readTime: string;
  date: string;
  image: string;
  summary: string;
  keyTakeaways: string[];
  paragraphs: { heading: string; text: string }[];
}

export const MOCK_GUIDES: GuideArticle[] = [
  {
    id: "guide-1",
    slug: "yurt-secerken-dikkat-edilmesi-gereken-10-altin-kural",
    title: "Öğrenci Yurdu Seçerken Dikkat Edilmesi Gerekenler",
    subtitle: "Konum, toplam ücret, oda koşulları ve sözleşme maddelerini aynı ölçütlerle değerlendirerek size uygun öğrenci yurdunu seçin.",
    category: "Yurt Seçimi",
    readTime: "6 dk okuma",
    date: "12 Kasım 2026",
    image: "/guides/yurt-secimi.svg",
    summary: "Öğrenci yurdu seçerken yalnızca fotoğraflara ve kampüse olan kuş uçuşu mesafeye bakmayın. Günlük ulaşım süresini, ücretin hangi giderleri kapsadığını, oda ve ortak alanları, güvenlik uygulamalarını ve sözleşme koşullarını birlikte inceleyin.",
    keyTakeaways: [
      "Kampüse olan mesafeyi kilometre olarak değil, sabah saatlerindeki toplu taşıma süresiyle ölçün.",
      "Odadaki çalışma masası, priz sayısı ve internet hızını yerinde test edin.",
      "Yemek dahil mi, yoksa haftanın belirli günleri mi veriliyor netleştirin.",
      "Giriş-çıkış saatleri ve misafir kurallarını sözleşmeden önce mutlaka sorun.",
    ],
    paragraphs: [
      {
        heading: "1. Konum ve Ulaşım Hatlarına Gerçek Yakınlık",
        text: "Haritadaki kilometre tek başına günlük yolculuğu anlatmaz. Ders başlangıç saatinde toplu taşıma rotasını kontrol edin; yürüme, aktarma ve bekleme sürelerini ayrı ayrı hesaba katın. Mümkünse rotayı hafta içi yoğun saatte deneyin ve yurdun kampüs servisi bulunduğu söyleniyorsa sefer saatlerini yazılı olarak öğrenin.",
      },
      {
        heading: "2. İnternet ve Sessiz Çalışma Alanları",
        text: "Odayı gezerken çalışma alanının, prizlerin, aydınlatmanın ve havalandırmanın size uygun olup olmadığına bakın. İnternet için yalnızca ‘var’ yanıtıyla yetinmeyin; odalarda bağlantının nasıl sağlandığını ve arıza halinde destek sürecini sorun. Sessiz alanların kullanım saatlerini ve sınav dönemindeki kuralları da önceden öğrenin.",
      },
      {
        heading: "3. Güvenlik ve Ruhsat Kontrolü",
        text: "İşletmenin ilgili kurum kayıtlarını ve izin belgelerini doğrudan yetkili kaynaklardan doğrulayın; bir ilan rozeti veya sözlü beyan tek başına kanıt sayılmaz. Yangın tahliye planı, acil çıkışlar ve sorumlu personele nasıl ulaşılacağı hakkında bilgi isteyin. Tesis ziyareti sırasında ortak alanların bakımını ve güvenlik prosedürlerini gözlemleyin.",
      },
      { heading: "Toplam Ücreti Kalem Kalem Hesaplayın", text: "Aylık ücretin yanında depozito, kayıt bedeli, yemek, çamaşırhane, servis ve dönemsel ücretleri sorun. Dahil olan hizmetleri ve sonradan ücretlendirilebilecek kalemleri yazılı teklif üzerinde karşılaştırın. Böylece farklı yurtların fiyatlarını aynı kapsam üzerinden değerlendirebilirsiniz." },
      { heading: "Oda ve Kuralları Yerinde Görün", text: "Oda kişi sayısı, depolama alanı, banyo kullanımı, temizlik düzeni ve misafir politikası günlük yaşamı etkiler. Mümkünse kalacağınız oda tipini ve ortak alanları görün; gösterilen odanın sözleşmede belirtilen oda tipiyle aynı olduğunu teyit edin." },
    ],
  },
  {
    id: "guide-2",
    slug: "ogrenci-yurdu-sozlesmesi-ve-depozito-surecleri",
    title: "Öğrenci Yurdu Sözleşmesi: Depozito, Cayma ve Fesih Hakları",
    subtitle: "Yurt sözleşmesini imzalamadan önce ücret, depozito, fesih ve iade hükümlerini yazılı olarak inceleyin.",
    category: "Sözleşme & Haklar",
    readTime: "6 dk okuma",
    date: "04 Kasım 2026",
    image: "/guides/sozlesme-haklar.svg",
    summary: "Öğrenci yurdu sözleşmesinde ücretin kapsamı, depozito, cayma veya fesih, erken ayrılma ve iade koşulları açık olmalıdır. İmza öncesinde hangi belgeleri isteyeceğinizi, belirsiz maddeleri nasıl netleştireceğinizi ve ödeme kayıtlarını nasıl saklayacağınızı öğrenin.",
    keyTakeaways: [
      "Depozitonun iade şartları sözleşmede açıkça yazılı olmalıdır.",
      "Erken ayrılma ve sözleşme feshi halinde uygulanacak hesabı yazılı olarak isteyin.",
      "Her ödeme için tarih, tutar ve açıklama içeren makbuz veya banka kaydını saklayın.",
    ],
    paragraphs: [
      {
        heading: "Sözleşme Süresi ve Erken Çıkış Şartları",
        text: "Sözleşme başlangıç ve bitiş tarihlerini, yenileme yöntemini ve dönem içinde ayrılma halinde izlenecek yolu kontrol edin. ‘Erken çıkış’ veya ‘cayma’ başlığı altındaki koşullar işletmeye ve sözleşmenin içeriğine göre değişebilir; kalan ücretin nasıl hesaplanacağını, bildirim süresini ve varsa kesintileri imza öncesi yazılı olarak açıklattırın. Anlamadığınız veya çelişkili bulduğunuz maddeyi düzeltilmiş metin üzerinde görmeden imzalamayın.",
      },
      {
        heading: "Depozito İadesi",
        text: "Depozito tutarını, hangi durumlarda kesinti yapılabileceğini, iade takvimini ve kesinti bildiriminin nasıl sunulacağını sözleşmede arayın. Odayı teslim alırken mevcut hasarları fotoğraflayın ve tarihli teslim tutanağının bir kopyasını alın. Ayrılırken anahtar teslimi ve oda kontrolü için de yazılı kayıt oluşturun; olağan kullanımdan doğan izlerle hasar iddialarının ayrımını sorun.",
      },
      { heading: "Ücrete Nelerin Dahil Olduğunu Netleştirin", text: "Aylık bedelin yanı sıra yemek, internet, çamaşırhane, servis, elektrik veya diğer hizmetlerin fiyata dahil olup olmadığını sorun. Ek ücretlerin hangi koşulda doğacağını ve fiyat değişikliğinin nasıl bildirileceğini yazılı yanıtla teyit edin. Broşür, mesaj ve teklifleri sözleşme kopyanızla birlikte saklayın." },
      { heading: "Ödeme ve Belge Kayıtlarını Saklayın", text: "Ödemeyi mümkün olduğunda kayıt bırakacak bir yöntemle yapın; dekontta dönem ve ödeme amacının anlaşılır olmasına dikkat edin. Sözleşmenin imzalı bir kopyasını, eklerini, teslim tutanaklarını ve işletmeyle yazışmaları tek yerde saklayın. Bir ihtilaf doğarsa önce yazılı başvuru yapın; hukuki değerlendirme için tüketici hakları konusunda yetkin bir uzmana veya ilgili kamu birimine danışın." },
    ],
  },
  {
    id: "guide-3",
    slug: "kiz-ve-erkek-ogrenci-yurtlarinda-yasam-standartlari",
    title: "Öğrenci Yurdu Kuralları: Giriş Çıkış, İzin ve Ortak Alanlar",
    subtitle: "Yurda yerleşmeden önce giriş-çıkış, izin, temizlik ve ortak alan kurallarını öğrenin; günlük rutininize uygunluğunu değerlendirin.",
    category: "Üniversite Yaşamı",
    readTime: "5 dk okuma",
    date: "28 Ekim 2026",
    image: "/guides/yurt-yasami.svg",
    summary: "Yurt yaşamına başlamadan önce ziyaretçi, gece giriş-çıkış, izin, temizlik ve ortak alan kurallarını öğrenin. Kuralların nasıl duyurulduğunu ve istisnai durumlarda kiminle iletişim kuracağınızı bilmek, taşınma sonrasında belirsizlikleri azaltır.",
    keyTakeaways: [
      "Giriş-çıkış ve ziyaretçi kurallarının yazılı halini taşınmadan önce isteyin.",
      "İzin bildiriminin nasıl ve ne zaman yapılacağını öğrenin.",
      "Ortak alanların kullanım saatlerini ve arıza bildirim yolunu sorun.",
    ],
    paragraphs: [
      {
        heading: "Güvenlik ve Giriş-Çıkış Düzeni",
        text: "Uygulamalar yurttan yurda değişir. Gece giriş saati, geç kalma halinde izlenecek prosedür, ziyaretçi kabulü ve izin bildirimi gibi konuları yazılı kurallardan kontrol edin. Kural değişikliklerinin nasıl duyurulduğunu ve acil bir durumda ulaşılacak sorumlu kişiyi öğrenin.",
      },
      {
        heading: "Haftalık Hijyen ve Temizlik Hizmeti",
        text: "Oda temizliğinin hangi sıklıkta yapıldığını, bu hizmetin ücrete dahil olup olmadığını ve öğrencinin sorumluluklarını netleştirin. Mutfak, etüt salonu ve çamaşırhane gibi ortak alanların kullanım saatlerini, rezervasyon gerekip gerekmediğini ve arıza bildirim kanalını sorun.",
      },
      { heading: "Oda Arkadaşlarıyla Yaşam Düzeni", text: "Uyku ve çalışma saatleri, misafir kabulü, ortak eşyaların kullanımı ve oda içi temizlik konusunda beklentileri baştan konuşmak günlük sürtüşmeleri azaltır. Yurt yönetiminin oda değişikliği taleplerini nasıl ele aldığını da öğrenin." },
      { heading: "Yerleşmeden Önce Kısa Bir Kontrol Yapın", text: "Teslim aldığınız odadaki demirbaşları ve mevcut hasarları tutanakla kaydedin. Anahtar, kart veya dolap kilidi teslimini kontrol edin; bakım talebi ve acil durumlarda kime başvuracağınızı not edin. Bu kayıtlar hem sizin hem de yurt yönetiminin aynı başlangıç durumunu görmesine yardımcı olur." },
    ],
  },
  {
    id: "guide-4",
    slug: "yurt-ve-ogrenci-evi-karsilastirmasi",
    title: "Yurt mu Öğrenci Evi mi? Hangisi Sizin İçin Daha Avantajlı?",
    subtitle: "Yurt ve öğrenci evi seçeneklerini yalnızca aylık kira üzerinden değil, başlangıç masrafı ve günlük sorumluluklarla birlikte karşılaştırın.",
    category: "Fiyat & Bütçe",
    readTime: "6 dk okuma",
    date: "19 Ekim 2026",
    image: "/guides/yurt-ve-ev-butce.svg",
    summary: "Yurt ve öğrenci evi maliyetlerini karşılaştırırken kira veya yurt ücretinin yanında depozito, aidat, faturalar, ulaşım, yemek ve eşya giderlerini hesaba katın. Hangi seçeneğin daha uygun olduğu şehir, kişi sayısı, hizmet kapsamı ve kişisel ihtiyaçlara göre değişir.",
    keyTakeaways: [
      "Yurt teklifinde dahil olan hizmetleri ve ek ücretleri ayrı ayrı doğrulayın.",
      "Ev seçeneğinde kira, aidat, depozito, komisyon ve temel eşya giderlerini hesaplayın.",
      "Ulaşım ve günlük işleri de aylık bütçe ve zaman planına ekleyin.",
    ],
    paragraphs: [
      {
        heading: "Gizli Giderler ve Bütçe Şeffaflığı",
        text: "Bir ev için kira ve aidata ek olarak elektrik, su, ısınma, internet, mutfak ve temizlik giderlerini; ilk taşınmada ise depozito, komisyon ve eşya masrafını hesaplayın. Yurtta ücretin neleri kapsadığını ve hangi hizmetlerin ayrıca ücretlendirildiğini öğrenin. İki seçeneği aynı ay sayısı ve benzer hizmet kapsamı üzerinden karşılaştırmak daha gerçekçi bir sonuç verir.",
      },
      {
        heading: "Zaman ve Enerji Tasarrufu",
        text: "Ev yaşamında alışveriş, yemek, temizlik, faturaların takibi ve ev arkadaşlarıyla iş bölümü için zaman ayırmanız gerekir. Yurtta bu hizmetlerden bazıları sunulabilir; kapsam ve saatler tesise göre değişir. Karar verirken kendi programınızı, yemek alışkanlığınızı ve ne kadar bağımsız yaşamak istediğinizi de değerlendirin.",
      },
      { heading: "Ulaşım Maliyetini ve Günlük Süreyi Ekleyin", text: "Daha düşük kira, uzun veya aktarmalı bir yolculuk nedeniyle her ay ek ulaşım maliyeti ve zaman yaratabilir. Ders saatlerinizde rotayı deneyin; abonman, servis veya gece ulaşımı gibi giderleri aylık hesaba ekleyin." },
      { heading: "Kişisel Önceliklerinize Göre Karar Verin", text: "Yurt; ortak alanlar, hizmet kapsamı ve belirli kurallar sunabilir. Ev ise daha fazla kişisel alan ve sorumluluk getirebilir. Gürültü toleransı, mahremiyet ihtiyacı, yemek düzeni, bütçe belirsizliğine dayanıklılık ve ev arkadaşlarıyla yaşam tercihinizi not edip seçenekleri bu ölçütlere göre puanlayın." },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return MOCK_GUIDES.find((g) => g.slug === slug);
}
