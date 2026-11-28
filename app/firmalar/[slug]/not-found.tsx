import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CompanyNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/firmalar" />

      <main id="main-content" className="flex flex-1 items-center justify-center px-6 py-24 text-center">
        <div className="mx-auto max-w-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE8DE] text-2xl text-[#173F3A]">
            🏛️
          </div>

          <span className="mt-6 inline-block rounded-full bg-[#DCE8DE] px-3.5 py-1 text-xs font-semibold text-[#173F3A]">
            404 · HATA
          </span>

          <h1 className="mt-4 text-3xl font-medium tracking-tight text-[#173F3A]">
            Aradığınız Firma Bulunamadı
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#66736C]">
            İncelemek istediğiniz öğrenci konaklama işletmesi kaldırılmış, adı
            değiştirilmiş veya bağlantı hatalı olabilir.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/firmalar"
              className="rounded-full bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white transition-all hover:bg-[#24564E]"
            >
              Firma Listesine Dön ↗
            </Link>

            <Link
              href="/"
              className="rounded-full border border-[#E5E7E0] bg-white px-6 py-2.5 text-xs font-semibold text-[#173F3A] transition-all hover:bg-[#FAF9F6]"
            >
              Ana Sayfa
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
