import { Skeleton } from "@/components/ui/skeleton";

const PANEL = "rounded-2xl border border-border/70 bg-white p-6";

export function CompanyDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 rounded-2xl" />
        <div className="space-y-2.5">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${PANEL} space-y-5 lg:col-span-2`}>
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-12 w-64" />
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-18 rounded-xl" />
            ))}
          </div>
        </div>
        <div className={`${PANEL} space-y-4`}>
          <Skeleton className="h-5 w-28" />
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
      <div className={`${PANEL} space-y-4`}>
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
    </div>
  );
}
