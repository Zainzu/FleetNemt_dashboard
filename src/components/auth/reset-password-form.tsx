"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/auth/use-logout";
import { useResetPassword } from "@/hooks/auth/use-reset-password";
import { loginPathOf } from "@/lib/auth/login-path";
import { useAuthStore } from "@/store/auth-store";
import { NewPasswordFields, readNewPassword } from "./new-password-fields";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";

/** Opened from the reset email, by drivers too. The token is in the URL #fragment, which browsers never send to a server. */
export function ResetPasswordForm() {
  const { mutate, data, isPending } = useResetPassword();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = readNewPassword(new FormData(e.currentTarget));
    if (password !== null) mutate({ token: window.location.hash.slice(1), password });
  };

  return (
    <div>
      {data ? (
        <div role="status">
          <AuthHeader title="Password changed" />
          {data.role === "DRIVER" ? (
            <p className="mt-2 text-center text-muted-foreground">Open the FleetNemt driver app and log in with your new password.</p>
          ) : (
            <>
              <p className="mt-2 text-center text-muted-foreground">You can now sign in with your new password.</p>
              <SignInButton loginPath={loginPathOf(data.role)} />
            </>
          )}
        </div>
      ) : (
        <>
          <AuthHeader title="Set a new password">You&apos;ll be signed out on all your devices.</AuthHeader>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <NewPasswordFields label="New password" />
            <AuthSubmit busy={isPending} busyLabel="Saving…">
              Save password
            </AuthSubmit>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Link expired?{" "}
            <Link href="/forgot-password" className="font-medium text-brand-strong hover:underline">
              Request a new one
            </Link>
          </p>
        </>
      )}
    </div>
  );
}

/** Someone still logged in on this browser is logged out first, or the login page would skip to their dashboard. */
function SignInButton({ loginPath }: { loginPath: string }) {
  const loggedIn = useAuthStore((s) => s.status === "authenticated");
  const { mutate: logout, isPending } = useLogout(loginPath);

  if (loggedIn) {
    return (
      <Button className="mt-6 h-12 w-full rounded-2xl text-base" disabled={isPending} onClick={() => logout()}>
        Sign in
      </Button>
    );
  }
  return (
    <Button className="mt-6 h-12 w-full rounded-2xl text-base" nativeButton={false} render={<Link href={loginPath} />}>
      Sign in
    </Button>
  );
}
