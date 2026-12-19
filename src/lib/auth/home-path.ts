import type { User } from "@/types/auth";
import { hasActivePackage } from "./has-active-package";
import { ROLE_HOME } from "./role-home";

export const CHOOSE_PACKAGE_PATH = "/choose-package";

/** Where a logged-in user belongs: a company without an active package picks one first. */
export function homePath(user: User) {
  if (user.role === "COMPANY_ADMIN" && !hasActivePackage(user)) return CHOOSE_PACKAGE_PATH;
  return ROLE_HOME[user.role];
}
