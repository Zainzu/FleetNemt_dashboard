"use client";

import Link from "next/link";
import { DetailCard } from "@/components/companies/detail-card";
import { PackageDetails } from "@/components/package-details";
import { PackageStateBadge } from "@/components/package-state-badge";
import { buttonVariants } from "@/components/ui/button";
import { useFreshProfile } from "@/hooks/auth/use-fresh-profile";
import { useActiveDrivers } from "@/hooks/company-package/use-active-drivers";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { stateOfPackage } from "@/lib/package-state";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";

/** The company's own subscription on its dashboard: status, dates and limits. */
export function CompanySubscriptionCard() {
  useFreshProfile();
  const pkg = useAuthStore((s) => s.user?.currentPackage);
  const drivers = useActiveDrivers();
  const impersonating = useIsImpersonating();
  if (!pkg) return null;

  return (
    <DetailCard title="Your subscription" action={<PackageStateBadge state={stateOfPackage(pkg)} />}>
      <PackageDetails pkg={pkg} activeDrivers={drivers.data} />
      <div className="flex flex-wrap gap-2 border-t border-border/60 px-6 py-4">
        {!impersonating && (
          <Link href={CHOOSE_PACKAGE_PATH} className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-xl px-4")}>
            Change plan
          </Link>
        )}
        <Link href="/company/drivers" className={cn(buttonVariants({ variant: "outline" }), "h-10 rounded-xl px-4")}>
          Manage drivers
        </Link>
      </div>
    </DetailCard>
  );
}
