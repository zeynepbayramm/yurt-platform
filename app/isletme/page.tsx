import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BusinessPortalClient from "./BusinessPortalClient";

export const metadata: Metadata = {
  title: "Yurt İşletmecisi Başvurusu & Tesis Listeleme | yerin.",
  description:
    "Özel öğrenci yurdunuzu yerin. platformunda listeleyin, 81 ilden üniversite kazanan öğrencilere ve ailelerine komisyonsuz doğrudan ulaşın.",
};

export default function BusinessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/isletme" />
      <main id="main-content" className="flex-1">
        <BusinessPortalClient />
      </main>
      <Footer />
    </div>
  );
}
