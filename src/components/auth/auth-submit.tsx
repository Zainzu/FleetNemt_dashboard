import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthSubmitProps {
  busy: boolean;
  busyLabel: string;
  disabled?: boolean;
  children: React.ReactNode;
}

/** The wide blue button that sends an auth form. */
export function AuthSubmit({ busy, busyLabel, disabled, children }: AuthSubmitProps) {
  return (
    <Button type="submit" disabled={busy || disabled} className="mt-1 h-12 w-full gap-2.5 rounded-2xl text-base">
      {busy ? <Loader2 className="size-5 animate-spin" /> : <ArrowRight className="size-5" />}
      {busy ? busyLabel : children}
    </Button>
  );
}
