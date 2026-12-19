import { cn } from "@/lib/utils";
import type { PackageStatus } from "@/types/package";

const OPTIONS: { label: string; value?: PackageStatus }[] = [
  { label: "All" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

interface PackageStatusFilterProps {
  value?: PackageStatus;
  onChange: (value?: PackageStatus) => void;
}

export function PackageStatusFilter({ value, onChange }: PackageStatusFilterProps) {
  return (
    <div role="tablist" aria-label="Filter by status" className="inline-flex rounded-xl bg-muted p-1">
      {OPTIONS.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.label}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
              selected ? "bg-white text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
