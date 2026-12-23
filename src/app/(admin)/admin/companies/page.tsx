import type { Metadata } from "next";
import { CompaniesView } from "@/components/companies/companies-view";
import { parsePageSize } from "@/lib/page-size";
import type { CompanyStatus } from "@/types/company";
import type { PackageState } from "@/types/package-state";

export const metadata: Metadata = { title: "Companies" };

const STATUSES: CompanyStatus[] = ["ACTIVE", "SUSPENDED", "DEACTIVATED"];
const STATES: PackageState[] = ["ACTIVE", "PAUSED", "EXPIRED", "CANCELLED", "NONE"];

export default async function CompaniesPage({ searchParams }: PageProps<"/admin/companies">) {
  const { page, limit, search, status, packageState } = await searchParams;
  const pageNumber = Math.max(1, Number(page) || 1);
  const searchText = typeof search === "string" ? search.trim().slice(0, 100) : "";
  const companyStatus = STATUSES.find((s) => s === status); // ignore anything unknown
  const state = STATES.find((s) => s === packageState);

  return (
    <CompaniesView
      page={pageNumber}
      limit={parsePageSize(limit)}
      search={searchText}
      status={companyStatus}
      packageState={state}
    />
  );
}
