/**
 * Öğrenci Konaklama ve Yurt İşletmecisi Firmalar Veri Modeli
 * 
 * NOT: Bu dosyadaki tüm firma isimleri, görseller, metrikler ve açıklamalar
 * kurgusaldır. Tasarım prototipi ve kullanıcı deneyimi testleri için oluşturulmuştur.
 * İleride gerçek bir REST/GraphQL API veya veritabanı ile değiştirilecek şekilde
 * modüler yapıda kurgulanmıştır.
 */

export interface CompanyContact {
  phone: string;
  email: string;
  address: string;
}

export interface CorporateService {
  title: string;
  description: string;
  icon: string;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  logo: string;
  image: string;
  coverImage: string;
  cities: string[];
  districts: string[];
  dormCount: number;
  dormIds: string[];
  totalBedCapacity: number;
  demoHasVerificationBadge: boolean;
  establishedYear: number;
  featuredTags: string[];
  corporateServices: CorporateService[];
  contact: CompanyContact;
  website: string;
  updatedAt: string;
}

export const CITIES_AND_DISTRICTS: Record<string, string[]> = {
  "İstanbul": [
    "Kadıköy",
    "Beşiktaş",
    "Fatih",
    "Üsküdar",
    "Şişli",
    "Avcılar",
    "Maltepe",
    "Sarıyer",
  ],
  "Ankara": [
    "Çankaya",
    "Yenimahalle",
    "Gölbaşı",
    "Keçiören",
    "Altındağ",
  ],
  "İzmir": [
    "Bornova",
    "Buca",
    "Konak",
    "Çiğli",
    "Balçova",
  ],
  "Eskişehir": [
    "Tepebaşı",
    "Odunpazarı",
  ],
  "Antalya": [
    "Muratpaşa",
    "Kepez",
    "Konyaaltı",
  ],
  "Bursa": [
    "Nilüfer",
    "Osmangazi",
    "Görükle",
  ],
};

