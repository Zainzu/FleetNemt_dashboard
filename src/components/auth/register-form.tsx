"use client";

import { Building2, Lock, Mail, MapPin, Phone, UserRound } from "lucide-react";
import Link from "next/link";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { PasswordInput } from "@/components/password-input";
import { Input } from "@/components/ui/input";
import { useRegister } from "@/hooks/auth/use-register";
import type { RegisterPayload } from "@/types/auth";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";
import { AuthTabs } from "./auth-tabs";

const INPUT = "h-12 rounded-xl";

export function RegisterForm() {
  const { mutate, isPending, isSuccess } = useRegister();
  const busy = isPending || isSuccess; // stay busy until the redirect lands

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(readForm(new FormData(e.currentTarget)));
  };

  return (
    <div>
      <AuthHeader title="Create Your Account">Register your company and start managing your fleet</AuthHeader>
      <AuthTabs current="register" />

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" htmlFor="firstName">
            <InputWithIcon icon={UserRound}>
              <Input id="firstName" name="firstName" maxLength={50} autoComplete="given-name" placeholder="John" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Last name" htmlFor="lastName">
            <InputWithIcon icon={UserRound}>
              <Input id="lastName" name="lastName" maxLength={50} autoComplete="family-name" placeholder="Smith" className={INPUT} required />
            </InputWithIcon>
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Work email" htmlFor="email">
            <InputWithIcon icon={Mail}>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Phone (optional)" htmlFor="phone">
            <InputWithIcon icon={Phone}>
              <Input id="phone" name="phone" type="tel" maxLength={20} autoComplete="tel" placeholder="+1 555 123 4567" className={INPUT} />
            </InputWithIcon>
          </FormField>
        </div>

        <FormField label="Password" htmlFor="password" hint="At least 8 characters.">
          <InputWithIcon icon={Lock}>
            <PasswordInput id="password" name="password" minLength={8} maxLength={128} autoComplete="new-password" placeholder="••••••••" className={INPUT} required />
          </InputWithIcon>
        </FormField>

        <FormField label="Company name" htmlFor="companyName">
          <InputWithIcon icon={Building2}>
            <Input id="companyName" name="companyName" maxLength={100} autoComplete="organization" placeholder="Acme Transport LLC" className={INPUT} required />
          </InputWithIcon>
        </FormField>

        <FormField label="Company address" htmlFor="companyAddress">
          <InputWithIcon icon={MapPin}>
            <Input id="companyAddress" name="companyAddress" maxLength={255} autoComplete="street-address" placeholder="12 Main St, Dallas, TX" className={INPUT} required />
          </InputWithIcon>
        </FormField>

        <AuthSubmit busy={busy} busyLabel="Creating account…">
          Sign Up
        </AuthSubmit>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-strong hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}

function readForm(form: FormData): RegisterPayload {
  const text = (key: string) => String(form.get(key) ?? "").trim();
  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    email: text("email"),
    phone: text("phone") || undefined,
    password: String(form.get("password") ?? ""), // never trim a password
    companyName: text("companyName"),
    companyAddress: text("companyAddress"),
  };
}
