import { Building2 } from "lucide-react";
import Link from "next/link";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { formatDate } from "@/lib/format";
import { useAuthStore } from "@/store/auth-store";

/** Who is signed in, at the bottom of the sidebar. Companies also see their plan. */
export function SidebarAccount() {
  const user = useAuthStore((s) => s.user);
  const pkg = user?.currentPackage;
  const impersonating = useIsImpersonating();

  return (
    <div className="border-t border-sidebar-border pt-5">
      <div className="flex items-center gap-3 px-1">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-strong text-white">
          <Building2 className="size-5" />
        </span>
        <div className="min-w-0 text-xs text-white/80">
          <p className="truncate text-sm font-medium text-white">{user?.company?.name ?? "FleetNemt"}</p>
          {pkg ? (
            <>
              <p className="my-1 w-fit max-w-full truncate rounded bg-amber-300 px-1.5 py-px font-semibold text-amber-950">{pkg.packageName}</p>
              <p>Expires: {formatDate(pkg.endsAt)}</p>
            </>
          ) : (
            <p>{user?.role === "SUPER_ADMIN" ? "Super Admin" : "No plan yet"}</p>
          )}
        </div>
      </div>
      {user?.role === "COMPANY_ADMIN" && !impersonating && (
        <Link
          href={CHOOSE_PACKAGE_PATH}
          className="mt-4 flex h-10 items-center justify-center rounded-lg bg-brand-strong text-sm font-medium text-white outline-none hover:brightness-115 focus-visible:ring-3 focus-visible:ring-white/60"
        >
          Upgrade Plan
        </Link>
      )}
    </div>
  );
}
