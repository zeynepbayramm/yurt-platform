"use client";

import { useState, useId } from "react";
import { useRouter } from "next/navigation";
import { MOCK_CITIES } from "@/data/cities";
import { MOCK_UNIVERSITIES } from "@/data/universities";

export default function HeroSearch() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedUni, setSelectedUni] = useState("");

  const cityId = useId();
  const districtId = useId();
  const genderId = useId();
  const uniId = useId();

  // Find popular districts for the selected city
  const cityData = MOCK_CITIES.find((c) => c.name === selectedCity);
  const districts = cityData ? cityData.popularDistricts : [];

  // Filter universities for the selected city if one is chosen
  const filteredUniversities = selectedCity
    ? MOCK_UNIVERSITIES.filter((u) => u.city === selectedCity)
    : MOCK_UNIVERSITIES;

  const handleCityChange = (cityName: string) => {
    setSelectedCity(cityName);
    setSelectedDistrict(""); // Reset district on city change
    if (cityName && selectedUni) {
      const uni = MOCK_UNIVERSITIES.find((u) => u.slug === selectedUni);
      if (uni && uni.city !== cityName) {
        setSelectedUni("");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCity) params.set("sehir", selectedCity);
    if (selectedDistrict) params.set("ilce", selectedDistrict);
    if (selectedGender) params.set("gender", selectedGender);
    if (selectedUni) params.set("uni", selectedUni);

    router.push(`/yurtlar?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-10 w-full rounded-2xl border border-[#E5E7E0] bg-white p-4 shadow-[0_12px_40px_rgba(23,63,58,0.06)] sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. Şehir Seçimi */}
        <div className="flex flex-col">
          <label
            htmlFor={cityId}
            className="text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
          >
            1. Şehir
          </label>
          <div className="relative mt-2">
            <select
              id={cityId}
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] py-3 pl-3.5 pr-10 text-sm font-medium text-[#26332F] transition-all focus:border-[#173F3A] focus:bg-white focus:outline-none"
            >
              <option value="">Tüm Şehirler</option>
              {MOCK_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#849087]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 2. İlçe Seçimi */}
        <div className="flex flex-col">
          <label
            htmlFor={districtId}
            className="text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
          >
            2. İlçe
          </label>
          <div className="relative mt-2">
            <select
              id={districtId}
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={!selectedCity || districts.length === 0}
              className="w-full appearance-none rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] py-3 pl-3.5 pr-10 text-sm font-medium text-[#26332F] transition-all disabled:cursor-not-allowed disabled:opacity-50 focus:border-[#173F3A] focus:bg-white focus:outline-none"
            >
              <option value="">
                {selectedCity ? "Tüm İlçeler" : "Önce şehir seçin"}
              </option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#849087]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 3. Konaklama Türü (Cinsiyet) */}
        <div className="flex flex-col">
          <label
            htmlFor={genderId}
            className="text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
          >
            3. Yurt Türü
          </label>
          <div className="relative mt-2">
            <select
              id={genderId}
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] py-3 pl-3.5 pr-10 text-sm font-medium text-[#26332F] transition-all focus:border-[#173F3A] focus:bg-white focus:outline-none"
            >
              <option value="">Tümü</option>
              <option value="Kız">Kız Öğrenci Yurdu</option>
              <option value="Erkek">Erkek Öğrenci Yurdu</option>
              <option value="Karma">Karma Öğrenci Yurdu</option>
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#849087]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 4. Üniversite Seçimi */}
        <div className="flex flex-col">
          <label
            htmlFor={uniId}
            className="text-xs font-semibold uppercase tracking-wider text-[#173F3A]"
          >
            4. Üniversite
          </label>
          <div className="relative mt-2">
            <select
              id={uniId}
              value={selectedUni}
              onChange={(e) => setSelectedUni(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] py-3 pl-3.5 pr-10 text-sm font-medium text-[#26332F] transition-all focus:border-[#173F3A] focus:bg-white focus:outline-none"
            >
              <option value="">Tüm Üniversiteler</option>
              {filteredUniversities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.name}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#849087]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7E0] pt-4 sm:flex-row">
        <span className="text-xs text-[#849087]">
          Oda tipleri, güncel fiyatlar ve kampüs mesafeleri
        </span>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F3A] px-7 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#24564E] sm:w-auto"
        >
          <span>Yurtları Keşfet</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
