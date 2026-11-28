"use client";

import { useState } from "react";
import Link from "next/link";
import { Dorm } from "@/data/dorms";
import { Company } from "@/data/companies";
import { formatTRY } from "@/lib/formatters";
import { usePlatform } from "@/context/PlatformContext";
import DormCard from "@/components/DormCard";

interface DormDetailClientProps {
  dorm: Dorm;
  company?: Company;
  similarDorms: Dorm[];
}

export default function DormDetailClient({
  dorm,
  company,
  similarDorms,
}: DormDetailClientProps) {
  const { toggleFavorite, isFavorite, addToCompare, removeFromCompare, isInCompare, showToast } =
    usePlatform();

  const favorite = isFavorite(dorm.id);
  const compared = isInCompare(dorm.id);

  const [activeImage, setActiveImage] = useState(dorm.gallery[0] || dorm.image);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formRoom, setFormRoom] = useState(dorm.rooms[0]?.type || "");
  const [formNote, setFormNote] = useState("");

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Sayfa bağlantısı panoya kopyalandı.", "success");
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) {
      showToast("Lütfen isim ve telefon bilgilerinizi giriniz.", "warning");
      return;
    }
    setInquirySent(true);
    showToast("Bilgi talebiniz başarıyla yurt yönetimine iletildi.", "success");
  };

  const genderBadgeColors = {
    Kız: "bg-rose-50 text-rose-800 border-rose-200",
    Erkek: "bg-blue-50 text-blue-800 border-blue-200",
    Karma: "bg-emerald-50 text-emerald-800 border-emerald-200",
  }[dorm.genderPolicy] || "bg-[#DCE8DE] text-[#173F3A]";

  return (
    <div className="site-container py-8 lg:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
        <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
        <span className="mx-2">/</span>
        <Link href="/yurtlar" className="hover:text-[#173F3A]">Yurtlar</Link>
        <span className="mx-2">/</span>
        <Link href={`/yurtlar?sehir=${encodeURIComponent(dorm.city)}`} className="hover:text-[#173F3A]">
          {dorm.city}
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#173F3A]">{dorm.name}</span>
      </nav>

      {/* Title & Actions Row */}
      <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${genderBadgeColors}`}>
              {dorm.genderPolicy} Öğrenci Yurdu
            </span>
            <span className="rounded-full bg-[#FAF9F6] border border-[#E5E7E0] px-3 py-1 text-xs font-semibold text-[#52635B]">
              {dorm.city} · {dorm.district}
            </span>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
              Doğrulama Prototipi
            </span>
          </div>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
            {dorm.name}
          </h1>

          <p className="mt-1 text-xs text-[#849087]">
            {dorm.address}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex shrink-0 items-center gap-2.5">
          {/* Favorite Button */}
          <button
            type="button"
            onClick={() => toggleFavorite(dorm.id)}
            className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all ${
              favorite
                ? "border-rose-300 bg-rose-50 text-rose-700"
                : "border-[#E5E7E0] bg-white text-[#26332F] hover:bg-[#FAF9F6]"
            }`}
          >
            <svg
              className={`h-4 w-4 ${favorite ? "fill-rose-500 text-rose-500" : "fill-transparent text-[#26332F]"}`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
            <span>{favorite ? "Favorilerde" : "Favoriye Ekle"}</span>
          </button>

          {/* Compare Button */}
          <button
            type="button"
            onClick={() => {
              if (compared) {
                removeFromCompare(dorm.id);
              } else {
                addToCompare(dorm);
              }
            }}
            className={`flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all ${
              compared
                ? "bg-[#173F3A] text-white shadow-xs"
                : "border border-[#173F3A]/25 bg-white text-[#173F3A] hover:bg-[#173F3A] hover:text-white"
            }`}
          >
            <span>{compared ? "✓ Karşılaştırmada" : "+ Karşılaştır"}</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            aria-label="Sayfayı Paylaş"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#E5E7E0] bg-white text-[#26332F] transition-colors hover:bg-[#FAF9F6]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Photo Gallery Grid */}
      <section className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-4" aria-label="Yurt Fotoğraf Galerisi">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#DCE8DE] lg:col-span-3">
          <img
            src={activeImage}
            alt={`${dorm.name} ana fotoğrafı`}
            className="h-full w-full object-cover transition-all duration-300"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            Örnek Yaşam Alanı Görseli
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 lg:grid-cols-1">
          {dorm.gallery.slice(0, 4).map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImage(img)}
              className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#DCE8DE] transition-all ${
                activeImage === img ? "ring-2 ring-[#173F3A]" : "opacity-80 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${dorm.name} küçük resim ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Main Content & Sticky Inquiry Box Layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Left Column (2 Cols) */}
        <div className="flex flex-col gap-10 lg:col-span-2">
          {/* Overview & Description */}
          <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#173F3A]">Genel Bakış</h2>
            <p className="mt-4 text-base leading-7 text-[#52635B]">{dorm.description}</p>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E5E7E0] pt-6">
              {dorm.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#FAF9F6] border border-[#E5E7E0] px-3.5 py-1 text-xs font-semibold text-[#173F3A]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>

          {/* Room Options & Prices */}
          <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E5E7E0] pb-4">
              <div>
                <h2 className="text-xl font-bold text-[#173F3A]">Oda Seçenekleri & Fiyatlar</h2>
                <p className="mt-1 text-xs text-[#849087]">
                  Fiyatlar aylık kişi başı olup, seçilen oda tipine göre değişiklik gösterir.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {dorm.rooms.map((room) => (
                <div
                  key={room.type}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-5 transition-all hover:border-[#173F3A]/30 hover:bg-white hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#173F3A] px-2.5 py-0.5 text-[11px] font-semibold !text-white">
                        {room.capacity} Kişilik
                      </span>
                      <span className="text-lg font-bold text-[#173F3A]">
                        {formatTRY(room.price)}
                        <span className="text-xs font-normal text-[#849087]"> / ay</span>
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-semibold text-[#173F3A]">
                      {room.type}
                    </h3>

                    <ul className="mt-3 flex flex-col gap-1.5 text-xs text-[#52635B]">
                      {room.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFormRoom(room.type);
                      setInquiryModalOpen(true);
                    }}
                    className="mt-5 w-full rounded-xl border border-[#173F3A] py-2 text-center text-xs font-semibold text-[#173F3A] transition-colors hover:bg-[#173F3A] hover:!text-white"
                  >
                    Bu Oda İçin Bilgi Al
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Categorized Amenities */}
          <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#173F3A]">Olanaklar & Hizmetler</h2>
            <p className="mt-1 text-xs text-[#849087]">
              Yurtta sunulan sosyal alanlar, güvenlik donanımları ve dahil hizmetler.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Yemek Servisi", active: dorm.amenities.food, icon: "🍽" },
                { label: "Fiber İnternet (Wi-Fi)", active: dorm.amenities.wifi, icon: "📶" },
                { label: "24/7 Güvenlik & Turnike", active: dorm.amenities.security247, icon: "🛡" },
                { label: "Sessiz Etüt Odası", active: dorm.amenities.studyRoom, icon: "📚" },
                { label: "Fitness & Spor Salonu", active: dorm.amenities.gym, icon: "🏋" },
                { label: "Özel Banyo & WC", active: dorm.amenities.privateBathroom, icon: "🚿" },
                { label: "Klima Sistemi", active: dorm.amenities.ac, icon: "❄" },
                { label: "Ücretsiz Çamaşırhane", active: dorm.amenities.laundry, icon: "🧺" },
                { label: "Oda Temizlik Hizmeti", active: dorm.amenities.cleaning, icon: "🧹" },
                { label: "Kesintisiz Jeneratör", active: dorm.amenities.generator, icon: "⚡" },
                { label: "Kampüs Ring Servisi", active: dorm.amenities.shuttle, icon: "🚐" },
                { label: "Balkonlu Odalar", active: dorm.amenities.balcony, icon: "🌿" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-colors ${
                    item.active
                      ? "border-[#DCE8DE] bg-[#FAF9F6] text-[#26332F]"
                      : "border-[#E5E7E0]/50 bg-gray-50/50 text-[#849087] opacity-60"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <span className="block text-xs font-medium leading-tight">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[#849087]">
                      {item.active ? "Mevcut" : "Yok"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Campus Proximity & Nearby Universities */}
          <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#173F3A]">Kampüs Ulaşımı & Yakın Üniversiteler</h2>
            <p className="mt-1 text-xs text-[#849087]">
              Yurttan kampüslere tahmini yürüme ve toplu taşıma süreleri.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {dorm.nearbyUniversities.map((uni) => (
                <div
                  key={uni.slug}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#173F3A]">{uni.name}</h3>
                    <p className="text-xs text-[#849087]">Kuş uçuşu yaklaşık {uni.distanceKm} km</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-medium text-[#52635B]">
                    <span className="flex items-center gap-1">
                      <span>🚶</span>
                      <span>{uni.walkingMinutes} dk yürüme</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <span>🚌</span>
                      <span>{uni.transitMinutes} dk ring/toplu taşıma</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* House Rules & Policies */}
          <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#173F3A]">Yurt Kuralları & Sözleşme</h2>
            <p className="mt-1 text-xs text-[#849087]">
              Kayıt öncesi bilmeniz gereken temel kurallar ve şartlar.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                  Hafta İçi Son Giriş
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#173F3A]">
                  {dorm.rules.curfewWeekday}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                  Hafta Sonu Son Giriş
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#173F3A]">
                  {dorm.rules.curfewWeekend}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                  Depozito & İade
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#173F3A]">
                  {dorm.rules.deposit}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                  Sözleşme Dönemi
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#173F3A]">
                  {dorm.rules.contractTerm}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] p-4 sm:col-span-2">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                  Misafir Politikası
                </dt>
                <dd className="mt-1 text-sm text-[#52635B]">
                  {dorm.rules.visitorPolicy}
                </dd>
              </div>
            </dl>
          </section>

          {/* Operating Company Preview */}
          {company && (
            <section className="rounded-3xl border border-[#E5E7E0] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E6A15B]">
                    İŞLETMECİ FİRMA
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#173F3A]">
                    {company.name}
                  </h2>
                  <p className="mt-1 text-xs text-[#849087]">
                    {company.cities.join(", ")} · {company.dormIds.length} Tesis İşletiyor
                  </p>
                </div>

                <Link
                  href={`/firmalar/${company.slug}`}
                  className="rounded-xl border border-[#173F3A] px-4 py-2 text-xs font-semibold text-[#173F3A] hover:bg-[#173F3A] hover:!text-white"
                >
                  Firma Profilini Gör
                </Link>
              </div>
            </section>
          )}
        </div>

        {/* Right Sticky Sidebar: Contact & Booking Card */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 flex flex-col rounded-3xl border border-[#E5E7E0] bg-white p-6 shadow-lg">
            <div>
              <span className="text-xs font-semibold text-[#849087]">
                Aylık Başlangıç Fiyatı
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#173F3A]">
                  {formatTRY(dorm.monthlyPrice)}
                </span>
                <span className="text-sm text-[#849087]">/ ay</span>
              </div>
              {dorm.priceNote && (
                <p className="mt-2 text-xs text-emerald-700 bg-emerald-50 rounded-lg p-2 font-medium">
                  ✓ {dorm.priceNote}
                </p>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setInquiryModalOpen(true)}
                className="w-full rounded-2xl bg-[#173F3A] py-3.5 text-center text-sm font-semibold !text-white shadow-md transition-all hover:bg-[#24564E]"
              >
                Fiyat & Bilgi Talebi Gönder
              </button>

              <a
                href={`https://wa.me/${dorm.contact.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Merhaba, ${dorm.name} hakkında oda ve fiyat bilgisi almak istiyorum.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-600 bg-emerald-600/10 py-3 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-600 hover:!text-white"
              >
                <span>💬 WhatsApp ile Yaz</span>
              </a>

              <a
                href={`tel:${dorm.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#E5E7E0] bg-[#FAF9F6] py-3 text-xs font-semibold text-[#173F3A] transition-colors hover:bg-white"
              >
                <span>📞 {dorm.contact.phone}</span>
              </a>
            </div>

            {/* Guarantee note */}
            <div className="mt-6 border-t border-[#E5E7E0] pt-4 text-xs text-[#849087]">
              <p className="flex items-center gap-1.5 font-medium text-[#173F3A]">
                <span>🔒</span> Komisyonsuz & Aracısız
              </p>
              <p className="mt-1 leading-5">
                Talebiniz doğrudan yurt yönetimine iletilir. Platform üzerinden herhangi bir aracılık ücreti alınmaz.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Dorms Section */}
      {similarDorms.length > 0 && (
        <section className="mt-16 border-t border-[#E5E7E0] pt-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E6A15B]">
                AYNI BÖLGEDE
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#173F3A]">
                {dorm.city} Bölgesindeki Benzer Yurtlar
              </h2>
            </div>
            <Link
              href={`/yurtlar?sehir=${encodeURIComponent(dorm.city)}`}
              className="text-xs font-semibold text-[#173F3A] hover:underline"
            >
              Tümünü Gör →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarDorms.map((item) => (
              <DormCard key={item.id} dorm={item} />
            ))}
          </div>
        </section>
      )}

      {/* INQUIRY MODAL */}
      {inquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8 animate-[fade-up_200ms_ease-out_both]">
            <button
              type="button"
              onClick={() => {
                setInquiryModalOpen(false);
                setInquirySent(false);
              }}
              className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF9F6] text-xs font-bold text-[#173F3A]"
            >
              ✕
            </button>

            {inquirySent ? (
              <div className="py-8 text-center">
                <span className="text-5xl">🎉</span>
                <h3 className="mt-4 text-xl font-bold text-[#173F3A]">
                  Talebiniz Alındı!
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#52635B]">
                  {dorm.name} yönetimi belirttiğiniz telefon numarası üzerinden
                  en kısa sürede sizinle iletişime geçecektir.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquiryModalOpen(false);
                    setInquirySent(false);
                  }}
                  className="mt-6 rounded-2xl bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white"
                >
                  Kapat
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold text-[#173F3A]">
                  Bilgi & Ön Kayıt Talebi
                </h3>
                <p className="mt-1 text-xs text-[#849087]">
                  {dorm.name} için güncel kontenjan ve oda fiyatları hakkında bilgi alın.
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Telefon Numaranız *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      İlgilendiğiniz Oda Türü
                    </label>
                    <select
                      value={formRoom}
                      onChange={(e) => setFormRoom(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    >
                      {dorm.rooms.map((r) => (
                        <option key={r.type} value={r.type}>
                          {r.type} ({formatTRY(r.price)} / ay)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Ek Not veya Sorunuz
                    </label>
                    <textarea
                      rows={3}
                      value={formNote}
                      onChange={(e) => setFormNote(e.target.value)}
                      placeholder="Giriş tarihi, burs durumu veya merak ettiğiniz diğer detaylar..."
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-2xl bg-[#173F3A] py-3 text-center text-xs font-bold !text-white shadow-md hover:bg-[#24564E]"
                  >
                    Talebi İlet (Ücretsiz)
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
