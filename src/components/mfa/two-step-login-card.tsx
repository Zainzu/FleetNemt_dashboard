"use client";

import { KeyRound, Smartphone } from "lucide-react";
import { useState } from "react";
import { SettingsCard } from "@/components/settings/settings-card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMfaStatus } from "@/hooks/auth/use-mfa";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ChangePhone } from "./change-phone";
import { NewRecoveryCodes } from "./new-recovery-codes";

const LOW = 3; // recovery codes left before it's shown in amber

const DIALOGS = {
  phone: { title: "Change authenticator app", text: "Your current app keeps working until the new one is confirmed.", Content: ChangePhone },
  codes: { title: "Get new recovery codes", text: "The codes you have now stop working.", Content: NewRecoveryCodes },
};

/** Super admins only. It can be changed, not turned off. */
export function TwoStepLoginCard() {
  const { data } = useMfaStatus();
  const [open, setOpen] = useState<keyof typeof DIALOGS | null>(null);
  const dialog = open && DIALOGS[open];

  return (
    <SettingsCard title="Two-step login" text="Logging in and impersonating a company need a code from your authenticator app.">
      <dl className="mb-6 grid gap-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Authenticator app</dt>
          <dd className="font-medium">{data ? `Linked on ${formatDate(data.confirmedAt!)}` : "…"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Recovery codes left</dt>
          <dd className={cn("font-medium", data && data.recoveryCodesLeft <= LOW && "text-amber-800")}>
            {data ? data.recoveryCodesLeft : "…"}
            {data && data.recoveryCodesLeft <= LOW && " · get new ones"}
          </dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" className="h-11 rounded-xl px-5" onClick={() => setOpen("phone")}>
          <Smartphone />
          Change phone
        </Button>
        <Button variant="outline" className="h-11 rounded-xl px-5" onClick={() => setOpen("codes")}>
          <KeyRound />
          New recovery codes
        </Button>
      </div>

      <Dialog open={!!dialog} onOpenChange={(next) => !next && setOpen(null)} disablePointerDismissal>
        {dialog && (
          <DialogContent className="max-h-[92svh] gap-6 overflow-y-auto rounded-2xl p-7 sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg">{dialog.title}</DialogTitle>
              <DialogDescription>{dialog.text}</DialogDescription>
            </DialogHeader>
            <dialog.Content onDone={() => setOpen(null)} />
          </DialogContent>
        )}
      </Dialog>
    </SettingsCard>
  );
}
