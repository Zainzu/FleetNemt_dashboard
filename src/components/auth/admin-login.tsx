"use client";

import { useState } from "react";
import { RecoveryCodes } from "@/components/mfa/recovery-codes";
import { useAdminLogin } from "@/hooks/auth/use-admin-login";
import { useStartSession } from "@/hooks/auth/use-start-session";
import { useVerifyAdminLogin } from "@/hooks/auth/use-verify-admin-login";
import { AdminCodeStep } from "./admin-code-step";
import { AuthHeader } from "./auth-header";
import { LoginForm } from "./login-form";

/** Password, then a code. The first time, the code step also links an authenticator app. */
export function AdminLogin() {
  const password = useAdminLogin();
  const verify = useVerifyAdminLogin({ onExpired: password.reset });
  const startSession = useStartSession();
  const [opening, setOpening] = useState(false);

  const step = password.data;
  const login = verify.data;

  if (login?.recoveryCodes) {
    return (
      <div>
        <AuthHeader title="Save your recovery codes">If you lose your phone, each of these logs you in once. They are never shown again.</AuthHeader>
        <div className="mt-6">
          <RecoveryCodes
            codes={login.recoveryCodes}
            busy={opening}
            doneLabel="Open the dashboard"
            onDone={() => {
              setOpening(true);
              startSession(login).catch(() => window.location.reload()); // the login itself is done: the cookie is set
            }}
          />
        </div>
      </div>
    );
  }
  if (step) {
    return (
      <AdminCodeStep
        setup={step.setup}
        busy={verify.isPending || verify.isSuccess}
        onSubmit={(code) => verify.mutate({ mfaToken: step.mfaToken, code })}
        onBack={() => {
          verify.reset();
          password.reset();
        }}
      />
    );
  }
  return <LoginForm portal="admin" busy={password.isPending} onSubmit={password.mutate} />;
}
