import { CalendarDays, Package as PackageIcon, Users } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PackageStateBadge } from "@/components/package-state-badge";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CompanyDetail } from "@/types/company";
import { DetailCard } from "./detail-card";

export function CurrentPackageCard({ company }: { company: CompanyDetail }) {
  const pkg = company.currentPackage;
  const expired = company.packageState === "EXPIRED";
  const overLimit = !!pkg && company.activeDrivers > pkg.maxDrivers;

  return (
    <DetailCard className="lg:col-span-2" title={expired ? "Previous package" : "Current package"} action={<PackageStateBadge state={company.packageState} />}>
      {!pkg ? (
        <EmptyState icon={PackageIcon} title="No package yet" text="This company hasn't bought a package." />
      ) : (
        <div className="p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl text-white shadow-md",
                  expired ? "bg-red-500 shadow-red-900/10" : "bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] shadow-blue-900/20",
                )}
              >
                <PackageIcon className="size-6" />
              </span>
              <div>
                <p className="text-xl font-semibold tracking-tight">{pkg.packageName}</p>
                <p className="text-sm text-muted-foreground">Bought {formatDate(pkg.startsAt)}</p>
              </div>
            </div>
            <p className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight">{formatPrice(pkg.priceCents)}</span>
              <span className="text-sm text-muted-foreground">/ {pkg.durationDays} days</span>
            </p>
          </div>

          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            <Stat
              icon={Users}
              label={overLimit ? "Active drivers · over limit" : "Active drivers"}
              value={`${company.activeDrivers} of ${pkg.maxDrivers}`}
              danger={overLimit}
            />
            <Stat icon={CalendarDays} label="Started" value={formatDate(pkg.startsAt)} />
            <Stat icon={CalendarDays} label={expired ? "Expired" : "Expires"} value={formatDate(pkg.endsAt)} danger={expired} />
          </dl>
        </div>
      )}
    </DetailCard>
  );
}

interface StatProps {
  icon: typeof Users;
  label: string;
  value: string;
  danger?: boolean;
}

function Stat({ icon: Icon, label, value, danger }: StatProps) {
  return (
    <div className={cn("rounded-xl border p-4", danger ? "border-red-200 bg-red-50/60" : "border-border/60 bg-muted/30")}>
      <dt className={cn("flex items-center gap-2 text-xs", danger ? "text-red-600" : "text-muted-foreground")}>
        <Icon className="size-3.5" />
        {label}
      </dt>
      <dd className={cn("mt-1.5 text-sm font-semibold", danger && "text-red-700")}>{value}</dd>
    </div>
  );
}
