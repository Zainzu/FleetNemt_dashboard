import type { VehicleStatus } from "@/types/vehicle";

/** How each status looks, everywhere it is shown. `chart` is its color in the Fleet Overview. */
export const VEHICLE_STATUS: Record<VehicleStatus, { label: string; badge: string; dot: string; chart: string }> = {
  ACTIVE: { label: "Active", badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "bg-emerald-500", chart: "var(--brand)" },
  IN_MAINTENANCE: { label: "In Maintenance", badge: "bg-amber-50 text-amber-800 ring-amber-600/20", dot: "bg-amber-500", chart: "var(--chart-warning)" },
  INACTIVE: { label: "Inactive", badge: "bg-muted text-muted-foreground ring-border", dot: "bg-muted-foreground/50", chart: "var(--chart-critical)" },
};

export const VEHICLE_STATUSES = Object.keys(VEHICLE_STATUS) as VehicleStatus[];
