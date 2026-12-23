"use client";

import { Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForgotPassword } from "@/hooks/auth/use-forgot-password";

export function ForgotPasswordForm() {
  const { mutate, isPending, isSuccess, variables: email, reset } = useForgotPassword();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(String(new FormData(e.currentTarget).get("email") ?? "").trim());
  };

  return (
    <div className="py-8">
      <Logo className="mb-8 w-36" />
      {isSuccess ? (
        <div role="status">
          <h1 className="text-2xl font-semibold tracking-tight">Check your email</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            If <span className="font-medium text-foreground">{email}</span> has an account, we&apos;ve sent it a link to set a
            new password. The link works once and expires in 1 hour.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">Nothing there? Check your spam folder, or wait a minute and try again.</p>
          <Button variant="outline" className="mt-6 h-11 w-full text-sm" onClick={reset}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-tight">Forgot your password?</h1>
          <p className="mt-1 text-sm text-muted-foreground">Enter your email and we&apos;ll send you a link to set a new one.</p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <FormField label="Email" htmlFor="email">
              <InputWithIcon icon={Mail}>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className="h-11" required />
              </InputWithIcon>
            </FormField>
            <Button type="submit" disabled={isPending} className="mt-2 h-11 w-full text-sm">
              {isPending && <Loader2 className="size-4 animate-spin" />}
              {isPending ? "Sending…" : "Send link"}
            </Button>
          </form>
        </>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
