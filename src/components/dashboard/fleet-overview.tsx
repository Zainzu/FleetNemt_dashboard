import { Skeleton } from "@/components/ui/skeleton";
import { VEHICLE_STATUS, VEHICLE_STATUSES } from "@/lib/vehicle-status";
import type { VehicleCounts } from "@/types/vehicle";
import { Donut } from "./donut";
import { Panel } from "./panel";

interface FleetOverviewProps {
  counts?: VehicleCounts;
  loading: boolean;
  className?: string;
}

/** The vehicles by status. */
export function FleetOverview({ counts, loading, className }: FleetOverviewProps) {
  const parts = VEHICLE_STATUSES.map((status) => ({ label: VEHICLE_STATUS[status].label, value: counts?.[status] ?? 0, color: VEHICLE_STATUS[status].chart }));
  const total = parts.reduce((sum, part) => sum + part.value, 0);

  return (
    <Panel title="Fleet Overview" className={className}>
      {loading ? (
        <Skeleton className="mx-auto aspect-square w-full max-w-48 rounded-full" />
      ) : !counts ? (
        <p className="text-sm text-muted-foreground">Couldn&apos;t load the vehicles. Reload the page to try again.</p>
      ) : total === 0 ? (
        <p className="text-sm text-muted-foreground">No vehicles yet. Once there are some, you&apos;ll see how many are active, in maintenance or inactive.</p>
      ) : (
        <>
          <Donut parts={parts} value={total.toLocaleString("en-US")} label={total === 1 ? "Vehicle" : "Vehicles"} className="mx-auto w-full max-w-48" />
          <ul className="mt-5 space-y-3 text-sm">
            {parts.map(({ label, value, color }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="size-2.5 rounded-full" style={{ background: color }} />
                {label}
                <span className="ml-auto font-semibold tabular-nums">{value.toLocaleString("en-US")}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
