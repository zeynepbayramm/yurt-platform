import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_GUIDES } from "@/data/guides";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return MOCK_GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = MOCK_GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: "Rehber Bulunamadı | yerin." };
  return {
    title: `${guide.title} | yerin. Öğrenci Rehberi`,
    description: guide.summary,
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.summary,
      images: [{ url: guide.image, alt: guide.title }],
    },
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = MOCK_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const otherGuides = MOCK_GUIDES.filter((g) => g.id !== guide.id).slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/rehber" />

      <main id="main-content" className="flex-1 py-10 lg:py-16">
        <article className="site-container max-w-4xl">
          {/* Breadcrumbs */}
          <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
            <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
            <span className="mx-2">/</span>
            <Link href="/rehber" className="hover:text-[#173F3A]">Öğrenci Rehberi</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#173F3A]">{guide.category}</span>
          </nav>

          {/* Header */}
          <div className="mt-4">
            <span className="rounded-full bg-[#DCE8DE] px-3.5 py-1 text-xs font-bold text-[#173F3A]">
              {guide.category}
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
              {guide.title}
            </h1>

            <p className="mt-3 text-base text-[#52635B] sm:text-lg">
              {guide.subtitle}
            </p>

            <div className="mt-4 flex items-center gap-4 text-xs text-[#849087] border-b border-[#E5E7E0] pb-6">
              <span>Yayın Tarihi: {guide.date}</span>
              <span>•</span>
              <span>Tahmini Süre: {guide.readTime}</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-[#DCE8DE]">
            <img
              src={guide.image}
              alt={guide.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="mt-10 rounded-3xl border border-[#DCE8DE] bg-[#FAF9F6] p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#173F3A]">
              <span>Kritik Kontrol Listesi & Önemli Noktalar</span>
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-6 text-[#52635B]">
              {guide.keyTakeaways.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#173F3A] text-[10px] text-white">
                    ✓
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Paragraphs */}
          <div className="mt-10 flex flex-col gap-8 text-base leading-8 text-[#26332F]">
            {guide.paragraphs.map((p, idx) => (
              <section key={idx} className="border-t border-[#E5E7E0] pt-6">
                <h3 className="text-xl font-bold text-[#173F3A]">
                  {p.heading}
                </h3>
                <p className="mt-3 text-[#52635B]">{p.text}</p>
              </section>
            ))}
          </div>

          {/* Back & Related Section */}
          <div className="mt-14 border-t border-[#E5E7E0] pt-8">
            <div className="flex items-center justify-between">
              <Link
                href="/rehber"
                className="text-xs font-semibold text-[#173F3A] hover:underline"
              >
                ← Tüm Rehber Yazılarına Dön
              </Link>
              <Link
                href="/yurtlar"
                className="rounded-xl bg-[#173F3A] px-4 py-2 text-xs font-semibold !text-white hover:bg-[#24564E]"
              >
                Yurtları Karşılaştır →
              </Link>
            </div>

            {otherGuides.length > 0 && (
              <div className="mt-10">
                <h3 className="text-lg font-bold text-[#173F3A]">
                  İlginizi Çekebilecek Diğer Rehberler
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {otherGuides.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/rehber/${item.slug}`}
                      className="rounded-2xl border border-[#E5E7E0] bg-white p-5 transition-all hover:border-[#173F3A]/30 hover:shadow-xs"
                    >
                      <span className="text-[11px] font-semibold text-[#E6A15B]">
                        {item.category}
                      </span>
                      <h4 className="mt-1 text-sm font-bold text-[#173F3A]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#849087] line-clamp-2">
                        {item.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
