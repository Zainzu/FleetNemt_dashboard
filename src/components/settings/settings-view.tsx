import { PageHeader } from "@/components/page-header";
import { ChangePasswordCard } from "./change-password-card";
import { ProfileCard } from "./profile-card";

/** The user's own account. Same page for super admins and company admins. */
export function SettingsView() {
  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Settings" text="Your own details and password." />
      <div className="mt-8 grid max-w-2xl gap-6">
        <ProfileCard />
        <ChangePasswordCard />
      </div>
    </div>
  );
}
