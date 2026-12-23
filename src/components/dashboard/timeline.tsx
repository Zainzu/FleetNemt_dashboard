import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  icon: LucideIcon;
  color: string; // background class of the icon
  title: string;
  detail: string;
  time: string;
}

/** Events under each other, newest first. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol>
      {items.map(({ id, icon: Icon, color, title, detail, time }) => (
        <li key={id} className="group relative flex gap-4 pb-6 last:pb-0">
          <span className="absolute top-7 bottom-0 left-3.5 w-0.5 -translate-x-1/2 bg-accent group-last:hidden" />
          <span className={cn("relative flex size-7 shrink-0 items-center justify-center rounded-lg text-white", color)}>
            <Icon className="size-4" />
          </span>
          <span className="min-w-0 flex-1 text-sm">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{title}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
            </span>
            <span className="block text-[0.8rem] break-words text-foreground/75">{detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
