import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { UserRole } from "@/types/auth";
import type { UserListItem } from "@/types/user";
import { UserAccessBadge } from "./user-access-badge";

const COLUMNS = ["User", "Role", "Company", "Status", "Last login"];

const ROLE_LABEL: Record<UserRole, string> = {
  SUPER_ADMIN: "Super admin",
  COMPANY_ADMIN: "Company admin",
  DRIVER: "Driver",
};

export function UsersTable({ users }: { users: UserListItem[] }) {
  return (
    <Table>
      <TableHeader className="bg-muted/40">
        <TableRow className="border-border/60 hover:bg-transparent">
          {COLUMNS.map((col) => (
            <TableHead key={col} className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase first:pl-6 last:pr-6">
              {col}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id} className="border-border/60 hover:bg-accent/40">
            <TableCell className="py-4 pl-6">
              <div className="flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarFallback className="bg-accent text-xs font-semibold text-primary">
                    {`${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {user.email}
                    {user.phone && ` · ${user.phone}`}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4">{ROLE_LABEL[user.role]}</TableCell>
            <TableCell className="py-4">
              {user.company ? (
                <Link href={`/admin/companies/${user.company.id}`} className="font-medium hover:text-primary hover:underline">
                  {user.company.name}
                </Link>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell className="py-4">
              <UserAccessBadge user={user} />
            </TableCell>
            <TableCell className="py-4 pr-6">
              {user.lastLoginAt ? formatDate(user.lastLoginAt) : <span className="text-muted-foreground">Never</span>}
              <p className="mt-0.5 text-xs text-muted-foreground">Added {formatDate(user.createdAt)}</p>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
