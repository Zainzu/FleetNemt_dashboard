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
}

/** The company's current package, from /auth/me. */
export interface CurrentPackage extends CompanyPackage {
  isActive: boolean;
}

/** A package a company can buy (GET /packages/active). */
export interface PlanOption {
  id: string;
  name: string;
  maxDrivers: number;
  durationDays: number;
  priceCents: number;
}
