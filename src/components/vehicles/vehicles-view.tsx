"use client";

import { CarFront, Loader2, Plus, RotateCw, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { SegmentedFilter } from "@/components/segmented-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useVehicles } from "@/hooks/vehicle/use-vehicles";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import { cn } from "@/lib/utils";
import { VEHICLE_STATUS, VEHICLE_STATUSES } from "@/lib/vehicle-status";
import type { Vehicle, VehicleStatus } from "@/types/vehicle";
import { AssignDriverDialog } from "./assign-driver-dialog";
import { UnassignDriverDialog } from "./unassign-driver-dialog";
import { VehicleFormDialog } from "./vehicle-form-dialog";
import { VehicleStatusDialog } from "./vehicle-status-dialog";
import { VehiclesTable } from "./vehicles-table";

const FILTERS: { label: string; value?: VehicleStatus }[] = [
  { label: "All" },
  ...VEHICLE_STATUSES.map((value) => ({ label: VEHICLE_STATUS[value].label, value })),
];

interface VehiclesViewProps {
  page: number;
  limit: number;
  search: string;
  status?: VehicleStatus;
}

/** Page, size, search and filter live in the URL, so refresh and the back button keep the view. */
export function VehiclesView({ page, limit, search, status }: VehiclesViewProps) {
  const router = useRouter();
  const [term, setTerm] = useState(search);
  const debounced = useDebouncedValue(term.trim());
  const [form, setForm] = useState<{ open: boolean; vehicle?: Vehicle }>({ open: false });
  const [assigning, setAssigning] = useState<Vehicle | null>(null);
  const [unassigning, setUnassigning] = useState<Vehicle | null>(null);
  const [change, setChange] = useState<{ vehicle: Vehicle; status: VehicleStatus } | null>(null);
  const { data, isPending, isError, isPlaceholderData, refetch } = useVehicles({ page, limit, search: search || undefined, status });

  // Merges into the current view; page resets to 1 unless given.
  const setParams = (next: Partial<VehiclesViewProps>) => {
    const view = { limit, search, status, page: 1, ...next };
    const params = new URLSearchParams();
    if (view.page > 1) params.set("page", String(view.page));
    if (view.limit !== DEFAULT_PAGE_SIZE) params.set("limit", String(view.limit));
    if (view.search) params.set("search", view.search);
    if (view.status) params.set("status", view.status);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  // Typing settles → search from page 1.
  useEffect(() => {
    if (debounced !== search) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const filtered = !!search || !!status;
  const addButton = (
    <Button className="h-11 rounded-xl px-5" onClick={() => setForm({ open: true })}>
      <Plus />
      Add vehicle
    </Button>
  );

  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Vehicles" text="Add your vehicles, keep their status current and choose who drives them." action={addButton} />

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-lg">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            maxLength={100}
            placeholder="Search plate, make, model or driver"
            aria-label="Search vehicles"
            className="h-10 rounded-xl bg-white pl-10"
          />
        </div>
        <div className="overflow-x-auto">
          <SegmentedFilter label="Filter by status" options={FILTERS} value={status} onChange={(next) => setParams({ status: next })} />
        </div>
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <div role="status" aria-label="Loading vehicles" className="flex justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : isError ? (
          <EmptyState icon={CarFront} title="Couldn't load vehicles" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data.items.length === 0 ? (
          filtered ? (
            <EmptyState icon={CarFront} title="No matching vehicles" text="Try another search or filter." />
          ) : (
            <EmptyState icon={CarFront} title="No vehicles yet" text="Add your first vehicle, then give it a driver.">
              {addButton}
            </EmptyState>
          )
        ) : (
          <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
            <VehiclesTable
              vehicles={data.items}
              onEdit={(vehicle) => setForm({ open: true, vehicle })}
              onAssign={setAssigning}
              onUnassign={setUnassigning}
              onChangeStatus={(vehicle, next) => setChange({ vehicle, status: next })}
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

      <VehicleFormDialog open={form.open} vehicle={form.vehicle} onOpenChange={(open) => setForm((f) => ({ ...f, open }))} />
      {assigning && <AssignDriverDialog vehicle={assigning} onClose={() => setAssigning(null)} />}
      {unassigning && <UnassignDriverDialog vehicle={unassigning} onClose={() => setUnassigning(null)} />}
      <VehicleStatusDialog change={change} onClose={() => setChange(null)} />
    </div>
  );
}
