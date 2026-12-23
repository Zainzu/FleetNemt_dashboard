"use client";

import { Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePurchasePackage } from "@/hooks/company-package/use-purchase-package";
import { formatPrice } from "@/lib/format";
import type { PlanOption } from "@/types/company-package";

interface ConfirmPurchaseDialogProps {
  plan: PlanOption | null; // null = closed
  replaces?: string; // name of the package that is still running
  excessDrivers: number; // active drivers that will be deactivated
  onClose: () => void;
}

export function ConfirmPurchaseDialog({ plan, replaces, excessDrivers, onClose }: ConfirmPurchaseDialogProps) {
  const { mutate, isPending, isSuccess } = usePurchasePackage();
  const busy = isPending || isSuccess; // stay busy until the redirect lands

  const rows = plan
    ? [
        ["Package", plan.name],
        ["Drivers", `Up to ${plan.maxDrivers}`],
        ["Duration", `${plan.durationDays} days`],
        ["Total", formatPrice(plan.priceCents)],
      ]
    : [];

  return (
    <Dialog open={!!plan} onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[oklch(0.62_0.19_252)] text-white shadow-md shadow-blue-900/20">
            <ShieldCheck className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">Confirm your plan</DialogTitle>
            <DialogDescription>
              {replaces
                ? `It starts today and replaces your ${replaces} plan. Days left on that plan aren't carried over.`
                : "It starts today."}
            </DialogDescription>
          </div>
        </DialogHeader>

        <dl className="mx-7 my-6 divide-y divide-border/60 rounded-xl border border-border/70">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between px-4 py-3 text-sm">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        {excessDrivers > 0 && (
          <p className="mx-7 mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {excessDrivers} of your active drivers {excessDrivers === 1 ? "doesn't" : "don't"} fit this plan and will be
            deactivated, chosen at random. You can swap drivers afterwards.
          </p>
        )}

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={busy} onClick={onClose}>
            Cancel
          </Button>
          <Button className="h-11 rounded-xl px-5" disabled={busy} onClick={() => plan && mutate(plan.id)}>
            {busy && <Loader2 className="size-4 animate-spin" />}
            {busy ? "Activating…" : "Confirm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
