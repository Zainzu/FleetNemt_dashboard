"use client";

import { useEffect } from "react";
import { endSession, refreshSession } from "@/lib/auth/session";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

/** Restores the session from the refresh cookie on every full page load. */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    refreshSession()
      .then(() => AuthService.me())
      .then(setUser)
      .catch(endSession); // no cookie, or it expired → status "guest"
  }, [setUser]);

  return children;
}
