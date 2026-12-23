"use client";

import { Lock, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { PasswordInput } from "@/components/password-input";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/hooks/auth/use-login";
import { AuthHeader } from "./auth-header";
import type { AuthPortal } from "./auth-intro";
import { AuthSubmit } from "./auth-submit";
import { AuthTabs } from "./auth-tabs";

/** Company admins sign in at /login and super admins at /admin. Each page only accepts its own accounts. */
export function LoginForm({ portal = "company" }: { portal?: AuthPortal }) {
  const { mutate, isPending, isSuccess } = useLogin(portal);
  const busy = isPending || isSuccess; // stay busy until the redirect lands
  const isAdmin = portal === "admin";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    mutate({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
  };

  return (
    <div>
      <AuthHeader title={isAdmin ? "Super Admin" : "Welcome Back!"}>
        {isAdmin ? "Sign in to the FleetNemt control center" : "Sign in to your FleetNemt account"}
      </AuthHeader>
      {!isAdmin && <AuthTabs current="login" />}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
        <FormField label="Email Address" htmlFor="email">
          <InputWithIcon icon={Mail}>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="Enter your email" className="h-12 rounded-xl" required />
          </InputWithIcon>
        </FormField>
        <FormField label="Password" htmlFor="password">
          <InputWithIcon icon={Lock}>
            <PasswordInput id="password" name="password" autoComplete="current-password" placeholder="Enter your password" className="h-12 rounded-xl" required />
          </InputWithIcon>
        </FormField>
        <Link
          href={isAdmin ? "/admin/forgot-password" : "/forgot-password"}
          className="justify-self-end text-sm font-medium text-brand-strong hover:underline"
        >
          Forgot Password?
        </Link>
        <AuthSubmit busy={busy} busyLabel="Signing in…">
          Sign In
        </AuthSubmit>
      </form>

      {isAdmin ? (
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="size-4" />
          For FleetNemt staff only
        </p>
      ) : (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-brand-strong hover:underline">
            Sign Up Now
          </Link>
        </p>
      )}
    </div>
  );
}
