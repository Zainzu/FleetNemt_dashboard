"use client";

import { Loader2, RotateCw, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PageSizeSelect } from "@/components/page-size-select";
import { PaginationBar } from "@/components/pagination-bar";
import { SegmentedFilter } from "@/components/segmented-filter";
import { Button } from "@/components/ui/button";
import { useFailedStarts, useImpersonations } from "@/hooks/impersonation/use-impersonation-log";
import { DEFAULT_PAGE_SIZE } from "@/lib/page-size";
import type { PaginationMeta } from "@/types/api";
import type { Impersonation } from "@/types/impersonation";
import { FailedStartsTable } from "./failed-starts-table";
import { ImpersonationEventsDialog } from "./impersonation-events-dialog";
import { ImpersonationsTable } from "./impersonations-table";

type Tab = "failed";

interface ImpersonationLogViewProps {
  page: number;
  limit: number;
  tab?: Tab;
}

/** Who impersonated which company, when and why. Read only: nobody can change or delete it. */
export function ImpersonationLogView({ page, limit, tab }: ImpersonationLogViewProps) {
  const router = useRouter();

  const setParams = (next: { page?: number; limit?: number; tab?: Tab }) => {
    const params = new URLSearchParams();
    const size = next.limit ?? limit;
    if (next.tab) params.set("tab", next.tab);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    if (size !== DEFAULT_PAGE_SIZE) params.set("limit", String(size));
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };
  const paging: PagingProps = {
    page,
    limit,
    onPageChange: (next) => setParams({ tab, page: next }),
    onLimitChange: (next) => setParams({ tab, limit: next }),
  };

  return (
    <div className="px-6 py-8 md:px-8">
      <PageHeader title="Impersonation log" text="Who entered a company's dashboard, when and why. These records can't be edited or deleted." />
      <div className="mt-8">
        <SegmentedFilter<Tab>
          label="Impersonation records"
          options={[{ label: "Impersonations" }, { label: "Failed attempts", value: "failed" }]}
          value={tab}
          onChange={(next) => setParams({ tab: next })}
        />
      </div>
      {tab === "failed" ? <FailedStarts {...paging} /> : <Impersonations {...paging} />}
    </div>
  );
}

interface PagingProps {
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

function Impersonations(props: PagingProps) {
  const query = useImpersonations({ page: props.page, limit: props.limit });
  const [open, setOpen] = useState<Impersonation | null>(null);

  return (
    <LogSection {...props} query={query} empty="Impersonations show here once someone starts one.">
      <ImpersonationsTable items={query.data?.items ?? []} onOpen={setOpen} />
      <ImpersonationEventsDialog item={open} onClose={() => setOpen(null)} />
    </LogSection>
  );
}

function FailedStarts(props: PagingProps) {
  const query = useFailedStarts({ page: props.page, limit: props.limit });

  return (
    <LogSection {...props} query={query} empty="Nobody was refused so far.">
      <FailedStartsTable items={query.data?.items ?? []} />
    </LogSection>
  );
}

interface LogSectionProps extends PagingProps {
  query: { data?: { items: unknown[]; meta: PaginationMeta }; isPending: boolean; isError: boolean; refetch: () => unknown };
  empty: string;
  children: React.ReactNode;
}

/** Loading, error and empty states and the page controls, the same for both lists. */
function LogSection({ query, empty, limit, onPageChange, onLimitChange, children }: LogSectionProps) {
  const { data, isPending, isError, refetch } = query;

  return (
    <>
      <section className="mt-6 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm">
        {isPending ? (
          <div role="status" aria-label="Loading" className="flex justify-center py-20">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : isError ? (
          <EmptyState icon={ShieldAlert} title="Couldn't load the log" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </EmptyState>
        ) : data?.items.length ? (
          children
        ) : (
          <EmptyState icon={ShieldAlert} title="Nothing here" text={empty} />
        )}
      </section>
      {!!data?.items.length && (
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
          <PageSizeSelect value={limit} onChange={onLimitChange} />
          <div className="flex-1">
            <PaginationBar meta={data.meta} onPageChange={onPageChange} />
          </div>
        </div>
      )}
    </>
  );
}
