const KEY = "fleetnemt.pendingVerification";
export const RESEND_COOLDOWN_SECONDS = 60; // matches the backend

export interface PendingVerification {
  email: string;
  resendAt: number; // ms timestamp when "Resend" unlocks
}

/**
 * The email waiting for verification. sessionStorage: survives a refresh,
 * belongs to this tab, cleared when it closes, and never lands in the URL.
 */
export const pendingVerification = {
  get(): PendingVerification | null {
    try {
      return JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    } catch {
      return null;
    }
  },
  start(email: string, waitSeconds = RESEND_COOLDOWN_SECONDS) {
    const value: PendingVerification = { email, resendAt: Date.now() + waitSeconds * 1000 };
    sessionStorage.setItem(KEY, JSON.stringify(value));
  },
  clear() {
    sessionStorage.removeItem(KEY);
  },
};
