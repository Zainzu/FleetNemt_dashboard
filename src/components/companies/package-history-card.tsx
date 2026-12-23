"use client";

import { History, RotateCw } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PaginationBar } from "@/components/pagination-bar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { HISTORY_PAGE_SIZE, usePackageHistory } from "@/hooks/company/use-package-history";
import { formatDate, formatPrice } from "@/lib/format";
import { historyStateOf, type HistoryState } from "@/lib/history-state";
import { cn } from "@/lib/utils";
import { DetailCard } from "./detail-card";

const COLUMNS = ["Package", "Drivers", "Price", "Duration", "Started", "Ends", "Status"];

const STATE_STYLE: Record<HistoryState, { label: string; className: string }> = {
  ACTIVE: { label: "Active", className: "bg-emerald-50 text-emerald-700 ring-emerald-600/15" },
  PAUSED: { label: "Paused", className: "bg-amber-50 text-amber-800 ring-amber-600/20" },
  CANCELLED: { label: "Cancelled", className: "bg-red-50 text-red-700 ring-red-600/15" },
  EXPIRED: { label: "Expired", className: "bg-red-50 text-red-700 ring-red-600/15" },
  PAST: { label: "Replaced", className: "bg-muted text-muted-foreground ring-border" },
};

export function PackageHistoryCard({ companyId }: { companyId: string }) {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isPlaceholderData, refetch } = usePackageHistory(companyId, page);

  return (
    <DetailCard title="Package history" className="overflow-hidden">
      {isError ? (
        <EmptyState icon={History} title="Couldn't load history" text="Check your connection and try again.">
          <Button variant="outline" onClick={() => refetch()}>
            <RotateCw />
            Retry
          </Button>
        </EmptyState>
      ) : !isPending && data.items.length === 0 ? (
        <EmptyState icon={History} title="No purchases yet" text="Packages this company buys will show here." />
      ) : (
        <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="border-border/60 hover:bg-transparent">
                {COLUMNS.map((c, i) => (
                  <TableHead key={c} className={cn("h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase", i === 0 && "pl-6")}>
                    {c}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending
                ? Array.from({ length: 4 }, (_, r) => (
                    <TableRow key={r} className="border-border/60 hover:bg-transparent">
                      {COLUMNS.map((c, i) => (
                        <TableCell key={c} className={cn("py-4", i === 0 && "pl-6")}>
                          <Skeleton className={cn("h-4", i === 0 ? "w-28" : "w-16")} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : data.items.map((item) => {
                    const state = STATE_STYLE[historyStateOf(item)];
                    return (
                      <TableRow key={item.id} className="border-border/60">
                        <TableCell className="py-4 pl-6 font-medium">{item.packageName}</TableCell>
                        <TableCell className="py-4">{item.maxDrivers}</TableCell>
                        <TableCell className="py-4">{formatPrice(item.priceCents)}</TableCell>
                        <TableCell className="py-4">{item.durationDays} days</TableCell>
                        <TableCell className="py-4 text-muted-foreground">{formatDate(item.startsAt)}</TableCell>
                        <TableCell className="py-4 text-muted-foreground">{formatDate(item.endsAt)}</TableCell>
                        <TableCell className="py-4">
                          <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset", state.className)}>
                            {state.label}
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
            </TableBody>
          </Table>
          {data && data.meta.total > HISTORY_PAGE_SIZE && (
            <div className="border-t border-border/60 px-6 py-4">
              <PaginationBar meta={data.meta} onPageChange={setPage} />
            </div>
          )}
        </div>
      )}
    </DetailCard>
  );
}
