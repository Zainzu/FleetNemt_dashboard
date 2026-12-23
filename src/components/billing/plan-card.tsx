import { CalendarDays, Check, History, Package as PackageIcon, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PlanOption } from "@/types/company-package";

interface PlanCardProps {
  plan: PlanOption;
  isPrevious: boolean;
  running: boolean; // the company's package is still active
  excessDrivers: number; // active drivers this plan has no seat for
  onChoose: (plan: PlanOption) => void;
}

export function PlanCard({ plan, isPrevious, running, excessDrivers, onChoose }: PlanCardProps) {
  const isCurrent = isPrevious && running;
  const tooSmall = running && !isCurrent && excessDrivers > 0;
  const excess = `${excessDrivers} ${excessDrivers === 1 ? "driver" : "drivers"}`;
  const features = [
    { icon: Users, text: `Up to ${plan.maxDrivers} ${plan.maxDrivers === 1 ? "driver" : "drivers"}` },
    { icon: CalendarDays, text: `${plan.durationDays} days of access` },
    { icon: Check, text: "Trips, riders and vehicles" },
  ];

  return (
    <article
      className={cn(
        "relative flex flex-col overflow-hidden rounded-3xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5",
        isPrevious ? "border-[oklch(0.62_0.19_252)]/50 ring-1 ring-[oklch(0.62_0.19_252)]/30" : "border-border/70",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-[oklch(0.62_0.19_252)]/10 to-transparent" />

      <header className="relative flex items-start justify-between gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] text-white shadow-md shadow-blue-900/20">
          <PackageIcon className="size-6" />
        </span>
        {isPrevious && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            <History className="size-3.5" />
            {isCurrent ? "Your current plan" : "Your previous plan"}
          </span>
        )}
      </header>

      <h3 className="relative mt-5 text-xl font-semibold tracking-tight">{plan.name}</h3>

      <p className="relative mt-4 flex items-baseline gap-2">
        <span className="text-4xl font-bold tracking-tight">{formatPrice(plan.priceCents)}</span>
        <span className="text-sm text-muted-foreground">/ {plan.durationDays} days</span>
      </p>

      <ul className="relative mt-7 flex-1 space-y-3.5">
        {features.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-sm text-foreground/80">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Icon className="size-4" />
            </span>
            {text}
          </li>
        ))}
      </ul>

      {!isCurrent && excessDrivers > 0 && (
        <p className="relative mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {tooSmall ? (
            <>
              Deactivate {excess} to switch to this plan.{" "}
              <Link href="/company/drivers?status=ACTIVE" className="font-medium underline">
                Manage drivers
              </Link>
            </>
          ) : (
            `This plan is too small for your active drivers: ${excess} will be deactivated.`
          )}
        </p>
      )}

      <Button
        className="relative mt-8 h-11 w-full rounded-xl"
        disabled={isCurrent || tooSmall}
        onClick={() => onChoose(plan)}
      >
        {isCurrent ? "Current plan" : isPrevious ? "Renew plan" : "Choose plan"}
      </Button>
    </article>
  );
}
