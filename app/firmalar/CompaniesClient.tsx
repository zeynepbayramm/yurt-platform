"use client";

import { useState, useMemo, useTransition, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompanyCard from "@/components/CompanyCard";
import CompanyModal from "@/components/CompanyModal";
import CompanyFilters, { FilterState } from "@/components/CompanyFilters";
import { MOCK_COMPANIES, Company } from "@/data/companies";

const INITIAL_FILTERS: FilterState = {
  searchQuery: "",
  selectedCity: "",
  selectedDistrict: "",
  onlyVerified: false,
  sortBy: "recommended",
};

export default function CompaniesClient() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isPending, startTransition] = useTransition();
  const closeModal = useCallback(() => setSelectedCompany(null), []);

  // Filter & Sort Logic with Turkish locale support
  const filteredCompanies = useMemo(() => {
    let result = [...MOCK_COMPANIES];

    // 1. Search Query filter (name, descriptions, tags, cities)
    const query = filters.searchQuery.trim().toLocaleLowerCase("tr-TR");
    if (query) {
      result = result.filter((comp) => {
        const inName = comp.name.toLocaleLowerCase("tr-TR").includes(query);
        const inShortDesc = comp.shortDescription
          .toLocaleLowerCase("tr-TR")
          .includes(query);
        const inFullDesc = comp.fullDescription
          .toLocaleLowerCase("tr-TR")
          .includes(query);
        const inTags = comp.featuredTags.some((tag) =>
          tag.toLocaleLowerCase("tr-TR").includes(query)
        );
        const inCities = comp.cities.some((city) =>
          city.toLocaleLowerCase("tr-TR").includes(query)
        );
        return inName || inShortDesc || inFullDesc || inTags || inCities;
      });
    }

    // 2. City filter
    if (filters.selectedCity) {
      result = result.filter((comp) =>
        comp.cities.includes(filters.selectedCity)
      );
    }

    // 3. District filter
    if (filters.selectedDistrict) {
      result = result.filter((comp) =>
        comp.districts.includes(filters.selectedDistrict)
      );
    }

    // 4. Verification filter
    if (filters.onlyVerified) {
      result = result.filter((comp) => comp.demoHasVerificationBadge);
    }

    // 5. Sorting
    result.sort((a, b) => {
      if (filters.sortBy === "name-asc") {
        return a.name.localeCompare(b.name, "tr");
      }
      if (filters.sortBy === "dorms-desc") {
        return b.dormCount - a.dormCount;
      }
      // 'recommended': Verified first, then highest dorm count
      if (a.demoHasVerificationBadge !== b.demoHasVerificationBadge) {
        return a.demoHasVerificationBadge ? -1 : 1;
      }
      return b.dormCount - a.dormCount;
    });

    return result;
  }, [filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    startTransition(() => {
      setFilters(newFilters);
    });
  };

  const handleResetFilters = () => {
    startTransition(() => {
      setFilters(INITIAL_FILTERS);
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      {/* Platform Navigation with active page set to /firmalar */}
      <Navbar activePath="/firmalar" />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[#E5E7E0] bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6] to-[#FAF9F6]/50 pb-12 pt-8 sm:pb-16 sm:pt-12">
          <div className="site-container">
            <div className="animate-[fade-up_700ms_cubic-bezier(0.22,1,0.36,1)_both]">
              <h1 className="max-w-3xl text-4xl font-medium tracking-[-0.03em] text-[#173F3A] sm:text-5xl lg:text-6xl">
                Bir firmanın yurtlarını tek yerde inceleyin
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#66736C] sm:text-lg">
                İşletmeleri şehirlerine ve yurt sayılarına göre bulun; profilini açıp tesislerini, sunduğu hizmetleri ve konumlarını birlikte görün. Buradaki firma ve tesis kayıtları örnektir, gerçek işletmelerle doğrulanmamıştır.
              </p>
            </div>

            {/* Filter Component */}
            <div className="mt-10">
              <CompanyFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                totalResults={filteredCompanies.length}
              />
            </div>
          </div>
        </section>

        {/* Results Grid & State Area */}
        <section className="site-container py-12">
          {isPending ? (
            /* Skeleton Loading State */
            <div aria-live="polite" aria-busy={isPending} className="grid gap-6 lg:grid-cols-2">
              {[1, 2, 3, 4, 5, 6].map((key) => (
                <div
                  key={key}
                  className="animate-pulse rounded-2xl border border-[#E5E7E0] bg-white p-5"
                >
                  <div className="aspect-[16/9] w-full rounded-xl bg-[#EAE8E2]" />
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#EAE8E2]" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-3/4 rounded bg-[#EAE8E2]" />
                      <div className="h-3 w-1/2 rounded bg-[#EAE8E2]" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 w-full rounded bg-[#EAE8E2]" />
                    <div className="h-3 w-4/5 rounded bg-[#EAE8E2]" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredCompanies.length > 0 ? (
            /* Companies Results Grid */
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredCompanies.map((company) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  onInspect={(comp) => setSelectedCompany(comp)}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-3xl border border-dashed border-[#D2D8D4] bg-white/70 p-10 text-center sm:p-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE8DE] text-[#173F3A]">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M19 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#173F3A]">
                Aramanızla eşleşen firma bulunamadı
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#66736C]">
                Arama kriterlerinizi genişleterek, şehir filtresini kaldırarak
                veya farklı bir anahtar kelime deneyerek aradığınız firmalara
                ulaşabilirsiniz.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-full bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white transition-colors hover:bg-[#24564E]"
                >
                  Tüm Filtreleri Temizle
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Detail Modal */}
      <CompanyModal
        company={selectedCompany}
        onClose={closeModal}
      />

      {/* Platform Footer */}
      <Footer />
    </div>
  );
}
