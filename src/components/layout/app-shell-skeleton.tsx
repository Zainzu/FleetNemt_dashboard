import { Skeleton } from "@/components/ui/skeleton";

/** Same frame as AppShell (sidebar, header, page), shown while the session check runs. */
export function AppShellSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex min-h-svh w-full">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-white md:flex">
        <div className="flex h-18 items-center gap-2.5 border-b border-border/60 px-5">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="space-y-1.5 px-3 pt-6">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex h-11 items-center gap-3 px-3">
              <Skeleton className="size-5 rounded-md" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </aside>

      <div className="flex flex-1 flex-col bg-[oklch(0.985_0.004_255)]">
        <header className="flex h-18 items-center justify-between border-b border-border/60 bg-white/80 px-6 md:px-8">
          <Skeleton className="size-9 rounded-lg" />
          <Skeleton className="size-9 rounded-full" />
        </header>
        <div className="px-6 py-8 md:px-8">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="mt-2 h-4 w-72" />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="h-72 rounded-3xl border border-border/70 bg-white p-7">
                <Skeleton className="size-12 rounded-2xl" />
                <Skeleton className="mt-5 h-6 w-32" />
                <Skeleton className="mt-6 h-10 w-36" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
