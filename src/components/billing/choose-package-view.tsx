"use client";

import { ArrowLeft, PackageOpen, RotateCw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useActiveDrivers } from "@/hooks/company-package/use-active-drivers";
import { usePlans } from "@/hooks/company-package/use-plans";
import { hasActivePackage } from "@/lib/auth/has-active-package";
import { ROLE_HOME } from "@/lib/auth/role-home";
import { useAuthStore } from "@/store/auth-store";
import type { PlanOption } from "@/types/company-package";
import { ConfirmPurchaseDialog } from "./confirm-purchase-dialog";
import { PlanCard } from "./plan-card";
import { PlanCardSkeleton } from "./plan-card-skeleton";
import { PreviousPackageNotice } from "./previous-package-notice";

const GRID = "mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3";

export function ChoosePackageView() {
  const previous = useAuthStore((s) => s.user?.currentPackage);
  const running = useAuthStore((s) => !!s.user && hasActivePackage(s.user));
  const plans = usePlans();
  const drivers = useActiveDrivers(); // needed too: it decides which plans fit
  const [selected, setSelected] = useState<PlanOption | null>(null);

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
          <h1 className="text-3xl font-semibold tracking-tight">{running ? "Change your plan" : previous ? "Renew your plan" : "Choose your plan"}</h1>
          <p className="mt-2 text-muted-foreground">Pick a package to start managing your fleet and trips.</p>
        </div>
        {previous && <PreviousPackageNotice pkg={previous} />}
      </div>

      {plans.isPending || drivers.isPending ? (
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
              excessDrivers={Math.max(0, drivers.data - plan.maxDrivers)}
              onChoose={setSelected}
            />
          ))}
        </div>
      )}

      <ConfirmPurchaseDialog
        plan={selected}
        replaces={running ? previous?.packageName : undefined}
        excessDrivers={selected && drivers.data ? Math.max(0, drivers.data - selected.maxDrivers) : 0}
        onClose={() => setSelected(null)}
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
