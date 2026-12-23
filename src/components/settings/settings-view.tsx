import { PageHeader } from "@/components/page-header";
import { ChangePasswordCard } from "./change-password-card";
import { ProfileCard } from "./profile-card";

/** The user's own account, for both roles. `children` holds the cards only one role has. */
export function SettingsView({ children }: { children?: React.ReactNode }) {
  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Settings" text="Manage your account." />
      <div className="mt-8 grid max-w-2xl gap-6">
        <ProfileCard />
        {children}
        <ChangePasswordCard />
      </div>
    </div>
  );
}
