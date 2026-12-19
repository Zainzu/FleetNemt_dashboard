import type { Metadata } from "next";
import { PackagesView } from "@/components/packages/packages-view";
import type { PackageStatus } from "@/types/package";

export const metadata: Metadata = { title: "Packages" };

const STATUSES: PackageStatus[] = ["ACTIVE", "INACTIVE"];

export default async function PackagesPage({ searchParams }: PageProps<"/admin/packages">) {
  const { page, status } = await searchParams;
  const pageNumber = Math.max(1, Number(page) || 1);
  const statusFilter = STATUSES.find((s) => s === status); // ignore anything unknown

  return <PackagesView page={pageNumber} status={statusFilter} />;
}
