import { TableCell, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import { deviceName } from "@/lib/impersonation";
import type { UserRole } from "@/types/auth";
import type { FailedStart } from "@/types/impersonation";
import { LogTable } from "./log-table";

const ROLE_LABEL: Record<UserRole, string> = { SUPER_ADMIN: "Super admin", COMPANY_ADMIN: "Company admin", DRIVER: "Driver" };

export function FailedStartsTable({ items }: { items: FailedStart[] }) {
  return (
    <LogTable columns={["Who", "Company", "Why it was refused", "When", "From"]}>
      {items.map((item) => (
        <TableRow key={item.id} className="border-border/60 hover:bg-accent/40">
          <TableCell className="py-4 pl-6">
            <p className="font-medium">{item.actor?.name ?? "Not logged in"}</p>
            {item.actor && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {ROLE_LABEL[item.actor.role]} · {item.actor.email}
              </p>
            )}
          </TableCell>
          <TableCell className="py-4">{item.company?.name ?? (item.companyId ? "Unknown company" : "—")}</TableCell>
          <TableCell className="py-4 whitespace-normal">{item.detail}</TableCell>
          <TableCell className="py-4 whitespace-nowrap">{formatDateTime(item.createdAt)}</TableCell>
          <TableCell className="py-4 pr-6 whitespace-nowrap">
            {item.ipAddress ?? "—"}
            <p className="mt-0.5 text-xs text-muted-foreground" title={item.userAgent ?? undefined}>
              {deviceName(item.userAgent)}
            </p>
          </TableCell>
        </TableRow>
      ))}
    </LogTable>
  );
}
