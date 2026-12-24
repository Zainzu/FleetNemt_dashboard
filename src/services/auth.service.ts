import { api } from "@/lib/api/client";
import type { ApiSuccess } from "@/types/api";
import type {
  AcceptInvitationPayload,
  AdminLoginResponse,
  AdminLoginStep,
  ChangePasswordPayload,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  ResetPasswordPayload,
  TokenResponse,
  UpdateProfilePayload,
  User,
  UserRole,
  VerifyAdminLoginPayload,
  VerifyEmailPayload,
} from "@/types/auth";

export const AuthService = {
  /** Company admins. Each login page has its own endpoint, which refuses the other kind of account. */
  async login(payload: LoginPayload) {
    const { data } = await api.post<ApiSuccess<LoginResponse>>("/auth/web/login", payload);
    return data.data;
  },

  /** Super admins, step 1: only checks the password. */
  async adminLogin(payload: LoginPayload) {
    const { data } = await api.post<ApiSuccess<AdminLoginStep>>("/auth/admin/login", payload);
    return data.data;
  },

  /** Step 2: the code logs in. */
  async verifyAdminLogin(payload: VerifyAdminLoginPayload) {
    const { data } = await api.post<ApiSuccess<AdminLoginResponse>>("/auth/admin/login/verify", payload);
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

  // An invited company admin sets their password; also logs them in.
  async acceptInvitation(payload: AcceptInvitationPayload) {
    const { data } = await api.post<ApiSuccess<LoginResponse>>("/auth/accept-invitation", payload);
    return data.data;
  },

  // Succeeds whether or not the account exists.
  async forgotPassword(email: string) {
    await api.post("/auth/forgot-password", { email });
  },

  /** Doesn't log in. Returns whose password it was: drivers continue in their app. */
  async resetPassword(payload: ResetPasswordPayload) {
    const { data } = await api.post<ApiSuccess<{ role: UserRole }>>("/auth/reset-password", payload);
    return data.data;
  },

  /** Signs out the user's other devices. */
  async changePassword(payload: ChangePasswordPayload) {
    await api.post("/auth/change-password", payload);
  },

  async updateProfile(payload: UpdateProfilePayload) {
    const { data } = await api.patch<ApiSuccess<User>>("/auth/me", payload);
    return data.data;
  },

  async resendVerification(email: string) {
    await api.post("/auth/resend-verification", { email });
  },
};
