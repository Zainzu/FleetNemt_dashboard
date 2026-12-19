"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShellSkeleton } from "@/components/layout/app-shell-skeleton";
import { hasActivePackage } from "@/lib/auth/has-active-package";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { useAuthStore } from "@/store/auth-store";

/** Company pages need an active package: otherwise send the user to pick one. Use inside RoleGuard. */
export function PackageGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const active = !!user && hasActivePackage(user);

  useEffect(() => {
    if (user && !active) router.replace(CHOOSE_PACKAGE_PATH);
  }, [user, active, router]);

  return active ? children : <AppShellSkeleton />;
}
