import { useAuthStore } from "@/store/auth-store";

const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel("fleetnemt-session-mode");

/**
 * Loads the app afresh after the login switched between the super admin's own account and a company,
 * so nothing of the one stays in memory for the other. The server decides what the new page may see.
 */
export function reloadForNewMode() {
  // First, so the copy the browser keeps for its back button shows no data.
  useAuthStore.getState().startLoading();
  // Not while a refresh is running (see refreshSession): its new cookie would be lost.
  void navigator.locks.request("fleetnemt-refresh", () => window.location.replace("/"));
}

/** Also reloads the other tabs, which share this login. */
export function switchMode() {
  channel?.postMessage(null);
  reloadForNewMode();
}

/** Calls back when another tab switched. Returns the function to stop. */
export function onModeSwitched(callback: () => void) {
  channel?.addEventListener("message", callback);
  return () => channel?.removeEventListener("message", callback);
}
