"use client";

import { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Dorm } from "@/data/dorms";
import { MOCK_CITIES } from "@/data/cities";
import { MOCK_UNIVERSITIES } from "@/data/universities";
import { MOCK_COMPANIES } from "@/data/companies";
import DormCard from "@/components/DormCard";
import { formatTRY } from "@/lib/formatters";

interface DormsSearchClientProps {
  initialDorms: Dorm[];
}

export default function DormsSearchClient({ initialDorms }: DormsSearchClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL query params
  const initialCity = searchParams.get("sehir") || "";
  const initialDistrict = searchParams.get("ilce") || "";
  const initialGender = searchParams.get("gender") || "";
  const initialUni = searchParams.get("uni") || "";
  const initialQuery = searchParams.get("q") || "";
  const compareSelectionMode = searchParams.get("from") === "compare";

  // Local filter states
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedDistrict, setSelectedDistrict] = useState(initialDistrict);
  const [selectedGender, setSelectedGender] = useState(initialGender);
  const [selectedUni, setSelectedUni] = useState(initialUni);
  const [selectedCapacity, setSelectedCapacity] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number>(40000);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "distance">("recommended");

  // Amenities filters
  const [filterFood, setFilterFood] = useState(false);
  const [filterWifi, setFilterWifi] = useState(false);
  const [filterGym, setFilterGym] = useState(false);
  const [filterPrivateBathroom, setFilterPrivateBathroom] = useState(false);
  const [filterSecurity, setFilterSecurity] = useState(false);
  const [filterShuttle, setFilterShuttle] = useState(false);

  // Mobile filter drawer state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Dynamic districts based on selected city
  const cityData = MOCK_CITIES.find((c) => c.name === selectedCity);
  const availableDistricts = useMemo(() => {
    if (cityData) return cityData.popularDistricts;
    if (!selectedCity) {
      return Array.from(new Set(initialDorms.map((d) => d.district))).sort();
    }
    return Array.from(
      new Set(initialDorms.filter((d) => d.city === selectedCity).map((d) => d.district))
    ).sort();
  }, [cityData, selectedCity, initialDorms]);

  // Filtered dorms calculation
  const filteredDorms = useMemo(() => {
    return initialDorms
      .filter((dorm) => {
        // City match
        if (selectedCity && dorm.city !== selectedCity) return false;

        // District match
        if (selectedDistrict && dorm.district !== selectedDistrict) return false;

        // Gender match
        if (selectedGender && dorm.genderPolicy !== selectedGender) return false;

        // University match
        if (selectedUni) {
          const hasUni = dorm.nearbyUniversities.some((u) => u.slug === selectedUni);
          if (!hasUni) return false;
        }

        // Price range match
        if (dorm.monthlyPrice < minPrice || dorm.monthlyPrice > maxPrice) return false;

        // Capacity match (checks if dorm offers a room with that capacity)
        if (selectedCapacity !== "") {
          const hasCapacity = dorm.rooms.some((r) => r.capacity === selectedCapacity);
          if (!hasCapacity) return false;
        }

        // Amenities match
        if (filterFood && !dorm.amenities.food) return false;
        if (filterWifi && !dorm.amenities.wifi) return false;
        if (filterGym && !dorm.amenities.gym) return false;
        if (filterPrivateBathroom && !dorm.amenities.privateBathroom) return false;
        if (filterSecurity && !dorm.amenities.security247) return false;
        if (filterShuttle && !dorm.amenities.shuttle) return false;

        // Text query match (name, district, summary, tags, features)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = dorm.name.toLowerCase().includes(q);
          const company = MOCK_COMPANIES.find((item) => item.slug === dorm.companySlug);
          const matchCompany = company?.name.toLocaleLowerCase("tr-TR").includes(q) ?? false;
          const matchDistrict = dorm.district.toLowerCase().includes(q);
          const matchCity = dorm.city.toLowerCase().includes(q);
          const matchTags = dorm.tags.some((t) => t.toLowerCase().includes(q));
          const matchUnis = dorm.nearbyUniversities.some((u) => u.name.toLowerCase().includes(q));
          if (!matchName && !matchCompany && !matchDistrict && !matchCity && !matchTags && !matchUnis) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") {
          return a.monthlyPrice - b.monthlyPrice;
        }
        if (sortBy === "price-desc") {
          return b.monthlyPrice - a.monthlyPrice;
        }
        if (sortBy === "distance") {
          const distA = a.nearbyUniversities[0]?.distanceKm || 99;
          const distB = b.nearbyUniversities[0]?.distanceKm || 99;
          return distA - distB;
        }
        // Recommended default order
        return 0;
      });
  }, [
    initialDorms,
    selectedCity,
    selectedDistrict,
    selectedGender,
    selectedUni,
    minPrice,
    maxPrice,
    selectedCapacity,
    filterFood,
    filterWifi,
    filterGym,
    filterPrivateBathroom,
    filterSecurity,
    filterShuttle,
    searchQuery,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setSelectedCity("");
    setSelectedDistrict("");
    setSelectedGender("");
    setSelectedUni("");
    setSearchQuery("");
    setSelectedCapacity("");
    setMinPrice(0);
    setMaxPrice(40000);
    setFilterFood(false);
    setFilterWifi(false);
    setFilterGym(false);
    setFilterPrivateBathroom(false);
    setFilterSecurity(false);
    setFilterShuttle(false);
    router.push("/yurtlar");
  };

  const hasActiveFilters = Boolean(
    selectedCity ||
      selectedDistrict ||
      selectedGender ||
      selectedUni ||
      searchQuery ||
      selectedCapacity !== "" ||
      minPrice > 0 ||
      maxPrice < 40000 ||
      filterFood ||
      filterWifi ||
      filterGym ||
      filterPrivateBathroom ||
      filterSecurity ||
      filterShuttle
  );

  return (
    <div className="site-container py-8 lg:py-12">
      {/* Top Search Bar & Sort Row */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#E5E7E0] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#849087]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Yurt veya firma adı, şehir, ilçe, üniversite ya da özellik ara..."
            className="w-full rounded-2xl border border-[#DCE8DE] bg-[#FAF9F6] py-3 pl-12 pr-4 text-sm font-medium text-[#26332F] placeholder:text-[#849087] focus:border-[#173F3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173F3A]/20"
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          {/* Mobile Filter Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="flex items-center gap-2 rounded-2xl border border-[#173F3A] bg-white px-4 py-3 text-xs font-semibold text-[#173F3A] transition-colors hover:bg-[#FAF9F6] lg:hidden"
          >
            <span>Filtreler</span>
            {hasActiveFilters && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#173F3A] text-[10px] text-white">
                !
              </span>
            )}
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-[#849087]">
              Sırala:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "recommended" | "price-asc" | "price-desc" | "distance"
                )
              }
              className="rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3 py-2.5 text-xs font-semibold text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
            >
              <option value="recommended">Önerilen Sıralama</option>
              <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
              <option value="distance">Kampüse En Yakın</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Badges */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#849087]">Aktif Filtreler:</span>
          {selectedCity && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Şehir: {selectedCity}
              <button
                type="button"
                onClick={() => {
                  setSelectedCity("");
                  setSelectedDistrict("");
                }}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {selectedDistrict && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              İlçe: {selectedDistrict}
              <button
                type="button"
                onClick={() => setSelectedDistrict("")}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {selectedGender && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Tür: {selectedGender}
              <button
                type="button"
                onClick={() => setSelectedGender("")}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {selectedUni && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Üniversite
              <button
                type="button"
                onClick={() => setSelectedUni("")}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {filterFood && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Yemekli
              <button
                type="button"
                onClick={() => setFilterFood(false)}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {filterWifi && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Wi-Fi
              <button
                type="button"
                onClick={() => setFilterWifi(false)}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}
          {filterPrivateBathroom && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
              Özel Banyo
              <button
                type="button"
                onClick={() => setFilterPrivateBathroom(false)}
                className="ml-1 hover:text-black"
              >
                ✕
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-semibold text-rose-600 hover:underline"
          >
            Tümünü Temizle
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar Filters + Dorms Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden flex-col gap-6 rounded-3xl border border-[#E5E7E0] bg-white p-6 shadow-xs lg:flex">
          <div className="flex items-center justify-between border-b border-[#E5E7E0] pb-4">
            <h3 className="text-base font-semibold text-[#173F3A]">Filtreler</h3>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#849087] hover:text-[#173F3A]"
              >
                Sıfırla
              </button>
            )}
          </div>

          {/* 1. Şehir */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Şehir
            </label>
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setSelectedDistrict("");
              }}
              className="mt-2 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:outline-none"
            >
              <option value="">Tüm Şehirler</option>
              {MOCK_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.dormCount}+ Yurt)
                </option>
              ))}
            </select>
          </div>

          {/* 2. İlçe */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              İlçe
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={!selectedCity}
              className="mt-2 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3 py-2.5 text-xs font-medium text-[#26332F] disabled:opacity-50 focus:border-[#173F3A] focus:outline-none"
            >
              <option value="">{selectedCity ? "Tüm İlçeler" : "Önce şehir seçin"}</option>
              {availableDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Konaklama Türü (Cinsiyet) */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Konaklama Türü
            </label>
            <div className="mt-2 flex flex-col gap-2">
              {[
                { label: "Tümü", val: "" },
                { label: "Kız Öğrenci Yurdu", val: "Kız" },
                { label: "Erkek Öğrenci Yurdu", val: "Erkek" },
                { label: "Karma Yurt", val: "Karma" },
              ].map((opt) => (
                <label key={opt.val} className="flex items-center gap-2 text-xs text-[#52635B] cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    checked={selectedGender === opt.val}
                    onChange={() => setSelectedGender(opt.val)}
                    className="accent-[#173F3A]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 4. Üniversite */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Yakın Üniversite
            </label>
            <select
              value={selectedUni}
              onChange={(e) => setSelectedUni(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:outline-none"
            >
              <option value="">Fark Etmez (Tümü)</option>
              {MOCK_UNIVERSITIES.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.name} ({u.city})
                </option>
              ))}
            </select>
          </div>

          {/* 5. Fiyat Aralığı */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-[#173F3A]">
                Maksimum Fiyat
              </span>
              <span className="font-semibold text-[#173F3A]">{formatTRY(maxPrice)} / ay</span>
            </div>
            <input
              type="range"
              min={10000}
              max={40000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full accent-[#173F3A]"
            />
            <div className="flex justify-between text-[10px] text-[#849087]">
              <span>10.000 TL</span>
              <span>40.000 TL+</span>
            </div>
          </div>

          {/* 6. Oda Kapasitesi */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Oda Kapasitesi
            </label>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[
                { label: "Tümü", val: "" },
                { label: "1 Kişilik", val: 1 },
                { label: "2 Kişilik", val: 2 },
                { label: "3 Kişilik", val: 3 },
              ].map((cap) => (
                <button
                  key={cap.label}
                  type="button"
                  onClick={() => setSelectedCapacity(cap.val as number | "")}
                  className={`rounded-xl py-2 text-[11px] font-semibold transition-colors ${
                    selectedCapacity === cap.val
                      ? "bg-[#173F3A] text-white"
                      : "border border-[#E5E7E0] bg-[#FAF9F6] text-[#52635B] hover:text-[#173F3A]"
                  }`}
                >
                  {cap.label}
                </button>
              ))}
            </div>
          </div>

          {/* 7. Olanaklar & Hizmetler */}
          <div className="border-t border-[#E5E7E0] pt-4">
            <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Önemli Olanaklar
            </label>
            <div className="mt-3 flex flex-col gap-2.5 text-xs text-[#52635B]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterFood}
                  onChange={(e) => setFilterFood(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>Yemek Dahil</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterWifi}
                  onChange={(e) => setFilterWifi(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>Fiber İnternet (Wi-Fi)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterPrivateBathroom}
                  onChange={(e) => setFilterPrivateBathroom(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>Özel Banyo / WC</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterSecurity}
                  onChange={(e) => setFilterSecurity(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>24/7 Güvenlik & Turnike</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterGym}
                  onChange={(e) => setFilterGym(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>Fitness & Spor Salonu</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterShuttle}
                  onChange={(e) => setFilterShuttle(e.target.checked)}
                  className="rounded accent-[#173F3A]"
                />
                <span>Kampüs Ring Servisi</span>
              </label>
            </div>
          </div>
        </aside>

        {/* RESULTS AREA */}
        <section className="lg:col-span-3">
          <div className="mb-6 flex items-baseline justify-between">
            <p className="text-sm font-medium text-[#52635B]">
              <strong className="text-lg font-bold text-[#173F3A]">
                {filteredDorms.length}
              </strong>{" "}
              yurt listeleniyor
            </p>
          </div>

          {filteredDorms.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredDorms.map((dorm) => (
                <DormCard
                  key={dorm.id}
                  dorm={dorm}
                  compareSelectionMode={compareSelectionMode}
                  onCompareAdded={compareSelectionMode ? () => router.push("/karsilastir") : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D7DDD7] bg-white p-12 text-center">
              <svg aria-hidden="true" className="mx-auto h-10 w-10 text-[#849087]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                <path d="m16 16 4.5 4.5" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <h3 className="mt-4 text-lg font-bold text-[#173F3A]">
                Eşleşen Yurt Bulunamadı
              </h3>
              <p className="mt-2 max-w-md text-xs leading-5 text-[#849087]">
                Seçtiğiniz filtre kriterlerine uygun yurt bulunamadı. Fiyat aralığını
                genişletebilir veya şehir/ilçe filtrelerini temizleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-6 rounded-2xl bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white shadow-sm hover:bg-[#24564E]"
              >
                Filtreleri Temizle
              </button>
            </div>
          )}
        </section>
      </div>

      {/* MOBILE FILTER MODAL / DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="ml-auto flex h-full w-full max-w-sm flex-col bg-white p-6 shadow-2xl animate-[fade-up_200ms_ease-out_both] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5E7E0] pb-4">
              <h3 className="text-base font-bold text-[#173F3A]">Filtreler</h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF9F6] text-xs font-bold text-[#173F3A]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-5">
              {/* Şehir */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                  Şehir
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSelectedDistrict("");
                  }}
                  className="mt-2 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3 py-2.5 text-xs text-[#26332F]"
                >
                  <option value="">Tüm Şehirler</option>
                  {MOCK_CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Konaklama Türü */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                  Yurt Türü
                </label>
                <div className="mt-2 flex flex-col gap-2 text-xs text-[#52635B]">
                  {[
                    { label: "Tümü", val: "" },
                    { label: "Kız Öğrenci Yurdu", val: "Kız" },
                    { label: "Erkek Öğrenci Yurdu", val: "Erkek" },
                    { label: "Karma Yurt", val: "Karma" },
                  ].map((opt) => (
                    <label key={opt.val} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="mobile-gender"
                        checked={selectedGender === opt.val}
                        onChange={() => setSelectedGender(opt.val)}
                        className="accent-[#173F3A]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Fiyat Slider */}
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-[#173F3A]">Maks. Fiyat</span>
                  <span className="font-semibold">{formatTRY(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={40000}
                  step={1000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="mt-2 w-full accent-[#173F3A]"
                />
              </div>

              {/* Olanaklar */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                  Olanaklar
                </label>
                <div className="mt-2 flex flex-col gap-2 text-xs text-[#52635B]">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filterFood}
                      onChange={(e) => setFilterFood(e.target.checked)}
                      className="accent-[#173F3A]"
                    />
                    <span>Yemek Dahil</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filterWifi}
                      onChange={(e) => setFilterWifi(e.target.checked)}
                      className="accent-[#173F3A]"
                    />
                    <span>Fiber Wi-Fi</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filterPrivateBathroom}
                      onChange={(e) => setFilterPrivateBathroom(e.target.checked)}
                      className="accent-[#173F3A]"
                    />
                    <span>Özel Banyo</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-col gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full rounded-2xl bg-[#173F3A] py-3 text-center text-xs font-bold text-white shadow-md"
                >
                  Sonuçları Göster ({filteredDorms.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetAllFilters();
                    setMobileFilterOpen(false);
                  }}
                  className="w-full rounded-2xl border border-[#E5E7E0] py-2.5 text-center text-xs font-semibold text-[#849087]"
                >
                  Filtreleri Temizle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
