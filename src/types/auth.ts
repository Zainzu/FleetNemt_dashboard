import type { CurrentPackage } from "./company-package";

export type UserRole = "SUPER_ADMIN" | "COMPANY_ADMIN" | "DRIVER";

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
