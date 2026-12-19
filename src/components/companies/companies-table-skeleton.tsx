import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { CompaniesTableHeader } from "./companies-table";

export function CompaniesTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <Table>
      <CompaniesTableHeader />
      <TableBody>
        {Array.from({ length: rows }, (_, i) => (
          <TableRow key={i} className="border-border/60 hover:bg-transparent">
            <TableCell className="py-4 pl-6">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-40" />
              </div>
            </TableCell>
            <TableCell className="py-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
              </div>
            </TableCell>
            <TableCell className="py-4">
              <Skeleton className="h-4 w-24" />
            </TableCell>
            <TableCell className="py-4">
              <Skeleton className="h-5 w-20 rounded-full" />
            </TableCell>
            <TableCell className="py-4">
              <Skeleton className="h-6 w-20 rounded-md" />
            </TableCell>
            <TableCell className="py-4 pr-6" />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
