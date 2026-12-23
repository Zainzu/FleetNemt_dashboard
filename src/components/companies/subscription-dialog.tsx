"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { FormField } from "@/components/form/form-field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUpdateSubscription } from "@/hooks/company/use-update-subscription";
import { SUBSCRIPTION_ACTION } from "@/lib/subscription-action";
import { cn } from "@/lib/utils";
import type { CompanyDetail, SubscriptionAction, UpdateSubscriptionInput } from "@/types/company";

interface SubscriptionDialogProps {
  company: CompanyDetail;
  action: SubscriptionAction | null; // null = closed
  onClose: () => void;
}

/** Confirms a subscription change. Locking a company's drivers out needs a reason, kept in its history. */
export function SubscriptionDialog({ company, action, onClose }: SubscriptionDialogProps) {
  const { mutate, isPending } = useUpdateSubscription(company);

  return (
    <Dialog open={!!action} onOpenChange={(open) => !open && !isPending && onClose()}>
      {action && (
        <ActionForm
          companyName={company.name}
          action={action}
          isPending={isPending}
          onCancel={onClose}
          onConfirm={(input) => mutate(input, { onSuccess: onClose })}
        />
      )}
    </Dialog>
  );
}

interface ActionFormProps {
  companyName: string;
  action: SubscriptionAction;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: (input: UpdateSubscriptionInput) => void;
}

function ActionForm({ companyName, action, isPending, onCancel, onConfirm }: ActionFormProps) {
  const [reason, setReason] = useState("");
  const [days, setDays] = useState("30");
  const { label, description, icon: Icon, blocking } = SUBSCRIPTION_ACTION[action];
  const extending = action === "EXTENDED";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({ action, reason: reason.trim() || undefined, ...(extending && { days: Number(days) }) });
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
            {label} for {companyName}?
          </DialogTitle>
          <DialogDescription className="leading-relaxed">{description}</DialogDescription>
        </div>
      </DialogHeader>

      <form id="subscription-form" onSubmit={handleSubmit} className="grid gap-5 px-7 pb-6">
        {extending && (
          <FormField label="Days to add" htmlFor="days">
            <Input
              id="days"
              type="number"
              min={1}
              max={3650}
              step={1}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="h-11"
              required
            />
          </FormField>
        )}
        <FormField
          label={blocking ? "Reason" : "Reason (optional)"}
          htmlFor="subscription-reason"
          hint="Kept in the subscription history. Only super admins see it."
        >
          <textarea
            id="subscription-reason"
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
          Go back
        </Button>
        <Button
          type="submit"
          form="subscription-form"
          className={cn("h-11 rounded-xl bg-none px-5 text-white", blocking ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700")}
          disabled={isPending || (blocking && !reason.trim())}
        >
          {isPending && <Loader2 className="size-4 animate-spin" />}
          {label}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
