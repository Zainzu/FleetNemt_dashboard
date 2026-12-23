import type { Metadata } from "next";
import { AcceptInvitationForm } from "@/components/auth/accept-invitation-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = { title: "Set your password" };

/** Outside the (auth) group: the link must work even if someone else is logged in on this browser. */
export default function AcceptInvitationPage() {
  return (
    <AuthShell>
      <AcceptInvitationForm />
    </AuthShell>
  );
}
