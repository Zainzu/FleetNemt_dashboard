import type { Metadata } from "next";
import { CompanyDetailView } from "@/components/companies/company-detail-view";

export const metadata: Metadata = { title: "Company" };

export default async function CompanyDetailPage({ params }: PageProps<"/admin/companies/[id]">) {
  const { id } = await params;
  return <CompanyDetailView id={id} />;
}
