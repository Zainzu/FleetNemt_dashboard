import { QRCodeSVG } from "qrcode.react";
import type { MfaSetup } from "@/types/auth";

/** The QR code to scan, and the same key as text. Drawn in the browser: the secret goes to no other service. */
export function AuthenticatorQr({ setup }: { setup: MfaSetup }) {
  return (
    <div className="grid justify-items-center gap-4">
      <div className="rounded-2xl border border-border/70 bg-white p-3">
        <QRCodeSVG value={setup.uri} size={176} title="QR code for your authenticator app" />
      </div>
      <div className="text-center text-xs text-muted-foreground">
        Can&apos;t scan it? Type in this key:
        <code className="mt-1 block font-mono text-sm break-all text-foreground select-all">{setup.secret.match(/.{1,4}/g)?.join(" ")}</code>
      </div>
    </div>
  );
}
