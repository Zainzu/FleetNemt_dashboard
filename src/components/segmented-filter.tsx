import { cn } from "@/lib/utils";

interface SegmentedFilterProps<T extends string> {
  label: string;
  options: { label: string; value?: T }[];
  value?: T;
  onChange: (value?: T) => void;
}

/** A row of pill tabs; the option with no value means "all". */
export function SegmentedFilter<T extends string>({ label, options, value, onChange }: SegmentedFilterProps<T>) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-xl border border-border/70 bg-white p-1">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.label}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
              selected ? "bg-linear-to-r from-brand-strong to-primary text-white shadow-xs" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
