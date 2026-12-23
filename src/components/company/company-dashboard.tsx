"use client";

import { CompanySubscriptionCard } from "@/components/billing/company-subscription-card";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { useActiveDriverCount } from "@/hooks/driver/use-drivers";

export function CompanyDashboard() {
  const drivers = useActiveDriverCount();

  return (
    <DashboardView
      text="Here's what's happening with your fleet today."
      drivers={{ data: drivers, isPending: drivers === undefined }}
      driversHref="/company/drivers?status=ACTIVE"
      activityHref="/company/activity"
      vehiclesHref="/company/vehicles"
    >
      <CompanySubscriptionCard />
    </DashboardView>
  );
}
