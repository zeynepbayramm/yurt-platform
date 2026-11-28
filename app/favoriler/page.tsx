import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FavoritesClient from "./FavoritesClient";

export const metadata: Metadata = {
  title: "Favori Öğrenci Yurtlarım | yerin.",
  description:
    "Kaydettiğiniz ve ilgilendiğiniz özel öğrenci yurtlarını tek ekranda inceleyin ve karşılaştırın.",
};

export default function FavoritesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/favoriler" />
      <main id="main-content" className="flex-1">
        <FavoritesClient />
      </main>
      <Footer />
    </div>
  );
}
