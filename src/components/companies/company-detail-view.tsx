"use client";

import { ArrowLeft, Building2, CalendarDays, MapPin, RotateCw } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { useCompany } from "@/hooks/company/use-company";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { formatDate } from "@/lib/format";
import { CompanyAdminsCard } from "./company-admins-card";
import { CompanyAvatar } from "./company-avatar";
import { CompanyDetailSkeleton } from "./company-detail-skeleton";
import { CompanyHeaderActions } from "./company-header-actions";
import { CompanyStatusBadge } from "./company-status-badge";
import { CompanyStatusHistoryCard } from "./company-status-history-card";
import { CurrentPackageCard } from "./current-package-card";
import { DetailCard, DetailRow } from "./detail-card";
import { PackageHistoryCard } from "./package-history-card";
import { SubscriptionHistoryCard } from "./subscription-history-card";

export function CompanyDetailView({ id }: { id: string }) {
  const { data: company, isPending, isError, error, refetch } = useCompany(id);

  return (
    <div className="px-6 py-8 md:px-8">
      <Link href="/admin/companies" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        Companies
      </Link>

      <div className="mt-6">
        {isPending ? (
          <CompanyDetailSkeleton />
        ) : isError ? (
          <div className="rounded-2xl border border-border/70 bg-white">
            <EmptyState icon={Building2} title="Couldn't load this company" text={getErrorMessage(error)}>
              <Button variant="outline" onClick={() => refetch()}>
                <RotateCw />
                Retry
              </Button>
            </EmptyState>
          </div>
        ) : (
          <div className="space-y-6">
            <header className="flex flex-wrap items-center gap-4">
              <CompanyAvatar name={company.name} className="size-16 rounded-2xl text-xl" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-bold tracking-tight text-primary">{company.name}</h1>
                  <CompanyStatusBadge status={company.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Joined {formatDate(company.createdAt)}</p>
              </div>
              <CompanyHeaderActions company={company} />
            </header>

            <div className="grid gap-6 lg:grid-cols-3">
              <CurrentPackageCard company={company} />
              <DetailCard title="Company details">
                <dl className="divide-y divide-border/60 px-6 py-1">
                  <DetailRow label="Name">{company.name}</DetailRow>
                  <DetailRow label="Address">
                    <span className="inline-flex items-start gap-1.5">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                      {company.address ?? "—"}
                    </span>
                  </DetailRow>
                  <DetailRow label="Joined">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="size-3.5 text-muted-foreground" />
                      {formatDate(company.createdAt)}
                    </span>
                  </DetailRow>
                  <DetailRow label="Last updated">{formatDate(company.updatedAt)}</DetailRow>
                </dl>
              </DetailCard>
            </div>

            <CompanyAdminsCard companyId={company.id} admins={company.admins} />
            <PackageHistoryCard companyId={company.id} />
            <SubscriptionHistoryCard companyId={company.id} />
            <CompanyStatusHistoryCard companyId={company.id} />
          </div>
        )}
      </div>
    </div>
  );
}
