"use client";

import { CalendarDays, CarFront, CircleCheckBig, Route, UsersRound } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useVehicleCounts } from "@/hooks/vehicle/use-vehicles";
import { DriverPerformance } from "./driver-performance";
import { FleetOverview } from "./fleet-overview";
import { LatestSubmissions } from "./latest-submissions";
import { LiveMap } from "./live-map";
import { RecentActivities } from "./recent-activities";
import { type Range, RANGES, STATS } from "./sample-data";
import { StatTile } from "./stat-tile";
import { TripsTable } from "./trips-table";

interface DashboardViewProps {
  text: string;
  drivers: { data?: number; isPending: boolean }; // real, unlike the sections marked as samples
  driversHref: string;
  activityHref: string;
  vehiclesHref?: string; // super admins have no vehicles page
  children: React.ReactNode; // the role's own section, with real data
}

/** The dashboard both roles share. */
export function DashboardView({ text, drivers, driversHref, activityHref, vehiclesHref, children }: DashboardViewProps) {
  const [range, setRange] = useState<Range>("30");
  const { trips, tasks } = STATS[range];
  const { data: counts, isPending: countsPending } = useVehicleCounts();
  const totalVehicles = counts && counts.ACTIVE + counts.IN_MAINTENANCE + counts.INACTIVE;

  return (
    <div className="space-y-5 px-6 py-7 md:px-8">
      <PageHeader
        title="Dashboard"
        text={text}
        action={
          <label className="flex h-10 items-center gap-2 self-start rounded-xl border border-border bg-white px-3 text-sm shadow-xs focus-within:ring-3 focus-within:ring-ring/50">
            <CalendarDays className="size-4.5 text-primary" />
            <span className="sr-only">Period</span>
            <select value={range} onChange={(e) => setRange(e.target.value as Range)} className="h-full bg-transparent outline-none">
              {RANGES.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile icon={CarFront} label="Total Vehicles" value={totalVehicles} loading={countsPending} href={vehiclesHref} highlight />
        <StatTile icon={UsersRound} label="Active Drivers" value={drivers.data} loading={drivers.isPending} href={driversHref} />
        <StatTile icon={Route} label="Total Trips" {...trips} sample />
        <StatTile icon={CircleCheckBig} label="Completed Tasks" {...tasks} sample />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <FleetOverview counts={counts} loading={countsPending} className="xl:col-span-3" />
        <LiveMap className="md:max-xl:order-first md:max-xl:col-span-2 xl:col-span-6" />
        <RecentActivities href={activityHref} className="xl:col-span-3" />
        <TripsTable className="md:max-xl:col-span-2 xl:col-span-5" />
        <DriverPerformance className="xl:col-span-4" />
        <LatestSubmissions className="xl:col-span-3" />
      </div>

      {children}
    </div>
  );
}
