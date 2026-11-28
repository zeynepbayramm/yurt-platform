"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface StoryStep {
  number: string;
  category: string;
  headline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const STORY_STEPS: StoryStep[] = [
  {
    number: "01",
    category: "Konum ve Ulaşım",
    headline: "Kampüse yürüme ve toplu taşıma süresini netleştirin.",
    description:
      "Haritada yakın görünen mesafeler, sabah yoğunluğunda uzun aktarmalara dönüşebilir. Metro, metrobüs ve varsa üniversite ring servis saatlerini yerinde kontrol edin.",
    highlights: [
      "Sabah saatlerindeki gerçek toplu taşıma süresini test edin",
      "Kampüs ring servisinin güzergah ve sefer sıklığını sorun",
      "Akşam dönüşleri için güzergahın aydınlık ve güvenli olduğunu doğrulayın",
    ],
    image:
      "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Üniversite kampüsü ve ulaşım hattı",
  },
  {
    number: "02",
    category: "Fiyat ve Bütçe",
    headline: "Aylık ücrete dahil hizmetleri sözleşmede görün.",
    description:
      "Yalnızca oda kira bedeline odaklanmayın. Sabah kahvaltısı, akşam yemeği, internet, çamaşırhane kullanımı ve faturaların aylık ücrete dahil olup olmadığını yazılı teyit edin.",
    highlights: [
      "Depozito tutarını ve yıl sonu iade şartlarını netleştirin",
      "Elektrik, ısınma ve su faturalarının limitini öğrenin",
      "Erken ayrılma durumunda sözleşme fesih bedelini kontrol edin",
    ],
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Öğrenci odası ve çalışma masası",
  },
  {
    number: "03",
    category: "Oda ve Hizmetler",
    headline: "Çalışma ortamı ve temel altyapıyı inceleyin.",
    description:
      "Sınav dönemlerinde sessiz etüt salonu, kesintisiz internet altyapısı ve yedek güç jeneratörü akademik başarınızı doğrudan etkiler. Odadaki priz sayısı ve dolap hacmini kontrol edin.",
    highlights: [
      "Sessiz etüt salonunun 7/24 erişilebilir olduğunu teyit edin",
      "Fiber internet hızını ve odalardaki Wi-Fi kapsama alanını görün",
      "Ortak veya özel banyoların temizlik ve sıcak su sürekliliğini sorun",
    ],
    image:
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Kütüphane ve etüt salonu",
  },
  {
    number: "04",
    category: "Doğrulama ve Ruhsat",
    headline: "Bakanlık ruhsatını ve yangın raporlarını teyit edin.",
    description:
      "Özel öğrenci yurtlarının T.C. Gençlik ve Spor Bakanlığı ruhsatına sahip olması zorunludur. Kayıt öncesinde tesisin güncel denetim belgelerini ve güvenlik standartlarını talep edin.",
    highlights: [
      "T.C. Gençlik ve Spor Bakanlığı onaylı çalışma ruhsatını görün",
      "Periyodik yangın merdiveni ve deprem uygunluk raporlarını inceleyin",
      "Kartlı turnike ve 24 saat güvenlik personeli varlığını doğrulayın",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Güvenli yurt binası girişi",
  },
];

export default function StorytellingSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // IntersectionObserver detects which step is currently in the reading zone
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const indexAttr = entry.target.getAttribute("data-step-index");
            if (indexAttr !== null) {
              setActiveIndex(parseInt(indexAttr, 10));
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.15,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    const targetEl = stepRefs.current[idx];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="relative border-b border-[#E5E7E0] bg-[#FAF9F6] py-16 sm:py-24">
      <div className="site-container">
        {/* Section Intro Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl">
            Yurt Seçiminde Dikkat Edilmesi Gereken 4 Adım
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#66736C]">
            Ulaşım süreleri, gizli maliyetler, oda konforu ve resmi ruhsat kontrolü.
          </p>
        </div>

        {/* DESKTOP: Split Editorial Layout with Sticky Photo Canvas */}
        <div className="relative mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left Column: All 4 Editorial Step Blocks */}
          <div className="col-span-6 space-y-20 py-4">
            {STORY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;

              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  className={`scroll-mt-36 transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-40 hover:opacity-75"
                  }`}
                >
                  {/* Step Header Badge: Clean, single indicator */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      className={`flex h-8 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-[#173F3A] text-white"
                          : "bg-white text-[#66736C] border border-[#E5E7E0]"
                      }`}
                    >
                      <span>{step.number}</span>
                      <span>·</span>
                      <span>{step.category}</span>
                    </button>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#173F3A] xl:text-2xl">
                    {step.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#66736C] xl:text-base">
                    {step.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ol className="mt-5 space-y-2">
                    {step.highlights.map((item, highlightIndex) => (
                      <li
                        key={item}
                        className="grid grid-cols-[1.75rem_1fr] items-center gap-2 border-t border-[#E5E7E0] py-2.5 text-sm leading-5 text-[#26332F]"
                      >
                        <span className="text-xs text-[#849087]">
                          0{highlightIndex + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Architectural Photo Canvas */}
          <div className="col-span-6">
            <div className="sticky top-28 w-full">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5E7E0] bg-[#DCE8DE] shadow-sm">
                {STORY_STEPS.map((step, idx) => {
                  const isVisible = idx === activeIndex;

                  return (
                    <div
                      key={step.number}
                      className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                        isVisible
                          ? "opacity-100 pointer-events-auto"
                          : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <span className="text-xs font-semibold text-white/90">
                          {step.category}
                        </span>
                        <p className="mt-1 text-sm font-medium text-white line-clamp-1">
                          {step.headline}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Step Navigation Pill Tracker below canvas */}
              <div className="mt-4 flex items-center justify-between px-2 text-xs text-[#849087]">
                <div className="flex items-center gap-2">
                  {STORY_STEPS.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => handleStepClick(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-8 bg-[#173F3A]"
                          : "w-2 bg-[#DCE8DE] hover:bg-[#849087]"
                      }`}
                      aria-label={`${s.number} numaralı adıma git`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#173F3A]">
                  0{activeIndex + 1} / 0{STORY_STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET: Natural Vertical Flow (< 1024px) */}
        <div className="mt-10 space-y-8 lg:hidden">
          {STORY_STEPS.map((step) => (
            <article
              key={step.number}
              className="overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white p-5 shadow-xs"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#DCE8DE]">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  loading="lazy"
                  width={1400}
                  height={875}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-[#173F3A]">
                  {step.category}
                </span>
              </div>

              <div className="mt-4">
                <span className="text-xs font-bold text-[#849087]">
                  Adım {step.number}
                </span>

                <h3 className="mt-1 text-lg font-bold text-[#173F3A]">
                  {step.headline}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#66736C]">
                  {step.description}
                </p>

                <ol className="mt-4 space-y-2">
                  {step.highlights.map((h, highlightIndex) => (
                    <li
                      key={h}
                      className="grid grid-cols-[1.5rem_1fr] items-center gap-2 border-t border-[#E5E7E0] py-2 text-xs leading-5 text-[#26332F]"
                    >
                      <span className="text-[#849087]">0{highlightIndex + 1}</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}

          <div className="pt-2 text-center">
            <Link
              href="/#yurtlar"
              className="inline-flex items-center gap-2 rounded-xl bg-[#173F3A] px-6 py-3 text-xs font-semibold !text-white"
            >
              Yurtları İncele →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
