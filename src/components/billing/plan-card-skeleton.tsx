import { Skeleton } from "@/components/ui/skeleton";

export function PlanCardSkeleton() {
  return (
    <div className="flex flex-col rounded-3xl border border-border/70 bg-white p-7">
      <Skeleton className="size-12 rounded-2xl" />
      <Skeleton className="mt-5 h-6 w-32" />
      <Skeleton className="mt-4 h-10 w-40" />
      <div className="mt-7 space-y-3.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-xl" />
            <Skeleton className="h-4 w-36" />
          </div>
        ))}
      </div>
      <Skeleton className="mt-8 h-11 w-full rounded-xl" />
    </div>
  );
}
