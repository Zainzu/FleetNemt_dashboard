import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { DriversTableHeader } from "./drivers-table";

const WIDTHS = ["w-40", "w-24", "w-20", "w-20", "w-20", "w-16"]; // email, phone, vehicle, added, last login, status

export function DriversTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <Table>
      <DriversTableHeader />
      <TableBody>
        {Array.from({ length: rows }, (_, i) => (
          <TableRow key={i} className="border-border/60 hover:bg-transparent">
            <TableCell className="py-4 pl-6">
              <div className="flex items-center gap-3">
                <Skeleton className="size-9 rounded-full" />
                <Skeleton className="h-4 w-28" />
              </div>
            </TableCell>
            {WIDTHS.map((w, j) => (
              <TableCell key={j} className="py-4">
                <Skeleton className={`h-4 ${w}`} />
              </TableCell>
            ))}
            <TableCell className="py-4 pr-6" />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
