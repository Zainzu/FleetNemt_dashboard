import type { UserRole } from "@/types/auth";

/** Super admins have their own login page; everyone else on the web is a company admin. */
export const loginPathOf = (role?: UserRole) => (role === "SUPER_ADMIN" ? "/admin" : "/login");
