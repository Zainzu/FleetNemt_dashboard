import { Donut } from "./donut";
import { Panel } from "./panel";
import { FLEET } from "./sample-data";

export function FleetOverview({ className }: { className?: string }) {
  const total = FLEET.reduce((sum, part) => sum + part.value, 0);

  return (
    <Panel title="Fleet Overview" sample className={className}>
      <Donut parts={FLEET} value={String(total)} label="Vehicles" className="mx-auto w-full max-w-48" />
      <ul className="mt-5 space-y-3 text-sm">
        {FLEET.map(({ label, value, color }) => (
          <li key={label} className="flex items-center gap-3">
            <span className="size-2.5 rounded-full" style={{ background: color }} />
            {label}
            <span className="ml-auto font-semibold tabular-nums">{value}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
