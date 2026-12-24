"use client";

import { Loader2, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { FormField } from "@/components/form/form-field";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useStartImpersonation } from "@/hooks/impersonation/use-start-impersonation";

const MIN_REASON = 5; // matches the backend

export interface ImpersonationTarget {
  id: string;
  name: string;
}

interface StartImpersonationDialogProps {
  company: ImpersonationTarget | null; // null = closed
  onClose: () => void;
}

/** Confirms impersonating a company, with a reason for the audit log and the password again. */
export function StartImpersonationDialog({ company, onClose }: StartImpersonationDialogProps) {
  const { mutate, isPending, isSuccess } = useStartImpersonation();
  const busy = isPending || isSuccess; // after success the page reloads

  return (
    <Dialog open={!!company} onOpenChange={(open) => !open && !busy && onClose()}>
      {company && (
        <StartForm
          name={company.name}
          busy={busy}
          onCancel={onClose}
          onConfirm={(input) => mutate({ companyId: company.id, ...input })}
        />
      )}
    </Dialog>
  );
}

interface StartFormProps {
  name: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: (input: { reason: string; password: string; code: string }) => void;
}

function StartForm({ name, busy, onCancel, onConfirm }: StartFormProps) {
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const ready = reason.trim().length >= MIN_REASON && !!password && code.trim().length >= 6;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ready && !busy) onConfirm({ reason: reason.trim(), password, code: code.trim() });
  };

  return (
    <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
      <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700">
          <ShieldAlert className="size-6" />
        </span>
        <div className="grid gap-1.5">
          <DialogTitle className="text-lg">Impersonate {name}?</DialogTitle>
          <DialogDescription className="leading-relaxed">
            You will see this company&apos;s dashboard as its admin for a short time. Everything you do is logged, and the company sees that FleetNemt support was there.
          </DialogDescription>
        </div>
      </DialogHeader>

      <form id="start-impersonation-form" onSubmit={handleSubmit} className="grid gap-5 px-7 pb-6">
        <FormField label="Reason" htmlFor="impersonation-reason" hint="Kept in the impersonation log. Only super admins see it.">
          <textarea
            id="impersonation-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            minLength={MIN_REASON}
            maxLength={500}
            rows={3}
            required
            className="w-full resize-none rounded-xl border border-input bg-white px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </FormField>
        <FormField label="Your password" htmlFor="impersonation-password" hint="To confirm it's really you.">
          <PasswordInput
            id="impersonation-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            maxLength={128}
            required
            className="h-11 rounded-xl bg-white text-sm"
          />
        </FormField>
        <FormField label="Authenticator code" htmlFor="impersonation-code" hint="If you just logged in, wait for the next code: each works once.">
          <Input
            id="impersonation-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoComplete="one-time-code"
            maxLength={32}
            required
            className="h-11 rounded-xl bg-white"
          />
        </FormField>
      </form>

      <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
        <Button variant="outline" className="h-11 rounded-xl px-5" disabled={busy} onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          form="start-impersonation-form"
          className="h-11 rounded-xl bg-red-700 bg-none px-5 text-white hover:bg-red-800"
          disabled={busy || !ready}
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          Start impersonation
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
