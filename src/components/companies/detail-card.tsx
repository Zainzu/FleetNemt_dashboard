import { cn } from "@/lib/utils";

interface DetailCardProps {
  title: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** White rounded panel with a title row, used on detail pages. */
export function DetailCard({ title, action, className, children }: DetailCardProps) {
  return (
    <section className={cn("rounded-2xl border border-border/70 bg-white shadow-sm", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-border/60 px-6 py-4">
        <h2 className="font-semibold">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}

/** One label/value line inside a DetailCard. */
export function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium text-foreground">{children}</dd>
    </div>
  );
}
