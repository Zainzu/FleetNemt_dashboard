import { Package as PackageIcon } from "lucide-react";
import { PackageStateBadge } from "@/components/package-state-badge";
import { packageStateOf } from "@/lib/auth/package-state-of";
import { formatDate } from "@/lib/format";
import { daysLeft } from "@/lib/package-state";
import { cn } from "@/lib/utils";
import type { User } from "@/types/auth";

/** The company's plan, inside the account menu. */
export function UserPlanSummary({ user }: { user: User }) {
  const pkg = user.currentPackage;
  const state = packageStateOf(user);
  const ended = state === "EXPIRED" || state === "CANCELLED";
  const detail = !pkg
    ? "Choose a plan to get started"
    : pkg.cancelledAt
      ? `Cancelled ${formatDate(pkg.cancelledAt)}`
      : state === "PAUSED"
        ? `Paused with ${daysLeft(pkg)} left`
        : `${ended ? "Expired" : "Active until"} ${formatDate(pkg.endsAt)}`;

  return (
    <div className="mt-1 flex items-center gap-3 rounded-xl border border-border/60 bg-muted/40 p-3.5">
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg text-white",
          state === "ACTIVE" ? "bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)]" : ended ? "bg-red-500" : state === "PAUSED" ? "bg-amber-500" : "bg-muted-foreground/40",
        )}
      >
        <PackageIcon className="size-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{pkg?.packageName ?? "No plan"}</p>
          <PackageStateBadge state={state} className="px-2 text-[0.7rem]" />
        </div>
        <p className={cn("mt-0.5 text-xs", ended ? "text-red-600" : "text-muted-foreground")}>{detail}</p>
      </div>
    </div>
  );
}
