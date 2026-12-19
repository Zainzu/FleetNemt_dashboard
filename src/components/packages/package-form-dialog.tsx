"use client";

import { CalendarDays, DollarSign, Loader2, Package as PackageIcon, Tag, Users, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSavePackage } from "@/hooks/package/use-save-package";
import type { Package, PackageInput } from "@/types/package";

interface PackageFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkg?: Package; // given = edit, missing = create
}

export function PackageFormDialog({ open, onOpenChange, pkg }: PackageFormDialogProps) {
  const { mutate, isPending } = useSavePackage(pkg?.id);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(readForm(new FormData(e.currentTarget)), { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] text-white shadow-md shadow-blue-900/20">
            <PackageIcon className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">{pkg ? "Edit package" : "New package"}</DialogTitle>
            <DialogDescription>
              {pkg ? "Changes apply to new subscriptions." : "Set the price, driver limit and billing cycle."}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* key: a fresh form for each package, so fields never keep old values */}
        <form key={pkg?.id ?? "new"} id="package-form" onSubmit={handleSubmit} className="grid gap-5 px-7 py-7">
          <Field label="Package name" htmlFor="name" icon={Tag}>
            <Input id="name" name="name" defaultValue={pkg?.name} placeholder="e.g. Starter" maxLength={100} className={INPUT} required />
          </Field>

          <Field label="Price" htmlFor="price" icon={DollarSign} hint="In US dollars, charged every billing cycle.">
            <Input
              id="price"
              name="price"
              type="number"
              min={0}
              step="0.01"
              defaultValue={pkg ? (pkg.priceCents / 100).toFixed(2) : undefined}
              placeholder="49.99"
              className={INPUT}
              required
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Max drivers" htmlFor="maxDrivers" icon={Users}>
              <Input id="maxDrivers" name="maxDrivers" type="number" min={1} step={1} defaultValue={pkg?.maxDrivers} placeholder="10" className={INPUT} required />
            </Field>
            <Field label="Billing cycle (days)" htmlFor="durationDays" icon={CalendarDays}>
              <Input id="durationDays" name="durationDays" type="number" min={1} step={1} defaultValue={pkg?.durationDays} placeholder="30" className={INPUT} required />
            </Field>
          </div>
        </form>

        <DialogFooter className="mx-0 mb-0 gap-3 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" onClick={() => onOpenChange(false)} disabled={isPending}>
            Cancel
          </Button>
          <Button type="submit" form="package-form" className="h-11 rounded-xl px-6" disabled={isPending}>
            {isPending && <Loader2 className="animate-spin" />}
            {pkg ? "Save changes" : "Create package"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const INPUT = "h-11 rounded-xl bg-white pl-10 text-sm";

interface FieldProps {
  label: string;
  htmlFor: string;
  icon: LucideIcon;
  hint?: string;
  children: React.ReactNode;
}

function Field({ label, htmlFor, icon: Icon, hint, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function readForm(form: FormData): PackageInput {
  return {
    name: String(form.get("name")).trim(),
    priceCents: Math.round(Number(form.get("price")) * 100),
    maxDrivers: Number(form.get("maxDrivers")),
    durationDays: Number(form.get("durationDays")),
  };
}
