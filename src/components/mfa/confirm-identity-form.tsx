"use client";

import { Loader2 } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ConfirmIdentityPayload } from "@/types/auth";

/** Password and code again, before two-step login can be changed. */
export function ConfirmIdentityForm({ busy, onSubmit }: { busy: boolean; onSubmit: (payload: ConfirmIdentityPayload) => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    onSubmit({ password: String(form.get("password")), code: String(form.get("code")).trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <FormField label="Your password" htmlFor="mfa-password">
        <PasswordInput id="mfa-password" name="password" autoComplete="current-password" maxLength={128} required className="h-11 rounded-xl bg-white text-sm" />
      </FormField>
      <FormField label="Authenticator code" htmlFor="mfa-code" hint="Or a recovery code, if you no longer have your phone.">
        <Input id="mfa-code" name="code" autoComplete="one-time-code" maxLength={32} minLength={6} required className="h-11 rounded-xl bg-white" />
      </FormField>
      <Button type="submit" className="h-11 rounded-xl" disabled={busy}>
        {busy && <Loader2 className="size-4 animate-spin" />}
        Continue
      </Button>
    </form>
  );
}
