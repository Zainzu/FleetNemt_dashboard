"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoginFormSkeleton } from "./login-form-skeleton";
import { homePath } from "@/lib/auth/home-path";
import { useAuthStore } from "@/store/auth-store";

/** Login and other guest pages: a logged-in user is sent to their dashboard. */
export function GuestGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (status === "authenticated" && user) router.replace(homePath(user));
  }, [status, user, router]);

  // Keep the form on screen while a successful login redirects.
  return status === "loading" ? <LoginFormSkeleton /> : children;
}
