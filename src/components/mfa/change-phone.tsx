"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { CODE_LENGTH, CodeInput } from "@/components/auth/code-input";
import { Button } from "@/components/ui/button";
import { useChangePhone, useConfirmPhone } from "@/hooks/auth/use-mfa";
import { AuthenticatorQr } from "./authenticator-qr";
import { ConfirmIdentityForm } from "./confirm-identity-form";

export function ChangePhone({ onDone }: { onDone: () => void }) {
  const begin = useChangePhone();
  const confirm = useConfirmPhone();
  const [code, setCode] = useState("");

  if (!begin.data) return <ConfirmIdentityForm busy={begin.isPending} onSubmit={(payload) => begin.mutate(payload)} />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length === CODE_LENGTH && !confirm.isPending) confirm.mutate(code, { onSuccess: onDone });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <p className="text-sm">Scan this with the new phone, then enter the code it shows.</p>
      <AuthenticatorQr setup={begin.data} />
      <CodeInput value={code} onChange={setCode} label="Code shown on the new phone" />
      <Button type="submit" className="h-11 rounded-xl" disabled={code.length < CODE_LENGTH || confirm.isPending}>
        {confirm.isPending && <Loader2 className="size-4 animate-spin" />}
        Use this phone
      </Button>
    </form>
  );
}
