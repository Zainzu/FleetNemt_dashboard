import { Check, ClipboardList, CreditCard, MapPin, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACTIVITIES } from "./sample-data";

const KINDS = {
  trip: { icon: Check, color: "bg-brand-strong" },
  location: { icon: MapPin, color: "bg-emerald-600" },
  task: { icon: ClipboardList, color: "bg-amber-600" },
  driver: { icon: UserRound, color: "bg-brand-strong" },
  plan: { icon: CreditCard, color: "bg-violet-600" },
};

/** Timeline of example events, newest first. Used on the dashboard and under the bell. */
export function ActivityList({ limit }: { limit?: number }) {
  return (
    <ol>
      {ACTIVITIES.slice(0, limit).map(({ kind, title, detail, time }) => {
        const { icon: Icon, color } = KINDS[kind];
        return (
          <li key={title} className="group relative flex gap-4 pb-6 last:pb-0">
            <span className="absolute top-7 bottom-0 left-3.5 w-0.5 -translate-x-1/2 bg-accent group-last:hidden" />
            <span className={cn("relative flex size-7 shrink-0 items-center justify-center rounded-lg text-white", color)}>
              <Icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1 text-sm">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
              </span>
              <span className="block text-[0.8rem] text-foreground/75">{detail}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
