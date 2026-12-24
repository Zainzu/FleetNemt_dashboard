"use client";

import { Plus, RotateCw, Search, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { SegmentedFilter } from "@/components/segmented-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDrivers } from "@/hooks/driver/use-drivers";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { hasActivePackage } from "@/lib/auth/has-active-package";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import type { Driver, DriverStatus } from "@/types/driver";
import { DriverFormDialog } from "./driver-form-dialog";
import { DriverSeatUsage } from "./driver-seat-usage";
import { DriverStatusDialog } from "./driver-status-dialog";
import { DriversTable } from "./drivers-table";
import { DriversTableSkeleton } from "./drivers-table-skeleton";
import { PlanRoomNotice } from "./plan-room-notice";

const FILTERS: { label: string; value?: DriverStatus }[] = [
  { label: "All" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "BLOCKED" },
];

interface DriversViewProps {
  page: number;
  limit: number;
  search: string;
  status?: DriverStatus;
  planId?: string; // the plan being bought, when sent here to make room for it
}

/** Page, size, search and filter live in the URL, so refresh and the back button keep the view. */
export function DriversView({ page, limit, search, status, planId }: DriversViewProps) {
  const router = useRouter();
  const running = useAuthStore((s) => !!s.user && hasActivePackage(s.user)); // without one, drivers can only be deactivated
  const [term, setTerm] = useState(search);
  const debounced = useDebouncedValue(term.trim());
  const [form, setForm] = useState<{ open: boolean; driver?: Driver }>({ open: false });
  const [statusTarget, setStatusTarget] = useState<Driver | null>(null);
  const { data, isPending, isError, isPlaceholderData, refetch } = useDrivers({
    page,
    limit,
    search: search || undefined,
    status,
  });

  // Page resets to 1 unless given; size, search and filter carry over unless overridden.
  const setParams = (next: { page?: number; limit?: number; search?: string; status?: DriverStatus | null }) => {
    const params = new URLSearchParams();
    const size = next.limit ?? limit;
    const text = next.search ?? search;
    const state = next.status === null ? undefined : (next.status ?? status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    if (size !== DEFAULT_PAGE_SIZE) params.set("limit", String(size));
    if (text) params.set("search", text);
    if (state) params.set("status", state);
    if (planId) params.set("plan", planId);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  // Typing settles → search from page 1.
  useEffect(() => {
    if (debounced !== search) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const filtered = !!search || !!status;
  const openAdd = () => setForm({ open: true });

  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader
        title="Drivers"
        text="Add drivers, keep their details current and control who can log in."
        action={
          running && (
            <Button className="h-11 rounded-xl px-5" onClick={openAdd}>
              <Plus />
              Add driver
            </Button>
          )
        }
      >
        {running && (
          <div className="mt-4">
            <DriverSeatUsage />
          </div>
        )}
      </PageHeader>
      <PlanRoomNotice planId={planId} running={running} />

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-lg">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search name, email or phone"
            aria-label="Search drivers"
            className="h-10 rounded-xl bg-white pl-10"
          />
        </div>
        <SegmentedFilter
          label="Filter by status"
          options={FILTERS}
          value={status}
          onChange={(next) => setParams({ status: next ?? null })}
        />
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <DriversTableSkeleton />
        ) : isError ? (
          <EmptyState icon={UsersRound} title="Couldn't load drivers" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data.items.length === 0 ? (
          <EmptyState
            icon={UsersRound}
            title={filtered ? "No matching drivers" : "No drivers yet"}
            text={filtered ? "Try another search or filter." : "Add your first driver to start assigning trips."}
          >
            {!filtered && running && (
              <Button onClick={openAdd}>
                <Plus />
                Add driver
              </Button>
            )}
          </EmptyState>
        ) : (
          <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
            <DriversTable
              drivers={data.items}
              onEdit={(driver) => setForm({ open: true, driver })}
              onChangeStatus={setStatusTarget}
              onlyDeactivate={!running}
            />
          </div>
        )}
      </section>

      {data && data.items.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
          <PageSizeSelect value={limit} onChange={(size) => setParams({ limit: size })} />
          <div className="flex-1">
            <PaginationBar meta={data.meta} onPageChange={(next) => setParams({ page: next })} />
          </div>
        </div>
      )}

      <DriverFormDialog open={form.open} driver={form.driver} onOpenChange={(open) => setForm((f) => ({ ...f, open }))} />
      <DriverStatusDialog driver={statusTarget} onClose={() => setStatusTarget(null)} />
    </div>
  );
}
