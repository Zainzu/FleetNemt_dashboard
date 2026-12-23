import { cn } from "@/lib/utils";

interface PanelProps {
  title: string;
  sample?: boolean; // the numbers inside are made up
  className?: string;
  children: React.ReactNode;
}

/** White card with a title: the frame of every dashboard section. */
export function Panel({ title, sample, className, children }: PanelProps) {
  return (
    <section className={cn("min-w-0 rounded-2xl border border-border/70 bg-white p-5 shadow-sm", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight text-foreground">{title}</h2>
        {sample && <SampleTag />}
      </div>
      {children}
    </section>
  );
}

export function SampleTag({ className }: { className?: string }) {
  return (
    <span title="Example numbers, not your real data" className={cn("rounded-full bg-muted px-2 py-0.5 text-[0.7rem] font-medium text-muted-foreground", className)}>
      Sample
    </span>
  );
}
