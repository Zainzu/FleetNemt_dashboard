import { create } from "zustand";
import type { User } from "@/types/auth";

type AuthStatus = "loading" | "authenticated" | "guest";

interface AuthState {
  status: AuthStatus;
  accessToken: string | null; // memory only: never persisted
  user: User | null;
  impersonationEnds: number | null; // ms timestamp by this computer's clock; null = not impersonating
  impersonationOver: boolean; // ended, but not exited yet: the API refuses everything else
  setAccessToken: (token: string) => void;
  setSession: (token: string, user: User) => void;
  setUser: (user: User) => void;
  setImpersonationOver: () => void;
  startLoading: () => void;
  clearSession: () => void;
}

const endsAt = ({ impersonation }: User) => (impersonation ? Date.now() + impersonation.secondsLeft * 1000 : null);
const SIGNED_OUT = { accessToken: null, user: null, impersonationEnds: null, impersonationOver: false };

export const useAuthStore = create<AuthState>()((set) => ({
  status: "loading",
  ...SIGNED_OUT,
  setAccessToken: (accessToken) => set({ accessToken }),
  setSession: (accessToken, user) => set({ accessToken, user, impersonationEnds: endsAt(user), status: "authenticated" }),
  setUser: (user) => set({ user, impersonationEnds: endsAt(user), status: "authenticated" }),
  setImpersonationOver: () => set({ impersonationOver: true }),
  startLoading: () => set({ ...SIGNED_OUT, status: "loading" }),
  clearSession: () => set({ ...SIGNED_OUT, status: "guest" }),
}));
