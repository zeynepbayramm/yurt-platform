"use client";

import { useId } from "react";
import { CITIES_AND_DISTRICTS } from "@/data/companies";

export interface FilterState {
  searchQuery: string;
  selectedCity: string;
  selectedDistrict: string;
  onlyVerified: boolean;
  sortBy: "recommended" | "name-asc" | "dorms-desc";
}

interface CompanyFiltersProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  totalResults: number;
}

export default function CompanyFilters({
  filters,
  onFilterChange,
  onReset,
  totalResults,
}: CompanyFiltersProps) {
  const searchInputId = useId();
  const citySelectId = useId();
  const districtSelectId = useId();
  const verifiedCheckboxId = useId();
  const sortSelectId = useId();

  const availableDistricts = filters.selectedCity
    ? CITIES_AND_DISTRICTS[filters.selectedCity] || []
    : [];

  const handleSearchChange = (value: string) => {
    onFilterChange({ ...filters, searchQuery: value });
  };

  const handleCityChange = (city: string) => {
    onFilterChange({
      ...filters,
      selectedCity: city,
      selectedDistrict: "", // reset district when city changes
    });
  };

  const handleDistrictChange = (district: string) => {
    onFilterChange({ ...filters, selectedDistrict: district });
  };

  const handleVerifiedToggle = (checked: boolean) => {
    onFilterChange({ ...filters, onlyVerified: checked });
  };

  const handleSortChange = (sort: FilterState["sortBy"]) => {
    onFilterChange({ ...filters, sortBy: sort });
  };

  // Determine active filter badges
  const hasActiveFilters =
    Boolean(filters.searchQuery.trim()) ||
    Boolean(filters.selectedCity) ||
    Boolean(filters.selectedDistrict) ||
    filters.onlyVerified;

  return (
    <section aria-labelledby="filter-heading" className="w-full">
      <h2 id="filter-heading" className="sr-only">
        Firma Arama ve Filtreleme Seçenekleri
      </h2>

      {/* Main Filter Container */}
      <div className="rounded-3xl border border-[#E5E7E0] bg-white p-5 shadow-[0_8px_30px_rgba(23,63,58,0.04)] sm:p-7">
        {/* Row 1: Search & City & District in unified grid */}
        <div className="grid gap-4 md:grid-cols-12">
          {/* Search Query */}
          <div className="md:col-span-5">
            <label
              htmlFor={searchInputId}
              className="block text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
            >
              Firma Adı veya Kelime
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#849087]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                id={searchInputId}
                type="text"
                autoComplete="off"
                value={filters.searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Örn: Akademi, Kampüs, Rezidans..."
                className="w-full rounded-xl border border-[#E5E7E0] bg-[#FAF9F6] py-2.5 pl-10 pr-4 text-sm text-[#26332F] outline-none transition-colors placeholder:text-[#849087] focus:border-[#173F3A] focus:bg-white focus:ring-2 focus:ring-[#173F3A]/10"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Arama metnini temizle"
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#849087] hover:text-[#173F3A]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* City Selection */}
          <div className="md:col-span-4">
            <label
              htmlFor={citySelectId}
              className="block text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
            >
              Hizmet Verilen Şehir
            </label>
            <div className="relative mt-2">
              <select
                id={citySelectId}
                value={filters.selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#E5E7E0] bg-[#FAF9F6] py-2.5 pl-3.5 pr-9 text-sm text-[#26332F] outline-none transition-colors focus:border-[#173F3A] focus:bg-white focus:ring-2 focus:ring-[#173F3A]/10"
              >
                <option value="">Tüm Şehirler</option>
                {Object.keys(CITIES_AND_DISTRICTS).map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[#849087]">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </div>
          </div>

          {/* District Selection */}
          <div className="md:col-span-3">
            <label
              htmlFor={districtSelectId}
              className="block text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
            >
              İlçe
            </label>
            <div className="relative mt-2">
              <select
                id={districtSelectId}
                value={filters.selectedDistrict}
                disabled={!filters.selectedCity}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className={`w-full appearance-none rounded-xl border border-[#E5E7E0] py-2.5 pl-3.5 pr-9 text-sm outline-none transition-colors focus:border-[#173F3A] focus:bg-white focus:ring-2 focus:ring-[#173F3A]/10 ${
                  filters.selectedCity
                    ? "bg-[#FAF9F6] text-[#26332F]"
                    : "cursor-not-allowed bg-[#F3F2EE] text-[#A5AEA7]"
                }`}
              >
                <option value="">
                  {filters.selectedCity ? "Tüm İlçeler" : "Önce şehir seçin"}
                </option>
                {availableDistricts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-[#849087]">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Secondary Filters & Sort Controls */}
        <div className="mt-5 flex flex-col gap-4 border-t border-[#E5E7E0] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {/* Verified toggle checkbox */}
            <label
              htmlFor={verifiedCheckboxId}
              className="inline-flex cursor-pointer select-none items-center gap-2 rounded-xl border border-[#E5E7E0] bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-[#26332F] transition-colors hover:bg-white"
            >
              <input
                id={verifiedCheckboxId}
                type="checkbox"
                checked={filters.onlyVerified}
                onChange={(e) => handleVerifiedToggle(e.target.checked)}
                className="h-4 w-4 rounded border-[#E5E7E0] text-[#173F3A] accent-[#173F3A] focus:ring-[#173F3A]"
              />
              <span className="flex items-center gap-1.5">
                <span>Örnek onay rozeti olan profiller</span>
                <span className="text-[#E6A15B]">★</span>
              </span>
            </label>
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2.5">
            <label
              htmlFor={sortSelectId}
              className="text-xs font-medium text-[#66736C]"
            >
              Sırala:
            </label>
            <select
              id={sortSelectId}
              value={filters.sortBy}
              onChange={(e) =>
                handleSortChange(e.target.value as FilterState["sortBy"])
              }
              className="rounded-lg border border-[#E5E7E0] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#26332F] outline-none focus:border-[#173F3A]"
            >
              <option value="recommended">Örnek sıralama</option>
              <option value="name-asc">Firma Adı (A–Z)</option>
              <option value="dorms-desc">Yurt Sayısı (Azalan)</option>
            </select>
          </div>
        </div>

        {/* Row 3: Active Filters Summary & Reset Button */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E5E7E0] pt-4">
            <span className="text-xs font-semibold text-[#173F3A]">
              Aktif Filtreler:
            </span>

            {filters.searchQuery.trim() && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs text-[#173F3A]">
                <span>Arama: &ldquo;{filters.searchQuery}&rdquo;</span>
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="ml-1 text-[#173F3A]/70 hover:text-[#173F3A]"
                >
                  ✕
                </button>
              </span>
            )}

            {filters.selectedCity && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs text-[#173F3A]">
                <span>Şehir: {filters.selectedCity}</span>
                <button
                  type="button"
                  onClick={() => handleCityChange("")}
                  aria-label={`${filters.selectedCity} şehir filtresini kaldır`}
                  className="ml-1 text-[#173F3A]/70 hover:text-[#173F3A]"
                >
                  ✕
                </button>
              </span>
            )}

            {filters.selectedDistrict && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs text-[#173F3A]">
                <span>İlçe: {filters.selectedDistrict}</span>
                <button
                  type="button"
                  onClick={() => handleDistrictChange("")}
                  aria-label={`${filters.selectedDistrict} ilçe filtresini kaldır`}
                  className="ml-1 text-[#173F3A]/70 hover:text-[#173F3A]"
                >
                  ✕
                </button>
              </span>
            )}

            {filters.onlyVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE8DE] px-3 py-1 text-xs text-[#173F3A]">
                <span>Örnek onay rozeti</span>
                <button
                  type="button"
                  onClick={() => handleVerifiedToggle(false)}
                  aria-label="Örnek onay rozeti filtresini kaldır"
                  className="ml-1 text-[#173F3A]/70 hover:text-[#173F3A]"
                >
                  ✕
                </button>
              </span>
            )}

            <button
              type="button"
              onClick={onReset}
              className="ml-auto text-xs font-semibold text-[#849087] underline transition-colors hover:text-[#173F3A]"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>

      {/* Results Header Count */}
      <div className="mt-6 flex items-center justify-between px-1">
        <p aria-live="polite" className="text-sm font-medium text-[#66736C]">
          Kriterlere uygun{" "}
          <span className="font-semibold text-[#173F3A]">{totalResults}</span> firma
          listeleniyor
        </p>
      </div>
    </section>
  );
}
