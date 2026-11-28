"use client";

import { useState } from "react";
import Link from "next/link";
import { Company } from "@/data/companies";

interface CompanyCardProps {
  company: Company;
  onInspect?: (company: Company) => void;
}

export default function CompanyCard({ company, onInspect }: CompanyCardProps) {
  const [imageError, setImageError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // Get initials for fallback
  const initials = company.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="group grid h-full gap-5 border-b border-[#D7DDD7] py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-7">
      {/* Top Banner / Representative Photo */}
      <Link href={`/firmalar/${company.slug}`} className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EAE8E2] sm:aspect-square">
        {!imageError ? (
          <img
            src={company.image}
            alt={`${company.name} temsilî fotoğrafı`}
            loading="lazy"
            width={640}
            height={480}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#DCE8DE] text-[#173F3A]">
            <span className="text-3xl font-serif font-bold opacity-40">
              {initials}
            </span>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-[#FAF9F6]/95 px-3 py-1 text-xs font-medium text-[#52635B]">
          Temsili fotoğraf
        </span>

        {/* Dorm Count Pill */}
        <div className="absolute bottom-3 left-3 bg-[#FAF9F6]/95 px-3 py-1 text-xs font-medium text-[#173F3A]">
          {company.dormCount} örnek tesis
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex min-w-0 flex-col py-1">
        <div className="flex items-start gap-3">
          {/* Company Logo or Initials */}
          <Link
            href={`/firmalar/${company.slug}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E7E0] bg-[#FAF9F6] transition-transform duration-200 group-hover:scale-105"
          >
            {company.logo && !logoError ? (
              <img
                src={company.logo}
                alt=""
                loading="lazy"
                width={48}
                height={48}
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-[#173F3A]">
                {initials}
              </span>
            )}
          </Link>

          <div className="min-w-0 flex-1">
            <Link
              href={`/firmalar/${company.slug}`}
            className="block break-words text-xl font-medium leading-snug tracking-tight text-[#173F3A] transition-colors hover:text-[#24564E]"
            >
              {company.name}
            </Link>
            <p className="mt-1 text-sm leading-5 text-[#66736C]">
              Örnek işletme · {company.totalBedCapacity.toLocaleString("tr-TR")} yatak kapasitesi
            </p>
          </div>
        </div>

        <div className="mt-4 text-sm leading-6 text-[#52635B]">
          <span className="font-medium text-[#26332F]">Şehirler: </span>
          <span>{company.cities.join(", ")}</span>
        </div>

        <p className="mt-2 text-sm leading-6 text-[#66736C]">
          {company.featuredTags.slice(0, 2).join(" · ")}
        </p>

        {/* Card Actions Footer */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#D7DDD7] pt-4">
          <Link
            href={`/firmalar/${company.slug}`}
            className="text-xs font-semibold text-[#173F3A] transition-colors hover:text-[#24564E] hover:underline"
          >
            Firma örneğini aç ↗
          </Link>

          <div className="flex items-center gap-2">
            {onInspect && (
              <button
                type="button"
                onClick={() => onInspect(company)}
                title="Hızlı Önizleme"
                aria-label={`${company.name} hızlı önizlemesi`}
              className="border-b border-[#D7DDD7] px-2 py-2 text-xs text-[#66736C] transition-colors hover:text-[#173F3A]"
              >
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            )}

            <Link
              href={`/firmalar/${company.slug}#yurtlar`}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#173F3A] underline underline-offset-4 transition-colors hover:text-[#24564E]"
            >
              <span>Yurtlarını gör</span>
              <span aria-hidden="true" className="text-xs">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
