/**
 * Öğrenci Yurtları Kapsamlı Veri Modeli
 * 
 * NOT: Bu dosyadaki tüm yurt isimleri, adresler, fiyatlar ve fotoğraflar kurgusaldır.
 * Tasarım prototipi ve kullanıcı deneyimi testleri için oluşturulmuştur.
 */

export interface DormRoomOption {
  type: string;
  capacity: number;
  price: number;
  features: string[];
}

export interface DormNearbyUniversity {
  name: string;
  slug: string;
  distanceKm: number;
  walkingMinutes: number;
  transitMinutes: number;
}

export interface DormAmenities {
  wifi: boolean;
  food: boolean;
  laundry: boolean;
  studyRoom: boolean;
  gym: boolean;
  security247: boolean;
  privateBathroom: boolean;
  ac: boolean;
  balcony: boolean;
  shuttle: boolean;
  cleaning: boolean;
  generator: boolean;
}

export interface DormRules {
  curfewWeekday: string;
  curfewWeekend: string;
  deposit: string;
  contractTerm: string;
  cancellationPolicy: string;
  visitorPolicy: string;
}

export interface DormContact {
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
}

export interface Dorm {
  id: string;
  companyId: string;
  companySlug: string;
  name: string;
  slug: string;
  city: string;
  district: string;
  address: string;
  genderPolicy: "Kız" | "Erkek" | "Karma";
  roomTypes: string[];
  rooms: DormRoomOption[];
  monthlyPrice: number;
  depositPrice: number;
  priceNote?: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  tags: string[];
  features: string[];
  walkingDistanceToCampus?: string;
  nearbyUniversities: DormNearbyUniversity[];
  amenities: DormAmenities;
  rules: DormRules;
  contact: DormContact;
  isVerified?: boolean;
}

