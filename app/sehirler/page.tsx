import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_CITIES } from "@/data/cities";

export const metadata: Metadata = {
  title: "Şehirlere Göre Öğrenci Yurtları | yerin.",
  description:
    "Türkiye'nin 81 ilindeki popüler üniversite şehirlerini, öğrenci nüfuslarını, ortalama yurt fiyatlarını ve semt rehberlerini inceleyin.",
};

export default function CitiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/sehirler" />

      <main id="main-content" className="flex-1">
        {/* Banner */}
        <section className="border-b border-[#E5E7E0] bg-white py-12 lg:py-16">
          <div className="site-container">
            <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
              <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <span className="text-[#173F3A] font-semibold">Şehirler</span>
            </nav>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
              Üniversite Şehirleri & Yurt Rehberi
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52635B]">
              Türkiye&apos;nin en çok üniversite öğrencisine ev sahipliği yapan metropollerindeki
              öğrenci yaşamı, yurt yoğunlukları ve semt olanakları.
            </p>
          </div>
        </section>

        {/* Cities Grid */}
        <section className="site-container py-12 lg:py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_CITIES.map((city) => (
              <div
                key={city.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#DCE8DE]">
                  <img
                    src={city.image}
                    alt={city.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md">
                      {city.dormCount}+ Yurt
                    </span>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                      {city.name}
                    </h2>
                    <p className="text-xs text-white/80 line-clamp-1">{city.tagline}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs leading-5 text-[#52635B]">{city.description}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E5E7E0] pt-4 text-xs">
                    <div>
                      <span className="block text-[#849087]">Öğrenci Nüfusu</span>
                      <strong className="font-semibold text-[#173F3A]">
                        {city.studentPopulation}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[#849087]">Üniversite Sayısı</span>
                      <strong className="font-semibold text-[#173F3A]">
                        {city.universityCount} Üniversite
                      </strong>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className="block text-[11px] text-[#849087]">Ortalama Yurt Fiyatları</span>
                    <span className="text-xs font-semibold text-[#173F3A]">
                      {city.avgPriceRange}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {city.popularDistricts.slice(0, 4).map((d) => (
                      <span
                        key={d}
                        className="rounded-md bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] text-[#52635B]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#E5E7E0] pt-4">
                    <Link
                      href={`/sehirler/${city.slug}`}
                      className="text-xs font-semibold text-[#52635B] hover:text-[#173F3A] hover:underline"
                    >
                      Şehir Rehberi
                    </Link>
                    <Link
                      href={`/yurtlar?sehir=${encodeURIComponent(city.name)}`}
                      className="flex items-center gap-1 rounded-xl bg-[#173F3A] px-3.5 py-1.5 text-xs font-semibold !text-white shadow hover:bg-[#24564E]"
                    >
                      <span>Yurtları Gör</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
