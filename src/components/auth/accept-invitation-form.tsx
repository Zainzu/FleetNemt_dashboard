"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useAcceptInvitation } from "@/hooks/auth/use-accept-invitation";
import { NewPasswordFields, readNewPassword } from "./new-password-fields";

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
    <div className="py-8">
      <Logo className="mb-8 w-36" />
      <h1 className="text-2xl font-semibold tracking-tight">Set your password</h1>
      <p className="mt-1 text-sm text-muted-foreground">Choose a password to finish setting up your company&apos;s account.</p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
        <NewPasswordFields />
        <Button type="submit" disabled={busy} className="mt-2 h-11 w-full text-sm">
          {busy && <Loader2 className="size-4 animate-spin" />}
          {busy ? "Saving…" : "Set password"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already set it?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
