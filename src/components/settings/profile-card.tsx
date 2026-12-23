"use client";

import { Loader2, Mail, Phone, UserRound } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUpdateProfile } from "@/hooks/auth/use-update-profile";
import { useAuthStore } from "@/store/auth-store";
import { SettingsCard } from "./settings-card";

const INPUT = "h-11 rounded-xl bg-white text-sm";

export function ProfileCard() {
  const user = useAuthStore((s) => s.user);
  const { mutate, isPending } = useUpdateProfile();
  if (!user) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    mutate({ firstName: text("firstName"), lastName: text("lastName"), phone: text("phone") });
  };

  return (
    <SettingsCard title="Profile" text="Your name and phone number.">
      <form onSubmit={handleSubmit} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="First name" htmlFor="firstName">
            <InputWithIcon icon={UserRound}>
              <Input id="firstName" name="firstName" defaultValue={user.firstName} maxLength={50} autoComplete="given-name" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Last name" htmlFor="lastName">
            <InputWithIcon icon={UserRound}>
              <Input id="lastName" name="lastName" defaultValue={user.lastName} maxLength={50} autoComplete="family-name" className={INPUT} required />
            </InputWithIcon>
          </FormField>
        </div>
        <FormField label="Email" htmlFor="email" hint="You log in with this email. It can't be changed here.">
          <InputWithIcon icon={Mail}>
            <Input id="email" type="email" value={user.email} className={INPUT} disabled />
          </InputWithIcon>
        </FormField>
        <FormField label="Phone (optional)" htmlFor="phone">
          <InputWithIcon icon={Phone}>
            <Input id="phone" name="phone" type="tel" defaultValue={user.phone ?? ""} maxLength={20} autoComplete="tel" placeholder="+1 555 123 4567" className={INPUT} />
          </InputWithIcon>
        </FormField>
        <Button type="submit" className="h-11 justify-self-start rounded-xl px-5" disabled={isPending}>
          {isPending && <Loader2 className="size-4 animate-spin" />}
          Save changes
        </Button>
      </form>
    </SettingsCard>
  );
}
