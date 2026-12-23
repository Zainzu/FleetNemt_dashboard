import { CarFront } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { Vehicle } from "@/types/vehicle";
import { type VehicleActions, VehicleRowActions } from "./vehicle-row-actions";
import { VehicleStatusBadge } from "./vehicle-status-badge";

const COLUMNS = ["Vehicle", "Year", "Driver", "Added", "Status", ""];

export function VehiclesTable({ vehicles, ...actions }: VehicleActions & { vehicles: Vehicle[] }) {
  return (
    <Table>
      <TableHeader className="bg-muted/40">
        <TableRow className="border-border/60 hover:bg-transparent">
          {COLUMNS.map((col) => (
            <TableHead key={col || "actions"} className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase first:pl-6 last:w-14 last:pr-6">
              {col}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {vehicles.map((v) => (
          <TableRow key={v.id} className="border-border/60 hover:bg-accent/30">
            <TableCell className="py-4 pl-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <CarFront className="size-5" />
                </span>
                <div>
                  <p className="font-medium">{v.plateNumber}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {v.make} {v.model}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4 tabular-nums">{v.year}</TableCell>
            <TableCell className="py-4">
              {v.driver ? `${v.driver.firstName} ${v.driver.lastName}` : <span className="text-muted-foreground">No driver</span>}
            </TableCell>
            <TableCell className="py-4 text-muted-foreground">{formatDate(v.createdAt)}</TableCell>
            <TableCell className="py-4">
              <VehicleStatusBadge status={v.status} />
            </TableCell>
            <TableCell className="py-4 pr-6">
              <VehicleRowActions vehicle={v} {...actions} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
