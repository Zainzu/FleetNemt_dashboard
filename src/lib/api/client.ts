import axios, { type InternalAxiosRequestConfig } from "axios";
import { endSession, refreshSession } from "@/lib/auth/session";
import { reloadForNewMode } from "@/lib/auth/switch-mode";
import { useAuthStore } from "@/store/auth-store";

// A 401 from these means "log in again", not "refresh and retry".
const NO_RETRY = ["/auth/web/login", "/auth/admin/login", "/auth/refresh", "/auth/logout"];

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true, // lets the browser store and send the refresh cookie
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(undefined, async (error) => {
  // Impersonation was started or exited in another tab: this page belongs to the old mode.
  if (error.response?.data?.errorCode === "SESSION_MODE_CHANGED") {
    reloadForNewMode();
    throw error;
  }
  if (error.response?.data?.errorCode === "IMPERSONATION_ENDED") {
    useAuthStore.getState().setImpersonationOver();
    throw error;
  }

  // The package ran out: reload the profile so the package guard sends the user to choose one.
  if (error.response?.status === 403 && error.response.data?.errorCode === "NO_ACTIVE_PACKAGE") {
    import("@/services/auth.service") // dynamic: the service imports this file
      .then(({ AuthService }) => AuthService.me())
      .then((user) => useAuthStore.getState().setUser(user))
      .catch(() => {});
    throw error;
  }

  const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
  if (!original || error.response?.status !== 401 || original._retry || NO_RETRY.includes(original.url ?? "")) {
    throw error;
  }

  original._retry = true;
  try {
    await refreshSession();
    return api(original); // the request interceptor adds the new token
  } catch {
    endSession();
    throw error;
  }
});
