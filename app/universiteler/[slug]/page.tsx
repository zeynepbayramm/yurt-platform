import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DormCard from "@/components/DormCard";
import { MOCK_UNIVERSITIES } from "@/data/universities";
import { MOCK_DORMS } from "@/data/dorms";

type UniPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return MOCK_UNIVERSITIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: UniPageProps): Promise<Metadata> {
  const { slug } = await params;
  const uni = MOCK_UNIVERSITIES.find((u) => u.slug === slug);
  if (!uni) return { title: "Üniversite Bulunamadı | yerin." };
  return {
    title: `${uni.name} Yakını Öğrenci Yurtları | yerin.`,
    description: `${uni.name} (${uni.campusName}) kampüsüne yürüme ve ring servisi mesafesindeki kız, erkek ve karma özel yurtlar.`,
  };
}

export default async function UniversityDetailPage({ params }: UniPageProps) {
  const { slug } = await params;
  const uni = MOCK_UNIVERSITIES.find((u) => u.slug === slug);

  if (!uni) {
    notFound();
  }

  // Find dorms specifically connected to this university, or dorms in same city
  const directDorms = MOCK_DORMS.filter((d) =>
    d.nearbyUniversities.some((u) => u.slug === uni.slug)
  );

  const cityDorms = MOCK_DORMS.filter(
    (d) => d.city === uni.city && !directDorms.some((dd) => dd.id === d.id)
  );

  const displayedDorms = [...directDorms, ...cityDorms];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/universiteler" />

      <main id="main-content" className="flex-1">
        {/* University Hero */}
        <section className="relative overflow-hidden border-b border-[#E5E7E0] bg-[#173F3A] py-14 text-white lg:py-20">
          <div className="absolute inset-0 opacity-20">
            <img
              src={uni.image}
              alt={uni.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="site-container relative z-10">
            <nav aria-label="Sayfa yolu" className="text-xs text-white/70">
              <Link href="/" className="hover:text-white">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <Link href="/universiteler" className="hover:text-white">Üniversiteler</Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-white">{uni.name}</span>
            </nav>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    {uni.type} Üniversitesi
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/90">
                    {uni.city} · {uni.district}
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {uni.name}
                </h1>

                <p className="mt-3 text-base leading-7 text-white/80">
                  {uni.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs">
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                    <span className="text-white/70 block">Yerleşke</span>
                    <strong className="text-sm font-semibold">{uni.campusName}</strong>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                    <span className="text-white/70 block">Öğrenci Sayısı</span>
                    <strong className="text-sm font-semibold">
                      {uni.studentCount.toLocaleString("tr-TR")}
                    </strong>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                    <span className="text-white/70 block">Yakın Yurtlar</span>
                    <strong className="text-sm font-semibold">
                      {displayedDorms.length} Yurt Seçeneği
                    </strong>
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <Link
                  href={`/yurtlar?uni=${uni.slug}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#E6A15B] px-6 py-3.5 text-sm font-bold !text-[#173F3A] shadow-lg hover:bg-[#ebae73]"
                >
                  <span>Filtreli Arama Yap</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Dorms Grid */}
        <section className="site-container py-12 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E6A15B]">
                KAMPÜS ÇEVRESİ SEÇENEKLER
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#173F3A] sm:text-3xl">
                {uni.name} Kampüsüne Yakın Yurtlar ({displayedDorms.length})
              </h2>
              <p className="mt-1 text-xs text-[#849087]">
                Yürüme mesafesinde veya doğrudan ring servisi bulunan yurtlar.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedDorms.map((dorm) => (
              <DormCard key={dorm.id} dorm={dorm} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
