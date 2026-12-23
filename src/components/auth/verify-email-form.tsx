"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useResendCode } from "@/hooks/auth/use-resend-code";
import { useVerifyEmail } from "@/hooks/auth/use-verify-email";
import { useSecondsLeft } from "@/hooks/use-seconds-left";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { AuthHeader } from "./auth-header";
import { AuthSubmit } from "./auth-submit";

const CODE_LENGTH = 6;

export function VerifyEmailForm() {
  const router = useRouter();
  // Safe to read during render: GuestGuard only renders this on the client.
  const [pending, setPending] = useState(pendingVerification.get);
  const [code, setCode] = useState("");
  const secondsLeft = useSecondsLeft(pending?.resendAt ?? 0);

  const verify = useVerifyEmail();
  const verifying = verify.isPending || verify.isSuccess; // stay busy until the redirect lands
  const resend = useResendCode((wait) => {
    if (!pending) return;
    pendingVerification.start(pending.email, wait);
    setPending(pendingVerification.get());
  });

  useEffect(() => {
    if (!pending) router.replace("/login"); // opened directly, or the tab was closed
  }, [pending, router]);
  if (!pending) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verify.mutate({ email: pending.email, code });
  };

  return (
    <div>
      <AuthHeader title="Check your email">
        We sent a 6-digit code to <span className="font-medium text-foreground">{pending.email}</span>. It expires in 10
        minutes.
      </AuthHeader>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
        <InputOTP
          maxLength={CODE_LENGTH}
          value={code}
          onChange={setCode}
          pattern="^\d*$"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          aria-label="Verification code"
          containerClassName="justify-center"
        >
          <InputOTPGroup className="gap-1.5 sm:gap-2.5">
            {Array.from({ length: CODE_LENGTH }, (_, i) => (
              <InputOTPSlot
                key={i}
                index={i}
                className="h-12 w-[10.5vw] rounded-xl border text-lg font-semibold first:rounded-xl last:rounded-xl sm:size-14"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        <AuthSubmit busy={verifying} busyLabel="Verifying…" disabled={code.length < CODE_LENGTH}>
          Verify email
        </AuthSubmit>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Didn&apos;t get the code?{" "}
        <button
          type="button"
          disabled={secondsLeft > 0 || resend.isPending}
          onClick={() => resend.mutate(pending.email)}
          className="font-medium text-brand-strong tabular-nums hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
        >
          {secondsLeft > 0 ? `Resend in 0:${String(secondsLeft).padStart(2, "0")}` : "Resend code"}
        </button>
      </p>
      <p className="mt-3 text-center text-sm">
        <Link href="/login" className="text-muted-foreground hover:text-foreground">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
