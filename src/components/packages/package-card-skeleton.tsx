import { Skeleton } from "@/components/ui/skeleton";

export function PackageCardSkeleton() {
  return (
    <div className="rounded-3xl border border-border/70 bg-white p-7">
      <div className="flex justify-between">
        <Skeleton className="size-12 rounded-2xl" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="mt-5 h-6 w-32" />
      <Skeleton className="mt-2 h-3 w-24" />
      <Skeleton className="mt-6 h-10 w-36" />
      <div className="mt-7 space-y-3.5">
        {[40, 36, 44].map((w) => (
          <div key={w} className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-xl" />
            <Skeleton className="h-4" style={{ width: `${w * 4}px` }} />
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-between border-t border-border/60 pt-5">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-9 w-20 rounded-xl" />
      </div>
    </div>
  );
}
