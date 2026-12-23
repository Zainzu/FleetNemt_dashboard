import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { SampleTag } from "./panel";

interface StatTileProps {
  icon: LucideIcon;
  label: string;
  value?: number;
  loading?: boolean;
  change?: number; // percent against the period before
  sample?: boolean;
  highlight?: boolean; // solid blue instead of white
  href?: string;
}

/** One headline number, with its icon repeated large and faint in the corner. */
export function StatTile({ icon: Icon, label, value, loading, change, sample, highlight, href }: StatTileProps) {
  const className = cn(
    "relative isolate flex min-h-30 items-center gap-4 overflow-hidden rounded-2xl border p-5 shadow-sm",
    highlight ? "border-transparent bg-linear-to-r from-primary to-brand-strong text-white" : "border-border/70 bg-white",
    href && "outline-none transition-shadow hover:shadow-lg hover:shadow-blue-950/10 focus-visible:ring-3 focus-visible:ring-ring/50",
  );
  const content = (
    <>
      <Icon strokeWidth={1.25} aria-hidden className={cn("absolute -right-4 -bottom-5 -z-10 size-28", highlight ? "text-white/15" : "text-brand/10")} />
      <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-full", highlight ? "bg-white/15" : "bg-accent text-brand-strong")}>
        <Icon className="size-7" />
      </span>
      <span className="min-w-0">
        <span className={cn("block text-sm", highlight ? "text-white/90" : "text-foreground/80")}>{label}</span>
        {loading ? <Skeleton className="mt-1 h-9 w-16" /> : <span className="block text-3xl font-bold tracking-tight">{value?.toLocaleString("en-US") ?? "–"}</span>}
        {change !== undefined && <Change value={change} className={highlight ? "text-white" : "text-emerald-700"} />}
      </span>
      {sample && <SampleTag className={cn("absolute top-3 right-3", highlight && "bg-white/20 text-white")} />}
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}

export function Change({ value, className }: { value: number; className?: string }) {
  const Arrow = value < 0 ? ArrowDown : ArrowUp;
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm font-medium", className)}>
      <Arrow className="size-3.5" aria-label={value < 0 ? "Down" : "Up"} />
      {Math.abs(value)}%
    </span>
  );
}
