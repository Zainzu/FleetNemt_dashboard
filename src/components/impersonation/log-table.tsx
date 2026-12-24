import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";

/** The table look shared by the impersonation lists. */
export function LogTable({ columns, children }: { columns: string[]; children: React.ReactNode }) {
  return (
    <Table>
      <TableHeader className="bg-muted/40">
        <TableRow className="border-border/60 hover:bg-transparent">
          {columns.map((col) => (
            <TableHead key={col} className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase first:pl-6 last:pr-6">
              {col}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
