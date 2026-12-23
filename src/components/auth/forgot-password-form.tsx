"use client";

import { Mail } from "lucide-react";
import Link from "next/link";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForgotPassword } from "@/hooks/auth/use-forgot-password";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";

export function ForgotPasswordForm({ loginPath = "/login" }: { loginPath?: string }) {
  const { mutate, isPending, isSuccess, variables: email, reset } = useForgotPassword();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(String(new FormData(e.currentTarget).get("email") ?? "").trim());
  };

  return (
    <div>
      {isSuccess ? (
        <div role="status">
          <AuthHeader title="Check your email">
            If <span className="font-medium text-foreground">{email}</span> has an account, we&apos;ve sent it a link to set a
            new password. The link works once and expires in 1 hour.
          </AuthHeader>
          <p className="mt-4 text-center text-sm text-muted-foreground">Nothing there? Check your spam folder, or wait a minute and try again.</p>
          <Button variant="outline" className="mt-6 h-12 w-full rounded-2xl text-base" onClick={reset}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <AuthHeader title="Forgot your password?">Enter your email and we&apos;ll send you a link to set a new one.</AuthHeader>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <FormField label="Email" htmlFor="email">
              <InputWithIcon icon={Mail}>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className="h-12 rounded-xl" required />
              </InputWithIcon>
            </FormField>
            <AuthSubmit busy={isPending} busyLabel="Sending…">
              Send link
            </AuthSubmit>
          </form>
        </>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link href={loginPath} className="font-medium text-brand-strong hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
