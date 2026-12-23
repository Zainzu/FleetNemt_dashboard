"use client";

import { Building2, Loader2, MapPin } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFreshProfile } from "@/hooks/auth/use-fresh-profile";
import { useUpdateMyCompany } from "@/hooks/company/use-update-my-company";
import { useAuthStore } from "@/store/auth-store";
import { SettingsCard } from "./settings-card";

const INPUT = "h-11 rounded-xl bg-white text-sm";

/** A company admin's own company. */
export function CompanyCard() {
  useFreshProfile(); // a super admin may have edited it meanwhile
  const company = useAuthStore((s) => s.user?.company);
  const { mutate, isPending } = useUpdateMyCompany();
  if (!company) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    mutate({ name: text("name"), address: text("address") });
  };

  return (
    <SettingsCard title="Company" text="Your company's name and address.">
      {/* key: starts over with the new values when they change on the server */}
      <form key={`${company.name}|${company.address}`} onSubmit={handleSubmit} className="grid gap-5">
        <FormField label="Company name" htmlFor="companyName">
          <InputWithIcon icon={Building2}>
            <Input id="companyName" name="name" defaultValue={company.name} maxLength={100} autoComplete="organization" className={INPUT} required />
          </InputWithIcon>
        </FormField>
        <FormField label="Company address" htmlFor="companyAddress">
          <InputWithIcon icon={MapPin}>
            <Input id="companyAddress" name="address" defaultValue={company.address ?? ""} maxLength={255} autoComplete="street-address" className={INPUT} required />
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
