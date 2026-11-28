import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DormCard from "@/components/DormCard";
import { MOCK_CITIES } from "@/data/cities";
import { MOCK_DORMS } from "@/data/dorms";
import { MOCK_UNIVERSITIES } from "@/data/universities";

type CityPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return MOCK_CITIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = MOCK_CITIES.find((c) => c.slug === slug);
  if (!city) return { title: "Şehir Bulunamadı | yerin." };
  return {
    title: `${city.title} & Öğrenci Yurdu Fiyatları | yerin.`,
    description: city.description,
  };
}

export default async function CityDetailPage({ params }: CityPageProps) {
  const { slug } = await params;
  const city = MOCK_CITIES.find((c) => c.slug === slug);

  if (!city) {
    notFound();
  }

  const cityDorms = MOCK_DORMS.filter((d) => d.city === city.name);
  const cityUniversities = MOCK_UNIVERSITIES.filter((u) => u.city === city.name);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/sehirler" />

      <main id="main-content" className="flex-1">
        {/* City Hero */}
        <section className="relative overflow-hidden border-b border-[#E5E7E0] bg-[#173F3A] py-16 text-white sm:py-24">
          <div className="absolute inset-0 opacity-25">
            <img
              src={city.image}
              alt={city.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="site-container relative z-10">
            <nav aria-label="Sayfa yolu" className="text-xs text-white/70">
              <Link href="/" className="hover:text-white">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <Link href="/sehirler" className="hover:text-white">Şehirler</Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-white">{city.name}</span>
            </nav>

            <div className="mt-4 max-w-3xl">
              <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold backdrop-blur-md">
                {city.studentPopulation} Öğrenci
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {city.title}
              </h1>
              <p className="mt-3 text-base leading-7 text-white/80">
                {city.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-xs">
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                <span className="text-white/70 block">Ortalama Fiyat Aralığı</span>
                <strong className="text-sm font-semibold">{city.avgPriceRange}</strong>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                <span className="text-white/70 block">Üniversite Sayısı</span>
                <strong className="text-sm font-semibold">{city.universityCount} Üniversite</strong>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                <span className="text-white/70 block">Kayıtlı Yurt Sayısı</span>
                <strong className="text-sm font-semibold">{city.dormCount}+ Yurt</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Districts in this City */}
        <section className="border-b border-[#E5E7E0] bg-white py-6">
          <div className="site-container flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Popüler Semtler:
            </span>
            {city.popularDistricts.map((district) => (
              <Link
                key={district}
                href={`/yurtlar?sehir=${encodeURIComponent(city.name)}&ilce=${encodeURIComponent(district)}`}
                className="rounded-full border border-[#E5E7E0] bg-[#FAF9F6] px-3.5 py-1 text-xs font-medium text-[#52635B] hover:border-[#173F3A] hover:text-[#173F3A]"
              >
                {district}
              </Link>
            ))}
          </div>
        </section>

        {/* City Dorms Listing */}
        <section className="site-container py-12 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E6A15B]">
                {city.name.toUpperCase()} ÖĞRENCİ YURTLARI
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#173F3A] sm:text-3xl">
                {city.name} Bölgesindeki Örnek Yurtlar ({cityDorms.length})
              </h2>
            </div>
            <Link
              href={`/yurtlar?sehir=${encodeURIComponent(city.name)}`}
              className="text-xs font-semibold text-[#173F3A] hover:underline"
            >
              Filtrelerle Arama Yap →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cityDorms.map((dorm) => (
              <DormCard key={dorm.id} dorm={dorm} />
            ))}
          </div>
        </section>

        {/* Universities in this city */}
        {cityUniversities.length > 0 && (
          <section className="border-t border-[#E5E7E0] bg-white py-12 lg:py-16">
            <div className="site-container">
              <h2 className="text-2xl font-bold text-[#173F3A]">
                {city.name} Üniversiteleri
              </h2>
              <p className="mt-1 text-xs text-[#849087]">
                Kampüslerine göre yurtları filtrelemek için üniversite seçin.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cityUniversities.map((uni) => (
                  <Link
                    key={uni.slug}
                    href={`/universiteler/${uni.slug}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4 transition-all hover:bg-white hover:shadow-xs"
                  >
                    <img
                      src={uni.image}
                      alt={uni.name}
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-[#173F3A]">
                        {uni.name}
                      </h3>
                      <p className="text-xs text-[#849087]">{uni.district}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
