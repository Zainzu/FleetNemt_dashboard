"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useActiveDriverCount } from "@/hooks/driver/use-drivers";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";

/** "3 of 5 driver seats used", with a slim bar: active drivers against the package limit. */
export function DriverSeatUsage() {
  const max = useAuthStore((s) => s.user?.currentPackage?.maxDrivers);
  const used = useActiveDriverCount();
  if (!max) return null;

  const full = used !== undefined && used >= max;
  const percent = used === undefined ? 0 : Math.min(100, (used / max) * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 w-28 overflow-hidden rounded-full bg-border/70">
        <div
          className={cn("h-full rounded-full transition-all", full ? "bg-red-500" : "bg-[oklch(0.62_0.19_252)]")}
          style={{ width: `${percent}%` }}
        />
      </div>
      {used === undefined ? (
        <Skeleton className="h-4 w-36" />
      ) : (
        <p className="text-sm text-muted-foreground">
          <span className={cn("font-semibold tabular-nums", full ? "text-red-600" : "text-foreground")}>
            {used} of {max}
          </span>{" "}
          driver seats used{full && <span className="text-red-600"> · limit reached</span>}
        </p>
      )}
    </div>
  );
}
