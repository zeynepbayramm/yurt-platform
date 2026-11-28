"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Company } from "@/data/companies";

interface CompanyModalProps {
  company: Company | null;
  onClose: () => void;
}

export default function CompanyModal({ company, onClose }: CompanyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!company) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const siblings = Array.from(dialogRef.current?.parentElement?.children ?? [])
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== dialogRef.current)
      .map((element) => ({ element, wasInert: element.inert }));
    siblings.forEach(({ element }) => { element.inert = true; });
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => element.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      siblings.forEach(({ element, wasInert }) => { element.inert = wasInert; });
      previouslyFocused?.focus();
    };
  }, [company, onClose]);

  if (!company) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-company-title"
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Önizlemeyi kapat"
        onClick={onClose}
        className="fixed inset-0 cursor-default border-0 bg-[#173F3A]/60 p-0 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white shadow-2xl">
        {/* Header Cover */}
        <div className="relative h-44 w-full bg-[#DCE8DE] sm:h-52">
          <img
            src={company.image}
            alt={company.name}
            width={1200}
            height={675}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Close Button */}
          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Pencereyi kapat"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/60"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Verification Badge */}
          <div className="absolute left-6 top-4 rounded-full bg-[#173F3A]/90 px-3 py-1 text-xs font-medium text-white">
            Örnek profil · doğrulanmadı
          </div>

          {/* Title on cover */}
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <h2
              id="modal-company-title"
              className="text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl"
            >
              {company.name}
            </h2>
            <p className="mt-1 text-xs text-white/80">
              Örnek işletme profili · kuruluş yılı doğrulanmadı
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-h-[60vh] overscroll-contain overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#FAF9F6] p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#849087]">İşletilen Yurt</p>
              <p className="mt-1 text-base font-semibold text-[#173F3A]">
                {company.dormCount} Tesis
              </p>
            </div>
            <div>
              <p className="text-xs text-[#849087]">Toplam Yatak</p>
              <p className="mt-1 text-base font-semibold text-[#173F3A]">
                {company.totalBedCapacity.toLocaleString("tr-TR")} Kapasite
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-[#849087]">Faaliyet Şehirleri</p>
              <p className="mt-1 text-base font-semibold text-[#173F3A]">
                {company.cities.join(", ")}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#849087]">
              Firma Hakkında
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#52635B]">
              Örnek kayıt: {company.cities.join(", ")} şehirlerinde {company.dormCount} tesis ve {company.totalBedCapacity.toLocaleString("tr-TR")} yatak bilgisi listeleniyor. Değerler doğrulanmış işletme verisi değildir.
            </p>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#849087]">
              Hizmet Verilen İlçeler
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {company.districts.map((district) => (
                <span
                  key={district}
                  className="rounded-lg bg-[#DCE8DE]/70 px-3 py-1 text-xs font-medium text-[#173F3A]"
                >
                  {district}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#849087]">
              Öne Çıkan Özellikler & Standartlar
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {company.featuredTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7E0] bg-white px-3 py-1 text-xs text-[#26332F]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#173F3A]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Note about prototype */}
          <div className="mt-6 rounded-xl border border-[#E5E7E0] bg-[#FAF9F6] p-3 text-xs text-[#849087]">
            ℹ️ Bu bilgiler konsept prototip amacıyla listelenmektedir. Yurt fiyatları ve oda uygunlukları tesis bazlı değişiklik göstermektedir.
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between border-t border-[#E5E7E0] bg-[#FAF9F6] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E5E7E0] bg-white px-4 py-2 text-xs font-medium text-[#52635B] transition-colors hover:bg-[#FAF9F6] hover:text-[#173F3A]"
          >
            Kapat
          </button>

          <Link
            href={`/firmalar/${company.slug}`}
            className="rounded-xl bg-[#173F3A] px-5 py-2 text-xs font-medium !text-white transition-colors hover:bg-[#24564E]"
          >
            Firma Profilini & Yurtlarını İncele ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
