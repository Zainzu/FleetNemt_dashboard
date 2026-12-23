"use client";

import Link from "next/link";
import { useAcceptInvitation } from "@/hooks/auth/use-accept-invitation";
import { NewPasswordFields, readNewPassword } from "./new-password-fields";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";

/** Opened from the invitation email. The token is in the URL #fragment, which browsers never send to a server. */
export function AcceptInvitationForm() {
  const { mutate, isPending, isSuccess } = useAcceptInvitation();
  const busy = isPending || isSuccess; // stay busy until the redirect lands

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = readNewPassword(new FormData(e.currentTarget));
    if (password === null) return;
    mutate({ token: window.location.hash.slice(1), password });
  };

  return (
    <div>
      <AuthHeader title="Set your password">Choose a password to finish setting up your company&apos;s account.</AuthHeader>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
        <NewPasswordFields />
        <AuthSubmit busy={busy} busyLabel="Saving…">
          Set password
        </AuthSubmit>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already set it?{" "}
        <Link href="/login" className="font-medium text-brand-strong hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
