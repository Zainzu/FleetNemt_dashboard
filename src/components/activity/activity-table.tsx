import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ACTIVITY_LABEL, activityIcon } from "@/lib/activity";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Activity } from "@/types/activity";
import type { UserRole } from "@/types/auth";

const ROLE_LABEL: Record<UserRole, string> = {
  SUPER_ADMIN: "Super admin",
  COMPANY_ADMIN: "Company admin",
  DRIVER: "Driver",
};

interface ActivityTableProps {
  items: Activity[];
  showCompany: boolean; // super admins see every company
}

export function ActivityTable({ items, showCompany }: ActivityTableProps) {
  const columns = ["Activity", "Done by", ...(showCompany ? ["Company"] : []), "When"];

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
      <TableBody>
        {items.map(({ id, action, targetName, detail, actor, company, impersonated, createdAt }) => {
          const { icon: Icon, color } = activityIcon(action);
          return (
            <TableRow key={id} className="border-border/60 hover:bg-accent/40">
              <TableCell className="py-4 pl-6">
                <div className="flex items-center gap-3">
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-white", color)}>
                    <Icon className="size-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">{ACTIVITY_LABEL[action]}</p>
                    {(targetName || detail) && (
                      <p className="mt-0.5 text-xs text-muted-foreground">{[targetName, detail].filter(Boolean).join(" · ")}</p>
                    )}
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                {actor.name}
                <p className="mt-0.5 text-xs text-muted-foreground">{ROLE_LABEL[actor.role]}{impersonated && ", impersonating"}</p>
              </TableCell>
              {showCompany && (
                <TableCell className="py-4">
                  {company ? (
                    <Link href={`/admin/companies/${company.id}`} className="font-medium hover:text-primary hover:underline">
                      {company.name}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              )}
              <TableCell className="py-4 pr-6 whitespace-nowrap">{formatDateTime(createdAt)}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
