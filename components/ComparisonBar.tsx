"use client";

import Link from "next/link";
import { usePlatform } from "@/context/PlatformContext";

export default function ComparisonBar() {
  const { compareList, removeFromCompare, clearCompare } = usePlatform();

  if (compareList.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Yurt Karşılaştırma Çubuğu"
      className="fixed bottom-5 inset-x-0 z-40 mx-auto w-full max-w-4xl px-4 animate-[fade-up_300ms_cubic-bezier(0.22,1,0.36,1)_both]"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-[#DCE8DE]/40 bg-[#173F3A] p-3 text-white shadow-[0_12px_40px_rgba(23,63,58,0.35)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-4">
        {/* Left info & thumbnails */}
        <div className="flex items-center gap-3 overflow-x-auto py-1 sm:gap-4">
          <div className="shrink-0 border-r border-white/15 pr-3">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#DCE8DE]">
              Karşılaştırma
            </span>
            <span className="text-sm font-medium text-white/90">
              {compareList.length} / {compareList.length} Yurt
            </span>
          </div>

          <div className="flex items-center gap-2">
            {compareList.map((dorm) => (
              <div
                key={dorm.id}
                className="group relative flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur-sm"
              >
                <img
                  src={dorm.image}
                  alt={dorm.name}
                  className="h-7 w-7 rounded-lg object-cover"
                />
                <span className="max-w-[110px] truncate text-xs font-medium text-white sm:max-w-[140px]">
                  {dorm.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCompare(dorm.id)}
                  aria-label={`${dorm.name} karşılaştırmadan çıkar`}
                  className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-xs text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                >
                  ✕
                </button>
              </div>
            ))}

            {Array.from({ length: 3 - compareList.length }).map((_, idx) => (
              <div
                key={idx}
                className="hidden shrink-0 items-center justify-center rounded-xl border border-dashed border-white/20 px-3 py-1.5 text-xs text-white/50 md:flex"
              >
                + Yurt ekle
              </div>
            ))}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center justify-end gap-3 pt-2 sm:pt-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-white/70 transition-colors hover:text-white hover:underline"
          >
            Temizle
          </button>

          <Link
            href="/karsilastir"
            className="flex items-center gap-2 rounded-xl bg-[#E6A15B] px-4 py-2 text-xs font-semibold !text-[#173F3A] shadow-md transition-transform duration-200 hover:scale-[1.02] hover:bg-[#ebae73] sm:text-sm"
          >
            <span>Karşılaştır ({compareList.length})</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
