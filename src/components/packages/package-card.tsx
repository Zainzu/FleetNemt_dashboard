import { CalendarDays, Globe, Package as PackageIcon, Pencil, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Package } from "@/types/package";
import { PackageStatusBadge } from "./package-status-badge";

interface PackageCardProps {
  pkg: Package;
  statusPending: boolean;
  onEdit: (pkg: Package) => void;
  onToggleStatus: (pkg: Package) => void;
}

export function PackageCard({ pkg, statusPending, onEdit, onToggleStatus }: PackageCardProps) {
  const active = pkg.status === "ACTIVE";
  const features = [
    { icon: Users, text: `Up to ${pkg.maxDrivers} ${pkg.maxDrivers === 1 ? "driver" : "drivers"}` },
    { icon: CalendarDays, text: `${pkg.durationDays}-day billing cycle` },
    { icon: Globe, text: active ? "Listed on the pricing page" : "Hidden from the pricing page" },
  ];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/5">
      {/* soft brand glow behind the top of the card */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b to-transparent",
          active ? "from-[oklch(0.62_0.19_252)]/10" : "from-muted",
        )}
      />

      <header className="relative flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl text-white shadow-md",
            active
              ? "bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] shadow-blue-900/20"
              : "bg-muted-foreground/40 shadow-none",
          )}
        >
          <PackageIcon className="size-6" />
        </span>
        <PackageStatusBadge status={pkg.status} />
      </header>

      <div className="relative mt-5">
        <h3 className="text-xl font-semibold tracking-tight">{pkg.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">Updated {formatDate(pkg.updatedAt)}</p>
      </div>

      <p className={cn("relative mt-6 flex items-baseline gap-2", !active && "opacity-60")}>
        <span className="text-4xl font-bold tracking-tight">{formatPrice(pkg.priceCents)}</span>
        <span className="text-sm text-muted-foreground">/ {pkg.durationDays} days</span>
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

      <footer className="relative mt-8 flex items-center justify-between gap-3 border-t border-border/60 pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-muted-foreground">
          <Switch
            checked={active}
            disabled={statusPending}
            onCheckedChange={() => onToggleStatus(pkg)}
            aria-label={active ? `Deactivate ${pkg.name}` : `Activate ${pkg.name}`}
          />
          {active ? "Active" : "Inactive"}
        </label>
        <Button variant="outline" className="h-9 rounded-xl px-4" onClick={() => onEdit(pkg)}>
          <Pencil />
          Edit
        </Button>
      </footer>
    </article>
  );
}
