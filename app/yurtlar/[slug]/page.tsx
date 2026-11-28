import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDormBySlug, MOCK_DORMS } from "@/data/dorms";
import { getCompanyBySlug } from "@/data/companies";
import DormDetailClient from "./DormDetailClient";

type DormPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return MOCK_DORMS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DormPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dorm = getDormBySlug(slug);
  if (!dorm) {
    return { title: "Yurt Bulunamadı | yerin." };
  }
  return {
    title: `${dorm.name} - ${dorm.city} Öğrenci Yurdu Fiyatları & Bilgileri | yerin.`,
    description: dorm.summary,
  };
}

export default async function DormDetailPage({ params }: DormPageProps) {
  const { slug } = await params;
  const dorm = getDormBySlug(slug);

  if (!dorm) {
    notFound();
  }

  const company = getCompanyBySlug(dorm.companySlug);
  const similarDorms = MOCK_DORMS.filter(
    (d) => d.city === dorm.city && d.id !== dorm.id
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#26332F]">
      <Navbar activePath="/yurtlar" />
      <main id="main-content" className="flex-1">
        <DormDetailClient
          dorm={dorm}
          company={company}
          similarDorms={similarDorms}
        />
      </main>
      <Footer />
    </div>
  );
}
