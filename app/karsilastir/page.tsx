import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ComparisonClient from "./ComparisonClient";

export const metadata: Metadata = {
  title: "Öğrenci Yurtlarını Karşılaştır | yerin.",
  description:
    "Seçtiğiniz öğrenci yurtlarını oda tipleri, aylık fiyatlar, yemek durumu, olanaklar ve kurallara göre yan yana karşılaştırın.",
};

export default function ComparisonPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/karsilastir" />
      <main id="main-content" className="flex-1">
        <ComparisonClient />
      </main>
      <Footer />
    </div>
  );
}
