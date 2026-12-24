import type { Metadata } from "next";
import { DriversView } from "@/components/drivers/drivers-view";
import { parsePageSize } from "@/lib/page-size";
import type { DriverStatus } from "@/types/driver";

export const metadata: Metadata = { title: "Drivers" };

const STATUSES: DriverStatus[] = ["ACTIVE", "BLOCKED"];

export default async function DriversPage({ searchParams }: PageProps<"/company/drivers">) {
  const { page, limit, search, status, plan } = await searchParams;
  const pageNumber = Math.max(1, Number(page) || 1);
  const searchText = typeof search === "string" ? search.trim().slice(0, 100) : "";
  const statusFilter = STATUSES.find((s) => s === status); // ignore anything unknown

  return <DriversView page={pageNumber} limit={parsePageSize(limit)} search={searchText} status={statusFilter} planId={typeof plan === "string" ? plan : undefined} />;
}
