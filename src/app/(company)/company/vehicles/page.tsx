import type { Metadata } from "next";
import { VehiclesView } from "@/components/vehicles/vehicles-view";
import { parsePageSize } from "@/lib/page-size";
import { VEHICLE_STATUSES } from "@/lib/vehicle-status";

export const metadata: Metadata = { title: "Vehicles" };

export default async function VehiclesPage({ searchParams }: PageProps<"/company/vehicles">) {
  const { page, limit, search, status } = await searchParams;

  return (
    <VehiclesView
      page={Math.max(1, Number(page) || 1)}
      limit={parsePageSize(limit)}
      search={typeof search === "string" ? search.trim().slice(0, 100) : ""}
      status={VEHICLE_STATUSES.find((s) => s === status)} // ignore anything unknown
    />
  );
}
