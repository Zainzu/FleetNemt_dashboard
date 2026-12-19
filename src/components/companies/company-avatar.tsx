import { cn } from "@/lib/utils";

/** Initials tile for a company. */
export function CompanyAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary/10 to-[oklch(0.62_0.19_252)]/15 text-sm font-semibold text-primary",
        className,
      )}
    >
      {initials}
    </span>
  );
}
