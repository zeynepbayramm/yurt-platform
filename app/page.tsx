import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import FeaturedDormsSection from "@/components/FeaturedDormsSection";
import StorytellingSection from "@/components/StorytellingSection";
import { MOCK_DORMS } from "@/data/dorms";
import { MOCK_CITIES } from "@/data/cities";
import { MOCK_UNIVERSITIES } from "@/data/universities";
import { MOCK_GUIDES } from "@/data/guides";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/" />

      <main id="main-content" className="flex-1 overflow-x-clip">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#E5E7E0] bg-[#FAF9F6] py-14 lg:py-20">
          <div className="site-container">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-wide text-[#52635B]">
                  Türkiye Geneli Öğrenci Konaklama Rehberi
                </p>
                <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[#173F3A] sm:text-5xl lg:text-6xl">
                  Üniversite hayatına doğru yerde başla.
                </h1>
                <p className="mt-5 text-base leading-7 text-[#52635B] sm:text-lg">
                  Kız, erkek ve karma özel öğrenci yurtlarını oda tipleri, fiyatları
                  ve kampüse mesafelerine göre inceleyin, karşılaştırın ve karar verin.
                </p>
              </div>

              <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#DCE8DE]">
                <img
                  src={MOCK_DORMS[0].image}
                  alt="Öğrenci yurdundan temsili oda fotoğrafı"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C211D]/65 via-transparent to-transparent" />
                <figcaption className="absolute bottom-5 left-5 text-sm font-medium text-white drop-shadow sm:bottom-6 sm:left-6">
                  Temsili yurt görseli
                </figcaption>
              </figure>
            </div>

            {/* Dynamic Search Box */}
            <div className="mt-10 lg:mt-12">
              <HeroSearch />
            </div>
          </div>
        </section>

        {/* POPULAR CITIES SECTION */}
        <section id="sehirler" className="py-16 sm:py-24">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#173F3A] sm:text-3xl">
                  Popüler Üniversite Şehirleri
                </h2>
                <p className="mt-1 text-sm text-[#849087]">
                  En çok üniversite öğrencisine ev sahipliği yapan illerdeki yurt yoğunlukları.
                </p>
              </div>

              <Link
                href="/sehirler"
                className="group flex items-center gap-1 text-xs font-semibold text-[#173F3A] hover:underline"
              >
                <span>Tüm Şehirleri İncele</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MOCK_CITIES.map((city) => (
                <Link
                  key={city.slug}
                  href={`/yurtlar?sehir=${encodeURIComponent(city.name)}`}
                  className="group relative overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#DCE8DE]">
                    <img
                      src={city.image}
                      alt={city.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold tracking-tight text-white">
                          {city.name}
                        </h3>
                        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md">
                          {city.dormCount}+ Yurt
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/80 line-clamp-1">
                        {city.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#849087]">
                      <span>{city.studentPopulation} Öğrenci</span>
                      <span className="font-semibold text-[#173F3A]">
                        {city.avgPriceRange}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {city.popularDistricts.slice(0, 4).map((d) => (
                        <span
                          key={d}
                          className="rounded-md bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] text-[#52635B]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E5E7E0] pt-3 text-xs font-semibold text-[#173F3A]">
                      <span>Yurtları İncele</span>
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED DORMS SECTION WITH CITY TABS (NO CROSS-CITY CONFUSION) */}
        <FeaturedDormsSection initialDorms={MOCK_DORMS} />

        {/* UNIVERSITY DISCOVERY MODULE */}
        <section className="border-y border-[#E5E7E0] bg-white py-16 sm:py-24">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#173F3A] sm:text-3xl">
                  Üniversitene Göre Yurt Bul
                </h2>
                <p className="mt-1 text-sm text-[#849087]">
                  Fakültelere yürüme mesafesinde veya ring hatları üzerindeki yurtlar.
                </p>
              </div>

              <Link
                href="/universiteler"
                className="group flex items-center gap-1 text-xs font-semibold text-[#173F3A] hover:underline"
              >
                <span>Tüm Üniversiteleri Gör</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MOCK_UNIVERSITIES.slice(0, 6).map((uni) => (
                <Link
                  key={uni.slug}
                  href={`/yurtlar?uni=${uni.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-5 transition-all duration-200 hover:border-[#173F3A]/30 hover:bg-white hover:shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={uni.image}
                      alt={uni.name}
                      className="h-11 w-11 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#173F3A] group-hover:text-[#24564E]">
                        {uni.name}
                      </h3>
                      <p className="text-xs text-[#849087]">
                        {uni.city} · {uni.district}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#52635B]">
                    {uni.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#E5E7E0] pt-3 text-xs font-semibold text-[#173F3A]">
                    <span className="text-[#849087] font-normal">
                      {uni.popularDormCount} Yakın Seçenek
                    </span>
                    <span className="flex items-center gap-1">
                      <span>Yurtları Gör</span>
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* HUTS-INSPIRED EDITORIAL STORYTELLING SECTION */}
        <StorytellingSection />

        {/* VALUE PROPOSITION: NEDEN YURTPLATFORM? */}
        <section className="bg-white py-16 sm:py-24">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[#173F3A] sm:text-3xl">
                Neden YurtPlatform (yerin.)?
              </h2>
              <p className="mt-2 text-sm text-[#849087]">
                Öğrencilerin ve ailelerin bilinçli yurt tercihi yapabilmesi için temel ilkelerimiz.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-6">
                <span className="text-xs font-mono font-bold text-[#173F3A]">01</span>
                <h3 className="mt-3 text-base font-bold text-[#173F3A]">
                  81 İl Kapsamı
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#52635B]">
                  Yalnızca büyükşehirlerde değil; Türkiye&apos;nin tüm üniversite şehirlerindeki yurt seçeneklerini tek çatı altında keşfedin.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-6">
                <span className="text-xs font-mono font-bold text-[#173F3A]">02</span>
                <h3 className="mt-3 text-base font-bold text-[#173F3A]">
                  Şeffaf Fiyat Politikası
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#52635B]">
                  1, 2, 3 ve 4 kişilik oda ücretleri, depozito koşulları ve fiyata dahil olanakları gizli masraf olmadan görün.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-6">
                <span className="text-xs font-mono font-bold text-[#173F3A]">03</span>
                <h3 className="mt-3 text-base font-bold text-[#173F3A]">
                  3&apos;lü Yan Yana Karşılaştırma
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#52635B]">
                  Beğendiğiniz yurtları listeye ekleyin; oda tiplerini, fiyatları ve kuralları tek tabloda kolayca kıyaslayın.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-6">
                <span className="text-xs font-mono font-bold text-[#173F3A]">04</span>
                <h3 className="mt-3 text-base font-bold text-[#173F3A]">
                  Gerçek Ulaşım Süreleri
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#52635B]">
                  Kuş uçuşu mesafeler yerine sabah saatlerindeki yürüme, metro ve kampüs ring servis süreleriyle karar verin.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STUDENT GUIDES SECTION */}
        <section className="border-t border-[#E5E7E0] bg-[#FAF9F6] py-16 sm:py-24">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#173F3A] sm:text-3xl">
                  Öğrenci Yaşam Rehberi
                </h2>
                <p className="mt-1 text-sm text-[#849087]">
                  Yurt seçimi, sözleşmeler ve bütçe yönetimi rehberleri.
                </p>
              </div>

              <Link
                href="/rehber"
                className="group flex items-center gap-1 text-xs font-semibold text-[#173F3A] hover:underline"
              >
                <span>Tüm Yazıları Oku</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MOCK_GUIDES.slice(0, 3).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/rehber/${guide.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-xs"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#DCE8DE]">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#173F3A]">
                      {guide.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-xs text-[#849087]">
                      <span>{guide.date}</span>
                      <span>{guide.readTime}</span>
                    </div>

                    <h3 className="mt-2 text-sm font-bold leading-snug text-[#173F3A] group-hover:text-[#24564E]">
                      {guide.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#52635B]">
                      {guide.summary}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E5E7E0] pt-3 text-xs font-semibold text-[#173F3A]">
                      <span>Yazıyı Oku</span>
                      <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* BUSINESS CALL TO ACTION BANNER */}
        <section className="bg-[#173F3A] py-16 text-[#FAF9F6] sm:py-20">
          <div className="site-container flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#DCE8DE]">
                Yurt İşletmeleri İçin
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Yurdunuzu YurtPlatform&apos;da Listeleyin
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Üniversiteyi yeni kazanan öğrencilere doğrudan ulaşın. Kontenjanlarınızı,
                oda türlerinizi ve iletişim hatlarınızı komisyonsuz tanıtın.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/isletme"
                className="flex items-center justify-center rounded-xl bg-[#E6A15B] px-6 py-3 text-xs font-bold !text-[#173F3A] shadow transition-colors hover:bg-[#ebae73]"
              >
                <span>İşletme Başvurusu Yap</span>
                <span className="ml-1" aria-hidden="true">→</span>
              </Link>
              <Link
                href="/firmalar"
                className="flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Kayıtlı İşletmeler
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
