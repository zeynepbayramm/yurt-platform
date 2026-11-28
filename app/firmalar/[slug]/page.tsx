import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCompanyBySlug, getAllCompanies } from "@/data/companies";
import { getDormsByCompanySlug } from "@/data/dorms";
import CompanyDetailClient from "./CompanyDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    return {
      title: "Firma Bulunamadı | yerin.",
      description: "Aradığınız öğrenci konaklama firması bulunamadı.",
    };
  }

  return {
    title: `${company.name} | Öğrenci Yurtları ve İletişim | yerin.`,
    description: `Örnek firma profili: ${company.cities.join(", ")} şehirlerinde ${company.dormCount} tesis kaydı. Gerçek doğrulama yapılmamıştır.`,
  };
}

export async function generateStaticParams() {
  const companies = getAllCompanies();
  return companies.map((c) => ({ slug: c.slug }));
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  const dorms = getDormsByCompanySlug(company.slug);

  return <CompanyDetailClient company={company} dorms={dorms} />;
}
