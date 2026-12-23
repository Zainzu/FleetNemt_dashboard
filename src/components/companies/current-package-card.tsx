"use client";

import { Package as PackageIcon, PackagePlus } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PackageDetails } from "@/components/package-details";
import { PackageStateBadge } from "@/components/package-state-badge";
import { Button } from "@/components/ui/button";
import { NEXT_ACTIONS, SUBSCRIPTION_ACTION } from "@/lib/subscription-action";
import { cn } from "@/lib/utils";
import type { CompanyDetail, SubscriptionAction } from "@/types/company";
import { ActivatePackageDialog } from "./activate-package-dialog";
import { DetailCard } from "./detail-card";
import { SubscriptionDialog } from "./subscription-dialog";

/** The company's package, with everything a super admin can do to it. */
export function CurrentPackageCard({ company }: { company: CompanyDetail }) {
  const { currentPackage: pkg, packageState: state } = company;
  const [action, setAction] = useState<SubscriptionAction | null>(null);
  const [activating, setActivating] = useState(false);
  const ended = state === "EXPIRED" || state === "CANCELLED";

  return (
    <DetailCard className="lg:col-span-2" title={ended ? "Previous package" : "Current package"} action={<PackageStateBadge state={state} />}>
      {pkg ? (
        <PackageDetails pkg={pkg} activeDrivers={company.activeDrivers} />
      ) : (
        <EmptyState icon={PackageIcon} title="No package yet" text="The company can choose one, or you can activate one for it." />
      )}

      <div className="flex flex-wrap gap-2 border-t border-border/60 px-6 py-4">
        {NEXT_ACTIONS[state].map((next) => {
          const { label, icon: Icon } = SUBSCRIPTION_ACTION[next];
          return (
            <Button
              key={next}
              variant="outline"
              onClick={() => setAction(next)}
              className={cn("h-10 rounded-xl px-4", next === "CANCELLED" && "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700")}
            >
              <Icon />
              {label}
            </Button>
          );
        })}
        <Button variant="outline" className="h-10 rounded-xl px-4" onClick={() => setActivating(true)}>
          <PackagePlus />
          {state === "ACTIVE" || state === "PAUSED" ? "Change package" : "Activate package"}
        </Button>
      </div>

      <SubscriptionDialog company={company} action={action} onClose={() => setAction(null)} />
      <ActivatePackageDialog company={company} open={activating} onClose={() => setActivating(false)} />
    </DetailCard>
  );
}
