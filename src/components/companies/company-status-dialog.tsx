"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { FormField } from "@/components/form/form-field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useUpdateCompanyStatus } from "@/hooks/company/use-update-company-status";
import { COMPANY_STATUS } from "@/lib/company-status";
import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";

/** A status change waiting to be confirmed. */
export interface StatusRequest {
  id: string;
  name: string;
  next: CompanyStatus;
}

interface CompanyStatusDialogProps {
  request: StatusRequest | null; // null = closed
  onClose: () => void;
}

/** Confirms a status change. Blocking a company needs a reason, kept in its status history. */
export function CompanyStatusDialog({ request, onClose }: CompanyStatusDialogProps) {
  const { mutate, isPending } = useUpdateCompanyStatus();

  return (
    <Dialog open={!!request} onOpenChange={(open) => !open && !isPending && onClose()}>
      {request && (
        <StatusForm
          request={request}
          isPending={isPending}
          onCancel={onClose}
          onConfirm={(reason) => mutate({ id: request.id, status: request.next, reason }, { onSuccess: onClose })}
        />
      )}
    </Dialog>
  );
}

interface StatusFormProps {
  request: StatusRequest;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: (reason?: string) => void;
}

function StatusForm({ request, isPending, onCancel, onConfirm }: StatusFormProps) {
  const [reason, setReason] = useState("");
  const { action, description, icon: Icon } = COMPANY_STATUS[request.next];
  const blocking = request.next !== "ACTIVE";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(reason.trim() || undefined);
  };

  return (
    <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
      <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-5">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-2xl",
            blocking ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700",
          )}
        >
          <Icon className="size-6" />
        </span>
        <div className="grid gap-1.5">
          <DialogTitle className="text-lg">
            {action} {request.name}?
          </DialogTitle>
          <DialogDescription className="leading-relaxed">{description}</DialogDescription>
        </div>
      </DialogHeader>

      <form id="company-status-form" onSubmit={handleSubmit} className="px-7 pb-6">
        <FormField
          label={blocking ? "Reason" : "Reason (optional)"}
          htmlFor="reason"
          hint="Kept in the company's status history. Only super admins see it."
        >
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            maxLength={500}
            rows={3}
            className="w-full resize-none rounded-xl border border-input bg-white px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </FormField>
      </form>

      <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
        <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          form="company-status-form"
          className={cn(
            "h-11 rounded-xl bg-none px-5 text-white",
            blocking ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700",
          )}
          disabled={isPending || (blocking && !reason.trim())}
        >
          {isPending && <Loader2 className="size-4 animate-spin" />}
          {action}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
