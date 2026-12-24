import type { UserRole } from "./auth";

export interface StartImpersonationInput {
  companyId: string;
  reason: string;
  password: string;
  code: string; // from the authenticator app
}

export type ImpersonationEndReason = "EXITED" | "EXPIRED" | "REPLACED" | "LOGIN_ENDED" | "ACCESS_REMOVED" | "COMPANY_BLOCKED";

export interface Impersonation {
  id: string;
  superAdmin: { id: string; name: string; email: string };
  company: { id: string; name: string };
  targetRole: UserRole;
  reason: string;
  ipAddress: string | null;
  userAgent: string | null;
  startedAt: string;
  expiresAt: string;
  endedAt: string | null; // null = still running
  endReason: ImpersonationEndReason | null;
  blockedCount: number;
}

export interface ImpersonationEvent {
  id: string;
  type: "STARTED" | "REQUEST" | "BLOCKED" | "ENDED";
  method: string | null;
  path: string | null;
  detail: string | null;
  ipAddress: string | null;
  createdAt: string;
}

export interface FailedStart {
  id: string;
  actor: { name: string; email: string; role: UserRole } | null; // null = not logged in
  companyId: string | null;
  company: { id: string; name: string } | null;
  detail: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}
