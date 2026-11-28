import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PlatformProvider } from "@/context/PlatformContext";
import ComparisonBar from "@/components/ComparisonBar";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "yerin. | Türkiye Geneli Öğrenci Yurdu Keşif & Karşılaştırma",
  description:
    "81 ilde kız, erkek ve karma özel öğrenci yurtlarını oda tipleri, fiyatlar ve olanaklara göre incele, karşılaştır ve bilinçli karar ver.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#26332F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#173F3A] focus:px-4 focus:py-3 focus:text-white"
        >
          Ana içeriğe geç
        </a>
        <PlatformProvider>
          {children}
          <ComparisonBar />
        </PlatformProvider>
      </body>
    </html>
  );
}
