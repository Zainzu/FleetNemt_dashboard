"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/auth/use-logout";
import { useResetPassword } from "@/hooks/auth/use-reset-password";
import { useAuthStore } from "@/store/auth-store";
import { NewPasswordFields, readNewPassword } from "./new-password-fields";

/** Opened from the reset email, by drivers too. The token is in the URL #fragment, which browsers never send to a server. */
export function ResetPasswordForm() {
  const { mutate, data, isPending } = useResetPassword();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = readNewPassword(new FormData(e.currentTarget));
    if (password !== null) mutate({ token: window.location.hash.slice(1), password });
  };

  return (
    <div className="py-8">
      <Logo className="mb-8 w-36" />
      {data ? (
        <div role="status">
          <h1 className="text-2xl font-semibold tracking-tight">Password changed</h1>
          {data.role === "DRIVER" ? (
            <p className="mt-1 text-sm text-muted-foreground">Open the FleetNemt driver app and log in with your new password.</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-muted-foreground">You can now sign in with your new password.</p>
              <SignInButton />
            </>
          )}
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-tight">Set a new password</h1>
          <p className="mt-1 text-sm text-muted-foreground">You&apos;ll be signed out on all your devices.</p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <NewPasswordFields label="New password" />
            <Button type="submit" disabled={isPending} className="mt-2 h-11 w-full text-sm">
              {isPending && <Loader2 className="size-4 animate-spin" />}
              {isPending ? "Saving…" : "Save password"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Link expired?{" "}
            <Link href="/forgot-password" className="font-medium text-primary hover:underline">
              Request a new one
            </Link>
          </p>
        </>
      )}
    </div>
  );
}

/** Someone still logged in on this browser is logged out first, or the login page would skip to their dashboard. */
function SignInButton() {
  const loggedIn = useAuthStore((s) => s.status === "authenticated");
  const { mutate: logout, isPending } = useLogout();

  if (loggedIn) {
    return (
      <Button className="mt-6 h-11 w-full text-sm" disabled={isPending} onClick={() => logout()}>
        Sign in
      </Button>
    );
  }
  return (
    <Button className="mt-6 h-11 w-full text-sm" nativeButton={false} render={<Link href="/login" />}>
      Sign in
    </Button>
  );
}
