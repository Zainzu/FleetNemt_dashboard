import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import { deviceName, END_LABEL, isRunning } from "@/lib/impersonation";
import type { Impersonation } from "@/types/impersonation";
import { LogTable } from "./log-table";

interface ImpersonationsTableProps {
  items: Impersonation[];
  onOpen: (item: Impersonation) => void;
}

export function ImpersonationsTable({ items, onOpen }: ImpersonationsTableProps) {
  return (
    <LogTable columns={["Super Admin", "Company", "Reason", "When", "From", "Details"]}>
      {items.map((item) => (
        <TableRow key={item.id} className="border-border/60 align-top hover:bg-accent/40">
          <TableCell className="py-4 pl-6">
            <p className="font-medium">{item.superAdmin.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{item.superAdmin.email}</p>
          </TableCell>
          <TableCell className="max-w-56 min-w-36 py-4 break-words whitespace-normal">
            <Link href={`/admin/companies/${item.company.id}`} className="font-medium hover:text-primary hover:underline">
              {item.company.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted-foreground">As company admin</p>
          </TableCell>
          <TableCell className="max-w-72 min-w-40 py-4 break-words whitespace-normal">{item.reason}</TableCell>
          <TableCell className="py-4 whitespace-nowrap">
            <p className="mb-1">{formatDateTime(item.startedAt)}</p>
            {isRunning(item) ? (
              <>
                <span className="rounded-full bg-red-700 px-2.5 py-1 text-xs font-medium text-white">Running now</span>
                <p className="mt-1.5 text-xs text-muted-foreground">Until {formatDateTime(item.expiresAt)}</p>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                Ended {formatDateTime(item.endedAt!)}
                <br />
                {END_LABEL[item.endReason!]}
              </p>
            )}
          </TableCell>
          <TableCell className="py-4 whitespace-nowrap">
            {item.ipAddress ?? "—"}
            <p className="mt-0.5 text-xs text-muted-foreground" title={item.userAgent ?? undefined}>
              {deviceName(item.userAgent)}
            </p>
          </TableCell>
          <TableCell className="py-4 pr-6">
            <Button variant="outline" className="h-9 rounded-lg px-3" onClick={() => onOpen(item)} aria-label={`Requests made while impersonating ${item.company.name}`}>
              Requests
            </Button>
            {item.blockedCount > 0 && <p className="mt-1.5 text-xs text-red-700">{item.blockedCount} blocked</p>}
          </TableCell>
        </TableRow>
      ))}
    </LogTable>
  );
}
