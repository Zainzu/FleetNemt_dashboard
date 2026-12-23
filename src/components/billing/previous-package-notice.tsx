import { CalendarCheck2, CalendarX2, CirclePause } from "lucide-react";
import { formatDate } from "@/lib/format";
import { daysLeft, stateOfPackage } from "@/lib/package-state";
import { cn } from "@/lib/utils";
import type { CurrentPackage } from "@/types/company-package";

const TONE = {
  green: { box: "border-emerald-200 bg-emerald-50", icon: "bg-emerald-100 text-emerald-700", text: "text-emerald-900", detail: "text-emerald-800/80" },
  amber: { box: "border-amber-200 bg-amber-50", icon: "bg-amber-100 text-amber-800", text: "text-amber-950", detail: "text-amber-900/80" },
  red: { box: "border-red-200 bg-red-50", icon: "bg-red-100 text-red-700", text: "text-red-900", detail: "text-red-800/80" },
};

/** The company's current package: green while it runs, amber while paused, red once it has ended. */
export function PreviousPackageNotice({ pkg }: { pkg: CurrentPackage }) {
  const { tone, icon: Icon, title, detail } = noticeOf(pkg);
  const style = TONE[tone];

  return (
    <div role="status" className={cn("mx-auto flex max-w-xl items-start gap-4 rounded-2xl border px-5 py-4 text-left", style.box)}>
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", style.icon)}>
        <Icon className="size-5" />
      </span>
      <div className={cn("text-sm", style.text)}>
        <p className="font-semibold">
          Your {pkg.packageName} plan {title}
        </p>
        <p className={cn("mt-0.5", style.detail)}>{detail}</p>
      </div>
    </div>
  );
}

function noticeOf(pkg: CurrentPackage) {
  const date = formatDate(pkg.cancelledAt ?? pkg.endsAt);
  switch (stateOfPackage(pkg)) {
    case "ACTIVE":
      return {
        tone: "green",
        icon: CalendarCheck2,
        title: "is active",
        detail: `It will expire on ${date}. You can switch to another plan anytime.`,
      } as const;
    case "PAUSED":
      return {
        tone: "amber",
        icon: CirclePause,
        title: "is paused",
        detail: `Your ${daysLeft(pkg)} left are kept. You and your drivers get access back when FleetNemt resumes it. Please contact support.`,
      } as const;
    case "CANCELLED":
      return {
        tone: "red",
        icon: CalendarX2,
        title: "was cancelled",
        detail: `It ended on ${date}. Choose a plan below to get back to your dashboard.`,
      } as const;
    default:
      return {
        tone: "red",
        icon: CalendarX2,
        title: "has expired",
        detail: `It ended on ${date}. Choose a plan below to get back to your dashboard.`,
      } as const;
  }
}
