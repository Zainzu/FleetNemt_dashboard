"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShellSkeleton } from "@/components/layout/app-shell-skeleton";
import { hasActivePackage } from "@/lib/auth/has-active-package";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { stateOfPackage } from "@/lib/package-state";
import { useAuthStore } from "@/store/auth-store";

/** Also open once the plan has ended: deactivating drivers may be needed to buy a smaller one. */
const DRIVERS_PATH = "/company/drivers";

/** Company pages need an active package: otherwise send the user to pick one. Use inside RoleGuard. */
export function PackageGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const ended = ["EXPIRED", "CANCELLED"].includes(stateOfPackage(user?.currentPackage));
  const active = !!user && (hasActivePackage(user) || (ended && pathname === DRIVERS_PATH));

  useEffect(() => {
    if (user && !active) router.replace(CHOOSE_PACKAGE_PATH);
  }, [user, active, router]);

  return active ? children : <AppShellSkeleton />;
}
