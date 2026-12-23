/** A package a company bought. Name, limits and price are copied at purchase time. */
export interface CompanyPackage {
  id: string;
  packageId: string;
  packageName: string;
  maxDrivers: number;
  durationDays: number;
  priceCents: number;
  startsAt: string;
  endsAt: string;
  pausedAt: string | null; // set while paused by a super admin
  cancelledAt: string | null; // ended early by a super admin
}

export interface PurchasedPackage extends CompanyPackage {
  deactivatedDrivers: number; // drivers that didn't fit, after buying a smaller package once expired
}

/** The company's current package, from /auth/me. */
export type CurrentPackage = CompanyPackage;

/** A package a company can buy (GET /packages/active). */
export interface PlanOption {
  id: string;
  name: string;
  maxDrivers: number;
  durationDays: number;
  priceCents: number;
}
