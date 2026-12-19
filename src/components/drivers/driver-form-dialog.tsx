"use client";

import { Loader2, Mail, Phone, UserRound, UserRoundPlus } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSaveDriver } from "@/hooks/driver/use-save-driver";
import type { CreateDriverInput, Driver } from "@/types/driver";

const INPUT = "h-11 rounded-xl bg-white text-sm";

interface DriverFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  driver?: Driver; // given = edit, missing = add
}

export function DriverFormDialog({ open, onOpenChange, driver }: DriverFormDialogProps) {
  const { mutate, isPending } = useSaveDriver(driver?.id);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(readForm(new FormData(e.currentTarget), driver), { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] text-white shadow-md shadow-blue-900/20">
            <UserRoundPlus className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">{driver ? "Edit driver" : "Add driver"}</DialogTitle>
            <DialogDescription>
              {driver ? "Update the driver's name and phone." : "We'll email them a temporary password to log in to the app."}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* key: a fresh form per driver, so fields never keep old values */}
        <form key={driver?.id ?? "new"} id="driver-form" onSubmit={handleSubmit} className="grid gap-5 px-7 py-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="First name" htmlFor="firstName">
              <InputWithIcon icon={UserRound}>
                <Input id="firstName" name="firstName" defaultValue={driver?.firstName} maxLength={50} placeholder="John" className={INPUT} required />
              </InputWithIcon>
            </FormField>
            <FormField label="Last name" htmlFor="lastName">
              <InputWithIcon icon={UserRound}>
                <Input id="lastName" name="lastName" defaultValue={driver?.lastName} maxLength={50} placeholder="Smith" className={INPUT} required />
              </InputWithIcon>
            </FormField>
          </div>
          <FormField label="Email" htmlFor="email" hint={driver ? "Email can't be changed." : "Login details are sent here."}>
            <InputWithIcon icon={Mail}>
              <Input id="email" name="email" type="email" defaultValue={driver?.email} disabled={!!driver} placeholder="driver@example.com" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Phone (optional)" htmlFor="phone">
            <InputWithIcon icon={Phone}>
              <Input id="phone" name="phone" type="tel" defaultValue={driver?.phone ?? ""} maxLength={20} placeholder="+1 555 123 4567" className={INPUT} />
            </InputWithIcon>
          </FormField>
        </form>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="driver-form" className="h-11 rounded-xl px-5" disabled={isPending}>
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {driver ? "Save changes" : "Add driver"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function readForm(form: FormData, driver?: Driver): CreateDriverInput {
  const text = (key: string) => String(form.get(key) ?? "").trim();
  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    email: driver?.email ?? text("email"), // disabled inputs aren't submitted
    phone: text("phone") || undefined,
  };
}
