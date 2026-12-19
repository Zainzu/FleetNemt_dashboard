import type { User } from "@/types/auth";

/** Checks endsAt against now, so a package that runs out mid-session counts as expired. */
export const hasActivePackage = (user: User) =>
  !!user.currentPackage && new Date(user.currentPackage.endsAt).getTime() > Date.now();
