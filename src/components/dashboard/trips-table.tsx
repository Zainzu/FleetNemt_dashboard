import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";
import { TRIPS, type TripStatus } from "./sample-data";

const STATUS: Record<TripStatus, string> = {
  "On Going": "bg-emerald-100 text-emerald-800",
  Scheduled: "bg-blue-100 text-blue-800",
  Completed: "bg-slate-200/70 text-slate-700",
};

export function TripsTable({ className }: { className?: string }) {
  return (
    <Panel title="Trip Management" sample className={className}>
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-accent/70 text-[0.8rem]">
            <tr>
              {["Trip ID", "Driver", "Vehicle", "Status", "ETA"].map((name) => (
                <th key={name} scope="col" className="px-3 py-2.5 font-medium first:pl-5 last:pr-5">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {TRIPS.map(({ id, driver, vehicle, status, eta }) => (
              <tr key={id}>
                <td className="py-2.5 pr-3 pl-5">{id}</td>
                <td className="px-3 py-2.5">
                  <span className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback className="bg-accent text-[0.65rem]! font-semibold text-primary">{driver.split(" ").map((part) => part[0])}</AvatarFallback>
                    </Avatar>
                    {driver}
                  </span>
                </td>
                <td className="px-3 py-2.5">{vehicle}</td>
                <td className="px-3 py-2.5">
                  <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", STATUS[status])}>{status}</span>
                </td>
                <td className="py-2.5 pr-5 pl-3">{eta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
