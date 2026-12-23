import type { UserRole } from "./auth";
import type { CompanyStatus } from "./company";

/** Whether a user can log in, and if not, why. */
export type UserAccess = "ACTIVE" | "PENDING" | "DEACTIVATED" | "COMPANY_BLOCKED" | "NO_SUBSCRIPTION";

export interface UserListItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  lastLoginAt: string | null;
  createdAt: string;
  company: { id: string; name: string; status: CompanyStatus } | null; // null for super admins
  access: UserAccess;
}

export interface UserListParams {
  page: number;
  limit: number;
  search?: string;
  role?: UserRole;
  access?: UserAccess;
}
