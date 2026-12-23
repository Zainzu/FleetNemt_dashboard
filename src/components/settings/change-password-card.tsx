"use client";

import { Loader2, Lock } from "lucide-react";
import { NewPasswordFields, readNewPassword } from "@/components/auth/new-password-fields";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { useChangePassword } from "@/hooks/auth/use-change-password";
import { SettingsCard } from "./settings-card";

export function ChangePasswordCard() {
  const { mutate, isPending } = useChangePassword();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    const newPassword = readNewPassword(form);
    if (newPassword === null) return;
    mutate(
      { currentPassword: String(form.get("currentPassword") ?? ""), newPassword },
      { onSuccess: () => element.reset() },
    );
  };

  return (
    <SettingsCard title="Password" text="Changing it signs you out on your other devices.">
      <form onSubmit={handleSubmit} className="grid gap-5">
        <FormField label="Current password" htmlFor="currentPassword">
          <InputWithIcon icon={Lock}>
            <PasswordInput id="currentPassword" name="currentPassword" maxLength={128} autoComplete="current-password" className="h-11" required />
          </InputWithIcon>
        </FormField>
        <NewPasswordFields label="New password" />
        <Button type="submit" className="h-11 justify-self-start rounded-xl px-5" disabled={isPending}>
          {isPending && <Loader2 className="size-4 animate-spin" />}
          Change password
        </Button>
      </form>
    </SettingsCard>
  );
}
