import Image from "next/image";
import { UserMenu } from "@/components/layout/user-menu";

/** Header with the account menu, no sidebar: for pages a company sees before it has a package. */
export function BillingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-[oklch(0.985_0.004_255)]">
      <header className="sticky top-0 z-10 flex h-18 items-center justify-between border-b border-border/60 bg-white/80 px-6 backdrop-blur md:px-8">
        <span className="flex items-center gap-2.5">
          <Image src="/icon.png" alt="" width={32} height={32} className="size-8" />
          <span className="text-lg font-extrabold tracking-tight text-primary italic">
            Fleet<span className="text-[oklch(0.62_0.19_252)]">Nemt</span>
          </span>
        </span>
        <UserMenu />
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
