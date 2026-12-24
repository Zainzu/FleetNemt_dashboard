import { useAuthStore } from "@/store/auth-store";

/** To hide what the API refuses while impersonating. Hiding is only a courtesy: the API decides. */
export const useIsImpersonating = () => useAuthStore((s) => !!s.user?.impersonation);
