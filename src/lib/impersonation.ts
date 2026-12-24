import type { Impersonation, ImpersonationEndReason } from "@/types/impersonation";

export const END_LABEL: Record<ImpersonationEndReason, string> = {
  EXITED: "Exited",
  EXPIRED: "Time ran out",
  REPLACED: "Started another one",
  LOGIN_ENDED: "Logged out",
  ACCESS_REMOVED: "Super Admin access removed",
  COMPANY_BLOCKED: "Company blocked",
};

/** "Chrome on Windows": enough to recognise a device. The full text is kept in the log. */
export function deviceName(userAgent: string | null) {
  if (!userAgent) return "Unknown device";
  const browser = [["Edg/", "Edge"], ["OPR/", "Opera"], ["Firefox/", "Firefox"], ["Chrome/", "Chrome"], ["Safari/", "Safari"]].find(([key]) => userAgent.includes(key))?.[1];
  const system = [["Windows", "Windows"], ["Android", "Android"], ["iPhone", "iPhone"], ["iPad", "iPad"], ["Mac OS", "Mac"], ["Linux", "Linux"]].find(([key]) => userAgent.includes(key))?.[1];
  if (!browser && !system) return userAgent.slice(0, 40);
  return [browser ?? "Browser", system].filter(Boolean).join(" on ");
}

export const isRunning = ({ endedAt }: Impersonation) => !endedAt;
