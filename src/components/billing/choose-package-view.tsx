"use client";

import { PackageOpen, RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { usePlans } from "@/hooks/company-package/use-plans";
import { useAuthStore } from "@/store/auth-store";
import type { PlanOption } from "@/types/company-package";
import { ConfirmPurchaseDialog } from "./confirm-purchase-dialog";
import { PlanCard } from "./plan-card";
import { PlanCardSkeleton } from "./plan-card-skeleton";
import { PreviousPackageNotice } from "./previous-package-notice";

const GRID = "mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3";

export function ChoosePackageView() {
  const previous = useAuthStore((s) => s.user?.currentPackage);
  const { data: plans, isPending, isError, refetch } = usePlans();
  const [selected, setSelected] = useState<PlanOption | null>(null);

  return (
    <div className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-2xl space-y-6 text-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{previous ? "Renew your plan" : "Choose your plan"}</h1>
          <p className="mt-2 text-muted-foreground">Pick a package to start managing your fleet and trips.</p>
        </div>
        {previous && <PreviousPackageNotice pkg={previous} />}
      </div>

      {isPending ? (
        <div className={GRID}>
          {[0, 1, 2].map((i) => (
            <PlanCardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <Empty text="Couldn't load packages.">
          <Button variant="outline" onClick={() => refetch()}>
            <RotateCw />
            Retry
          </Button>
        </Empty>
      ) : plans.length === 0 ? (
        <Empty text="No packages are available right now. Please check back later." />
      ) : (
        <div className={GRID}>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} isPrevious={plan.id === previous?.packageId} onChoose={setSelected} />
          ))}
        </div>
      )}

      <ConfirmPurchaseDialog plan={selected} onClose={() => setSelected(null)} />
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
