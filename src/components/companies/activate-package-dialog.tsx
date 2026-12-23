"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlans } from "@/hooks/company-package/use-plans";
import { useActivatePackage } from "@/hooks/company/use-activate-package";
import { formatPrice } from "@/lib/format";
import type { CompanyDetail } from "@/types/company";

interface ActivatePackageDialogProps {
  company: CompanyDetail;
  open: boolean;
  onClose: () => void;
}

/** A super admin starts a package for a company, for example after it paid outside the app. */
export function ActivatePackageDialog({ company, open, onClose }: ActivatePackageDialogProps) {
  const { mutate, isPending } = useActivatePackage(company);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !isPending && onClose()}>
      {open && (
        <PlanPicker company={company} isPending={isPending} onCancel={onClose} onConfirm={(id) => mutate(id, { onSuccess: onClose })} />
      )}
    </Dialog>
  );
}

interface PlanPickerProps {
  company: CompanyDetail;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: (packageId: string) => void;
}

function PlanPicker({ company, isPending, onCancel, onConfirm }: PlanPickerProps) {
  const plans = usePlans();
  const [selected, setSelected] = useState("");
  const { currentPackage, packageState, activeDrivers } = company;
  const running = packageState === "ACTIVE";
  const plan = plans.data?.find((p) => p.id === selected);
  const excess = plan ? Math.max(0, activeDrivers - plan.maxDrivers) : 0;

  return (
    <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
      <DialogHeader className="gap-1.5 px-7 pt-7 pb-5">
        <DialogTitle className="text-lg">Activate a package for {company.name}</DialogTitle>
        <DialogDescription>
          {running || packageState === "PAUSED"
            ? `It starts today and replaces the ${currentPackage?.packageName} package. Days left on that one aren't carried over.`
            : "It starts today."}
        </DialogDescription>
      </DialogHeader>

      <fieldset className="grid max-h-80 gap-2 overflow-y-auto px-7 pb-6" disabled={isPending}>
        <legend className="sr-only">Package</legend>
        {plans.isPending ? (
          <Skeleton className="h-16 rounded-xl" />
        ) : plans.isError ? (
          <Button variant="outline" onClick={() => plans.refetch()}>
            Couldn&apos;t load packages. Retry
          </Button>
        ) : plans.data.length === 0 ? (
          <p className="text-sm text-muted-foreground">No packages are on sale. Add or activate one on the Packages page.</p>
        ) : (
          plans.data.map((p) => {
            const isCurrent = running && p.id === currentPackage?.packageId;
            return (
              <label
                key={p.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-border/70 px-4 py-3 text-sm has-checked:border-primary has-checked:bg-accent/50 has-disabled:cursor-default has-disabled:opacity-60"
              >
                <input
                  type="radio"
                  name="package"
                  value={p.id}
                  checked={selected === p.id}
                  onChange={() => setSelected(p.id)}
                  disabled={isCurrent}
                  className="size-4 accent-primary"
                />
                <span className="flex-1">
                  <span className="block font-medium">
                    {p.name}
                    {isCurrent && " (current)"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Up to {p.maxDrivers} {p.maxDrivers === 1 ? "driver" : "drivers"} · {p.durationDays} days
                  </span>
                </span>
                <span className="font-semibold">{formatPrice(p.priceCents)}</span>
              </label>
            );
          })
        )}
      </fieldset>

      {excess > 0 && (
        <p className="mx-7 mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {running
            ? `Too small: the company has ${activeDrivers} active drivers and must deactivate ${excess} first.`
            : `Too small for its ${activeDrivers} active drivers: ${excess} will be deactivated, chosen at random.`}
        </p>
      )}

      <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
        <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onCancel}>
          Go back
        </Button>
        <Button className="h-11 rounded-xl px-5" disabled={isPending || !plan || (running && excess > 0)} onClick={() => onConfirm(selected)}>
          {isPending && <Loader2 className="size-4 animate-spin" />}
          Activate
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
