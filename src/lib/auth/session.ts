import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

let inFlight: Promise<string> | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

/**
 * One refresh at a time, in this tab (inFlight) and across tabs (navigator.locks).
 * The backend ends the session if a refresh token is ever used twice.
 */
export function refreshSession(): Promise<string> {
  inFlight ??= lockedRefresh().finally(() => (inFlight = null));
  return inFlight;
}

/** Renew 1 minute before the access token expires. */
export function scheduleRefresh(expiresIn: number) {
  clearTimeout(timer);
  timer = setTimeout(
    () => refreshSession().catch(endSession),
    Math.max(expiresIn - 60, 10) * 1000,
  );
}

export function endSession() {
  clearTimeout(timer);
  useAuthStore.getState().clearSession();
}

async function lockedRefresh(): Promise<string> {
  return await navigator.locks.request("fleetnemt-refresh", async () => {
    const { accessToken, expiresIn } = await AuthService.refresh();
    useAuthStore.getState().setAccessToken(accessToken);
    scheduleRefresh(expiresIn);
    return accessToken;
  });
}
