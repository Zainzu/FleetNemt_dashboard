import { Donut } from "./donut";
import { OnTimeChart } from "./on-time-chart";
import { Panel } from "./panel";
import { PERFORMANCE } from "./sample-data";
import { Change } from "./stat-tile";

export function DriverPerformance({ className }: { className?: string }) {
  const total = PERFORMANCE.reduce((sum, part) => sum + part.value, 0);
  const onTime = Math.round((PERFORMANCE[0].value / total) * 100);

  return (
    <Panel title="Driver Performance" sample className={className}>
      <div className="flex items-center gap-5">
        <Donut parts={PERFORMANCE} value={`${onTime}%`} label="On time" className="w-36 shrink-0" />
        <ul className="min-w-0 space-y-2.5 border-l border-border/70 pl-5 text-sm">
          {PERFORMANCE.map(({ label, value, change, color }) => (
            <li key={label} className="flex gap-3">
              <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: color }} />
              <span>
                <span className="block text-[0.8rem]">{label}</span>
                <span className="flex items-center gap-2.5">
                  <span className="text-base font-bold">{value.toLocaleString("en-US")}</span>
                  {/* More on time and fewer late or missed trips are all good news. */}
                  <Change value={change} className="text-xs text-emerald-700" />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5">
        <OnTimeChart />
      </div>
    </Panel>
  );
}
