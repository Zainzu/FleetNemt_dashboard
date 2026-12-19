import type { User } from "@/types/auth";
import type { PackageState } from "@/types/package-state";
import { hasActivePackage } from "./has-active-package";

export function packageStateOf(user: User): PackageState {
  if (!user.currentPackage) return "NONE";
  return hasActivePackage(user) ? "ACTIVE" : "EXPIRED";
}
