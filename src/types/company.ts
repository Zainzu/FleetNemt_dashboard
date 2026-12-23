import type { CompanyPackage, CurrentPackage } from "./company-package";
import type { PackageState } from "./package-state";

export type CompanyStatus = "ACTIVE" | "SUSPENDED" | "DEACTIVATED";

interface PackageSummary {
  packageName: string;
  maxDrivers: number;
  startsAt: string;
  endsAt: string;
  pausedAt: string | null;
  cancelledAt: string | null;
}

export interface CompanyListItem {
  id: string;
  name: string;
  address: string | null;
  status: CompanyStatus;
  createdAt: string;
  admin: { id: string; firstName: string; lastName: string; email: string; phone: string | null } | null;
  currentPackage: PackageSummary | null;
  packageState: PackageState;
  activeDrivers: number; // each one uses a package seat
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
  invitationPending: boolean; // invited by a super admin, hasn't set a password yet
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
  activeDrivers: number;
}

export interface PackageHistoryItem extends CompanyPackage {
  isCurrent: boolean;
  createdAt: string;
}

export interface CompanyListParams {
  page: number;
  limit: number;
  search?: string;
  status?: CompanyStatus;
  packageState?: PackageState;
}

export interface UpdateCompanyInput {
  name: string;
  address: string;
}

/** The admin is emailed a link to set their own password. */
export interface CreateCompanyInput extends UpdateCompanyInput {
  adminFirstName: string;
  adminLastName: string;
  adminEmail: string;
  adminPhone?: string;
}

export interface InvitationResult {
  adminEmail: string;
  invitationEmailSent: boolean;
}

/** What a super admin can do to a company's current package. */
export type SubscriptionAction = "EXTENDED" | "PAUSED" | "RESUMED" | "CANCELLED";

export interface UpdateSubscriptionInput {
  action: SubscriptionAction;
  days?: number; // EXTENDED only
  reason?: string;
}

export interface SubscriptionChange {
  id: string;
  action: SubscriptionAction | "ACTIVATED";
  days: number | null;
  endsAt: string; // the end date after the change
  reason: string | null;
  createdAt: string;
  packageName: string;
  changedBy: { id: string; firstName: string; lastName: string };
}

export interface CompanyStatusChange {
  id: string;
  fromStatus: CompanyStatus;
  toStatus: CompanyStatus;
  reason: string | null;
  createdAt: string;
  changedBy: { id: string; firstName: string; lastName: string };
}