export const MOCK_COMPANIES: Company[] = [
  {
    id: "comp-1",
    name: "Akademi Yaşam Grubu",
    slug: "akademi-yasam-grubu",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85",
    cities: ["İstanbul", "Ankara"],
    districts: ["Kadıköy", "Beşiktaş", "Çankaya"],
    dormCount: 3,
    dormIds: ["dorm-1", "dorm-2", "dorm-3"],
    totalBedCapacity: 1250,
    demoHasVerificationBadge: true,
    establishedYear: 2015,
    featuredTags: ["24/7 Güvenlik", "Yüksek Hızlı Fiber İnternet", "Ders Çalışma Salonları"],
    corporateServices: [
      {
        title: "7/24 Kartlı Geçiş & Güvenlik",
        description: "Biyometrik ve kartlı geçiş sistemleri, kadın/erkek özel güvenlik personeli ve ortak alan kamera kayıt ağı.",
        icon: "shield",
      },
      {
        title: "Yedekli Fiber İnternet",
        description: "Sınav dönemlerinde bile kesintiye uğramayan, her odaya ve etüt salonuna özel yüksek hızlı kablosuz ağ.",
        icon: "wifi",
      },
      {
        title: "Hijyen & Düzenli Kat Temizliği",
        description: "Haftalık periyodik oda temizliği, nevresim değişimi ve ortak alanların her gün profesyonelce dezenfeksiyonu.",
        icon: "sparkles",
      },
      {
        title: "Beslenme & Diyetisyen Menüleri",
        description: "Gıda mühendisleri denetiminde hazırlanan açık büfe sabah kahvaltısı ve 4 kap akşam yemeği servisi.",
        icon: "utensils",
      },
    ],
    contact: {
      phone: "+90 216 450 12 34",
      email: "iletisim@akademiyasam.example.com",
      address: "Caferağa Mah. Moda Cad. No: 42/B, Kadıköy / İstanbul",
    },
    website: "https://akademiyasam.example.com",
    updatedAt: "2026-10-15",
  },
  {
    id: "comp-2",
    name: "Kampüs Rezidans İşletmeleri",
    slug: "kampus-rezidans",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1800&q=85",
    cities: ["İstanbul", "İzmir", "Eskişehir"],
    districts: ["Kadıköy", "Bornova", "Tepebaşı"],
    dormCount: 3,
    dormIds: ["dorm-4", "dorm-5", "dorm-6"],
    totalBedCapacity: 2100,
    demoHasVerificationBadge: true,
    establishedYear: 2012,
    featuredTags: ["Yemek Hizmeti", "Spor Salonu", "Kafeterya"],
    corporateServices: [
      {
        title: "Sosyal Teras & Kafeterya",
        description: "Öğrencilerin bir araya gelip ders çalışabileceği ve sosyalleşebileceği ferah iç ve dış mekânlar.",
        icon: "coffee",
      },
      {
        title: "Ücretsiz Çamaşırhane",
        description: "Tesis içi endüstriyel kurutma ve yıkama makineleri ile ütü odaları.",
        icon: "shirt",
      },
      {
        title: "Fitness & Aktivite Alanı",
        description: "Kondisyon ve ağırlık ekipmanları ile gün boyu kullanıma açık spor alanı.",
        icon: "dumbbell",
      },
      {
        title: "Teknik Servis Desteği",
        description: "Oda içi aydınlatma, su veya mobilya arızalarında aynı gün müdahale eden uzman teknik ekip.",
        icon: "wrench",
      },
    ],
    contact: {
      phone: "+90 232 342 78 90",
      email: "info@kampusrezidans.example.com",
      address: "Kazımdirik Mah. Sanayi Cad. No: 14, Bornova / İzmir",
    },
    website: "https://kampusrezidans.example.com",
    updatedAt: "2026-10-22",
  },
  {
    id: "comp-3",
    name: "Nova Gençlik Konaklama A.Ş.",
    slug: "nova-genclik-konaklama",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1800&q=85",
    cities: ["Ankara", "Eskişehir"],
    districts: ["Çankaya", "Yenimahalle", "Odunpazarı"],
    dormCount: 2,
    dormIds: ["dorm-7", "dorm-8"],
    totalBedCapacity: 680,
    demoHasVerificationBadge: true,
    establishedYear: 2018,
    featuredTags: ["Kişisel Çalışma Masası", "Kartlı Geçiş", "Çamaşırhane"],
    corporateServices: [
      {
        title: "Üniversite Ring Servisi",
        description: "Sabah ve akşam saatlerinde üniversite ana kampüslerine doğrudan ücretsiz servis ağı.",
        icon: "bus",
      },
      {
        title: "Ergonomik Tasarım",
        description: "Omurga sağlığını destekleyen ortopedik yataklar ve ergonomik çalışma koltukları.",
        icon: "armchair",
      },
      {
        title: "Dijital Giriş Çıkış",
        description: "Akıllı telefon entegre anahtarsız geçiş ve 24 saat resepsiyon personeli.",
        icon: "smartphone",
      },
      {
        title: "Sessiz Kütüphane",
        description: "Bireysel çalışma bölmeleri ve grup projesi odalarından oluşan çalışma alanı.",
        icon: "book-open",
      },
    ],
    contact: {
      phone: "+90 312 444 88 99",
      email: "destek@novagenclik.example.com",
      address: "Üniversiteler Mah. Dumlupınar Bulv. No: 120, Çankaya / Ankara",
    },
    website: "https://novagenclik.example.com",
    updatedAt: "2026-10-10",
  },
  {
    id: "comp-4",
    name: "Ege Öğrenci Evleri Birliği",
    slug: "ege-ogrenci-evleri",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1800&q=85",
    cities: ["İzmir"],
    districts: ["Bornova", "Buca"],
    dormCount: 1,
    dormIds: ["dorm-9"],
    totalBedCapacity: 890,
    demoHasVerificationBadge: false,
    establishedYear: 2016,
    featuredTags: ["Düzenli Temizlik", "Metroya Yakın", "Kamera Sistemi"],
    corporateServices: [
      {
        title: "Ev Yapımı Kahvaltı",
        description: "Haftanın her günü taze ve dengeli açık büfe kahvaltı servisi.",
        icon: "coffee",
      },
      {
        title: "Periyodik Temizlik",
        description: "Haftalık oda ve banyo temizliği hizmeti.",
        icon: "sparkles",
      },
    ],
    contact: {
      phone: "+90 232 453 11 22",
      email: "bilgi@egeogrenci.example.com",
      address: "Adatepe Mah. Erdem Cad. No: 33, Buca / İzmir",
    },
    website: "https://egeogrenci.example.com",
    updatedAt: "2026-09-05",
  },
  {
    id: "comp-5",
    name: "Metropol Üniversite Yurtları",
    slug: "metropol-universite-yurtlari",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85",
    cities: ["İstanbul"],
    districts: ["Fatih", "Şişli", "Üsküdar", "Avcılar"],
    dormCount: 1,
    dormIds: ["dorm-10"],
    totalBedCapacity: 1750,
    demoHasVerificationBadge: true,
    establishedYear: 2010,
    featuredTags: ["Kahvaltı & Akşam Yemeği", "Revir & Sağlık", "Kesintisiz Jeneratör"],
    corporateServices: [
      {
        title: "Revir ve Sağlık Hizmeti",
        description: "Hafta içi doktor ve 7/24 görevli hemşire ile ilk yardım ve sağlık desteği.",
        icon: "heart-pulse",
      },
      {
        title: "Kesintisiz Güç Kaynağı",
        description: "Şebeke kesintilerinde otomatik devreye giren yüksek kapasiteli jeneratör.",
        icon: "zap",
      },
      {
        title: "Metroya Sıfır Konum",
        description: "İstanbul'un ana aktarma istasyonlarına birkaç dakikalık yürüme mesafesi.",
        icon: "train",
      },
    ],
    contact: {
      phone: "+90 212 588 30 00",
      email: "iletisim@metropol.example.com",
      address: "Aksaray Mah. Namık Kemal Cad. No: 12, Fatih / İstanbul",
    },
    website: "https://metropolyurt.example.com",
    updatedAt: "2026-10-18",
  },
  {
    id: "comp-6",
    name: "Anatolia Konaklama Hizmetleri",
    slug: "anatolia-konaklama",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1800&q=85",
    cities: ["Eskişehir", "Bursa", "Antalya"],
    districts: ["Tepebaşı", "Nilüfer", "Görükle", "Konyaaltı"],
    dormCount: 1,
    dormIds: ["dorm-11"],
    totalBedCapacity: 980,
    demoHasVerificationBadge: false,
    establishedYear: 2019,
    featuredTags: ["Özel Banyo & Tuvalet", "Kütüphane", "Sosyal Teras"],
    corporateServices: [
      {
        title: "Bireysel Banyo & WC",
        description: "Her oda için bağımsız ve hijyenik özel banyo ünitesi.",
        icon: "bath",
      },
      {
        title: "Geniş Sosyal Teras",
        description: "Öğrencilerin açık havada dinlenebileceği manzaralı teras alanları.",
        icon: "sun",
      },
    ],
    contact: {
      phone: "+90 224 483 50 50",
      email: "merkez@anatoliakonaklama.example.com",
      address: "Görükle Dumlupınar Mah. Anafartalar Cad. No: 21, Nilüfer / Bursa",
    },
    website: "https://anatolia.example.com",
    updatedAt: "2026-09-28",
  },
  {
    id: "comp-7",
    name: "Başkent Öğrenci Rezidansları",
    slug: "baskent-ogrenci-rezidanslari",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    cities: ["Ankara"],
    districts: ["Çankaya", "Gölbaşı"],
    dormCount: 1,
    dormIds: ["dorm-12"],
    totalBedCapacity: 520,
    demoHasVerificationBadge: true,
    establishedYear: 2017,
    featuredTags: ["Kampüs Ring Servisi", "Kapalı Havuz", "Açık Büfe Yemek"],
    corporateServices: [
      {
        title: "Özel Kampüs Servis Ağı",
        description: "Bilkent, ODTÜ ve Hacettepe kampüslerine gün boyunca saat başı çift yönlü ring servisi.",
        icon: "bus",
      },
      {
        title: "Kapalı Yüzme Havuzu & Spa",
        description: "Haftanın 7 günü öğrencilere ücretsiz kapalı yarı olimpik yüzme havuzu ve sauna.",
        icon: "waves",
      },
      {
        title: "Açık Büfe Gurme Yemek",
        description: "Usta şefler tarafından hazırlanan zengin sabah kahvaltısı ve akşam yemeği büfesi.",
        icon: "utensils",
      },
      {
        title: "Günlük Kat & Oda Servisi",
        description: "Profesyonel otelcilik standartlarında haftalık derinlemesine oda temizliği ve çamaşır hizmeti.",
        icon: "sparkles",
      },
    ],
    contact: {
      phone: "+90 312 287 40 40",
      email: "baskent@rezidans.example.com",
      address: "Mustafa Kemal Mah. 2118. Cad. No: 9, Çankaya / Ankara",
    },
    website: "https://baskentrezidans.example.com",
    updatedAt: "2026-10-24",
  },
  {
    id: "comp-8",
    name: "Boğaziçi Yaşam Alanları",
    slug: "bogazici-yasam-alanlari",
    shortDescription: "Prototip firma profili.",
    fullDescription: "Örnek işletme kaydı; gerçek işletme beyanı değildir.",
    logo: "",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    coverImage: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1800&q=85",
    cities: ["İstanbul"],
    districts: ["Beşiktaş", "Sarıyer"],
    dormCount: 1,
    dormIds: ["dorm-13"],
    totalBedCapacity: 310,
    demoHasVerificationBadge: false,
    establishedYear: 2021,
    featuredTags: ["Merkezi Lokasyon", "Kişisel Kasa", "Kafeterya"],
    corporateServices: [
      {
        title: "Boğaz Manzaralı Çalışma Alanı",
        description: "Sessiz, geniş masalı ve ilham verici panaromik çalışma kütüphanesi.",
        icon: "book-open",
      },
      {
        title: "Kişisel Kasa ve Güvenlik",
        description: "Her öğrenciye özel şifreli çelik emanet kasası ve 24 saat resepsiyon.",
        icon: "lock",
      },
    ],
    contact: {
      phone: "+90 212 359 90 90",
      email: "info@bogaziciyasam.example.com",
      address: "Rumelihisarı Mah. Boğaziçi Cad. No: 18, Sarıyer / İstanbul",
    },
    website: "https://bogaziciyasam.example.com",
    updatedAt: "2026-10-01",
  },
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return MOCK_COMPANIES.find((c) => c.slug === slug);
}

export function getAllCompanies(): Company[] {
  return MOCK_COMPANIES;
}
