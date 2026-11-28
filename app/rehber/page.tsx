import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Öğrenci Yurdu Rehberi: Seçim, Sözleşme ve Bütçe | yerin.",
  description:
    "Öğrenci yurdu seçimi, yurt sözleşmesi ve depozito, yurt kuralları ve öğrenci evi bütçesi için uygulamaya dönük rehberler.",
};

export default function GuideListPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/rehber" />

      <main id="main-content" className="flex-1">
        {/* Banner */}
        <section className="border-b border-[#E5E7E0] bg-white py-12 lg:py-16">
          <div className="site-container">
            <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
              <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
              <span className="mx-2">/</span>
              <span className="text-[#173F3A] font-semibold">Öğrenci Rehberi</span>
            </nav>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
              Öğrenci Yurt & Yaşam Rehberi
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52635B]">
              Doğru yurt seçimi, sözleşmelerdeki kritik maddeler, depozito iadeleri ve
              bütçe yönetimi hakkında bilmeniz gereken her şey.
            </p>
          </div>
        </section>

        {/* Guides Grid */}
        <section className="site-container py-12 lg:py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {MOCK_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#DCE8DE]">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#173F3A] shadow-xs backdrop-blur-md">
                    {guide.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between text-xs text-[#849087]">
                    <span>{guide.date}</span>
                    <span>{guide.readTime}</span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold leading-snug text-[#173F3A] group-hover:text-[#24564E]">
                    <Link href={`/rehber/${guide.slug}`}>{guide.title}</Link>
                  </h2>

                  <p className="mt-2 text-xs leading-5 text-[#849087]">
                    {guide.subtitle}
                  </p>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#52635B]">
                    {guide.summary}
                  </p>

                  {/* Key Takeaways */}
                  <div className="mt-5 rounded-2xl bg-[#FAF9F6] p-4 text-xs">
                    <span className="font-bold text-[#173F3A]">Öne Çıkan İpuçları:</span>
                    <ul className="mt-2 flex flex-col gap-1.5 text-[#52635B]">
                      {guide.keyTakeaways.slice(0, 2).map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#E6A15B] font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#E5E7E0] pt-6">
                    <Link
                      href={`/rehber/${guide.slug}`}
                      className="flex items-center gap-1 text-xs font-bold text-[#173F3A] hover:underline"
                    >
                      <span>Yazının Tamamını Oku</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
