"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/auth/use-login";

export function LoginForm() {
  const { mutate, isPending, isSuccess } = useLogin();
  const busy = isPending || isSuccess; // stay busy until the redirect lands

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
      <Logo className="mx-auto mb-8 w-48 " />
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">Sign in to manage your fleet and trips.</p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className="h-11" required />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <PasswordInput id="password" name="password" autoComplete="current-password" placeholder="••••••••" className="h-11" required />
        </div>
        <Button type="submit" disabled={busy} className="mt-2 h-11 w-full text-sm">
          {busy && <Loader2 className="size-4 animate-spin" />}
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to FleetNemt?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Register your company
        </Link>
      </p>
    </div>
  );
}
