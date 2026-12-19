import { create } from "zustand";
import type { User } from "@/types/auth";

type AuthStatus = "loading" | "authenticated" | "guest";

interface AuthState {
  status: AuthStatus;
  accessToken: string | null; // memory only: never persisted
  user: User | null;
  setAccessToken: (token: string) => void;
  setSession: (token: string, user: User) => void;
  setUser: (user: User) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  status: "loading",
  accessToken: null,
  user: null,
  setAccessToken: (accessToken) => set({ accessToken }),
  setSession: (accessToken, user) => set({ accessToken, user, status: "authenticated" }),
  setUser: (user) => set({ user, status: "authenticated" }),
  clearSession: () => set({ accessToken: null, user: null, status: "guest" }),
}));
