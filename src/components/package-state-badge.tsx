import { cn } from "@/lib/utils";
import type { PackageState } from "@/types/package-state";

const STYLES: Record<PackageState, { label: string; badge: string; dot: string }> = {
  ACTIVE: { label: "Active", badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "bg-emerald-500" },
  PAUSED: { label: "Paused", badge: "bg-amber-50 text-amber-800 ring-amber-600/20", dot: "bg-amber-500" },
  EXPIRED: { label: "Expired", badge: "bg-red-50 text-red-700 ring-red-600/15", dot: "bg-red-500" },
  CANCELLED: { label: "Cancelled", badge: "bg-red-50 text-red-700 ring-red-600/15", dot: "bg-red-500" },
  NONE: { label: "No package", badge: "bg-muted text-muted-foreground ring-border", dot: "bg-muted-foreground/50" },
};

export function PackageStateBadge({ state, className }: { state: PackageState; className?: string }) {
  const { label, badge, dot } = STYLES[state];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset", badge, className)}>
      <span className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}
