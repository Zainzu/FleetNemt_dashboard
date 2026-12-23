"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShellSkeleton } from "@/components/layout/app-shell-skeleton";
import { homePath } from "@/lib/auth/home-path";
import { loginPathOf } from "@/lib/auth/login-path";
import { useAuthStore } from "@/store/auth-store";
import type { UserRole } from "@/types/auth";

/** Shows children only to logged-in users with an allowed role. UX only: the API enforces roles. */
export function RoleGuard({ allow, children }: { allow: UserRole[]; children: React.ReactNode }) {
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const allowed = status === "authenticated" && !!user && allow.includes(user.role);

  const loginPath = loginPathOf(allow[0]);

  useEffect(() => {
    if (status === "guest") router.replace(loginPath);
    else if (user && !allowed) router.replace(homePath(user));
  }, [status, user, allowed, loginPath, router]);

  return allowed ? children : <AppShellSkeleton />;
}
