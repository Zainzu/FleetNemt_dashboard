"use client";

import { Pencil, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { StartImpersonationDialog } from "@/components/impersonation/start-impersonation-dialog";
import { Button } from "@/components/ui/button";
import { COMPANY_STATUS, NEXT_STATUSES } from "@/lib/company-status";
import { cn } from "@/lib/utils";
import type { CompanyDetail } from "@/types/company";
import { CompanyFormDialog } from "./company-form-dialog";
import { CompanyStatusDialog, type StatusRequest } from "./company-status-dialog";

/** Edit and status buttons in the company detail header. */
export function CompanyHeaderActions({ company }: { company: CompanyDetail }) {
  const [editing, setEditing] = useState(false);
  const [impersonating, setImpersonating] = useState(false);
  const [request, setRequest] = useState<StatusRequest | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" className="h-10 rounded-xl px-4" onClick={() => setEditing(true)}>
        <Pencil />
        Edit
      </Button>
      {company.status === "ACTIVE" && (
        <Button variant="outline" className="h-10 rounded-xl px-4" onClick={() => setImpersonating(true)}>
          <ShieldAlert />
          Impersonate company
        </Button>
      )}
      {NEXT_STATUSES[company.status].map((next) => {
        const { action, icon: Icon } = COMPANY_STATUS[next];
        return (
          <Button
            key={next}
            variant="outline"
            onClick={() => setRequest({ id: company.id, name: company.name, next })}
            className={cn(
              "h-10 rounded-xl px-4",
              next === "ACTIVE"
                ? "border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                : "border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700",
            )}
          >
            <Icon />
            {action}
          </Button>
        );
      })}
      <CompanyFormDialog open={editing} onOpenChange={setEditing} company={company} />
      <StartImpersonationDialog company={impersonating ? company : null} onClose={() => setImpersonating(false)} />
      <CompanyStatusDialog request={request} onClose={() => setRequest(null)} />
    </div>
  );
}
