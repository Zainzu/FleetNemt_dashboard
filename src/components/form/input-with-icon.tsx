import type { LucideIcon } from "lucide-react";

/** Puts a muted icon inside the left edge of the input it wraps. */
export function InputWithIcon({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="relative [&_input]:pl-10">
      <Icon className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
      {children}
    </div>
  );
}