export const MOCK_DORMS: Dorm[] = [
  // 1. Akademi Moda Kız Öğrenci Rezidansı
  {
    id: "dorm-1",
    companyId: "comp-1",
    companySlug: "akademi-yasam-grubu",
    name: "Akademi Moda Kız Öğrenci Rezidansı",
    slug: "akademi-moda-kiz-ogrenci-rezidansi",
    city: "İstanbul",
    district: "Kadıköy",
    address: "Caferağa Mah. Moda Cad. No: 42, Kadıköy / İstanbul",
    genderPolicy: "Kız",
    roomTypes: ["1 Kişilik", "2 Kişilik", "3 Kişilik"],
    rooms: [
      { type: "1 Kişilik Balkonlu Suit", capacity: 1, price: 24000, features: ["Özel Banyo", "Balkon", "Klima", "Çalışma Masası"] },
      { type: "2 Kişilik Standart Oda", capacity: 2, price: 18500, features: ["Özel Banyo", "Klima", "Geniş Gardırop"] },
      { type: "3 Kişilik Ekonomik Oda", capacity: 3, price: 15000, features: ["Ortak Kat Banyosu", "Kişisel Dolap"] },
    ],
    monthlyPrice: 18500,
    depositPrice: 18500,
    priceNote: "Sabah kahvaltısı, akşam yemeği ve tüm faturalar dahil",
    summary: "Kadıköy Moda sahilinde, Marmara Üniversitesi ve vapur iskelelerine 10 dk yürüme mesafesinde butik ve güvenli kız rezidansı.",
    description: "Moda'nın tarihi ve nezih sokaklarında yer alan tesisimiz; üniversite yaşamı boyunca güvenli, sessiz ve akademik odaklı bir ortam sunar. Parmak izi ve kartlı turnikeler, 24 saat kadın güvenlik personeli, açık büfe yemek servisi ve Boğaz esintili etüt terasıyla tam bir ev konforu.",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Yemek Dahil", "Fiber İnternet", "24/7 Güvenlik", "Moda Sahil"],
    features: ["Açık büfe yemek", "Sessiz etüt salonu", "Kartlı turnike", "Ücretsiz çamaşırhane", "Kesintisiz jeneratör"],
    walkingDistanceToCampus: "Marmara Üniversitesi Göztepe Kampüsü ringine 5 dk",
    nearbyUniversities: [
      { name: "Marmara Üniversitesi", slug: "marmara-universitesi", distanceKm: 1.8, walkingMinutes: 18, transitMinutes: 8 },
      { name: "İstanbul Medeniyet Üniversitesi", slug: "istanbul-medeniyet-universitesi", distanceKm: 2.9, walkingMinutes: 30, transitMinutes: 12 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:30",
      curfewWeekend: "00:30",
      deposit: "1 Aylık Ücret Karşılığı (Sözleşme bitiminde eksiksiz iade)",
      contractTerm: "9 veya 10 Aylık Akademik Dönem",
      cancellationPolicy: "Mazeretsiz ayrılmalarda 1 ay önceden yazılı bildirim",
      visitorPolicy: "Yalnızca birinci derece kadın aile bireyleri lobiye kabul edilir",
    },
    contact: {
      phone: "+90 216 450 12 34",
      whatsapp: "+90 532 450 12 34",
      email: "moda@akademiyasam.example.com",
      website: "https://akademiyasam.example.com",
    },
    isVerified: true,
  },

  // 2. Akademi Beşiktaş Karma Rezidans
  {
    id: "dorm-2",
    companyId: "comp-1",
    companySlug: "akademi-yasam-grubu",
    name: "Akademi Beşiktaş Karma Rezidans",
    slug: "akademi-besiktas-karma-rezidans",
    city: "İstanbul",
    district: "Beşiktaş",
    address: "Cihannüma Mah. Barbaros Bulvarı No: 88, Beşiktaş / İstanbul",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Stüdyo", capacity: 1, price: 26000, features: ["Özel Mutfakçık", "Özel Banyo", "Klima", "Akıllı TV"] },
      { type: "2 Kişilik Suit", capacity: 2, price: 21000, features: ["Özel Banyo", "Kişisel Çalışma Masası", "Klima"] },
    ],
    monthlyPrice: 21000,
    depositPrice: 21000,
    priceNote: "Faturalar, haftalık oda temizliği ve fiber Wi-Fi dahil",
    summary: "Yıldız Teknik, Bahçeşehir ve Galatasaray üniversitelerine yürüme mesafesinde, merkezi konumda çağdaş karma rezidans.",
    description: "İstanbul'un merkezinde Barbaros Bulvarı üzerinde yükselen Akademi Beşiktaş; ferah stüdyo odaları, modern fitness salonu, 24 saat açık ortak mutfak ve sessiz etüt kütüphanesiyle üniversite gençliğine üst düzey konaklama standardı yaşatır.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Merkezi Lokasyon", "Spor Salonu", "Etüt Odası", "YTÜ Yakını"],
    features: ["Kişisel banyo & WC", "Fitness merkezi", "Kafeterya & Teras", "Haftalık oda temizliği", "Fiber internet"],
    walkingDistanceToCampus: "Yıldız Teknik Üniversitesi Yıldız Kampüsüne 7 dk yürüme",
    nearbyUniversities: [
      { name: "Yıldız Teknik Üniversitesi (YTÜ)", slug: "yildiz-teknik-universitesi", distanceKm: 0.6, walkingMinutes: 7, transitMinutes: 3 },
      { name: "Bahçeşehir Üniversitesi", slug: "bahcesehir-universitesi", distanceKm: 1.2, walkingMinutes: 14, transitMinutes: 6 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: true,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: false,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 veya 12 Ay",
      cancellationPolicy: "Yazılı bildirim ile yönetmelik çerçevesinde",
      visitorPolicy: "Ortak kafeterya ve lobide 22:00'ye kadar misafir kabulü serbesttir",
    },
    contact: {
      phone: "+90 212 258 77 88",
      whatsapp: "+90 533 258 77 88",
      email: "besiktas@akademiyasam.example.com",
      website: "https://akademiyasam.example.com",
    },
    isVerified: true,
  },

  // 3. Akademi Çankaya Öğrenci Evi
  {
    id: "dorm-3",
    companyId: "comp-1",
    companySlug: "akademi-yasam-grubu",
    name: "Akademi Çankaya Öğrenci Evi",
    slug: "akademi-cankaya-ogrenci-evi",
    city: "Ankara",
    district: "Çankaya",
    address: "Bahçelievler 7. Cadde Yakını No: 16, Çankaya / Ankara",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik", "3 Kişilik"],
    rooms: [
      { type: "1 Kişilik Geniş Oda", capacity: 1, price: 18000, features: ["Kişisel Çalışma Masası", "Kitaplık", "Balkon"] },
      { type: "2 Kişilik Ferah Oda", capacity: 2, price: 14000, features: ["Büyük Gardırop", "Ortak Banyo"] },
      { type: "3 Kişilik Bütçe Dostu", capacity: 3, price: 11000, features: ["Kişisel Kilitli Dolap"] },
    ],
    monthlyPrice: 14000,
    depositPrice: 14000,
    priceNote: "Sabah açık büfe kahvaltı dahil",
    summary: "Gazi, Ankara ve Hacettepe üniversitelerine kolay metro bağlantısına sahip, sessiz bahçeli rezidans.",
    description: "Ankara Bahçelievler'in enerjik atmosferinde yer alan tesisimiz; üniversitelere yürüyüş mesafesinde, metro durağına 300 metre uzaklıktadır. Huzurlu arka bahçesi, güneş alan geniş çalışma masaları ve ev yapımı kahvaltısıyla Ankara'daki en samimi öğrenci evi konsepti.",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Metroya Yakın", "Kahvaltı Dahil", "Geniş Bahçe", "Bahçelievler"],
    features: ["Metroya 3 dk", "Grup çalışma odası", "Kişisel çalışma masası", "Kamera sistemi", "Açık bahçe"],
    walkingDistanceToCampus: "Milli Kütüphane ve metro istasyonuna 300 metre",
    nearbyUniversities: [
      { name: "Ankara Üniversitesi", slug: "ankara-universitesi", distanceKm: 2.1, walkingMinutes: 24, transitMinutes: 8 },
      { name: "Hacettepe Üniversitesi (Sıhhiye)", slug: "hacettepe-universitesi", distanceKm: 3.2, walkingMinutes: 35, transitMinutes: 12 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: false,
      ac: false,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:00",
      curfewWeekend: "00:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "9 Aylık",
      cancellationPolicy: "Bakanlık mevzuatına uygun şartlar",
      visitorPolicy: "Lobi alanında misafir kabul edilir",
    },
    contact: {
      phone: "+90 312 212 40 50",
      whatsapp: "+90 535 212 40 50",
      email: "cankaya@akademiyasam.example.com",
      website: "https://akademiyasam.example.com",
    },
    isVerified: true,
  },

  // 4. Kampüs Bornova Gençlik Rezidansı
  {
    id: "dorm-4",
    companyId: "comp-2",
    companySlug: "kampus-rezidans",
    name: "Kampüs Bornova Gençlik Rezidansı",
    slug: "kampus-bornova-genclik-rezidansi",
    city: "İzmir",
    district: "Bornova",
    address: "Kazımdirik Mah. Sanayi Cad. No: 14, Bornova / İzmir",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik", "3 Kişilik"],
    rooms: [
      { type: "1 Kişilik Ferah Balkonlu", capacity: 1, price: 17500, features: ["Özel Banyo", "Balkon", "Buzdolabı"] },
      { type: "2 Kişilik Standart", capacity: 2, price: 13500, features: ["Kişisel Dolap", "Ortak Banyo"] },
      { type: "3 Kişilik Paylaşımlı", capacity: 3, price: 10500, features: ["Kişisel Çalışma Masası"] },
    ],
    monthlyPrice: 13500,
    depositPrice: 13500,
    priceNote: "Sabah kahvaltısı ve akşam yemeği dahil (Haftanın 7 günü)",
    summary: "Ege Üniversitesi ana kampüs girişine 400 metre mesafede, geniş bahçeli ve sosyal donatılı öğrenci yurdu.",
    description: "Bornova Metro ve Küçükpark sosyal alanlarına birkaç dakikalık yürüme mesafesinde olan tesis; sıcak Ege ikliminde ferah ortak terasları, bilardo ve masa tenisi oyun salonları, zengin yemekhanesi ve 24 saat açık çalışma kütüphanesiyle İzmir'deki ideal öğrenci yaşam merkezidir.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Ege Ünv. Yanı", "Yemek Dahil", "Açık Teras", "Metroya Sıfır"],
    features: ["Ege Ünv. Metro durağına 5 dk", "Yemekhane", "Masa tenisi & bilardo", "Fiber Wi-Fi", "Revir"],
    walkingDistanceToCampus: "Ege Üniversitesi kampüs kapısına 5 dk yürüme",
    nearbyUniversities: [
      { name: "Ege Üniversitesi", slug: "ege-universitesi", distanceKm: 0.4, walkingMinutes: 5, transitMinutes: 2 },
      { name: "Yaşar Üniversitesi", slug: "yasar-universitesi", distanceKm: 1.5, walkingMinutes: 18, transitMinutes: 6 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: true,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 Aylık",
      cancellationPolicy: "Mazeret belgesi ile 1 ay önceden bildirim",
      visitorPolicy: "Öğrenci terasında 21:00'e kadar misafir ağırlanabilir",
    },
    contact: {
      phone: "+90 232 342 78 90",
      whatsapp: "+90 530 342 78 90",
      email: "bornova@kampusrezidans.example.com",
      website: "https://kampusrezidans.example.com",
    },
    isVerified: true,
  },

  // 5. Kampüs Tepebaşı Öğrenci Rezidansı
  {
    id: "dorm-5",
    companyId: "comp-2",
    companySlug: "kampus-rezidans",
    name: "Kampüs Tepebaşı Öğrenci Rezidansı",
    slug: "kampus-tepebasi-ogrenci-rezidansi",
    city: "Eskişehir",
    district: "Tepebaşı",
    address: "Eskibağlar Mah. Üniversite Cad. No: 28, Tepebaşı / Eskişehir",
    genderPolicy: "Kız",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Suit", capacity: 1, price: 14500, features: ["Özel Banyo", "Buzdolabı", "Klima"] },
      { type: "2 Kişilik Oda", capacity: 2, price: 11000, features: ["Kişisel Çalışma Masası", "Özel Dolap"] },
    ],
    monthlyPrice: 11000,
    depositPrice: 11000,
    priceNote: "Isınma, sıcak su, elektrik ve yüksek hızlı internet dahil",
    summary: "Anadolu Üniversitesi Yunus Emre Kampüsü tam karşısında, Espark AVM ve tramvay durağına 2 dakika mesafede.",
    description: "Eskişehir'in en hareketli caddesi Üniversite Caddesi üzerinde konumlanan tesisimiz; Anadolu Üniversitesi ana kapısının karşısındadır. Kışın sıcacık yerden ısıtması, 24 saat sıcak suyu, kartlı güvenlik kapıları ve sessiz etüt salonlarıyla güven veren modern bir kız yurdu.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Anadolu Ünv. Karşısı", "Tramvay Hattı", "Kütüphane", "Espark Yakını"],
    features: ["Tramvay durağına 1 dk", "Geniş kütüphane", "Bavul odası", "7/24 Sıcak su", "Turnike sistemi"],
    walkingDistanceToCampus: "Anadolu Üniversitesi kapısına 2 dk yürüme",
    nearbyUniversities: [
      { name: "Anadolu Üniversitesi", slug: "anadolu-universitesi", distanceKm: 0.1, walkingMinutes: 2, transitMinutes: 1 },
      { name: "Eskişehir Teknik Üniversitesi", slug: "eskisehir-teknik-universitesi", distanceKm: 4.5, walkingMinutes: 50, transitMinutes: 15 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: false,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:00",
      curfewWeekend: "00:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "9 Aylık",
      cancellationPolicy: "Bakanlık mevzuatı kapsamında",
      visitorPolicy: "Yalnızca kadın misafirler lobi bölümünde ağırlanabilir",
    },
    contact: {
      phone: "+90 222 320 50 60",
      whatsapp: "+90 532 320 50 60",
      email: "tepebasi@kampusrezidans.example.com",
      website: "https://kampusrezidans.example.com",
    },
    isVerified: true,
  },

  // 6. Nova Beytepe Yaşam Alanı (Ankara)
  {
    id: "dorm-7",
    companyId: "comp-3",
    companySlug: "nova-genclik-konaklama",
    name: "Nova Beytepe Yaşam Alanı",
    slug: "nova-beytepe-yasam-alani",
    city: "Ankara",
    district: "Çankaya",
    address: "Üniversiteler Mah. Dumlupınar Bulv. No: 120, Çankaya / Ankara",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Teknoloji Loft", capacity: 1, price: 23500, features: ["Özel Banyo", "Akıllı Kilit", "Ergonomik Koltuk", "Klima"] },
      { type: "2 Kişilik Paylaşımlı Suit", capacity: 2, price: 19500, features: ["Kişisel Çalışma Masası", "Buzdolabı"] },
    ],
    monthlyPrice: 19500,
    depositPrice: 19500,
    priceNote: "Faturalar, kampüs ring servisi ve yüksek hızlı fiber internet dahil",
    summary: "Hacettepe Beytepe ve ODTÜ kampüslerine doğrudan özel ring servisi sunan, akıllı oda sistemli teknolojik rezidans.",
    description: "Ankara'da mühendislik ve tıp fakültelerinde okuyan öğrencilerin gereksinimlerine göre projelendirilen Nova Beytepe; kart yerine telefonla açılan akıllı kapılar, sınav haftalarında 24 saat kahve ikramı, sessiz bireysel etüt bölmeleri ve saat başı üniversite yerleşkelerine kalkan ücretsiz servisleriyle yeni nesil konaklama deneyimidir.",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Ring Servisi", "Ergonomik Mobilya", "Fiber Altyapı", "ODTÜ & Hacettepe"],
    features: ["Özel kampüs ringi", "Kartlı oda kilitleri", "Ergonomik çalışma koltukları", "Kafe alanı", "PlayStation odası"],
    walkingDistanceToCampus: "Hacettepe Beytepe Kampüsüne ring servisiyle 5 dk",
    nearbyUniversities: [
      { name: "Hacettepe Üniversitesi (Beytepe)", slug: "hacettepe-universitesi", distanceKm: 1.5, walkingMinutes: 20, transitMinutes: 5 },
      { name: "Orta Doğu Teknik Üniversitesi (ODTÜ)", slug: "odtu", distanceKm: 4.0, walkingMinutes: 45, transitMinutes: 10 },
      { name: "Bilkent Üniversitesi", slug: "bilkent-universitesi", distanceKm: 3.2, walkingMinutes: 38, transitMinutes: 8 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: true,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: true,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:30",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 Aylık",
      cancellationPolicy: "Mazeretli erken çıkışlarda mevzuat hükümleri",
      visitorPolicy: "Sosyal kafede misafir ağırlama serbesttir",
    },
    contact: {
      phone: "+90 312 444 88 99",
      whatsapp: "+90 533 444 88 99",
      email: "beytepe@novagenclik.example.com",
      website: "https://novagenclik.example.com",
    },
    isVerified: true,
  },

  // 7. Boğaziçi Hisarüstü Butik Öğrenci Rezidansı
  {
    id: "dorm-13",
    companyId: "comp-8",
    companySlug: "bogazici-yasam-alanlari",
    name: "Boğaziçi Hisarüstü Butik Öğrenci Rezidansı",
    slug: "bogazici-hisarustu-butik-ogrenci-rezidansi",
    city: "İstanbul",
    district: "Sarıyer",
    address: "Rumelihisarı Mah. Boğaziçi Cad. No: 18, Sarıyer / İstanbul",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Boğaz Manzaralı", capacity: 1, price: 29000, features: ["Panaromik Manzara", "Özel Banyo", "Klima", "Geniş Masa"] },
      { type: "2 Kişilik Balkonlu", capacity: 2, price: 24000, features: ["Balkon", "Özel Banyo", "Kişisel Dolap"] },
    ],
    monthlyPrice: 24000,
    depositPrice: 24000,
    priceNote: "Boğaz manzaralı çalışma salonu, yüksek hızlı fiber ve temizlik dahil",
    summary: "Boğaziçi Üniversitesi Güney ve Kuzey kampüslerine 4 dakika yürüme mesafesinde butik, seçkin ve akademik yaşam alanı.",
    description: "İstanbul Boğazı'nın eşsiz esintisini taşıyan Hisarüstü'nde, ağaçlar arasında sakin bir sokakta kurulu rezidansımız; Boğaziçi Üniversitesi kampüs kapılarına birkaç adım mesafededir. Yüksek tavanlı ferah odaları, gürültüden izole çalışma kütüphanesi ve butik aile ortamıyla seçkin bir üniversite yaşamı sunar.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Boğaziçi Ünv. Yanı", "Boğaz Manzarası", "Sessiz Kütüphane", "Hisarüstü Metro"],
    features: ["Boğaziçi Kuzey Kampüsüne 4 dk", "Bireysel çalışma odaları", "Yüksek hızlı fiber", "Kafeterya", "Şifreli emanet kasası"],
    walkingDistanceToCampus: "Boğaziçi Üniversitesi kampüs kapısına 4 dk yürüme",
    nearbyUniversities: [
      { name: "Boğaziçi Üniversitesi", slug: "bogazici-universitesi", distanceKm: 0.3, walkingMinutes: 4, transitMinutes: 1 },
      { name: "İstanbul Teknik Üniversitesi (İTÜ Maslak)", slug: "itu", distanceKm: 4.8, walkingMinutes: 55, transitMinutes: 18 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 Aylık",
      cancellationPolicy: "Yazılı bildirim şartıyla mevzuat kuralları",
      visitorPolicy: "Lobi ve bahçede gündüz saatlerinde misafir kabul edilir",
    },
    contact: {
      phone: "+90 212 359 90 90",
      whatsapp: "+90 534 359 90 90",
      email: "hisarustu@bogaziciyasam.example.com",
      website: "https://bogaziciyasam.example.com",
    },
    isVerified: true,
  },

  // 8. Başkent Bilkent & ODTÜ Rezidansı
  {
    id: "dorm-12",
    companyId: "comp-7",
    companySlug: "baskent-ogrenci-rezidanslari",
    name: "Başkent Bilkent & ODTÜ Rezidansı",
    slug: "baskent-bilkent-odtu-rezidansi",
    city: "Ankara",
    district: "Çankaya",
    address: "Mustafa Kemal Mah. 2118. Cad. No: 9, Çankaya / Ankara",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Deluxe Suit", capacity: 1, price: 27500, features: ["Özel Banyo", "Balkon", "Akıllı TV", "Klima", "Geniş Çalışma Alanı"] },
      { type: "2 Kişilik Suit", capacity: 2, price: 22500, features: ["Özel Banyo", "Buzdolabı", "Klima"] },
    ],
    monthlyPrice: 22500,
    depositPrice: 22500,
    priceNote: "Açık büfe sabah & akşam yemekleri, havuz, fitness ve kampüs servisi dahil",
    summary: "Bilkent, ODTÜ ve Hacettepe aksında otel konforunda hizmet sunan, kapalı yüzme havuzlu ve ring servisli premium rezidans.",
    description: "Ankara'nın en prestijli eğitim koridorunda yer alan Başkent Rezidans; yarı olimpik kapalı yüzme havuzu, fitness ve sauna alanı, usta şefler tarafından hazırlanan açık büfe gurme yemek servisi ve saat başı kampüslere hareket eden VIP servis araçlarıyla beş yıldızlı otel kalitesini öğrenci hayatıyla buluşturur.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Özel Ring Servisi", "Kapalı Havuz", "Açık Büfe", "Bilkent & ODTÜ"],
    features: ["Üniversitelere saat başı ring", "Yarı olimpik havuz", "Fitness & sauna", "Housekeeping", "Geniş sinema salonu"],
    walkingDistanceToCampus: "Özel servis ile ODTÜ & Bilkent'e 7 dk",
    nearbyUniversities: [
      { name: "Orta Doğu Teknik Üniversitesi (ODTÜ)", slug: "odtu", distanceKm: 2.8, walkingMinutes: 32, transitMinutes: 7 },
      { name: "Bilkent Üniversitesi", slug: "bilkent-universitesi", distanceKm: 3.5, walkingMinutes: 40, transitMinutes: 8 },
      { name: "Hacettepe Üniversitesi (Beytepe)", slug: "hacettepe-universitesi", distanceKm: 4.2, walkingMinutes: 48, transitMinutes: 10 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: true,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: true,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:30",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 veya 12 Ay",
      cancellationPolicy: "Mazeret belgesi ve mevzuat çerçevesinde fesih",
      visitorPolicy: "Ortak tesislerde ve kafeteryada misafir kabulü 22:30'a kadar serbesttir",
    },
    contact: {
      phone: "+90 312 287 40 40",
      whatsapp: "+90 532 287 40 40",
      email: "baskent@rezidans.example.com",
      website: "https://baskentrezidans.example.com",
    },
    isVerified: true,
  },

  // 9. Metropol Fatih Öğrenci Rezidansı (İstanbul)
  {
    id: "dorm-10",
    companyId: "comp-5",
    companySlug: "metropol-universite-yurtlari",
    name: "Metropol Fatih Öğrenci Rezidansı",
    slug: "metropol-fatih-ogrenci-rezidansi",
    city: "İstanbul",
    district: "Fatih",
    address: "Aksaray Mah. Namık Kemal Cad. No: 12, Fatih / İstanbul",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik", "3 Kişilik"],
    rooms: [
      { type: "1 Kişilik Oda", capacity: 1, price: 20500, features: ["Özel Banyo", "Klima", "Çalışma Masası"] },
      { type: "2 Kişilik Oda", capacity: 2, price: 16500, features: ["Kişisel Dolap", "Özel Banyo"] },
      { type: "3 Kişilik Oda", capacity: 3, price: 13000, features: ["Geniş Çalışma Alanı"] },
    ],
    monthlyPrice: 16500,
    depositPrice: 16500,
    priceNote: "Sabah kahvaltısı ve akşam yemeği dahil",
    summary: "İstanbul Üniversitesi Beyazıt ve Çapa Tıp yerleşkelerine tramvay ve metro ile 5-10 dakika mesafede.",
    description: "Tarihi yarımadada Yenikapı metro ve Marmaray aktarma merkezine sıfır noktada bulunan Metropol Fatih; tıp, diş hekimliği ve hukuk fakültelerine ulaşım kolaylığı sağlar. 7/24 revir ve hemşire desteği, hijyenik yemekhane ve kesintisiz jeneratör altyapısıyla güvenli bir metropol yaşamı.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Yemek Dahil", "Metroya Sıfır", "Revir & Sağlık", "Tarihi Yarımada"],
    features: ["Yenikapı aktarma merkezine 3 dk", "Kurumsal yemekhane", "Revir hizmeti", "Turnikeli güvenlik", "Fiber Wi-Fi"],
    walkingDistanceToCampus: "İstanbul Üniversitesi Çapa Tıp Kampüsüne 8 dk",
    nearbyUniversities: [
      { name: "İstanbul Üniversitesi (Beyazıt & Çapa)", slug: "istanbul-universitesi", distanceKm: 1.1, walkingMinutes: 12, transitMinutes: 5 },
      { name: "Bezmiâlem Vakıf Üniversitesi", slug: "bezmialem-universitesi", distanceKm: 1.4, walkingMinutes: 15, transitMinutes: 6 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: false,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:30",
      curfewWeekend: "00:30",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 Aylık",
      cancellationPolicy: "Yazılı bildirim ile yönetmelik uyarınca",
      visitorPolicy: "Yalnızca lobi alanında misafir kabul edilir",
    },
    contact: {
      phone: "+90 212 588 30 00",
      whatsapp: "+90 530 588 30 00",
      email: "fatih@metropolyurt.example.com",
      website: "https://metropolyurt.example.com",
    },
    isVerified: true,
  },

  // 10. Anatolia Nilüfer Görükle Kampüs Yurdu (Bursa)
  {
    id: "dorm-11",
    companyId: "comp-6",
    companySlug: "anatolia-konaklama",
    name: "Anatolia Nilüfer Görükle Kampüs Yurdu",
    slug: "anatolia-nilufer-gorukle-kampus-yurdu",
    city: "Bursa",
    district: "Nilüfer",
    address: "Görükle Dumlupınar Mah. Anafartalar Cad. No: 21, Nilüfer / Bursa",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Stüdyo", capacity: 1, price: 14500, features: ["Özel Banyo", "Klima", "Balkon"] },
      { type: "2 Kişilik Standart", capacity: 2, price: 11500, features: ["Özel Banyo", "Çalışma Masası"] },
    ],
    monthlyPrice: 11500,
    depositPrice: 11500,
    priceNote: "Tüm faturalar, internet ve haftalık temizlik dahil",
    summary: "Bursa Uludağ Üniversitesi ana yerleşkesine ring hattıyla 5 dakika mesafede, Görükle öğrenci merkezinde.",
    description: "Bursa'nın öğrenci kalbi Görükle'de yer alan Anatolia Yurdu; kafeler, marketler ve spor alanlarına yürüme mesafesinde, Uludağ Üniversitesi ring hattının kalkış noktasındadır. Bağımsız banyolu geniş odaları ve sosyal teras kafesiyle Bursa'daki en konforlu yaşam alanı.",
    image: "https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Uludağ Ünv. Yakını", "Teras Kafe", "Fiber İnternet", "Görükle"],
    features: ["Uludağ Üniversitesi ringine 2 dk", "Sosyal teras", "Etüt salonu", "Kişisel banyo", "Güvenlik"],
    walkingDistanceToCampus: "Kampüs ringine 2 dk yürüme",
    nearbyUniversities: [
      { name: "Bursa Uludağ Üniversitesi", slug: "bursa-uludag-universitesi", distanceKm: 1.5, walkingMinutes: 18, transitMinutes: 5 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "00:00",
      curfewWeekend: "01:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "10 Aylık",
      cancellationPolicy: "Yazılı bildirim ile mevzuat dahilinde",
      visitorPolicy: "Teras kafede misafir ağırlama serbesttir",
    },
    contact: {
      phone: "+90 224 483 50 50",
      whatsapp: "+90 533 483 50 50",
      email: "bursa@anatoliakonaklama.example.com",
      website: "https://anatolia.example.com",
    },
    isVerified: true,
  },

  // 11. Ege Buca Dokuz Eylül Kız Yurdu (İzmir)
  {
    id: "dorm-9",
    companyId: "comp-4",
    companySlug: "ege-ogrenci-evleri",
    name: "Ege Buca Dokuz Eylül Kız Yurdu",
    slug: "ege-buca-dokuz-eylul-kiz-yurdu",
    city: "İzmir",
    district: "Buca",
    address: "Adatepe Mah. Erdem Cad. No: 33, Buca / İzmir",
    genderPolicy: "Kız",
    roomTypes: ["2 Kişilik", "3 Kişilik"],
    rooms: [
      { type: "2 Kişilik Balkonlu", capacity: 2, price: 13000, features: ["Balkon", "Geniş Gardırop", "Kişisel Masa"] },
      { type: "3 Kişilik Standart", capacity: 3, price: 10500, features: ["Kişisel Kilitli Dolap"] },
    ],
    monthlyPrice: 10500,
    depositPrice: 10500,
    priceNote: "Sabah açık büfe kahvaltı, ısınma ve temizlik dahil",
    summary: "Dokuz Eylül Üniversitesi Eğitim ve İktisat fakültelerine yürüme mesafesinde, aile sıcaklığında kız yurdu.",
    description: "Dokuz Eylül Üniversitesi'nin Buca yerleşkelerine komşu olan tesisimiz; kız öğrencilere aile şefkatinde, huzurlu ve güvenli bir konaklama ortamı sunar. Ev yapımı zengin kahvaltıları, 24 saat kadın yönetici desteği ve düzenli kat temizliğiyle Buca'nın en sevilen kız yurtlarından biridir.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Dokuz Eylül Yakını", "Düzenli Temizlik", "Aile Sıcaklığı", "Kahvaltı Dahil"],
    features: ["DEÜ Tınaztepe ringine 4 dk", "24 saat sıcak su", "Güvenlik kamerası", "Etüt odası"],
    walkingDistanceToCampus: "Dokuz Eylül Eğitim Fakültesine 6 dk yürüme",
    nearbyUniversities: [
      { name: "Dokuz Eylül Üniversitesi (Buca & Tınaztepe)", slug: "dokuz-eylul-universitesi", distanceKm: 0.6, walkingMinutes: 6, transitMinutes: 3 },
    ],
    amenities: {
      wifi: true,
      food: true,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: false,
      ac: false,
      balcony: true,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:00",
      curfewWeekend: "00:00",
      deposit: "1 Aylık Ücret",
      contractTerm: "9 veya 10 Aylık",
      cancellationPolicy: "Mazeret halinde 1 ay önceden yazılı bildirim",
      visitorPolicy: "Yalnızca kadın veliler lobiye kabul edilir",
    },
    contact: {
      phone: "+90 232 453 11 22",
      whatsapp: "+90 536 453 11 22",
      email: "buca@egeogrenci.example.com",
      website: "https://egeogrenci.example.com",
    },
    isVerified: true,
  },

  // 12. Nova Odunpazarı Öğrenci Rezidansı (Eskişehir)
  {
    id: "dorm-8",
    companyId: "comp-3",
    companySlug: "nova-genclik-konaklama",
    name: "Nova Odunpazarı Öğrenci Rezidansı",
    slug: "nova-odunpazari-ogrenci-rezidansi",
    city: "Eskişehir",
    district: "Odunpazarı",
    address: "Akarbaşı Mah. Atatürk Bulv. No: 64, Odunpazarı / Eskişehir",
    genderPolicy: "Karma",
    roomTypes: ["1 Kişilik", "2 Kişilik"],
    rooms: [
      { type: "1 Kişilik Stüdyo", capacity: 1, price: 16500, features: ["Özel Banyo", "Klima", "Buzdolabı"] },
      { type: "2 Kişilik Suit", capacity: 2, price: 12500, features: ["Özel Banyo", "Kişisel Masa"] },
    ],
    monthlyPrice: 12500,
    depositPrice: 12500,
    priceNote: "Isınma, elektrik, su ve yüksek hızlı internet dahil",
    summary: "Eskişehir Osmangazi Üniversitesi tıp ve mühendislik fakültelerine kolay tramvay ulaşımına sahip sessiz rezidans.",
    description: "Eskişehir'in tarihi Odunpazarı bölgesinde, Atatürk Bulvarı tramvay durağına 2 dakika uzaklıkta yer alan tesisimiz; Osmangazi Üniversitesi Meşelik Kampüsüne direkt tramvay hattı sunar. Yüksek hızlı fiber interneti, sessiz kütüphanesi ve modern oda tasarımıyla güvenli bir konaklama alternatifi.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=85",
    ],
    tags: ["Tramvay Durağı", "Modern Etüt", "24/7 Güvenlik", "ESOGÜ Yakını"],
    features: ["Osmangazi Tıp Fakültesine 10 dk tramvay", "Akıllı yangın sistemi", "Geniş teras", "Turnikeli giriş"],
    walkingDistanceToCampus: "Tramvay durağına 2 dk yürüme",
    nearbyUniversities: [
      { name: "Eskişehir Osmangazi Üniversitesi (ESOGÜ)", slug: "eskisehir-osmangazi-universitesi", distanceKm: 2.4, walkingMinutes: 28, transitMinutes: 10 },
      { name: "Anadolu Üniversitesi", slug: "anadolu-universitesi", distanceKm: 3.1, walkingMinutes: 36, transitMinutes: 12 },
    ],
    amenities: {
      wifi: true,
      food: false,
      laundry: true,
      studyRoom: true,
      gym: false,
      security247: true,
      privateBathroom: true,
      ac: true,
      balcony: false,
      shuttle: false,
      cleaning: true,
      generator: true,
    },
    rules: {
      curfewWeekday: "23:30",
      curfewWeekend: "00:30",
      deposit: "1 Aylık Ücret",
      contractTerm: "9 Aylık",
      cancellationPolicy: "Mazeret halinde 1 ay önceden yazılı bildirim",
      visitorPolicy: "Lobi alanında misafir kabul edilir",
    },
    contact: {
      phone: "+90 222 230 44 55",
      whatsapp: "+90 530 230 44 55",
      email: "odunpazari@novagenclik.example.com",
      website: "https://novagenclik.example.com",
    },
    isVerified: true,
  },
];

export function getAllDorms(): Dorm[] {
  return MOCK_DORMS;
}

export function getDormBySlug(slug: string): Dorm | undefined {
  return MOCK_DORMS.find((d) => d.slug === slug);
}

export function getDormsByCity(city: string): Dorm[] {
  return MOCK_DORMS.filter((d) => d.city === city);
}

export function getDormsByCompanyId(companyId: string): Dorm[] {
  return MOCK_DORMS.filter((d) => d.companyId === companyId);
}

export function getDormsByCompanySlug(companySlug: string): Dorm[] {
  return MOCK_DORMS.filter((d) => d.companySlug === companySlug);
}

export function getDormsByUniversitySlug(uniSlug: string): Dorm[] {
  return MOCK_DORMS.filter((d) =>
    d.nearbyUniversities.some((u) => u.slug === uniSlug)
  );
}

export function getSimilarDorms(dorm: Dorm, limit = 3): Dorm[] {
  return MOCK_DORMS.filter(
    (d) => d.id !== dorm.id && (d.city === dorm.city || Math.abs(d.monthlyPrice - dorm.monthlyPrice) < 4000)
  ).slice(0, limit);
}
