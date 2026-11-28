"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { usePlatform } from "@/context/PlatformContext";

interface NavbarProps {
  activePath?: string;
}

export default function Navbar({ activePath = "/" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const { favorites, compareList } = usePlatform();

  // Close categories dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Yurt Bul", href: "/yurtlar" },
    { label: "Rehber", href: "/rehber" },
  ];

  const categoryOptions = [
    { label: "Kız Öğrenci Yurtları", href: "/yurtlar?gender=K%C4%B1z" },
    { label: "Erkek Öğrenci Yurtları", href: "/yurtlar?gender=Erkek" },
    { label: "Karma Yurtlar", href: "/yurtlar?gender=Karma" },
    { label: "Tüm Şehirler", href: "/sehirler" },
    { label: "Üniversiteye Göre Yurtlar", href: "/universiteler" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7E0] bg-[#FAF9F6]/95 backdrop-blur-md transition-shadow duration-200">
      <div className="site-container flex h-18 items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 text-xl font-bold tracking-tight text-[#173F3A]"
          aria-label="yerin. Ana Sayfasına Git"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173F3A] text-lg font-bold !text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            y.
          </span>
          <span className="font-semibold tracking-tight text-[#173F3A]">yerin.</span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Ana Gezinti"
          className="hidden items-center gap-5 md:gap-6 lg:flex xl:gap-8 text-sm"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? activePath === "/"
                : activePath.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 font-medium transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-[#173F3A]"
                    : "text-[#52635B] hover:text-[#173F3A]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-[#173F3A]" />
                )}
              </Link>
            );
          })}

          {/* Categories Dropdown */}
          <div className="relative" ref={categoriesRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              aria-expanded={categoriesOpen}
              className="flex items-center gap-1.5 py-1 font-medium text-[#52635B] transition-colors hover:text-[#173F3A]"
            >
              <span>Kategoriler</span>
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  categoriesOpen ? "rotate-180 text-[#173F3A]" : "text-[#7B8B83]"
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {categoriesOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#E5E7E0] bg-white p-2 shadow-xl animate-[fade-up_180ms_ease-out_both]">
                {categoryOptions.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setCategoriesOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#26332F] transition-colors hover:bg-[#FAF9F6] hover:text-[#173F3A]"
                  >
                    <span>{cat.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Karşılaştır Button with Counter */}
          <Link
            href="/karsilastir"
            className={`relative flex items-center gap-1.5 py-1 font-medium transition-colors ${
              activePath === "/karsilastir"
                ? "font-semibold text-[#173F3A]"
                : "text-[#52635B] hover:text-[#173F3A]"
            }`}
          >
            <span>Karşılaştır</span>
            {compareList.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E6A15B] px-1.5 text-[11px] font-bold text-[#173F3A] shadow-xs">
                {compareList.length}
              </span>
            )}
          </Link>

          {/* Favorilerim Button with Counter */}
          <Link
            href="/favoriler"
            className={`relative flex items-center gap-1.5 py-1 font-medium transition-colors ${
              activePath === "/favoriler"
                ? "font-semibold text-[#173F3A]"
                : "text-[#52635B] hover:text-[#173F3A]"
            }`}
          >
            <span>Favorilerim</span>
            {favorites.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#173F3A] px-1.5 text-[11px] font-bold !text-white shadow-xs">
                {favorites.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Right: Actions & Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/isletme"
            className="hidden rounded-full border border-[#173F3A]/25 bg-transparent px-4 py-2 text-xs font-semibold text-[#173F3A] transition-all duration-200 hover:border-[#173F3A] hover:bg-[#173F3A] hover:!text-white sm:inline-flex"
          >
            İşletme misiniz?
          </Link>

          <Link
            href="/yurtlar"
            className="hidden rounded-full bg-[#173F3A] px-4.5 py-2 text-xs font-semibold !text-white shadow-sm transition-transform duration-200 hover:scale-[1.02] hover:bg-[#24564E] md:inline-flex"
          >
            Yurtları Keşfet
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Gezinti Menüsünü Aç / Kapat"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7E0] bg-white text-[#173F3A] transition-colors hover:bg-[#FAF9F6] lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E7E0] bg-[#FAF9F6] px-4 py-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="site-container flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? activePath === "/"
                  : activePath.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#DCE8DE] font-semibold text-[#173F3A]"
                      : "text-[#52635B] hover:bg-[#EAE8E2] hover:text-[#173F3A]"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="my-2 border-t border-[#E5E7E0]/70 pt-2">
              <p className="px-4 text-xs font-semibold uppercase tracking-wider text-[#849087]">
                Kategoriler
              </p>
              <div className="mt-1 flex flex-col gap-1">
                {categoryOptions.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs text-[#52635B] hover:bg-[#EAE8E2] hover:text-[#173F3A]"
                  >
                    <span>{cat.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="my-2 border-t border-[#E5E7E0]/70 pt-2">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/karsilastir"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7E0] bg-white px-3.5 py-2.5 text-xs font-medium text-[#173F3A]"
                >
                  <span>Karşılaştır</span>
                  <span className="rounded-full bg-[#E6A15B] px-2 py-0.5 text-[10px] font-bold text-[#173F3A]">
                    {compareList.length}
                  </span>
                </Link>

                <Link
                  href="/favoriler"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7E0] bg-white px-3.5 py-2.5 text-xs font-medium text-[#173F3A]"
                >
                  <span>Favoriler</span>
                  <span className="rounded-full bg-[#173F3A] px-2 py-0.5 text-[10px] font-bold !text-white">
                    {favorites.length}
                  </span>
                </Link>
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-2 pt-2">
              <Link
                href="/isletme"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center rounded-xl border border-[#173F3A] py-2.5 text-xs font-semibold text-[#173F3A]"
              >
                İşletme misiniz? Kayıt Olun
              </Link>
              <Link
                href="/yurtlar"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center rounded-xl bg-[#173F3A] py-2.5 text-xs font-semibold !text-white"
              >
                Yurtları Keşfet ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
