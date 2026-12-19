"use client";

import { Ban, CircleCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useUpdateCompanyStatus } from "@/hooks/company/use-update-company-status";
import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";

export interface StatusTarget {
  id: string;
  name: string;
  status: CompanyStatus;
}

interface CompanyStatusDialogProps {
  company: StatusTarget | null; // null = closed
  onClose: () => void;
}

/** Confirms suspending an active company, or reactivating a suspended one. */
export function CompanyStatusDialog({ company, onClose }: CompanyStatusDialogProps) {
  const { mutate, isPending } = useUpdateCompanyStatus();
  const suspending = company?.status === "ACTIVE";
  const Icon = suspending ? Ban : CircleCheck;

  const confirm = () =>
    company && mutate({ id: company.id, status: suspending ? "SUSPENDED" : "ACTIVE" }, { onSuccess: onClose });

  return (
    <Dialog open={!!company} onOpenChange={(open) => !open && !isPending && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-6">
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-2xl",
              suspending ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700",
            )}
          >
            <Icon className="size-6" />
          </span>
          <div className="grid gap-1.5">
            <DialogTitle className="text-lg">
              {suspending ? `Suspend ${company?.name}?` : `Reactivate ${company?.name}?`}
            </DialogTitle>
            <DialogDescription className="leading-relaxed">
              {suspending
                ? "Its admins and drivers lose access on their next request and can't log in until you reactivate it. No data is deleted."
                : "Its admins and drivers can log in and use FleetNemt again."}
            </DialogDescription>
          </div>
        </DialogHeader>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button
            className={cn(
              "h-11 rounded-xl px-5 text-white",
              suspending ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700",
            )}
            disabled={isPending}
            onClick={confirm}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {suspending ? "Suspend" : "Reactivate"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
