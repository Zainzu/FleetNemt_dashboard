"use client";

import { History, RotateCw } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { PaginationBar } from "@/components/pagination-bar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { HISTORY_PAGE_SIZE } from "@/hooks/company/use-package-history";
import { useSubscriptionHistory } from "@/hooks/company/use-subscription-history";
import { formatDate, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { DetailCard } from "./detail-card";

const ENDS = ["ACTIVATED", "EXTENDED", "RESUMED"]; // changes that set an end date

/** What super admins did to the company's packages, when and why, newest first. */
export function SubscriptionHistoryCard({ companyId }: { companyId: string }) {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isPlaceholderData, refetch } = useSubscriptionHistory(companyId, page);

  return (
    <DetailCard title="Subscription changes">
      {isPending ? (
        <div className="space-y-3 p-6">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
      ) : isError ? (
        <EmptyState icon={History} title="Couldn't load history" text="Check your connection and try again.">
          <Button variant="outline" onClick={() => refetch()}>
            <RotateCw />
            Retry
          </Button>
        </EmptyState>
      ) : data.items.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-muted-foreground">No changes by super admins yet.</p>
      ) : (
        <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")}>
          <ul className="divide-y divide-border/60">
            {data.items.map((change) => (
              <li key={change.id} className="flex flex-wrap items-start justify-between gap-3 px-6 py-4 text-sm">
                <div className="min-w-0 space-y-2">
                  <p>
                    <span className="font-medium">
                      {change.packageName} {change.action.toLowerCase()}
                      {change.days && ` by ${change.days} ${change.days === 1 ? "day" : "days"}`}
                    </span>
                    {ENDS.includes(change.action) && <span className="text-muted-foreground"> · until {formatDate(change.endsAt)}</span>}
                  </p>
                  {change.reason && <p className="break-words whitespace-pre-line">{change.reason}</p>}
                </div>
                <p className="text-xs text-muted-foreground">
                  {change.changedBy.firstName} {change.changedBy.lastName} · {formatDateTime(change.createdAt)}
                </p>
              </li>
            ))}
          </ul>
          {data.meta.total > HISTORY_PAGE_SIZE && (
            <div className="border-t border-border/60 px-6 py-4">
              <PaginationBar meta={data.meta} onPageChange={setPage} />
            </div>
          )}
        </div>
      )}
    </DetailCard>
  );
}
