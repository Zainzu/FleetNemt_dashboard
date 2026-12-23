"use client";

import { Building2, CircleAlert, CreditCard, UsersRound } from "lucide-react";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { StatTile } from "@/components/dashboard/stat-tile";
import { useCompanies } from "@/hooks/company/use-companies";
import { useUsers } from "@/hooks/user/use-users";

const COUNT_ONLY = { page: 1, limit: 1 }; // only the total is needed

export function AdminDashboard() {
  const drivers = useUsers({ ...COUNT_ONLY, role: "DRIVER", access: "ACTIVE" });
  const companies = useCompanies(COUNT_ONLY);
  const active = useCompanies({ ...COUNT_ONLY, packageState: "ACTIVE" });
  const expired = useCompanies({ ...COUNT_ONLY, packageState: "EXPIRED" });
  const users = useUsers(COUNT_ONLY);

  const tiles = [
    { icon: Building2, label: "Companies", href: "/admin/companies", query: companies },
    { icon: CreditCard, label: "Active Subscriptions", href: "/admin/companies?packageState=ACTIVE", query: active },
    { icon: CircleAlert, label: "Expired Subscriptions", href: "/admin/companies?packageState=EXPIRED", query: expired },
    { icon: UsersRound, label: "Users", href: "/admin/users", query: users },
  ];

  return (
    <DashboardView
      text="Here's what's happening on FleetNemt today."
      drivers={{ data: drivers.data?.meta.total, isPending: drivers.isPending }}
      driversHref="/admin/users?role=DRIVER&access=ACTIVE"
      activityHref="/admin/activity"
    >
      <section>
        <h2 className="mb-3 text-lg font-bold tracking-tight">Companies and users</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {tiles.map(({ query, ...tile }) => (
            <StatTile key={tile.label} {...tile} value={query.data?.meta.total} loading={query.isPending} />
          ))}
        </div>
      </section>
    </DashboardView>
  );
}
