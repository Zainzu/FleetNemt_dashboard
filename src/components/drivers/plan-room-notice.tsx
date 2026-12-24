"use client";

import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useActiveDrivers } from "@/hooks/company-package/use-active-drivers";
import { usePlans } from "@/hooks/company-package/use-plans";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { continuePlanPath, excessDrivers, tooSmallMessage } from "@/lib/plan-fit";
import { cn } from "@/lib/utils";

interface PlanRoomNoticeProps {
  planId?: string; // the plan being bought
  running: boolean; // the company has a running plan
}

/** On the drivers page while buying a plan: how many drivers must go, then the way back to that plan. */
export function PlanRoomNotice({ planId, running }: PlanRoomNoticeProps) {
  const plan = usePlans().data?.find((p) => p.id === planId);
  const { data: active } = useActiveDrivers();

  if (plan && active !== undefined) {
    const excess = excessDrivers(active, plan);
    return excess > 0 ? (
      <Notice title={`${excess} more ${excess === 1 ? "driver" : "drivers"} to deactivate`} text={tooSmallMessage(active, plan)} href={CHOOSE_PACKAGE_PATH} action="Pick another plan" />
    ) : (
      <Notice ready title={`Your drivers fit ${plan.name}`} text="You can go on with it now." href={continuePlanPath(plan.id)} action={`Continue with ${plan.name}`} />
    );
  }
  if (running) return null;
  return <Notice title="You have no running plan" text="You can deactivate drivers here. Everything else opens again once you choose a plan." href={CHOOSE_PACKAGE_PATH} action="Choose a plan" />;
}

function Notice({ ready, title, text, href, action }: { ready?: boolean; title: string; text: string; href: string; action: string }) {
  const Icon = ready ? CheckCircle2 : TriangleAlert;

  return (
    <div
      role="status"
      className={cn(
        "mt-6 flex flex-col gap-4 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center",
        ready ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-950",
      )}
    >
      <Icon className={cn("size-6 shrink-0", ready ? "text-emerald-700" : "text-amber-700")} />
      <div className="flex-1 text-sm">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 opacity-85">{text}</p>
      </div>
      <Link
        href={href}
        className={cn(
          "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          ready ? "bg-emerald-700 text-white hover:bg-emerald-800" : "border border-amber-300 bg-white hover:bg-amber-100",
        )}
      >
        {action}
        {ready && <ArrowRight className="size-4" />}
      </Link>
    </div>
  );
}
