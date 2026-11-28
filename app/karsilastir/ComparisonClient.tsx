"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlatform } from "@/context/PlatformContext";
import { formatTRY } from "@/lib/formatters";
import { MOCK_DORMS } from "@/data/dorms";

export default function ComparisonClient() {
  const { compareList, removeFromCompare, clearCompare, addToCompare } = usePlatform();
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  // If empty, offer quick samples from MOCK_DORMS
  const sampleDorms = MOCK_DORMS.slice(0, 3);

  if (compareList.length === 0) {
    return (
      <div className="site-container py-16 text-center">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#E5E7E0] bg-white p-10 shadow-xs">
          <h2 className="text-2xl font-bold text-[#173F3A]">
            Karşılaştırma Listeniz Boş
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#52635B]">
            Henüz karşılaştırma listenize yurt eklemediniz. İlgilendiğiniz yurtların kartlarındaki
            &quot;+ Karşılaştır&quot; butonuna basarak aynı anda 3 yurdu yan yana kıyaslayabilirsiniz.
          </p>

          <Link
            href="/yurtlar"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#173F3A] px-6 py-3 text-sm font-semibold !text-white shadow-md hover:bg-[#24564E]"
          >
            <span>Yurtları Keşfet</span>
            <span aria-hidden="true">→</span>
          </Link>

          {/* Quick sample add buttons */}
          <div className="mt-8 border-t border-[#E5E7E0] pt-6">
            <p className="text-xs font-semibold text-[#849087]">
              Veya örnek karşılaştırma oluşturun:
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {sampleDorms.map((dorm) => (
                <button
                  key={dorm.id}
                  type="button"
                  onClick={() => addToCompare(dorm)}
                  className="rounded-xl border border-[#173F3A]/25 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#173F3A] hover:bg-[#173F3A] hover:text-white"
                >
                  + {dorm.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Helper function to check if values in all compared dorms are identical
  const areAllSame = (getter: (d: (typeof compareList)[0]) => unknown) => {
    if (compareList.length < 2) return false;
    const firstVal = JSON.stringify(getter(compareList[0]));
    return compareList.every((d) => JSON.stringify(getter(d)) === firstVal);
  };

  const shouldHideRow = (getter: (d: (typeof compareList)[0]) => unknown) => {
    if (!onlyDifferences) return false;
    return areAllSame(getter);
  };

  return (
    <div className="site-container py-10 lg:py-16">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7E0] pb-6 sm:flex-row sm:items-center">
        <div>
          <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
            <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
            <span className="mx-2">/</span>
            <span className="text-[#173F3A] font-semibold">Karşılaştırma</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl">
            Yurtları Karşılaştır ({compareList.length}/{compareList.length})
          </h1>
          <p className="mt-1 text-xs text-[#849087]">
            Oda olanakları, fiyatlar ve kuralları yan yana inceleyin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Only differences toggle */}
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#26332F]">
            <input
              type="checkbox"
              checked={onlyDifferences}
              onChange={(e) => setOnlyDifferences(e.target.checked)}
              className="h-4 w-4 rounded accent-[#173F3A]"
            />
            <span>Sadece Farklılıkları Göster</span>
          </label>

          <button
            type="button"
            onClick={clearCompare}
            className="rounded-xl border border-[#E5E7E0] bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
          >
            Listeyi Temizle
          </button>

          <Link
            href="/yurtlar?from=compare"
            className="rounded-xl bg-[#173F3A] px-4 py-2 text-xs font-semibold !text-white hover:bg-[#24564E]"
          >
            + Yurt Ekle
          </Link>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mt-8 overflow-x-auto rounded-3xl border border-[#E5E7E0] bg-white shadow-xs">
        <table className="w-full min-w-[700px] border-collapse text-left text-xs">
          <thead>
            {/* Dorm Headers Row */}
            <tr className="border-b border-[#E5E7E0] bg-[#FAF9F6]">
              <th className="w-48 p-4 font-bold text-[#849087] uppercase tracking-wider">
                Yurt Bilgileri
              </th>
              {compareList.map((dorm) => (
                <th key={dorm.id} className="p-4 align-top">
                  <div className="flex flex-col gap-2">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#DCE8DE]">
                      <img
                        src={dorm.image}
                        alt={dorm.name}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCompare(dorm.id)}
                        aria-label={`${dorm.name} karşılaştırmadan çıkar`}
                        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-[#173F3A] shadow hover:bg-white"
                      >
                        ✕
                      </button>
                    </div>

                    <h2 className="text-base font-bold text-[#173F3A]">
                      <Link href={`/yurtlar/${dorm.slug}`} className="hover:underline">
                        {dorm.name}
                      </Link>
                    </h2>

                    <p className="text-[11px] text-[#849087]">
                      {dorm.city} · {dorm.district}
                    </p>

                    <span className="inline-block w-fit rounded-full bg-[#DCE8DE] px-2.5 py-0.5 text-[10px] font-semibold text-[#173F3A]">
                      {dorm.genderPolicy} Yurdu
                    </span>
                  </div>
                </th>
              ))}
              {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
                <th key={idx} className="p-4 align-middle text-center">
                  <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D7DDD7] p-8 text-center">
                    <span className="text-2xl text-[#849087]">+</span>
                    <p className="mt-2 text-xs font-medium text-[#849087]">
                      Yurt Ekle
                    </p>
                    <Link
                      href="/yurtlar?from=compare"
                      className="mt-3 rounded-xl bg-[#173F3A] px-3 py-1.5 text-[11px] font-semibold text-white"
                    >
                      Seç
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E5E7E0]">
            {/* SECTION: FİYAT & DEPOZİTO */}
            <tr className="bg-[#FAF9F6]/60">
              <td colSpan={4} className="px-4 py-2.5 font-bold uppercase tracking-wider text-[#173F3A]">
                1. Fiyatlandırma & Depozito
              </td>
            </tr>

            {!shouldHideRow((d) => d.monthlyPrice) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Aylık Başlangıç Fiyatı</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 text-base font-bold text-[#173F3A]">
                    {formatTRY(dorm.monthlyPrice)} / ay
                  </td>
                ))}
              </tr>
            )}

            {!shouldHideRow((d) => d.depositPrice) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Depozito Bedeli</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 text-sm font-medium text-[#26332F]">
                    {dorm.depositPrice > 0 ? formatTRY(dorm.depositPrice) : "Belirtilmemiş"}
                  </td>
                ))}
              </tr>
            )}

            {!shouldHideRow((d) => d.priceNote) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Fiyata Dahil Notu</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 text-xs text-[#52635B]">
                    {dorm.priceNote || "Belirtilmemiş"}
                  </td>
                ))}
              </tr>
            )}

            {/* SECTION: ODA TİPLERİ */}
            <tr className="bg-[#FAF9F6]/60">
              <td colSpan={4} className="px-4 py-2.5 font-bold uppercase tracking-wider text-[#173F3A]">
                2. Oda Seçenekleri & Kapasiteler
              </td>
            </tr>

            {!shouldHideRow((d) => d.roomTypes) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Mevcut Oda Türleri</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {dorm.roomTypes.map((r) => (
                        <span key={r} className="rounded bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] text-[#52635B]">
                          {r}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            )}

            {/* SECTION: OLANAKLAR */}
            <tr className="bg-[#FAF9F6]/60">
              <td colSpan={4} className="px-4 py-2.5 font-bold uppercase tracking-wider text-[#173F3A]">
                3. Olanaklar & Hizmetler
              </td>
            </tr>

            {[
              { label: "Yemek Servisi", key: "food" as const },
              { label: "Fiber İnternet (Wi-Fi)", key: "wifi" as const },
              { label: "24/7 Güvenlik & Turnike", key: "security247" as const },
              { label: "Özel Banyo / WC", key: "privateBathroom" as const },
              { label: "Sessiz Etüt Odası", key: "studyRoom" as const },
              { label: "Fitness & Spor Salonu", key: "gym" as const },
              { label: "Ücretsiz Çamaşırhane", key: "laundry" as const },
              { label: "Kampüs Ring Servisi", key: "shuttle" as const },
              { label: "Kesintisiz Jeneratör", key: "generator" as const },
            ].map((amenity) => {
              if (shouldHideRow((d) => d.amenities[amenity.key])) return null;
              return (
                <tr key={amenity.key}>
                  <td className="p-4 font-semibold text-[#52635B]">{amenity.label}</td>
                  {compareList.map((dorm) => {
                    const hasIt = dorm.amenities[amenity.key];
                    return (
                      <td key={dorm.id} className="p-4">
                        {hasIt ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <span>✓</span> Var
                          </span>
                        ) : (
                          <span className="text-[#849087]">✕ Yok</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}

            {/* SECTION: ULAŞIM & KAMPÜS */}
            <tr className="bg-[#FAF9F6]/60">
              <td colSpan={4} className="px-4 py-2.5 font-bold uppercase tracking-wider text-[#173F3A]">
                4. Kampüs & Ulaşım
              </td>
            </tr>

            {!shouldHideRow((d) => d.nearbyUniversities.map((u) => u.name)) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">En Yakın Üniversiteler</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4">
                    <ul className="flex flex-col gap-1 text-xs text-[#26332F]">
                      {dorm.nearbyUniversities.map((u) => (
                        <li key={u.slug}>
                          <strong>{u.name}</strong> ({u.walkingMinutes} dk yürüyüş)
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            )}

            {/* SECTION: KURALLAR */}
            <tr className="bg-[#FAF9F6]/60">
              <td colSpan={4} className="px-4 py-2.5 font-bold uppercase tracking-wider text-[#173F3A]">
                5. Yurt Kuralları
              </td>
            </tr>

            {!shouldHideRow((d) => d.rules.curfewWeekday) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Hafta İçi Son Giriş</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 font-medium text-[#26332F]">
                    {dorm.rules.curfewWeekday}
                  </td>
                ))}
              </tr>
            )}

            {!shouldHideRow((d) => d.rules.curfewWeekend) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Hafta Sonu Son Giriş</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 font-medium text-[#26332F]">
                    {dorm.rules.curfewWeekend}
                  </td>
                ))}
              </tr>
            )}

            {!shouldHideRow((d) => d.rules.visitorPolicy) && (
              <tr>
                <td className="p-4 font-semibold text-[#52635B]">Misafir Politikası</td>
                {compareList.map((dorm) => (
                  <td key={dorm.id} className="p-4 text-xs text-[#52635B]">
                    {dorm.rules.visitorPolicy}
                  </td>
                ))}
              </tr>
            )}

            {/* ACTION ROW */}
            <tr className="bg-[#FAF9F6]">
              <td className="p-4 font-bold text-[#173F3A]">İnceleme & İletişim</td>
              {compareList.map((dorm) => (
                <td key={dorm.id} className="p-4">
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/yurtlar/${dorm.slug}`}
                      className="rounded-xl bg-[#173F3A] py-2 text-center text-xs font-semibold !text-white shadow hover:bg-[#24564E]"
                    >
                      Detaylı İncele →
                    </Link>
                    <a
                      href={`https://wa.me/${dorm.contact.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Merhaba, ${dorm.name} için bilgi almak istiyorum.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-emerald-600 bg-emerald-50 py-1.5 text-center text-[11px] font-semibold text-emerald-800 hover:bg-emerald-600 hover:!text-white"
                    >
                      WhatsApp
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
