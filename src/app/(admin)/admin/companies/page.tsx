import type { Metadata } from "next";
import { CompaniesView } from "@/components/companies/companies-view";
import { parsePageSize } from "@/lib/page-size";
import type { PackageState } from "@/types/package-state";

export const metadata: Metadata = { title: "Companies" };

const STATES: PackageState[] = ["ACTIVE", "EXPIRED", "NONE"];

export default async function CompaniesPage({ searchParams }: PageProps<"/admin/companies">) {
  const { page, limit, search, packageState } = await searchParams;
  const pageNumber = Math.max(1, Number(page) || 1);
  const searchText = typeof search === "string" ? search.trim().slice(0, 100) : "";
  const state = STATES.find((s) => s === packageState); // ignore anything unknown

  return <CompaniesView page={pageNumber} limit={parsePageSize(limit)} search={searchText} packageState={state} />;
}
