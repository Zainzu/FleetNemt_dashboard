"use client";

import { Building2, Plus, RotateCw, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { SegmentedFilter } from "@/components/segmented-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCompanies } from "@/hooks/company/use-companies";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";
import type { PackageState } from "@/types/package-state";
import { CompaniesTable } from "./companies-table";
import { CompaniesTableSkeleton } from "./companies-table-skeleton";
import { CompanyFormDialog } from "./company-form-dialog";

const FILTERS: { label: string; value?: PackageState }[] = [
  { label: "All" },
  { label: "Active", value: "ACTIVE" },
  { label: "Paused", value: "PAUSED" },
  { label: "Expired", value: "EXPIRED" },
  { label: "Cancelled", value: "CANCELLED" },
  { label: "No package", value: "NONE" },
];

const STATUS_FILTERS: { label: string; value: CompanyStatus }[] = [
  { label: "Active companies", value: "ACTIVE" },
  { label: "Suspended companies", value: "SUSPENDED" },
  { label: "Deactivated companies", value: "DEACTIVATED" },
];

interface CompaniesViewProps {
  page: number;
  limit: number;
  search: string;
  status?: CompanyStatus;
  packageState?: PackageState;
}

/** Page, search and filters live in the URL, so refresh and the back button keep the view. */
export function CompaniesView({ page, limit, search, status, packageState }: CompaniesViewProps) {
  const router = useRouter();
  const [term, setTerm] = useState(search);
  const [adding, setAdding] = useState(false);
  const debounced = useDebouncedValue(term.trim());
  const { data, isPending, isError, isPlaceholderData, refetch } = useCompanies({
    page,
    limit,
    search: search || undefined,
    status,
    packageState,
  });

  // Page resets to 1 unless given; limit, search and filters carry over unless overridden.
  const setParams = (next: {
    page?: number;
    limit?: number;
    search?: string;
    status?: CompanyStatus | null;
    packageState?: PackageState | null;
  }) => {
    const params = new URLSearchParams();
    const size = next.limit ?? limit;
    const state = next.packageState === null ? undefined : (next.packageState ?? packageState);
    const companyStatus = next.status === null ? undefined : (next.status ?? status);
    const text = next.search ?? search;
    if (next.page && next.page > 1) params.set("page", String(next.page));
    if (size !== DEFAULT_PAGE_SIZE) params.set("limit", String(size));
    if (text) params.set("search", text);
    if (companyStatus) params.set("status", companyStatus);
    if (state) params.set("packageState", state);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  // Typing settles → search from page 1.
  useEffect(() => {
    if (debounced !== search) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const filtered = !!search || !!status || !!packageState;

  return (
    <div className="px-6 py-8 md:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Companies</h1>
          <p className="mt-1 text-sm text-muted-foreground">Every company on FleetNemt, their admin and their package.</p>
        </div>
        <Button className="h-11 rounded-xl px-5" onClick={() => setAdding(true)}>
          <Plus />
          Add company
        </Button>
      </div>

      <div className="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-lg">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search company, admin name or email"
            aria-label="Search companies"
            className="h-10 rounded-xl bg-white pl-10"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            aria-label="Filter by company status"
            value={status ?? ""}
            onChange={(e) => setParams({ status: STATUS_FILTERS.find((f) => f.value === e.target.value)?.value ?? null })}
            className="h-10 rounded-xl border border-input bg-white px-3 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">All company statuses</option>
            {STATUS_FILTERS.map(({ label, value }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <div className="overflow-x-auto">
            <SegmentedFilter
              label="Filter by package"
              options={FILTERS}
              value={packageState}
              onChange={(next) => setParams({ packageState: next ?? null })}
            />
          </div>
        </div>
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <CompaniesTableSkeleton />
        ) : isError ? (
          <EmptyState icon={Building2} title="Couldn't load companies" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data.items.length === 0 ? (
          <EmptyState
            icon={Building2}
            title={filtered ? "No matching companies" : "No companies yet"}
            text={filtered ? "Try another search or filter." : "Companies appear here once they register."}
          />
        ) : (
          <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
            <CompaniesTable companies={data.items} />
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

      <CompanyFormDialog open={adding} onOpenChange={setAdding} />
    </div>
  );
}
