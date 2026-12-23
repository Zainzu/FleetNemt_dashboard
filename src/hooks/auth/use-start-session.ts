import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { homePath } from "@/lib/auth/home-path";
import { scheduleRefresh } from "@/lib/auth/session";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";
import type { TokenResponse } from "@/types/auth";

/** Finishes every kind of login: loads the full profile, stores the session and opens the user's home. */
export function useStartSession() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return async ({ accessToken, expiresIn }: TokenResponse) => {
    const store = useAuthStore.getState();
    store.setAccessToken(accessToken);
    const user = await AuthService.me(); // the login response has no package info
    queryClient.removeQueries(); // nothing cached for a previous user may show
    store.setSession(accessToken, user);
    scheduleRefresh(expiresIn);
    router.replace(homePath(user));
  };
}
