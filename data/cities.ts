/**
 * Şehirler Veri Modeli
 * 
 * Türkiye genelinde en çok üniversite öğrencisi barındıran şehirler.
 */

export interface CityData {
  name: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  studentPopulation: string;
  dormCount: number;
  universityCount: number;
  popularDistricts: string[];
  avgPriceRange: string;
}

export const MOCK_CITIES: CityData[] = [
  {
    name: "İstanbul",
    slug: "istanbul",
    title: "İstanbul Öğrenci Yurtları",
    tagline: "İki kıtada zengin kampüs ve öğrenci yaşamı",
    description: "60'tan fazla üniversitesi, metrobüs ve metro ağı, tarihi yarımadası ve Boğaz hattıyla Türkiye'nin en büyük öğrenci metropolü.",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "850.000+",
    dormCount: 145,
    universityCount: 61,
    popularDistricts: ["Kadıköy", "Beşiktaş", "Fatih", "Üsküdar", "Sarıyer", "Şişli", "Avcılar"],
    avgPriceRange: "15.000 TL – 35.000 TL",
  },
  {
    name: "Ankara",
    slug: "ankara",
    title: "Ankara Öğrenci Yurtları",
    tagline: "Akademik kültür, kütüphaneler ve kampüs geleneği",
    description: "ODTÜ, Hacettepe, Bilkent ve Ankara Üniversitesi gibi köklü eğitim kurumlarına ev sahipliği yapan başkentin düzenli ve huzurlu öğrenci kenti.",
    image: "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "320.000+",
    dormCount: 88,
    universityCount: 22,
    popularDistricts: ["Çankaya", "Yenimahalle", "Gölbaşı", "Bahçelievler", "Kızılay"],
    avgPriceRange: "13.000 TL – 25.000 TL",
  },
  {
    name: "İzmir",
    slug: "izmir",
    title: "İzmir Öğrenci Yurtları",
    tagline: "Ege sıcaklığı, sahil kordonu ve ferah kampüsler",
    description: "Ege ve Dokuz Eylül üniversiteleriyle genç ve dinamik bir atmosfere sahip olan İzmir, öğrencilere dengeli ve keyifli bir üniversite dönemi sunar.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "185.000+",
    dormCount: 62,
    universityCount: 9,
    popularDistricts: ["Bornova", "Buca", "Konak", "Balçova", "Çiğli"],
    avgPriceRange: "11.500 TL – 22.000 TL",
  },
  {
    name: "Eskişehir",
    slug: "eskisehir",
    title: "Eskişehir Öğrenci Yurtları",
    tagline: "Türkiye'nin en popüler ve öğrenci dostu şehri",
    description: "Porsuk Çayı kıyısı, bisiklet yolları, her yere ulaşan tramvayı ve Anadolu ile Osmangazi üniversiteleriyle tam bir öğrenci cumhuriyeti.",
    image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "120.000+",
    dormCount: 48,
    universityCount: 3,
    popularDistricts: ["Tepebaşı", "Odunpazarı", "Eskibağlar", "Bağlar"],
    avgPriceRange: "9.500 TL – 18.000 TL",
  },
  {
    name: "Bursa",
    slug: "bursa",
    title: "Bursa Öğrenci Yurtları",
    tagline: "Görükle öğrenci yerleşkesi ve sanayi-üniversite entegrasyonu",
    description: "Uludağ Üniversitesi'nin Görükle yerleşkesi etrafında şekillenen dinamik öğrenci hayatı ve ulaşılabilir konaklama imkânları.",
    image: "https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "90.000+",
    dormCount: 34,
    universityCount: 2,
    popularDistricts: ["Nilüfer", "Görükle", "Osmangazi"],
    avgPriceRange: "10.000 TL – 19.000 TL",
  },
  {
    name: "Antalya",
    slug: "antalya",
    title: "Antalya Öğrenci Yurtları",
    tagline: "Akdeniz iklimi, modern rezidanslar ve sahil yaşamı",
    description: "Akdeniz Üniversitesi kampüsünün Konyaaltı sahiline yakınlığı ve hızla gelişen öğrenci rezidanslarıyla cazip bir üniversite kenti.",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=85",
    studentPopulation: "75.000+",
    dormCount: 28,
    universityCount: 5,
    popularDistricts: ["Konyaaltı", "Muratpaşa", "Kepez"],
    avgPriceRange: "12.000 TL – 24.000 TL",
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return MOCK_CITIES.find((c) => c.slug === slug);
}
