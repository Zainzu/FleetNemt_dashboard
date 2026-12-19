import { api } from "@/lib/api/client";
import type { ApiSuccess } from "@/types/api";
import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  TokenResponse,
  User,
  VerifyEmailPayload,
} from "@/types/auth";

export const AuthService = {
  async login(payload: LoginPayload) {
    const { data } = await api.post<ApiSuccess<LoginResponse>>("/auth/web/login", payload);
    return data.data;
  },

  // No body: the browser sends the httpOnly refresh cookie itself.
  async refresh() {
    const { data } = await api.post<ApiSuccess<TokenResponse>>("/auth/refresh");
    return data.data;
  },

  async me() {
    const { data } = await api.get<ApiSuccess<User>>("/auth/me");
    return data.data;
  },

  async logout() {
    await api.post("/auth/logout");
  },

  async register(payload: RegisterPayload) {
    const { data } = await api.post<ApiSuccess<{ email: string }>>("/auth/register", payload);
    return data.data;
  },

  // Also logs the user in: returns tokens + user and sets the refresh cookie.
  async verifyEmail(payload: VerifyEmailPayload) {
    const { data } = await api.post<ApiSuccess<LoginResponse>>("/auth/verify-email", payload);
    return data.data;
  },

  async resendVerification(email: string) {
    await api.post("/auth/resend-verification", { email });
  },
};
