"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { StartImpersonationDialog } from "@/components/impersonation/start-impersonation-dialog";
import { PackageStateBadge } from "@/components/package-state-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { CompanyListItem } from "@/types/company";
import type { PackageState } from "@/types/package-state";
import { CompanyAvatar } from "./company-avatar";
import { CompanyFormDialog } from "./company-form-dialog";
import { CompanyRowActions } from "./company-row-actions";
import { CompanyStatusBadge } from "./company-status-badge";
import {
  CompanyStatusDialog,
  type StatusRequest,
} from "./company-status-dialog";

const ENDED: PackageState[] = ["EXPIRED", "CANCELLED"];

export const COMPANY_COLUMNS = [
  "Company",
  "Admin",
  "Package",
  "Expiry",
  "Package status",
  "Company status",
  "",
];

export function CompaniesTable({
  companies,
}: {
  companies: CompanyListItem[];
}) {
  const router = useRouter();
  const [request, setRequest] = useState<StatusRequest | null>(null);
  const [editing, setEditing] = useState<CompanyListItem | null>(null);
  const [impersonating, setImpersonating] = useState<CompanyListItem | null>(null);

  return (
    <>
      <Table>
        <CompaniesTableHeader />
        <TableBody>
          {companies.map((c) => (
            <TableRow
              key={c.id}
              onClick={() => router.push(`/admin/companies/${c.id}`)}
              className="group cursor-pointer border-border/60 hover:bg-accent/40"
            >
              <TableCell className="py-4 pl-6">
                <div className="flex items-center gap-3">
                  <CompanyAvatar name={c.name} />
                  <div className="min-w-0">
                    <Link
                      href={`/admin/companies/${c.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="block truncate font-medium text-foreground hover:text-primary"
                    >
                      {c.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Joined {formatDate(c.createdAt)}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell className="py-4">
                {c.admin ? (
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {c.admin.firstName} {c.admin.lastName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {c.admin.email}
                    </p>
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    No admin
                  </span>
                )}
              </TableCell>

              <TableCell className="py-4">
                {c.currentPackage ? (
                  <div>
                    <p
                      className={
                        ENDED.includes(c.packageState)
                          ? "font-medium text-muted-foreground"
                          : "font-medium"
                      }
                    >
                      {c.currentPackage.packageName}
                    </p>
                    {ENDED.includes(c.packageState) && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Previous package
                      </p>
                    )}
                    <DriverUsage
                      used={c.activeDrivers}
                      max={c.currentPackage.maxDrivers}
                    />
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    Never subscribed
                  </span>
                )}
              </TableCell>

              <TableCell className="py-4">
                {c.currentPackage ? (
                  <span
                    className={
                      ENDED.includes(c.packageState)
                        ? "text-sm font-medium text-red-600"
                        : "text-sm"
                    }
                  >
                    {formatDate(c.currentPackage.cancelledAt ?? c.currentPackage.endsAt)}
                  </span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>

              <TableCell className="py-4">
                <PackageStateBadge state={c.packageState} />
              </TableCell>

              <TableCell className="py-4">
                <CompanyStatusBadge status={c.status} />
              </TableCell>

              <TableCell className="py-4 pr-6 text-right">
                <CompanyRowActions
                  company={c}
                  onEdit={setEditing}
                  onImpersonate={setImpersonating}
                  onChangeStatus={setRequest}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <StartImpersonationDialog company={impersonating} onClose={() => setImpersonating(null)} />
      <CompanyStatusDialog
        request={request}
        onClose={() => setRequest(null)}
      />
      {editing && (
        <CompanyFormDialog
          open
          onOpenChange={() => setEditing(null)}
          company={editing}
        />
      )}
    </>
  );
}

/** "3 of 5 drivers", red when the company has more active drivers than its package allows. */
function DriverUsage({ used, max }: { used: number; max: number }) {
  const over = used > max;
  return (
    <p
      className={
        over
          ? "mt-0.5 text-xs font-medium text-red-600"
          : "mt-0.5 text-xs text-muted-foreground"
      }
    >
      {used} of {max} drivers{over && " · over limit"}
    </p>
  );
}

export function CompaniesTableHeader() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="border-border/60 hover:bg-transparent">
        {COMPANY_COLUMNS.map((col, i) => (
          <TableHead
            key={col || "go"}
            className={
              "h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase " +
              (i === 0
                ? "pl-6"
                : i === COMPANY_COLUMNS.length - 1
                  ? "w-14 pr-6"
                  : "")
            }
          >
            {col}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}
