"use client";

import { PackageOpen, Plus, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PaginationBar } from "@/components/pagination-bar";
import { Button } from "@/components/ui/button";
import { usePackages } from "@/hooks/package/use-packages";
import { useUpdatePackageStatus } from "@/hooks/package/use-update-package-status";
import { cn } from "@/lib/utils";
import type { Package, PackageStatus } from "@/types/package";
import { PackageCard } from "./package-card";
import { PackageCardSkeleton } from "./package-card-skeleton";
import { PackageFormDialog } from "./package-form-dialog";
import { PackageStatusFilter } from "./package-status-filter";

const PAGE_SIZE = 12;
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-3";

interface PackagesViewProps {
  page: number;
  status?: PackageStatus;
}

/** Page and status live in the URL, so refresh and the back button keep the view. */
export function PackagesView({ page, status }: PackagesViewProps) {
  const router = useRouter();
  const { data, isPending, isError, isPlaceholderData, refetch } = usePackages({ page, limit: PAGE_SIZE, status });
  const statusMutation = useUpdatePackageStatus();
  const [dialog, setDialog] = useState<{ open: boolean; pkg?: Package }>({ open: false });

  const setParams = (next: { page?: number; status?: PackageStatus }) => {
    const params = new URLSearchParams();
    if (next.page && next.page > 1) params.set("page", String(next.page));
    if (next.status) params.set("status", next.status);
    router.push(params.size ? `?${params}` : "?", { scroll: false });
  };

  const toggleStatus = (pkg: Package) =>
    statusMutation.mutate({ id: pkg.id, status: pkg.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" });

  return (
    <div className="px-6 py-8 md:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Packages</h1>
          <p className="mt-1 text-sm text-muted-foreground">Subscription plans companies can choose from.</p>
        </div>
        <Button className="h-10 px-4" onClick={() => setDialog({ open: true })}>
          <Plus />
          New package
        </Button>
      </div>

      <div className="mt-8">
        <PackageStatusFilter value={status} onChange={(next) => setParams({ status: next })} />
      </div>

      <section className="mt-6">
        {isPending ? (
          <div className={GRID}>
            {Array.from({ length: 6 }, (_, i) => <PackageCardSkeleton key={i} />)}
          </div>
        ) : isError ? (
          <Notice title="Couldn't load packages" text="Check your connection and try again.">
            <Button variant="outline" onClick={() => refetch()}>
              <RotateCw />
              Retry
            </Button>
          </Notice>
        ) : data.items.length === 0 ? (
          <Notice
            title={status ? `No ${status === "ACTIVE" ? "active" : "inactive"} packages` : "No packages yet"}
            text={status ? "Try another filter." : "Create your first subscription plan."}
          >
            {!status && (
              <Button onClick={() => setDialog({ open: true })}>
                <Plus />
                New package
              </Button>
            )}
          </Notice>
        ) : (
          <div className="space-y-8">
            <div className={cn(GRID, "transition-opacity", isPlaceholderData && "opacity-60")}>
              {data.items.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  statusPending={statusMutation.isPending && statusMutation.variables?.id === pkg.id}
                  onEdit={(p) => setDialog({ open: true, pkg: p })}
                  onToggleStatus={toggleStatus}
                />
              ))}
            </div>
            <PaginationBar meta={data.meta} onPageChange={(next) => setParams({ page: next, status })} />
          </div>
        )}
      </section>

      <PackageFormDialog
        open={dialog.open}
        pkg={dialog.pkg}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
      />
    </div>
  );
}

function Notice({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-white/60 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <PackageOpen className="size-6" />
      </span>
      <h2 className="mt-4 font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
