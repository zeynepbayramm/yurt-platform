"use client";

import Link from "next/link";
import { Dorm } from "@/data/dorms";
import { formatTRY } from "@/lib/formatters";
import { usePlatform } from "@/context/PlatformContext";

interface DormCardProps {
  dorm: Dorm;
  priority?: boolean;
  compareSelectionMode?: boolean;
  onCompareAdded?: () => void;
}

export default function DormCard({ dorm, compareSelectionMode = false, onCompareAdded }: DormCardProps) {
  const { toggleFavorite, isFavorite, addToCompare, removeFromCompare, isInCompare } = usePlatform();

  const favorite = isFavorite(dorm.id);
  const compared = isInCompare(dorm.id);

  const genderBadgeColors = {
    Kız: "bg-rose-50 text-rose-800 border-rose-200/60",
    Erkek: "bg-blue-50 text-blue-800 border-blue-200/60",
    Karma: "bg-emerald-50 text-emerald-800 border-emerald-200/60",
  }[dorm.genderPolicy] || "bg-[#DCE8DE] text-[#173F3A]";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white transition-all duration-300 hover:border-[#173F3A]/30 hover:shadow-[0_12px_32px_rgba(23,63,58,0.08)]">
      {/* Card Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE8DE]">
        <img
          src={dorm.image}
          alt={`${dorm.name} temsili görseli`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm ${genderBadgeColors}`}
          >
            {dorm.genderPolicy} Yurdu
          </span>
          <span className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm">
            Örnek Kayıt
          </span>
        </div>

        {/* Top Right Action: Favorite Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(dorm.id);
          }}
          aria-label={favorite ? `${dorm.name} favorilerden çıkar` : `${dorm.name} favorilere ekle`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#173F3A] shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F3A]"
        >
          <svg
            className={`h-5 w-5 transition-colors ${
              favorite ? "fill-rose-500 text-rose-500" : "fill-transparent text-[#26332F]"
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        {/* Bottom Distance Pill on Image */}
        {dorm.walkingDistanceToCampus && (
          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
              <span className="truncate">{dorm.walkingDistanceToCampus}</span>
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs text-[#849087]">
          <span>
            {dorm.city} · {dorm.district}
          </span>
          {dorm.nearbyUniversities.length > 0 && (
            <span className="font-medium text-[#173F3A]/80">
              {dorm.nearbyUniversities[0].name}
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#173F3A]">
          <Link
            href={`/yurtlar/${dorm.slug}`}
            className="transition-colors hover:text-[#24564E] hover:underline"
          >
            {dorm.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#52635B]">
          {dorm.summary}
        </p>

        {/* Room Types & Key Amenities */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {dorm.roomTypes.slice(0, 3).map((room) => (
            <span
              key={room}
              className="rounded-md bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] font-medium text-[#52635B]"
            >
              {room}
            </span>
          ))}
          {dorm.amenities.food && (
            <span className="rounded-md bg-[#DCE8DE]/70 px-2 py-0.5 text-[11px] font-medium text-[#173F3A]">
              Yemekli
            </span>
          )}
          {dorm.amenities.wifi && (
            <span className="rounded-md bg-[#FAF9F6] border border-[#E5E7E0] px-2 py-0.5 text-[11px] font-medium text-[#52635B]">
              Fiber Wi-Fi
            </span>
          )}
        </div>

        {/* Price & Actions Row */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-[#E5E7E0] pt-3">
            <div>
              <span className="block text-[11px] font-medium text-[#849087]">
                Başlangıç Fiyatı
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold tracking-tight text-[#173F3A]">
                  {formatTRY(dorm.monthlyPrice)}
                </span>
                <span className="text-xs text-[#849087]">/ ay</span>
              </div>
            </div>

            {/* Compare Toggle Button */}
            <button
              type="button"
              onClick={() => {
                if (compareSelectionMode) {
                  if (!compared && addToCompare(dorm)) onCompareAdded?.();
                  return;
                }
                if (compared) {
                  removeFromCompare(dorm.id);
                } else {
                  addToCompare(dorm);
                }
              }}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                compared
                  ? "bg-[#173F3A] text-white shadow-xs"
                  : "border border-[#173F3A]/25 text-[#173F3A] hover:bg-[#173F3A] hover:text-white"
              }`}
            >
              {compared ? (
                <>
                  <span>✓</span>
                  <span>Listede</span>
                </>
              ) : (
                <>
                  <span>+</span>
                  <span>{compareSelectionMode ? "Yurdu Ekle" : "Karşılaştır"}</span>
                </>
              )}
            </button>
          </div>

          <Link
            href={`/yurtlar/${dorm.slug}`}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#E5E7E0] py-2 text-xs font-semibold text-[#173F3A] transition-colors hover:border-[#173F3A] hover:bg-[#173F3A] hover:!text-white"
          >
            <span>Detaylı İncele</span>
            <span className="ml-1" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
