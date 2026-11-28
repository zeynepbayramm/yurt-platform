/**
 * Üniversiteler Veri Modeli
 * 
 * Türkiye genelindeki popüler üniversiteler, kampüsleri ve şehir bilgileri.
 */

export interface University {
  id: string;
  name: string;
  slug: string;
  city: string;
  district: string;
  campusName: string;
  type: "Devlet" | "Vakıf";
  studentCount: number;
  image: string;
  description: string;
  popularDormCount: number;
}

export const MOCK_UNIVERSITIES: University[] = [
  {
    id: "uni-1",
    name: "Boğaziçi Üniversitesi",
    slug: "bogazici-universitesi",
    city: "İstanbul",
    district: "Sarıyer",
    campusName: "Güney & Kuzey Yerleşkeleri",
    type: "Devlet",
    studentCount: 17500,
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=85",
    description: "Boğaz kıyısındaki köklü tarihi, nitelikli akademik kadrosu ve uluslararası atmosferiyle Türkiye'nin en seçkin üniversitelerinden biri.",
    popularDormCount: 6,
  },
  {
    id: "uni-2",
    name: "Orta Doğu Teknik Üniversitesi (ODTÜ)",
    slug: "odtu",
    city: "Ankara",
    district: "Çankaya",
    campusName: "ODTÜ Ana Yerleşkesi",
    type: "Devlet",
    studentCount: 28000,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    description: "Mühendislik, temel bilimler ve sosyal bilimler alanında öncü, dev ormanlık yerleşkesiyle benzersiz bir öğrenci yaşamı sunan kurum.",
    popularDormCount: 7,
  },
  {
    id: "uni-3",
    name: "İstanbul Teknik Üniversitesi (İTÜ)",
    slug: "itu",
    city: "İstanbul",
    district: "Sarıyer",
    campusName: "Ayazağa & Maçka Yerleşkeleri",
    type: "Devlet",
    studentCount: 36000,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85",
    description: "250 yılı aşkın mühendislik geleneği, teknokenti ve Maslak iş merkezlerine yakın merkezi kampüsleriyle ön plana çıkan köklü üniversite.",
    popularDormCount: 8,
  },
  {
    id: "uni-4",
    name: "Ege Üniversitesi",
    slug: "ege-universitesi",
    city: "İzmir",
    district: "Bornova",
    campusName: "Bornova Ana Yerleşkesi",
    type: "Devlet",
    studentCount: 55000,
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=1000&q=85",
    description: "İzmir Bornova'da metroya sıfır dev kampüsü, tıp, mühendislik ve ziraat fakülteleriyle Ege Bölgesi'nin en büyük eğitim merkezi.",
    popularDormCount: 9,
  },
  {
    id: "uni-5",
    name: "Hacettepe Üniversitesi",
    slug: "hacettepe-universitesi",
    city: "Ankara",
    district: "Çankaya",
    campusName: "Beytepe & Sıhhiye Yerleşkeleri",
    type: "Devlet",
    studentCount: 50000,
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85",
    description: "Sağlık bilimlerindeki liderliği ve Beytepe'deki yemyeşil dev öğrenci kampüsüyle Ankara'nın en gözde devlet üniversitelerinden biri.",
    popularDormCount: 6,
  },
  {
    id: "uni-6",
    name: "Anadolu Üniversitesi",
    slug: "anadolu-universitesi",
    city: "Eskişehir",
    district: "Tepebaşı",
    campusName: "Yunus Emre Yerleşkesi",
    type: "Devlet",
    studentCount: 42000,
    image: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&w=1000&q=85",
    description: "Eskişehir'in tam kalbinde, öğrenci dostu tramvay hatlarına sıfır mesafede kültür ve sanatla yoğrulmuş modern üniversite kenti.",
    popularDormCount: 8,
  },
  {
    id: "uni-7",
    name: "Marmara Üniversitesi",
    slug: "marmara-universitesi",
    city: "İstanbul",
    district: "Kadıköy",
    campusName: "Göztepe & Mehmet Genç Yerleşkeleri",
    type: "Devlet",
    studentCount: 60000,
    image: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1000&q=85",
    description: "Kadıköy'ün merkezine yakın konumu, çok dilli eğitim programları ve köklü fakülteleriyle İstanbul Anadolu yakasının kalbi.",
    popularDormCount: 10,
  },
  {
    id: "uni-8",
    name: "Bilkent Üniversitesi",
    slug: "bilkent-universitesi",
    city: "Ankara",
    district: "Çankaya",
    campusName: "Bilkent Merkez & Doğu Kampüsü",
    type: "Vakıf",
    studentCount: 13000,
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=85",
    description: "Türkiye'nin ilk vakıf üniversitesi; dünya çapında kütüphanesi, uluslararası akademik kadrosu ve modern kampüs yaşamıyla lider.",
    popularDormCount: 5,
  },
  {
    id: "uni-9",
    name: "Bursa Uludağ Üniversitesi",
    slug: "bursa-uludag-universitesi",
    city: "Bursa",
    district: "Nilüfer",
    campusName: "Görükle Ana Yerleşkesi",
    type: "Devlet",
    studentCount: 65000,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    description: "Görükle öğrenci yerleşimine komşu, geniş orman arazisinde kurulu tıp, mühendislik ve ziraat odaklı devasa eğitim yerleşkesi.",
    popularDormCount: 5,
  },
  {
    id: "uni-10",
    name: "Yıldız Teknik Üniversitesi (YTÜ)",
    slug: "yildiz-teknik-universitesi",
    city: "İstanbul",
    district: "Beşiktaş",
    campusName: "Davutpaşa & Yıldız Yerleşkeleri",
    type: "Devlet",
    studentCount: 38000,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85",
    description: "Tarihi Yıldız Sarayı bahçesindeki kampüsü ve Davutpaşa teknoparkıyla Türkiye'nin en köklü teknik üniversitelerinden biri.",
    popularDormCount: 7,
  },
];

export function getUniversityBySlug(slug: string): University | undefined {
  return MOCK_UNIVERSITIES.find((u) => u.slug === slug);
}

export function getUniversitiesByCity(city: string): University[] {
  return MOCK_UNIVERSITIES.filter((u) => u.city === city);
}
