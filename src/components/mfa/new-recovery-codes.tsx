"use client";

import { useRenewRecoveryCodes } from "@/hooks/auth/use-mfa";
import { ConfirmIdentityForm } from "./confirm-identity-form";
import { RecoveryCodes } from "./recovery-codes";

export function NewRecoveryCodes({ onDone }: { onDone: () => void }) {
  const { mutate, data, isPending } = useRenewRecoveryCodes();
  if (!data) return <ConfirmIdentityForm busy={isPending} onSubmit={(payload) => mutate(payload)} />;
  return <RecoveryCodes codes={data} doneLabel="Done" onDone={onDone} />;
}
