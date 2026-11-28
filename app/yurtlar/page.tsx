import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DormsSearchClient from "./DormsSearchClient";
import { MOCK_DORMS } from "@/data/dorms";

export const metadata: Metadata = {
  title: "Öğrenci Yurtları Arama & Filtreleme | yerin.",
  description:
    "Türkiye genelindeki kız, erkek ve karma özel öğrenci yurtlarını oda tipleri, yemek durumu, fiyat aralığı ve kampüse yakınlığa göre filtreleyin.",
};

export default function DormsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/yurtlar" />

      <main id="main-content" className="flex-1">
        {/* Header Banner */}
        <section className="border-b border-[#E5E7E0] bg-white py-10 lg:py-14">
          <div className="site-container">
            <div className="flex flex-col gap-2">
              <nav aria-label="Sayfa yolu" className="text-xs text-[#849087]">
                <Link href="/" className="hover:text-[#173F3A]">Ana Sayfa</Link>
                <span className="mx-2">/</span>
                <span className="text-[#173F3A] font-medium">Yurtlar</span>
              </nav>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#173F3A] sm:text-4xl lg:text-5xl">
                Öğrenci Yurtlarını Keşfet
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52635B]">
                Şehir, ilçe, oda kapasitesi, yemek durumu ve bütçenize göre özel öğrenci yurtlarını
                filtreleyin ve tek ekranda karşılaştırın.
              </p>
            </div>
          </div>
        </section>

        {/* Dynamic Filters & Search Results */}
        <Suspense
          fallback={
            <div className="site-container py-16 text-center text-sm text-[#849087]">
              Yurt listesi yükleniyor...
            </div>
          }
        >
          <DormsSearchClient initialDorms={MOCK_DORMS} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
