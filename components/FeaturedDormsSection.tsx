"use client";

import { useState } from "react";
import Link from "next/link";
import { Dorm } from "@/data/dorms";
import DormCard from "@/components/DormCard";

interface FeaturedDormsSectionProps {
  initialDorms: Dorm[];
}

export default function FeaturedDormsSection({ initialDorms }: FeaturedDormsSectionProps) {
  // Cities that have dorms
  const availableCities = ["İstanbul", "Ankara", "İzmir", "Eskişehir", "Bursa"];
  const [selectedCity, setSelectedCity] = useState("İstanbul");
  const [genderFilter, setGenderFilter] = useState<"Tümü" | "Kız" | "Erkek" | "Karma">("Tümü");

  // Filter ONLY dorms belonging to the selected city!
  const cityDorms = initialDorms.filter((dorm) => {
    if (dorm.city !== selectedCity) return false;
    if (genderFilter !== "Tümü" && dorm.genderPolicy !== genderFilter) return false;
    return true;
  });

  return (
    <section id="yurtlar" className="py-16 sm:py-24">
      <div className="site-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#173F3A] sm:text-3xl">
              Öne Çıkan Yurtlar
            </h2>
            <p className="mt-1 text-sm text-[#849087]">
              {selectedCity} kampüslerine yakın öğrenci konaklama seçenekleri.
            </p>
          </div>

          {/* City Selection Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5E7E0] bg-white p-1">
            {availableCities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCity === city
                    ? "bg-[#173F3A] !text-white shadow-xs"
                    : "text-[#52635B] hover:text-[#173F3A]"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Gender Filter Pill Bar */}
        <div className="mt-6 flex items-center gap-2">
          <span className="text-xs text-[#849087]">Filtre:</span>
          {(["Tümü", "Kız", "Erkek", "Karma"] as const).map((gender) => (
            <button
              key={gender}
              type="button"
              onClick={() => setGenderFilter(gender)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                genderFilter === gender
                  ? "bg-[#DCE8DE] font-semibold text-[#173F3A]"
                  : "bg-white border border-[#E5E7E0] text-[#52635B] hover:bg-[#FAF9F6]"
              }`}
            >
              {gender === "Tümü" ? "Tümü" : `${gender} Yurdu`}
            </button>
          ))}
        </div>

        {/* Dorms Grid (Strictly this city only!) */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cityDorms.map((dorm) => (
            <DormCard key={dorm.id} dorm={dorm} />
          ))}
        </div>

        {/* Bottom Link to View All in this City */}
        <div className="mt-10 flex items-center justify-between border-t border-[#E5E7E0] pt-6">
          <span className="text-xs text-[#849087]">
            {selectedCity} için {cityDorms.length} yurt listeleniyor.
          </span>
          <Link
            href={`/yurtlar?sehir=${encodeURIComponent(selectedCity)}`}
            className="flex items-center gap-1 text-xs font-semibold text-[#173F3A] hover:underline"
          >
            <span>{selectedCity}&apos;daki Tüm Yurtları Gör</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
