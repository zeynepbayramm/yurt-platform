"use client";

import Link from "next/link";
import { usePlatform } from "@/context/PlatformContext";
import { MOCK_DORMS } from "@/data/dorms";
import DormCard from "@/components/DormCard";

export default function FavoritesClient() {
  const { favorites, addToCompare } = usePlatform();

  const favoriteDorms = MOCK_DORMS.filter((d) => favorites.includes(d.id));

  const handleCompareAll = () => {
    favoriteDorms.slice(0, 3).forEach((dorm) => {
      addToCompare(dorm);
    });
  };

  return (
    <div className="site-container py-10 lg:py-16">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7E0] pb-6 sm:flex-row sm:items-center">
        <div>
          <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
            <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
            <span className="mx-2">/</span>
            <span className="text-[#173F3A] font-semibold">Favorilerim</span>
          </nav>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl">
            Kaydedilen Yurtlar ({favoriteDorms.length})
          </h1>
          <p className="mt-1 text-xs text-[#849087]">
            Beğendiğiniz yurtları buradan takip edebilir ve karşılaştırma listenize ekleyebilirsiniz.
          </p>
        </div>

        {favoriteDorms.length > 1 && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCompareAll}
              className="rounded-2xl bg-[#E6A15B] px-5 py-2.5 text-xs font-bold text-[#173F3A] shadow-xs hover:bg-[#ebae73]"
            >
              Favorileri Karşılaştırmaya Ekle
            </button>
            <Link
              href="/karsilastir"
              className="rounded-2xl bg-[#173F3A] px-5 py-2.5 text-xs font-semibold !text-white hover:bg-[#24564E]"
            >
              Karşılaştırmaya Git →
            </Link>
          </div>
        )}
      </div>

      {/* Content Grid or Empty State */}
      {favoriteDorms.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteDorms.map((dorm) => (
            <DormCard key={dorm.id} dorm={dorm} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D7DDD7] bg-white p-12 text-center">
          <span className="text-5xl">❤️</span>
          <h2 className="mt-4 text-xl font-bold text-[#173F3A]">
            Henüz Favori Yurdunuz Yok
          </h2>
          <p className="mt-2 max-w-md text-xs leading-5 text-[#849087]">
            İncelediğiniz yurt kartlarındaki kalp simgesine tıklayarak beğendiğiniz
            yurtları buraya kaydedebilir, daha sonra kolayca tekrar inceleyebilirsiniz.
          </p>
          <Link
            href="/yurtlar"
            className="mt-6 rounded-2xl bg-[#173F3A] px-6 py-3 text-xs font-bold !text-white shadow hover:bg-[#24564E]"
          >
            Yurtları Keşfetmeye Başla →
          </Link>
        </div>
      )}
    </div>
  );
}
