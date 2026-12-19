import type { UserRole } from "@/types/auth";

/** Where each role lands after login. */
export const ROLE_HOME: Record<UserRole, string> = {
  SUPER_ADMIN: "/admin/dashboard",
  COMPANY_ADMIN: "/company/dashboard",
  DRIVER: "/login", // drivers can't log in on web: the backend rejects them
};
