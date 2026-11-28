import type { Metadata } from "next";
import CompaniesClient from "./CompaniesClient";

export const metadata: Metadata = {
  title: "Öğrenci Konaklama Firmalarını Keşfet | yerin.",
  description:
    "Üniversitene yakın özel yurt işletmecilerini ve kurumsal öğrenci konaklama şirketlerini tek çatı altında incele; yurt ağlarını şeffafça karşılaştır.",
};

export default function CompaniesPage() {
  return <CompaniesClient />;
}
