import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_UNIVERSITIES } from "@/data/universities";

export const metadata: Metadata = {
  title: "Üniversiteye Göre Öğrenci Yurtları | yerin.",
  description:
    "Türkiye'nin önde gelen üniversitelerinin kampüslerine yakın, ring servisi olan ve yürüme mesafesindeki özel öğrenci yurtlarını keşfedin.",
};

export default function UniversitiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/universiteler" />

      <main id="main-content" className="flex-1">
        {/* Banner */}
        <section className="border-b border-[#E5E7E0] bg-white py-12 lg:py-16">
          <div className="site-container">
            <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
              <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <span className="text-[#173F3A] font-semibold">Üniversiteler</span>
            </nav>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
              Üniversite Kampüslerine Yakın Yurtlar
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52635B]">
              Fakültenize yürüme mesafesinde veya kampüs ring hattında bulunan öğrenci yurtlarını
              üniversitenizi seçerek kolayca bulun.
            </p>
          </div>
        </section>

        {/* Universities Grid */}
        <section className="site-container py-12 lg:py-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_UNIVERSITIES.map((uni) => (
              <Link
                key={uni.slug}
                href={`/universiteler/${uni.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white p-6 transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={uni.image}
                      alt={uni.name}
                      className="h-14 w-14 rounded-2xl object-cover shadow-xs"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#DCE8DE] px-2 py-0.5 text-[10px] font-bold text-[#173F3A]">
                          {uni.type}
                        </span>
                        <span className="text-xs text-[#849087]">
                          {uni.city} · {uni.district}
                        </span>
                      </div>
                      <h2 className="mt-1 text-base font-bold text-[#173F3A] group-hover:text-[#24564E]">
                        {uni.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-[#52635B] line-clamp-3">
                    {uni.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs text-[#849087] border-t border-[#E5E7E0] pt-3">
                    <span>Yerleşke: {uni.campusName}</span>
                    <span>{uni.studentCount.toLocaleString("tr-TR")} Öğrenci</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E5E7E0] pt-4 text-xs font-semibold text-[#173F3A]">
                  <span className="text-emerald-700 font-medium">
                    {uni.popularDormCount} Yakın Yurt Seçeneği
                  </span>
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                    Yurtları İncele →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
