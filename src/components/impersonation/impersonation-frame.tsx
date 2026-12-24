"use client";

import { useAuthStore } from "@/store/auth-store";
import { ImpersonationBanner } from "./impersonation-banner";
import { ImpersonationEnded } from "./impersonation-ended";

/** Around every page, so no layout can forget the banner. Shows nothing extra to anyone else. */
export function ImpersonationFrame({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const endsAt = useAuthStore((s) => s.impersonationEnds);
  const over = useAuthStore((s) => s.impersonationOver);

  if (over) return <ImpersonationEnded />;
  return (
    <>
      {user && endsAt && <ImpersonationBanner user={user} endsAt={endsAt} />}
      {children}
    </>
  );
}
