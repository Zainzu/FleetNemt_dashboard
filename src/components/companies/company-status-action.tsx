"use client";

import { Ban, CircleCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CompanyStatusDialog, type StatusTarget } from "./company-status-dialog";

/** Filled Suspend / Reactivate button for the company detail header. */
export function CompanyStatusAction({ company }: { company: StatusTarget }) {
  const [open, setOpen] = useState(false);
  const suspending = company.status === "ACTIVE";
  const Icon = suspending ? Ban : CircleCheck;

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className={cn(
          "h-10 rounded-xl px-4 text-white shadow-sm",
          suspending ? "bg-red-600 shadow-red-900/10 hover:bg-red-700" : "bg-emerald-600 shadow-emerald-900/10 hover:bg-emerald-700",
        )}
      >
        <Icon />
        {suspending ? "Suspend company" : "Reactivate company"}
      </Button>
      <CompanyStatusDialog company={open ? company : null} onClose={() => setOpen(false)} />
    </>
  );
}
