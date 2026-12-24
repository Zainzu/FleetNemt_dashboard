"use client";

import { useState } from "react";
import { FormField } from "@/components/form/form-field";
import { AuthenticatorQr } from "@/components/mfa/authenticator-qr";
import { Input } from "@/components/ui/input";
import type { MfaSetup } from "@/types/auth";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";
import { CODE_LENGTH, CodeInput } from "./code-input";

interface AdminCodeStepProps {
  setup: MfaSetup | null; // the first login: link an app
  busy: boolean;
  onSubmit: (code: string) => void;
  onBack: () => void;
}

export function AdminCodeStep({ setup, busy, onSubmit, onBack }: AdminCodeStepProps) {
  const [code, setCode] = useState("");
  const [recovery, setRecovery] = useState(false); // typing a recovery code instead
  const ready = recovery ? code.trim().length >= 16 : code.length === CODE_LENGTH;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ready && !busy) onSubmit(code.trim());
  };

  return (
    <div>
      {setup ? (
        <AuthHeader title="Set up two-step login">Scan this with an authenticator app, such as Google Authenticator or Microsoft Authenticator.</AuthHeader>
      ) : (
        <AuthHeader title="Enter your code">{recovery ? "Use one of the recovery codes you saved. It works once." : "Open your authenticator app and enter the 6-digit code for FleetNemt."}</AuthHeader>
      )}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6">
        {setup && <AuthenticatorQr setup={setup} />}
        {recovery ? (
          <FormField label="Recovery code" htmlFor="recovery-code">
            <Input
              id="recovery-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="XXXX-XXXX-XXXX-XXXX"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={32}
              autoFocus
              required
              className="h-12 rounded-xl font-mono tracking-wider"
            />
          </FormField>
        ) : (
          <CodeInput value={code} onChange={setCode} label={setup ? "Code shown in the app" : "Authenticator code"} />
        )}
        <AuthSubmit busy={busy} busyLabel="Checking…" disabled={!ready}>
          {setup ? "Finish setup" : "Sign In"}
        </AuthSubmit>
      </form>

      <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {!setup && (
          <button
            type="button"
            onClick={() => {
              setRecovery(!recovery);
              setCode("");
            }}
            className="font-medium text-brand-strong hover:underline"
          >
            {recovery ? "Use the authenticator app" : "Lost your phone? Use a recovery code"}
          </button>
        )}
        <button type="button" onClick={onBack} className="text-muted-foreground hover:text-foreground">
          Back to sign in
        </button>
      </div>
    </div>
  );
}
