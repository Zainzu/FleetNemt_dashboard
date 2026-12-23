"use client";

import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResendInvitation } from "@/hooks/company/use-resend-invitation";

export function ResendInvitationButton({ companyId }: { companyId: string }) {
  const { mutate, isPending } = useResendInvitation(companyId);
  return (
    <Button variant="outline" size="sm" disabled={isPending} onClick={() => mutate()}>
      {isPending ? <Loader2 className="animate-spin" /> : <Send />}
      Resend invitation
    </Button>
  );
}
