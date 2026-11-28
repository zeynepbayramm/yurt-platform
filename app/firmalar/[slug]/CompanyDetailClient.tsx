"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Company } from "@/data/companies";
import { Dorm } from "@/data/dorms";
import { formatDate, formatTRY } from "@/lib/formatters";

interface CompanyDetailClientProps {
  company: Company;
  dorms: Dorm[];
}

export default function CompanyDetailClient({
  company,
  dorms,
}: CompanyDetailClientProps) {
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>("all");
  const [dormSearchQuery, setDormSearchQuery] = useState<string>("");
  const [coverImageFailed, setCoverImageFailed] = useState(false);
  const [logoImageFailed, setLogoImageFailed] = useState(false);
  const [aboutImageFailed, setAboutImageFailed] = useState(false);

  // Initials for logo fallback
  const initials = company.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  // Dynamic unique cities from actual dorms
  const uniqueCities = useMemo(() => {
    const citySet = new Set<string>();
    dorms.forEach((d) => citySet.add(d.city));
    // If dorms have cities, use them; otherwise fallback to company.cities
    return citySet.size > 0 ? Array.from(citySet) : company.cities;
  }, [dorms, company.cities]);

  // Filtered dorms based on city and search text
  const filteredDorms = useMemo(() => {
    return dorms.filter((dorm) => {
      const matchCity =
        selectedCityFilter === "all" || dorm.city === selectedCityFilter;
      const query = dormSearchQuery.trim().toLocaleLowerCase("tr-TR");
      const matchSearch =
        !query ||
        dorm.name.toLocaleLowerCase("tr-TR").includes(query) ||
        dorm.district.toLocaleLowerCase("tr-TR").includes(query) ||
        dorm.genderPolicy.toLocaleLowerCase("tr-TR").includes(query) ||
        dorm.tags.some((t) => t.toLocaleLowerCase("tr-TR").includes(query));

      return matchCity && matchSearch;
    });
  }, [dorms, selectedCityFilter, dormSearchQuery]);

  const scrollToDorms = () => {
    const el = document.getElementById("yurtlar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };


  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      {/* Platform Navigation */}
      <Navbar activePath="/firmalar" />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Sayfa yolu"
        className="border-b border-[#E5E7E0] bg-white/70 py-3 backdrop-blur-sm"
      >
        <div className="site-container flex items-center gap-2 text-xs text-[#849087]">
          <Link
            href="/"
            className="transition-colors hover:text-[#173F3A]"
          >
            Ana Sayfa
          </Link>
          <span aria-hidden="true" className="text-[#A5AEA7]">/</span>
          <Link
            href="/firmalar"
            className="transition-colors hover:text-[#173F3A]"
          >
            Firmalar
          </Link>
          <span aria-hidden="true" className="text-[#A5AEA7]">/</span>
          <span className="truncate font-semibold text-[#173F3A]">
            {company.name}
          </span>
        </div>
      </nav>

      <main id="main-content" className="flex-1">
        {/* ============================================================
            HERO COVER SECTION (Huts-inspired large architectural presence)
            ============================================================ */}
        <section aria-labelledby="company-hero-title" className="relative bg-[#173F3A] text-white">
          <div className="relative min-h-[460px] w-full overflow-hidden sm:min-h-[520px] lg:min-h-[560px]">
            {/* Background Cover Photo */}
            {!coverImageFailed ? (
              <img
                src={company.coverImage}
                width={1800}
                height={720}
                alt={`${company.name} genel yerleşke ve yaşam alanı`}
                className="h-full w-full object-cover opacity-60 transition-transform duration-[1400ms] ease-out hover:scale-105"
                onError={() => setCoverImageFailed(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#173F3A]">
                <span className="text-6xl font-serif font-bold opacity-15">
                  {initials}
                </span>
              </div>
            )}

            {/* Gradient Overlays for high legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#173F3A] via-[#173F3A]/70 to-black/30" />

            {/* Floating Top Badges */}
            <div className="site-container absolute inset-x-0 top-6 flex items-center justify-between">
              <div className="inline-flex items-center rounded-full bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-[#173F3A]">
                Demo profil · doğrulama yapılmadı · fotoğraf temsili
              </div>

              <span className="hidden text-xs text-white/70 sm:inline-block">
                Örnek veri tarihi: {formatDate(company.updatedAt)}
              </span>
            </div>

            {/* Hero Main Content */}
            <div className="absolute inset-x-0 bottom-0 pb-10 pt-16 sm:pb-14">
              <div className="site-container">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
                  {/* Company Logo Avatar */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white/20 bg-white p-2 shadow-2xl sm:h-24 sm:w-24">
                    {!logoImageFailed && company.logo ? (
                      <img
                        src={company.logo}
                        width={96}
                        height={96}
                        alt={`${company.name} resmi logosu`}
                        className="h-full w-full object-cover"
                        onError={() => setLogoImageFailed(true)}
                      />
                    ) : (
                      <span className="text-xl font-bold text-[#173F3A]">
                        {initials}
                      </span>
                    )}
                  </div>

                  {/* Company Title and Summary */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#DCE8DE]/30 px-2.5 py-0.5 text-xs font-medium text-[#DCE8DE] backdrop-blur-sm">
                        Örnek firma profili
                      </span>
                      {company.cities.map((city) => (
                        <span
                          key={city}
                          className="rounded-md bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/90"
                        >
                          {city}
                        </span>
                      ))}
                    </div>

                    <h1
                      id="company-hero-title"
                      className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                      {company.name}
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                      {company.cities.join(", ")} şehirlerinde {dorms.length} örnek tesis kaydı.
                    </p>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-0">
                    <button
                      type="button"
                      onClick={scrollToDorms}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-5 py-3 text-xs font-semibold text-[#173F3A] shadow-md transition-all duration-200 hover:bg-white hover:scale-[1.03]"
                    >
                      <span>İşlettiği Yurtları Gör ({dorms.length})</span>
                      <span aria-hidden="true">↓</span>
                    </button>

                    {company.website && !company.website.includes(".example.com") && (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
                      >
                        <span>Resmî Web Sitesi</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SUMMARY METRICS BAR (Calculated Dynamically from Data)
            ============================================================ */}
        <section aria-label="Firma Özet Bilgileri" className="border-b border-[#E5E7E0] bg-white">
          <div className="site-container grid grid-cols-2 gap-4 py-6 sm:grid-cols-4">
            <div className="border-r border-[#E5E7E0]/60 pr-4 last:border-none">
              <p className="text-xs text-[#849087]">İşletilen Yurt Sayısı</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-[#173F3A] sm:text-2xl">
                {dorms.length} Tesis
              </p>
            </div>

            <div className="border-r border-[#E5E7E0]/60 pr-4 last:border-none">
              <p className="text-xs text-[#849087]">Hizmet Verilen Şehirler</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-[#173F3A] sm:text-2xl">
                {uniqueCities.length} Şehir
              </p>
              <p className="text-[11px] text-[#849087] truncate">
                {uniqueCities.join(", ")}
              </p>
            </div>

            <div className="border-r border-[#E5E7E0]/60 pr-4 last:border-none">
                <p className="text-xs text-[#849087]">Örnek yatak kapasitesi</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-[#173F3A] sm:text-2xl">
                {company.totalBedCapacity.toLocaleString("tr-TR")}
              </p>
              <p className="text-[11px] text-[#849087]">doğrulanmamış örnek veri</p>
            </div>

            <div className="pr-4">
              <p className="text-xs text-[#849087]">Profil türü</p>
              <p className="mt-1 flex items-center gap-1.5 text-base font-semibold text-[#173F3A] sm:text-lg">
                <span>Örnek işletme</span>
              </p>
              <p className="text-[11px] text-[#849087]">Gerçek doğrulama yapılmadı</p>
            </div>
          </div>
        </section>

        {/* ============================================================
            ABOUT SECTION (Huts-inspired Editorial Two-Column)
            ============================================================ */}
        <section aria-labelledby="about-heading" className="py-16 sm:py-24">
          <div className="site-container">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center xl:gap-16">
              {/* Left Column: Editorial Text */}
              <div className="lg:col-span-7">
                <h2
                  id="about-heading"
                  className="text-3xl font-medium tracking-tight text-[#173F3A] sm:text-4xl"
                >
                  Örnek firma kaydı,
                  <br />
                  <span className="font-serif italic font-normal text-[#173F3A]">
                    prototip içeriğiyle.
                  </span>
                </h2>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#52635B] sm:text-base sm:leading-loose">
                  <p>{company.cities.join(", ")} şehirleri ve {dorms.length} tesis kaydı bu prototip profiline eklenmiştir.</p>
                  <p>Oda, hizmet, fiyat ve iletişim bilgileri örnektir; gerçek işletme beyanı veya doğrulanmış bilgi değildir.</p>
                </div>

                {/* Verification Statement Box */}
                {company.demoHasVerificationBadge && (
                  <div className="mt-8 rounded-2xl border border-[#DCE8DE] bg-[#DCE8DE]/40 p-5 text-xs text-[#173F3A] sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#173F3A] text-white">
                          i
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#173F3A] text-sm">
                          Örnek doğrulama rozeti
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#36584C]">
                          Bu rozet akışı yalnızca prototip içindir. Bu işletmenin belgeleri doğrulanmamıştır.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {company.featuredTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7E0] bg-white px-3.5 py-1 text-xs text-[#26332F]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#173F3A]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Architectural Photo */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#E5E7E0] bg-[#DCE8DE] shadow-xl">
                  {!aboutImageFailed ? (
                    <img
                      src={company.image}
                      alt={`${company.name} iç yaşam alanı`}
                      width={1000}
                      height={1250}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                      onError={() => setAboutImageFailed(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#DCE8DE]">
                      <span className="text-4xl font-serif font-bold text-[#173F3A] opacity-30">
                        {company.name}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Floating Micro Badge */}
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                    <p className="text-xs font-semibold text-[#173F3A]">
                      {company.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#849087]">
                      {company.cities.join(" · ")} Bölgesel Hizmet Ağı
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            DORMITORIES SECTION (#yurtlar) — CORE SHOWCASE
            ============================================================ */}
        <section
          id="yurtlar"
          aria-labelledby="dorms-section-title"
          className="border-t border-[#E5E7E0] bg-white py-16 sm:py-24"
        >
          <div className="site-container">
            {/* Section Heading & Subtitle */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="dorms-section-title"
                  className="text-3xl font-medium tracking-tight text-[#173F3A] sm:text-4xl"
                >
                  {company.name} Bünyesindeki Tesisler
                </h2>
                <p className="mt-2 text-sm text-[#66736C]">
                  Firma profiliyle ilişkilendirilmiş örnek yurt kayıtları.
                </p>
              </div>

              <div className="text-sm font-medium text-[#66736C]">
                Toplam{" "}
                <span className="font-semibold text-[#173F3A]">
                  {filteredDorms.length}
                </span>{" "}
                yurt listeleniyor
              </div>
            </div>

            {/* Filter Bar: City Tabs & Search */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4 sm:flex-row sm:items-center sm:justify-between">
              {/* City Pill Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCityFilter("all")}
                  className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                    selectedCityFilter === "all"
                      ? "bg-[#173F3A] text-white shadow-sm"
                      : "bg-white text-[#52635B] border border-[#E5E7E0] hover:bg-white hover:text-[#173F3A]"
                  }`}
                >
                  Tüm Şehirler ({dorms.length})
                </button>

                {uniqueCities.map((city) => {
                  const cityCount = dorms.filter((d) => d.city === city).length;
                  const isSelected = selectedCityFilter === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCityFilter(city)}
                      className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? "bg-[#173F3A] text-white shadow-sm"
                          : "bg-white text-[#52635B] border border-[#E5E7E0] hover:bg-white hover:text-[#173F3A]"
                      }`}
                    >
                      {city} ({cityCount})
                    </button>
                  );
                })}
              </div>

              {/* Fast Search Input */}
              <div className="relative sm:w-64">
                <label className="sr-only" htmlFor="dorm-filter-search">Yurt veya ilçe ara</label>
                <input
                  id="dorm-filter-search"
                  type="text"
                  autoComplete="off"
                  value={dormSearchQuery}
                  onChange={(e) => setDormSearchQuery(e.target.value)}
                  placeholder="Yurt veya ilçe ara..."
                  className="w-full rounded-xl border border-[#E5E7E0] bg-white py-2 pl-3 pr-8 text-xs text-[#26332F] outline-none transition-colors placeholder:text-[#849087] focus:border-[#173F3A] focus:ring-1 focus:ring-[#173F3A]"
                />
                {dormSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setDormSearchQuery("")}
                    className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-[#849087] hover:text-[#173F3A]"
                    aria-label="Aramayı temizle"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Dorms Grid */}
            {filteredDorms.length > 0 ? (
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDorms.map((dorm) => (
                  <article
                    key={dorm.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#173F3A]/30 hover:shadow-xl"
                  >
                    {/* Dorm Photo */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE8DE]">
                      <img
                        src={dorm.image}
                        alt="Temsili yurt fotoğrafı; gerçek tesis görseli değildir"
                        loading="lazy"
                        width={1000}
                        height={625}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {/* Gender Policy Badge */}
                      <span className="absolute bottom-3 right-3 bg-[#FAF9F6]/95 px-2.5 py-1 text-[11px] text-[#52635B]">
                        Temsili fotoğraf
                      </span>
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#173F3A] shadow-sm backdrop-blur-md">
                        {dorm.genderPolicy}
                      </span>

                      {/* City Location */}
                      <span className="absolute bottom-3 left-3.5 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                        {dorm.city} · {dorm.district}
                      </span>
                    </div>

                    {/* Dorm Body Details */}
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-semibold tracking-tight text-[#173F3A]">
                        {dorm.name}
                      </h3>

                      {dorm.walkingDistanceToCampus && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#B27B3F]">
                          <span>{dorm.walkingDistanceToCampus}</span>
                        </p>
                      )}

                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#66736C]">
                        {dorm.summary}
                      </p>

                      {/* Room Types */}
                      <div className="mt-4 border-t border-[#E5E7E0]/60 pt-3">
                        <span className="text-[11px] font-medium text-[#849087]">
                          Oda Seçenekleri:
                        </span>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {dorm.roomTypes.map((room) => (
                            <span
                              key={room}
                              className="rounded-md bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] text-[#26332F]"
                            >
                              {room}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {dorm.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE]/70 px-2.5 py-0.5 text-[10px] font-medium text-[#173F3A]"
                          >
                            <span>✓</span>
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>

                      {/* Price & Action Footer */}
                      <div className="mt-6 flex items-center justify-between border-t border-[#E5E7E0] pt-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#849087]">
                            Aylık örnek fiyat
                          </span>
                          <p className="text-lg font-bold text-[#173F3A]">
                            {formatTRY(dorm.monthlyPrice)}
                          </p>
                        </div>

                        <Link
                          href={`/yurtlar/${dorm.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#173F3A] px-4 py-2 text-xs font-medium !text-white transition-all hover:bg-[#24564E]"
                        >
                          <span>Yurdu İncele</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Empty Dorm State */
              <div className="mt-10 rounded-3xl border border-dashed border-[#D2D8D4] bg-[#FAF9F6] p-12 text-center">
                <h4 className="text-lg font-semibold text-[#173F3A]">
                  Seçilen filtrelerle eşleşen yurt bulunamadı
                </h4>
                <p className="mt-2 text-xs text-[#66736C]">
                  Şehir filtresini genişleterek veya arama kelimesini temizleyerek tüm tesisleri görüntüleyebilirsiniz.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCityFilter("all");
                    setDormSearchQuery("");
                  }}
                  className="mt-4 rounded-full bg-[#173F3A] px-5 py-2 text-xs font-semibold !text-white"
                >
                  Filtreleri Sıfırla
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================
            SERVICES & PORTFOLIO STANDARDS
            ============================================================ */}
        <section aria-labelledby="services-heading" className="border-t border-[#E5E7E0] bg-[#FAF9F6] py-16 sm:py-24">
          <div className="site-container">
            <div className="max-w-2xl">
              <h2
                id="services-heading"
                className="text-3xl font-medium tracking-tight text-[#173F3A] sm:text-4xl"
              >
                {company.name} için örnek kayıt alanları
              </h2>
              <p className="mt-2 text-sm text-[#66736C]">
                Bu içerikler prototip amacıyla eklenmiştir; işletme tarafından doğrulanmamıştır.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#D7DDD7] border-y border-[#D7DDD7] sm:grid sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {company.corporateServices.map((service) => (
                <div
                  key={service.title}
                  className="py-5 sm:px-5 lg:px-6"
                >
                  <h3 className="text-base font-semibold text-[#173F3A]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#66736C]">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            CONTACT & VERIFICATION AREA
            ============================================================ */}
        <section aria-labelledby="contact-heading" className="border-t border-[#E5E7E0] bg-white py-16 sm:py-20">
          <div className="site-container">
            <div className="rounded-3xl border border-[#E5E7E0] bg-[#FAF9F6] p-8 sm:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#849087]">
                    ÖRNEK İLETİŞİM ALANI
                  </span>
                  <h2
                    id="contact-heading"
                    className="mt-2 text-2xl font-medium tracking-tight text-[#173F3A] sm:text-3xl"
                  >
                    {company.name} için örnek iletişim bilgileri
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#66736C]">
                    Aşağıdaki telefon, e-posta ve adres yalnızca prototip verisidir. Arama veya e-posta gönderme işlemi yapılmaz.
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-[#E5E7E0] bg-white p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE8DE] text-[#173F3A]">
                        📞
                      </div>
                      <div>
                        <p className="text-[11px] text-[#849087]">Örnek telefon · arama kapalı</p>
                        <p className="text-xs font-semibold text-[#173F3A]">
                          {company.contact.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-[#E5E7E0] bg-white p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE8DE] text-[#173F3A]">
                        ✉️
                      </div>
                      <div>
                        <p className="text-[11px] text-[#849087]">Örnek e-posta · gönderim kapalı</p>
                        <p className="truncate text-xs font-semibold text-[#173F3A]">
                          {company.contact.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#849087]">
                    <span>Örnek adres: {company.contact.address}</span>
                  </div>
                </div>

                {/* Right Trust Column */}
                <div className="rounded-2xl border border-[#E5E7E0] bg-white p-6 lg:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#173F3A] text-xs text-white">
                      i
                    </span>
                    <span className="text-xs font-semibold text-[#173F3A]">
                      Demo içerik
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#52635B]">
                    Bu sayfadaki firma, tesis, fiyat ve iletişim bilgileri örnek veridir. Gerçek bir işletme tarafından doğrulanmamıştır.
                  </p>

                  <div className="mt-4 border-t border-[#E5E7E0] pt-4 text-[11px] text-[#849087]">
                    <p>Veri güncelleme tarihi: {formatDate(company.updatedAt)} · prototip kaydı</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            CALL TO ACTION / NEXT STEPS
            ============================================================ */}
        <section aria-label="Sonraki Adımlar" className="border-t border-[#E5E7E0] bg-[#FAF9F6] py-14 text-center">
          <div className="site-container max-w-3xl">
            <h3 className="text-2xl font-medium tracking-tight text-[#173F3A]">
              Farklı firmaları da karşılaştırmak ister misiniz?
            </h3>
            <p className="mt-2 text-sm text-[#66736C]">
              Bütçenize, şehrinize ve üniversitenize en uygun öğrenci konaklama
              işletmelerini tek bir aramayla listeleyin.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={scrollToDorms}
                className="rounded-full bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white transition-all hover:bg-[#24564E]"
              >
                Bu Firmanın Yurtlarına Dön ↑
              </button>

              <Link
                href="/firmalar"
                className="rounded-full border border-[#E5E7E0] bg-white px-6 py-2.5 text-xs font-semibold text-[#173F3A] transition-all hover:bg-[#FAF9F6]"
              >
                Tüm Firmaları İncele ↗
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Platform Footer */}
      <Footer />
    </div>
  );
}
