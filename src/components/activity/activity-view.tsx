"use client";

import { History, Loader2, RotateCw, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useActivities } from "@/hooks/activity/use-activities";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { ACTIVITY_TYPES } from "@/lib/activity";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import { cn } from "@/lib/utils";
import type { ActivityListParams } from "@/types/activity";
import { ActivityTable } from "./activity-table";

const CONTROL =
  "h-10 rounded-xl border border-input bg-white px-3 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

interface ActivityViewProps {
  filters: ActivityListParams;
  scope: "all" | "company"; // the API decides what is returned; this only changes texts and columns
}

/** Who did what, newest first. Page, search and filters live in the URL. */
export function ActivityView({ filters, scope }: ActivityViewProps) {
  const router = useRouter();
  const search = filters.search ?? "";
  const [term, setTerm] = useState(search);
  const debounced = useDebouncedValue(term.trim());
  const { data, isPending, isError, isPlaceholderData, refetch } = useActivities(filters);
  const isAll = scope === "all";
  const filtered = !!(filters.search || filters.type || filters.from || filters.to);

  // Merges into the current view; page resets to 1 unless given.
  const setParams = (next: Partial<ActivityListParams>) => {
    const { page, limit, ...rest } = { ...filters, page: 1, ...next };
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (limit !== DEFAULT_PAGE_SIZE) params.set("limit", String(limit));
    for (const [key, value] of Object.entries(rest)) if (value) params.set(key, value);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  // Typing settles → search from page 1.
  useEffect(() => {
    if (debounced !== search) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Activity" text={isAll ? "Who did what on FleetNemt, newest first." : "Who did what in your company, newest first."} />

      <div className="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            maxLength={100}
            placeholder={isAll ? "Search person, driver, vehicle or company" : "Search person, driver or vehicle"}
            aria-label="Search activity"
            className="h-10 rounded-xl bg-white pl-10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by type"
            value={filters.type ?? ""}
            onChange={(e) => setParams({ type: ACTIVITY_TYPES.find((t) => t.value === e.target.value)?.value })}
            className={CONTROL}
          >
            <option value="">All activity</option>
            {/* Only super admins change packages. */}
            {ACTIVITY_TYPES.filter(({ value }) => isAll || value !== "PACKAGE").map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            From
            <input type="date" value={filters.from ?? ""} max={filters.to} onChange={(e) => setParams({ from: e.target.value })} className={cn(CONTROL, "text-foreground")} />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            To
            <input type="date" value={filters.to ?? ""} min={filters.from} onChange={(e) => setParams({ to: e.target.value })} className={cn(CONTROL, "text-foreground")} />
          </label>
        </div>
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <div role="status" aria-label="Loading activity" className="flex justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : isError ? (
          <EmptyState icon={History} title="Couldn't load the activity" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data.items.length === 0 ? (
          filtered ? (
            <EmptyState icon={History} title="No matching activity" text="Try another search or filter." />
          ) : (
            <EmptyState icon={History} title="No activity yet" text="What people do from now on shows here." />
          )
        ) : (
          <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
            <ActivityTable items={data.items} showCompany={isAll} />
          </div>
        )}
      </section>

      {data && data.items.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
          <PageSizeSelect value={filters.limit} onChange={(size) => setParams({ limit: size })} />
          <div className="flex-1">
            <PaginationBar meta={data.meta} onPageChange={(next) => setParams({ page: next })} />
          </div>
        </div>
      )}
    </div>
  );
}
