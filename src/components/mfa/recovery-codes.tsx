"use client";

import { Copy, Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";

interface RecoveryCodesProps {
  codes: string[];
  doneLabel: string;
  busy?: boolean;
  onDone: () => void;
}

/** Shown once, right after they were made: going on needs a tick that they are saved. */
export function RecoveryCodes({ codes, doneLabel, busy, onDone }: RecoveryCodesProps) {
  const [saved, setSaved] = useState(false);

  const copy = () =>
    navigator.clipboard.writeText(codes.join("\n")).then(
      () => toast.success("Recovery codes copied"),
      () => toast.error("Couldn't copy. Download them or write them down."),
    );

  const download = () => {
    const url = URL.createObjectURL(new Blob([`FleetNemt recovery codes. Each works once.\n\n${codes.join("\n")}\n`], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "fleetnemt-recovery-codes.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-5">
      <ol className="grid gap-x-6 gap-y-2 rounded-xl border border-border/70 bg-muted/40 p-4 text-center font-mono text-sm sm:grid-cols-2">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ol>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="h-11 rounded-xl" onClick={copy}>
          <Copy />
          Copy
        </Button>
        <Button type="button" variant="outline" className="h-11 rounded-xl" onClick={download}>
          <Download />
          Download
        </Button>
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} className="size-4 accent-primary" />
        I saved these codes somewhere safe, not only on my phone.
      </label>
      <Button type="button" className="h-12 rounded-2xl text-base" disabled={!saved || busy} onClick={onDone}>
        {busy && <Loader2 className="size-5 animate-spin" />}
        {doneLabel}
      </Button>
    </div>
  );
}
