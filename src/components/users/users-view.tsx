"use client";

import { Loader2, RotateCw, Search, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { SegmentedFilter } from "@/components/segmented-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useUsers } from "@/hooks/user/use-users";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/auth";
import type { UserAccess } from "@/types/user";
import { UsersTable } from "./users-table";

const ROLE_FILTERS: { label: string; value?: UserRole }[] = [
  { label: "All" },
  { label: "Company admins", value: "COMPANY_ADMIN" },
  { label: "Drivers", value: "DRIVER" },
  { label: "Super admins", value: "SUPER_ADMIN" },
];

const ACCESS_FILTERS: { label: string; value: UserAccess }[] = [
  { label: "Active", value: "ACTIVE" },
  { label: "Not verified", value: "PENDING" },
  { label: "Inactive", value: "DEACTIVATED" },
  { label: "Company blocked", value: "COMPANY_BLOCKED" },
  { label: "No subscription", value: "NO_SUBSCRIPTION" },
];

interface UsersViewProps {
  page: number;
  limit: number;
  search: string;
  role?: UserRole;
  access?: UserAccess;
}

/** View only: access is controlled on the company. Page, search and filters live in the URL. */
export function UsersView({ page, limit, search, role, access }: UsersViewProps) {
  const router = useRouter();
  const [term, setTerm] = useState(search);
  const debounced = useDebouncedValue(term.trim());
  const { data, isPending, isError, isPlaceholderData, refetch } = useUsers({ page, limit, search: search || undefined, role, access });

  // Merges into the current view; page resets to 1 unless given.
  const setParams = (next: Partial<UsersViewProps>) => {
    const view = { limit, search, role, access, page: 1, ...next };
    const params = new URLSearchParams();
    if (view.page > 1) params.set("page", String(view.page));
    if (view.limit !== DEFAULT_PAGE_SIZE) params.set("limit", String(view.limit));
    if (view.search) params.set("search", view.search);
    if (view.role) params.set("role", view.role);
    if (view.access) params.set("access", view.access);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  // Typing settles → search from page 1.
  useEffect(() => {
    if (debounced !== search) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <div className="px-6 py-8 md:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
      <p className="mt-1 text-sm text-muted-foreground">Everyone on FleetNemt. To block or unblock people, open their company.</p>

      <div className="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            maxLength={100}
            placeholder="Search name, email, phone or company"
            aria-label="Search users"
            className="h-10 rounded-xl bg-white pl-10"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            aria-label="Filter by status"
            value={access ?? ""}
            onChange={(e) => setParams({ access: ACCESS_FILTERS.find((f) => f.value === e.target.value)?.value })}
            className="h-10 rounded-xl border border-input bg-white px-3 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">All statuses</option>
            {ACCESS_FILTERS.map(({ label, value }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <div className="overflow-x-auto">
            <SegmentedFilter label="Filter by role" options={ROLE_FILTERS} value={role} onChange={(next) => setParams({ role: next })} />
          </div>
        </div>
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <div role="status" aria-label="Loading users" className="flex justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : isError ? (
          <EmptyState icon={UsersRound} title="Couldn't load users" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data.items.length === 0 ? (
          <EmptyState icon={UsersRound} title="No matching users" text="Try another search or filter." />
        ) : (
          <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
            <UsersTable users={data.items} />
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
    </div>
  );
}
