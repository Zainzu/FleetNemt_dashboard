"use client";

import { ShieldAlert } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { ChangePasswordCard } from "./change-password-card";
import { ProfileCard } from "./profile-card";

/** The user's own account, for both roles. `children` holds the cards only one role has. */
export function SettingsView({ children }: { children?: React.ReactNode }) {
  const impersonating = useIsImpersonating();

  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Settings" text="Manage your account." />
      {impersonating ? (
        <section className="mt-8 rounded-2xl border border-border/70 bg-white">
          <EmptyState icon={ShieldAlert} title="Not available while impersonating" text="Profiles, passwords and company details can only be changed by the company, or from your own account." />
        </section>
      ) : (
        <div className="mt-8 grid max-w-2xl gap-6">
          <ProfileCard />
          {children}
          <ChangePasswordCard />
        </div>
      )}
    </div>
  );
}
