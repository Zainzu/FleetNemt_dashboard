import type { CompanyPackage } from "@/types/company-package";
import type { PackageState } from "@/types/package-state";

const DAY_MS = 24 * 60 * 60 * 1000;

type PackageDates = Pick<CompanyPackage, "endsAt" | "pausedAt" | "cancelledAt">;

/** Checks endsAt against now, so a package that runs out mid-session counts as expired. */
export function stateOfPackage(pkg?: PackageDates | null): PackageState {
  if (!pkg) return "NONE";
  if (pkg.cancelledAt) return "CANCELLED";
  if (pkg.pausedAt) return "PAUSED";
  return new Date(pkg.endsAt).getTime() > Date.now() ? "ACTIVE" : "EXPIRED";
}

/** Days left, rounded up. They stand still while paused. */
export function daysLeft({ endsAt, pausedAt }: PackageDates) {
  const from = pausedAt ? new Date(pausedAt).getTime() : Date.now();
  const days = Math.max(0, Math.ceil((new Date(endsAt).getTime() - from) / DAY_MS));
  return `${days} ${days === 1 ? "day" : "days"}`;
}
