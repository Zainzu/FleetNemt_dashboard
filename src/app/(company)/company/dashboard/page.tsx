import type { Metadata } from "next";
import { CompanyDashboard } from "@/components/company/company-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function CompanyDashboardPage() {
  return <CompanyDashboard />;
}
