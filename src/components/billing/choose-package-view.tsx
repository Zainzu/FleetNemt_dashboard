"use client";

import { ArrowLeft, PackageOpen, RotateCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { useActiveDrivers } from "@/hooks/company-package/use-active-drivers";
import { usePlans } from "@/hooks/company-package/use-plans";
import { useFreshProfile } from "@/hooks/auth/use-fresh-profile";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { ROLE_HOME } from "@/lib/auth/role-home";
import { stateOfPackage } from "@/lib/package-state";
import { excessDrivers, makeRoomPath, tooSmallMessage } from "@/lib/plan-fit";
import { useAuthStore } from "@/store/auth-store";
import type { PlanOption } from "@/types/company-package";
import { ConfirmPurchaseDialog } from "./confirm-purchase-dialog";
import { PlanCard } from "./plan-card";
import { PlanCardSkeleton } from "./plan-card-skeleton";
import { PreviousPackageNotice } from "./previous-package-notice";

const GRID = "mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3";

/** `planId`: picked before, on the way back from making room for it. Opens its confirmation once the drivers fit. */
export function ChoosePackageView({ planId }: { planId?: string }) {
  const router = useRouter();
  const previous = useAuthStore((s) => s.user?.currentPackage);
  const state = stateOfPackage(previous);
  const running = state === "ACTIVE";
  const paused = state === "PAUSED"; // only a super admin can end a pause, so no plans to pick
  const impersonating = useIsImpersonating(); // only the company itself buys packages
  useFreshProfile();
  const plans = usePlans();
  const drivers = useActiveDrivers(); // needed too: it decides which plans fit
  const [selectedId, setSelectedId] = useState(planId ?? null);

  const picked = plans.data?.find((p) => p.id === selectedId);
  const buyable = !!picked && !paused && !impersonating && !(running && picked.id === previous?.packageId);
  const selected = buyable && drivers.data !== undefined && !excessDrivers(drivers.data, picked) ? picked : null;

  // Counts again first: drivers may have changed since the page was opened. The API checks it too.
  const choose = async (plan: PlanOption) => {
    const { data: active } = await drivers.refetch();
    if (active !== undefined && excessDrivers(active, plan)) {
      toast.warning(tooSmallMessage(active, plan));
      router.push(makeRoomPath(plan.id));
      return;
    }
    setSelectedId(plan.id);
  };

  return (
    <div className="px-6 py-12 md:px-8 md:py-16">
      {running && (
        <Link
          href={ROLE_HOME.COMPANY_ADMIN}
          className="mx-auto mb-6 flex max-w-6xl items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
      )}
      <div className="mx-auto max-w-2xl space-y-6 text-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-primary">{paused ? "Your subscription is paused" : running ? "Change your plan" : previous ? "Renew your plan" : "Choose your plan"}</h1>
          {!paused && <p className="mt-2 text-muted-foreground">Pick a package to start managing your fleet and trips.</p>}
        </div>
        {previous && <PreviousPackageNotice pkg={previous} />}
      </div>

      {paused ? null : plans.isPending || drivers.isPending ? (
        <div className={GRID}>
          {[0, 1, 2].map((i) => (
            <PlanCardSkeleton key={i} />
          ))}
        </div>
      ) : plans.isError || drivers.isError ? (
        <Empty text="Couldn't load packages.">
          <Button variant="outline" onClick={() => {
              plans.refetch();
              drivers.refetch();
            }}>
            <RotateCw />
            Retry
          </Button>
        </Empty>
      ) : plans.data.length === 0 ? (
        <Empty text="No packages are available right now. Please check back later." />
      ) : (
        <div className={GRID}>
          {plans.data.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isPrevious={plan.id === previous?.packageId}
              running={running}
              activeDrivers={drivers.data}
              locked={impersonating}
              onChoose={choose}
            />
          ))}
        </div>
      )}

      <ConfirmPurchaseDialog
        plan={selected}
        replaces={running ? previous?.packageName : undefined}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}

function Empty({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mt-12 flex max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed bg-white px-6 py-14 text-center">
      <PackageOpen className="size-10 text-muted-foreground/60" />
      <p className="text-sm text-muted-foreground">{text}</p>
      {children}
    </div>
  );
}
