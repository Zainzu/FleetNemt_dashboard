import { Skeleton } from "@/components/ui/skeleton";

/** Same shape as LoginForm, shown while the session check runs. */
export function LoginFormSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Skeleton className="mx-auto h-26 w-52 rounded-2xl" />
      <Skeleton className="mx-auto mt-5 h-9 w-56" />
      <Skeleton className="mx-auto mt-2 h-5 w-64" />
      <Skeleton className="mt-7 h-12 w-full rounded-2xl" />
      <div className="mt-6 grid gap-5">
        {[0, 1].map((i) => (
          <div key={i} className="grid gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        ))}
        <Skeleton className="mt-10 h-12 w-full rounded-2xl" />
      </div>
    </div>
  );
}
