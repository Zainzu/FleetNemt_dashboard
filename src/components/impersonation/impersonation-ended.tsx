"use client";

import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExitImpersonation } from "@/hooks/impersonation/use-exit-impersonation";

/** Replaces the whole page once the time is up: the API only accepts exiting now. */
export function ImpersonationEnded() {
  const { mutate: exit, isPending, isSuccess } = useExitImpersonation();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-canvas px-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-700">
        <ShieldAlert className="size-7" />
      </span>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-primary">Impersonation ended</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        The time is up or access was withdrawn, so the company&apos;s data is closed. Exit to return to your Super Admin account.
      </p>
      <Button className="mt-6 h-11 rounded-xl px-6" disabled={isPending || isSuccess} onClick={() => exit()}>
        {isPending && <Loader2 className="size-4 animate-spin" />}
        Exit Impersonation
      </Button>
    </main>
  );
}
