import { BadgeCheck, Clock, Mail, Phone, ShieldAlert, type LucideIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CompanyAdmin } from "@/types/company";
import { DetailCard } from "./detail-card";
import { ResendInvitationButton } from "./resend-invitation-button";

export function CompanyAdminsCard({ companyId, admins }: { companyId: string; admins: CompanyAdmin[] }) {
  return (
    <DetailCard title={admins.length > 1 ? `Admins (${admins.length})` : "Company admin"}>
      {admins.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-muted-foreground">No admin on this company.</p>
      ) : (
        <ul className="divide-y divide-border/60">
          {admins.map((a) => (
            <li key={a.id} className="grid gap-6 p-6 lg:grid-cols-[minmax(0,16rem)_1fr] lg:items-center lg:gap-8">
              <div className="flex items-center gap-4">
                <Avatar className="size-14">
                  <AvatarFallback className="bg-primary text-base font-medium text-primary-foreground">
                    {`${a.firstName[0] ?? ""}${a.lastName[0] ?? ""}`.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 space-y-1.5">
                  <p className="truncate text-base font-semibold">
                    {a.firstName} {a.lastName}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {a.invitationPending ? (
                      <Pill className="bg-amber-50 text-amber-700 ring-amber-600/15">Invitation pending</Pill>
                    ) : a.emailVerifiedAt ? (
                      <Pill className="bg-emerald-50 text-emerald-700 ring-emerald-600/15">
                        <BadgeCheck className="size-3.5" />
                        Verified
                      </Pill>
                    ) : (
                      <Pill className="bg-amber-50 text-amber-700 ring-amber-600/15">Not verified</Pill>
                    )}
                    {a.status === "BLOCKED" && (
                      <Pill className="bg-red-50 text-red-700 ring-red-600/15">
                        <ShieldAlert className="size-3.5" />
                        Blocked
                      </Pill>
                    )}
                  </div>
                  {a.invitationPending && <ResendInvitationButton companyId={companyId} />}
                </div>
              </div>

              <dl className="grid gap-3 sm:grid-cols-3">
                <Info icon={Mail} label="Email" value={a.email} />
                <Info icon={Phone} label="Phone" value={a.phone ?? "Not added"} />
                <Info icon={Clock} label="Last login" value={a.lastLoginAt ? formatDate(a.lastLoginAt) : "Never"} />
              </dl>
            </li>
          ))}
        </ul>
      )}
    </DetailCard>
  );
}

function Pill({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", className)}>
      {children}
    </span>
  );
}

function Info({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border/60 bg-muted/30 p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-muted-foreground shadow-xs">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 truncate text-sm font-medium" title={value}>
          {value}
        </dd>
      </div>
    </div>
  );
}
