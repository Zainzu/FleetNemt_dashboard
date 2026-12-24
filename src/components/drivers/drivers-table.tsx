import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Driver } from "@/types/driver";
import { DriverRowActions } from "./driver-row-actions";
import { DriverStatusBadge } from "./driver-status-badge";

const COLUMNS = ["Driver", "Email", "Phone", "Vehicle", "Added", "Last login", "Status", ""];

interface DriversTableProps {
  drivers: Driver[];
  onEdit: (driver: Driver) => void;
  onChangeStatus: (driver: Driver) => void;
  onlyDeactivate: boolean;
}

export function DriversTable({ drivers, onEdit, onChangeStatus, onlyDeactivate }: DriversTableProps) {
  return (
    <Table>
      <DriversTableHeader />
      <TableBody>
        {drivers.map((d) => (
          <TableRow key={d.id} className="border-border/60 hover:bg-accent/30">
            <TableCell className="py-4 pl-6">
              <div className="flex items-center gap-3">
                <Avatar className="size-9">
                  <AvatarFallback
                    className={cn(
                      "text-xs font-medium",
                      d.status === "ACTIVE" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {`${d.firstName[0] ?? ""}${d.lastName[0] ?? ""}`.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="truncate font-medium">
                  {d.firstName} {d.lastName}
                </span>
              </div>
            </TableCell>
            <TableCell className="py-4">{d.email}</TableCell>
            <TableCell className={cn("py-4", !d.phone && "text-muted-foreground")}>{d.phone ?? "—"}</TableCell>
            <TableCell className="py-4">
              {d.vehicle ? (
                <>
                  <p className="font-medium">{d.vehicle.plateNumber}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {d.vehicle.make} {d.vehicle.model}
                  </p>
                </>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell className="py-4 text-muted-foreground">{formatDate(d.createdAt)}</TableCell>
            <TableCell className="py-4 text-muted-foreground">{d.lastLoginAt ? formatDate(d.lastLoginAt) : "Never"}</TableCell>
            <TableCell className="py-4">
              <DriverStatusBadge status={d.status} />
            </TableCell>
            <TableCell className="py-4 pr-6">
              <DriverRowActions driver={d} onEdit={onEdit} onChangeStatus={onChangeStatus} onlyDeactivate={onlyDeactivate} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function DriversTableHeader() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="border-border/60 hover:bg-transparent">
        {COLUMNS.map((col, i) => (
          <TableHead
            key={col || "actions"}
            className={cn(
              "h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
              i === 0 && "pl-6",
              i === COLUMNS.length - 1 && "w-14 pr-6",
            )}
          >
            {col}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}
