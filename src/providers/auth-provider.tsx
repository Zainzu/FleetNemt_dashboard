"use client";

import { useEffect } from "react";
import { endSession, refreshSession } from "@/lib/auth/session";
import { onModeSwitched, reloadForNewMode } from "@/lib/auth/switch-mode";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

/** Restores the session from the refresh cookie on every full page load. */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    refreshSession()
      .then(() => AuthService.me())
      .then(setUser)
      .catch(() => {
        const { impersonationOver, status } = useAuthStore.getState();
        // Still logged in when an impersonation ran out: ImpersonationEnded lets them exit.
        if (!impersonationOver && status !== "guest") endSession(); // no cookie, or it expired
      });
  }, [setUser]);

  useEffect(() => {
    // The back button may show a page kept in memory from before a switch: load it again instead.
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) window.location.reload();
    };
    window.addEventListener("pageshow", handlePageShow);
    const stop = onModeSwitched(reloadForNewMode);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      stop();
    };
  }, []);

  return children;
}
