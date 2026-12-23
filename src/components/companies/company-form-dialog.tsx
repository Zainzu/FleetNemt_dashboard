"use client";

import { Building2, Loader2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCreateCompany } from "@/hooks/company/use-create-company";
import { useUpdateCompany } from "@/hooks/company/use-update-company";

const INPUT = "h-11 rounded-xl bg-white text-sm";

export interface EditableCompany {
  id: string;
  name: string;
  address: string | null;
}

interface CompanyFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company?: EditableCompany; // given = edit, missing = add
}

/** Edits a company's name and address, or adds a company and invites its admin. */
export function CompanyFormDialog({ open, onOpenChange, company }: CompanyFormDialogProps) {
  const create = useCreateCompany();
  const update = useUpdateCompany(company?.id ?? "");
  const isPending = create.isPending || update.isPending;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const details = { name: text("name"), address: text("address") };
    const onSuccess = () => onOpenChange(false);

    if (company) {
      update.mutate(details, { onSuccess });
      return;
    }
    create.mutate(
      {
        ...details,
        adminFirstName: text("adminFirstName"),
        adminLastName: text("adminLastName"),
        adminEmail: text("adminEmail"),
        adminPhone: text("adminPhone") || undefined,
      },
      { onSuccess },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] text-white shadow-md shadow-blue-900/20">
            <Building2 className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">{company ? "Edit company" : "Add company"}</DialogTitle>
            <DialogDescription>
              {company ? "Update the company's name and address." : "We'll email the admin a link to set their password."}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* key: a fresh form per company, so fields never keep old values */}
        <form key={company?.id ?? "new"} id="company-form" onSubmit={handleSubmit} className="grid gap-5 px-7 py-7">
          <FormField label="Company name" htmlFor="name">
            <InputWithIcon icon={Building2}>
              <Input id="name" name="name" defaultValue={company?.name} maxLength={100} placeholder="Acme Transport LLC" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Company address" htmlFor="address">
            <InputWithIcon icon={MapPin}>
              <Input id="address" name="address" defaultValue={company?.address ?? ""} maxLength={255} placeholder="12 Main St, Dallas, TX" className={INPUT} required />
            </InputWithIcon>
          </FormField>

          {!company && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Admin first name" htmlFor="adminFirstName">
                  <InputWithIcon icon={UserRound}>
                    <Input id="adminFirstName" name="adminFirstName" maxLength={50} placeholder="John" className={INPUT} required />
                  </InputWithIcon>
                </FormField>
                <FormField label="Admin last name" htmlFor="adminLastName">
                  <InputWithIcon icon={UserRound}>
                    <Input id="adminLastName" name="adminLastName" maxLength={50} placeholder="Smith" className={INPUT} required />
                  </InputWithIcon>
                </FormField>
              </div>
              <FormField label="Admin email" htmlFor="adminEmail" hint="They'll use this to log in.">
                <InputWithIcon icon={Mail}>
                  <Input id="adminEmail" name="adminEmail" type="email" placeholder="admin@company.com" className={INPUT} required />
                </InputWithIcon>
              </FormField>
              <FormField label="Admin phone (optional)" htmlFor="adminPhone">
                <InputWithIcon icon={Phone}>
                  <Input id="adminPhone" name="adminPhone" type="tel" maxLength={20} placeholder="+1 555 123 4567" className={INPUT} />
                </InputWithIcon>
              </FormField>
            </>
          )}
        </form>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="company-form" className="h-11 rounded-xl px-5" disabled={isPending}>
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {company ? "Save changes" : "Add company"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
