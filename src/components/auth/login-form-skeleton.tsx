import { Skeleton } from "@/components/ui/skeleton";

/** Same shape as LoginForm, shown while the session check runs. */
export function LoginFormSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Skeleton className="mx-auto mb-8 h-32 w-48 rounded-2xl" />
      <Skeleton className="h-8 w-44" />
      <Skeleton className="mt-2 h-4 w-64" />
      <div className="mt-8 grid gap-5">
        {[0, 1].map((i) => (
          <div key={i} className="grid gap-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
        ))}
        <Skeleton className="mt-2 h-11 w-full rounded-lg" />
      </div>
    </div>
  );
}
