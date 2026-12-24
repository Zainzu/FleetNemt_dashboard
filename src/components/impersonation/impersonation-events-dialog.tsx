"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { PaginationBar } from "@/components/pagination-bar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useImpersonationEvents } from "@/hooks/impersonation/use-impersonation-log";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { END_LABEL } from "@/lib/impersonation";
import { cn } from "@/lib/utils";
import type { Impersonation, ImpersonationEndReason, ImpersonationEvent } from "@/types/impersonation";

const EVENT: Record<ImpersonationEvent["type"], { label: string; className: string }> = {
  STARTED: { label: "Started", className: "bg-emerald-50 text-emerald-700" },
  REQUEST: { label: "Request", className: "bg-muted text-foreground/80" },
  BLOCKED: { label: "Blocked", className: "bg-red-50 text-red-700" },
  ENDED: { label: "Ended", className: "bg-slate-600 text-white" },
};

const timeOf = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { timeStyle: "medium" });

const describe = ({ type, method, path, detail }: ImpersonationEvent) => {
  if (type === "ENDED") return END_LABEL[detail as ImpersonationEndReason] ?? detail;
  return method ? `${method} ${path}` : detail;
};

/** Everything requested during one impersonation, in order. */
export function ImpersonationEventsDialog({ item, onClose }: { item: Impersonation | null; onClose: () => void }) {
  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      {item && (
        <DialogContent className="max-h-[85svh] grid-rows-[auto_1fr] overflow-hidden rounded-2xl p-6 sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg">{item.company.name}</DialogTitle>
            <DialogDescription>Every request {item.superAdmin.name} made while impersonating.</DialogDescription>
          </DialogHeader>
          <EventList id={item.id} />
        </DialogContent>
      )}
    </Dialog>
  );
}

function EventList({ id }: { id: string }) {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, error } = useImpersonationEvents(id, { page, limit: 50 });

  if (isPending) return <Loader2 className="mx-auto my-10 size-6 animate-spin text-muted-foreground" aria-label="Loading" />;
  if (isError) return <p className="py-10 text-center text-muted-foreground">{getErrorMessage(error)}</p>;
  return (
    <div className="min-h-0 overflow-y-auto">
      <ul className="divide-y divide-border/60">
        {data.items.map((event) => (
          <li key={event.id} className="flex items-start gap-3 py-2.5">
            <span className={cn("w-18 shrink-0 rounded-md px-2 py-0.5 text-center text-xs font-medium", EVENT[event.type].className)}>{EVENT[event.type].label}</span>
            <span className="min-w-0 flex-1 break-all">{describe(event)}</span>
            <span className="shrink-0 text-xs text-muted-foreground">{timeOf(event.createdAt)}</span>
          </li>
        ))}
      </ul>
      {data.meta.totalPages > 1 && (
        <div className="pt-4">
          <PaginationBar meta={data.meta} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
