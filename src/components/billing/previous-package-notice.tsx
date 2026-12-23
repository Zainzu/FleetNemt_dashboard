import { CalendarCheck2, CalendarX2 } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CurrentPackage } from "@/types/company-package";

/** The company's current package: green while it runs, red once it has expired. */
export function PreviousPackageNotice({ pkg }: { pkg: CurrentPackage }) {
  const active = pkg.isActive;
  const Icon = active ? CalendarCheck2 : CalendarX2;
  const date = formatDate(pkg.endsAt);

  return (
    <div
      role="status"
      className={cn(
        "mx-auto flex max-w-xl items-start gap-4 rounded-2xl border px-5 py-4 text-left",
        active ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50",
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700",
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className={cn("text-sm", active ? "text-emerald-900" : "text-red-900")}>
        <p className="font-semibold">
          {active ? `Your ${pkg.packageName} plan is active` : `Your ${pkg.packageName} plan has expired`}
        </p>
        <p className={cn("mt-0.5", active ? "text-emerald-800/80" : "text-red-800/80")}>
          {active
            ? `It will expire on ${date}. You can switch to another plan anytime.`
            : `It ended on ${date}. Choose a plan below to get back to your dashboard.`}
        </p>
      </div>
    </div>
  );
}
