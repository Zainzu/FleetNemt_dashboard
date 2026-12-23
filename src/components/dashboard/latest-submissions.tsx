import { ClipboardCheck, Package, Truck } from "lucide-react";
import { Panel } from "./panel";
import { SUBMISSIONS } from "./sample-data";

const ICONS = { inspection: Truck, delivery: Package, task: ClipboardCheck };

export function LatestSubmissions({ className }: { className?: string }) {
  return (
    <Panel title="Latest Submissions" sample className={className}>
      <ul className="divide-y divide-border/60">
        {SUBMISSIONS.map(({ kind, title, by, time }) => {
          const Icon = ICONS[kind];
          return (
            <li key={title} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
              <span className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-accent to-brand/25 text-primary">
                <Icon className="size-7" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1 text-sm">
                <span className="block font-semibold">{title}</span>
                <span className="block text-[0.8rem] text-foreground/75">By {by}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
