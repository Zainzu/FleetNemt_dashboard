"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FullPageLoader } from "@/components/full-page-loader";
import { homePath } from "@/lib/auth/home-path";
import { useAuthStore } from "@/store/auth-store";

/** The bare domain: wait for the session check, then go to the role's home or to login. */
export function HomeRedirect() {
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (status === "guest") router.replace("/login");
    else if (status === "authenticated" && user) router.replace(homePath(user));
  }, [status, user, router]);

  return <FullPageLoader />;
}
