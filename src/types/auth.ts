import type { CurrentPackage } from "./company-package";

export type UserRole = "SUPER_ADMIN" | "COMPANY_ADMIN" | "DRIVER";

/** Set while a super admin impersonates the company. The names on User stay the super admin's own. */
export interface UserImpersonation {
  startedAt: string;
  expiresAt: string;
  secondsLeft: number; // when the profile was loaded
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  status: "ACTIVE" | "BLOCKED";
  companyId: string | null;
  company: { id: string; name: string; address: string | null; status: string } | null;
  currentPackage?: CurrentPackage | null; // only from /auth/me; null = never bought one
  impersonation?: UserImpersonation | null; // only from /auth/me
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface TokenResponse {
  accessToken: string;
  expiresIn: number; // access token lifetime, seconds
}

export interface LoginResponse extends TokenResponse {
  user: User;
}

export interface MfaSetup {
  uri: string; // for the QR code
  secret: string; // the same, to type in by hand
}

/** After a super admin's password: a short-lived pass for the code, no login yet. */
export interface AdminLoginStep {
  mfaToken: string;
  setup: MfaSetup | null; // set the first time, to link an authenticator app
}

export interface AdminLoginResponse extends LoginResponse {
  recoveryCodes: string[] | null; // only right after the first setup, never again
}

export interface VerifyAdminLoginPayload {
  mfaToken: string;
  code: string;
}

export interface MfaStatus {
  confirmedAt: string | null;
  recoveryCodesLeft: number;
}

/** Asked again before a super admin changes their two-step login. */
export interface ConfirmIdentityPayload {
  password: string;
  code: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  companyName: string;
  companyAddress: string;
}

export interface AcceptInvitationPayload {
  token: string;
  password: string;
}

export type ResetPasswordPayload = AcceptInvitationPayload;

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone: string; // empty removes it
}

export interface VerifyEmailPayload {
  email: string;
  code: string;
}
