import type { CompanyPackage, CurrentPackage } from "./company-package";
import type { PackageState } from "./package-state";

export type CompanyStatus = "ACTIVE" | "SUSPENDED";

interface PackageSummary {
  packageName: string;
  maxDrivers: number;
  startsAt: string;
  endsAt: string;
}

export interface CompanyListItem {
  id: string;
  name: string;
  status: CompanyStatus;
  createdAt: string;
  admin: { id: string; firstName: string; lastName: string; email: string; phone: string | null } | null;
  currentPackage: PackageSummary | null;
  packageState: PackageState;
}

export interface CompanyAdmin {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: "ACTIVE" | "BLOCKED";
  emailVerifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface CompanyDetail {
  id: string;
  name: string;
  address: string | null;
  status: CompanyStatus;
  createdAt: string;
  updatedAt: string;
  admins: CompanyAdmin[];
  currentPackage: CurrentPackage | null;
  packageState: PackageState;
}

export interface PackageHistoryItem extends CompanyPackage {
  isCurrent: boolean;
  createdAt: string;
}

export interface CompanyListParams {
  page: number;
  limit: number;
  search?: string;
  packageState?: PackageState;
}
