"use client";

import { ChevronDown, LogOut, Package as PackageIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/hooks/auth/use-logout";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { CHOOSE_PACKAGE_PATH } from "@/lib/auth/home-path";
import { packageStateOf } from "@/lib/auth/package-state-of";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { UserPlanSummary } from "./user-plan-summary";

const PLAN_DOT = { ACTIVE: "bg-emerald-500", PAUSED: "bg-amber-500", EXPIRED: "bg-red-500", CANCELLED: "bg-red-500", NONE: "bg-muted-foreground/50" };

export function UserMenu() {
  const user = useAuthStore((s) => s.user);
  const router = useRouter();
  const impersonating = useIsImpersonating();
  const { mutate: logout, isPending } = useLogout();
  if (!user) return null;

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
  const isCompany = user.role === "COMPANY_ADMIN";
  const planState = packageStateOf(user);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex items-center gap-3 rounded-full py-1 pr-2 pl-1 outline-none transition-colors hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-accent/70"
      >
        <Avatar className="size-9">
          <AvatarFallback className="bg-linear-to-br from-primary to-brand-strong text-sm font-medium text-primary-foreground">{initials}</AvatarFallback>
        </Avatar>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-sm font-medium text-foreground">
            {user.firstName} {user.lastName}
          </span>
          {!isCompany && <span className="mt-0.5 block text-xs text-muted-foreground">Super Admin</span>}
          {isCompany && (
            <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className={cn("size-1.5 rounded-full", PLAN_DOT[planState])} />
              {user.currentPackage?.packageName ?? "No plan"}
              {planState === "PAUSED" && <span className="text-amber-700">· Paused</span>}
              {planState === "EXPIRED" && <span className="text-red-600">· Expired</span>}
              {planState === "CANCELLED" && <span className="text-red-600">· Cancelled</span>}
            </span>
          )}
        </span>
        <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={10} className="w-80 rounded-2xl p-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 px-3 py-3 font-normal">
            <Avatar className="size-11">
              <AvatarFallback className="bg-primary font-medium text-primary-foreground">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {user.firstName} {user.lastName}
              </p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
              {user.company && <p className="mt-0.5 truncate text-xs text-muted-foreground">{user.company.name}</p>}
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        {isCompany && <UserPlanSummary user={user} />}
        <DropdownMenuSeparator className="my-2" />
        {/* Without an active package the user is already on the plans page. */}
        {isCompany && planState === "ACTIVE" && !impersonating && (
          <DropdownMenuItem
            onClick={() => router.push(CHOOSE_PACKAGE_PATH)}
            className="h-11 gap-3 rounded-xl px-3 text-sm font-medium [&_svg]:size-4.5"
          >
            <PackageIcon />
            Change plan
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          variant="destructive"
          disabled={isPending}
          onClick={() => logout()}
          className="h-11 gap-3 rounded-xl px-3 text-sm font-medium [&_svg]:size-4.5"
        >
          <LogOut />
          {isPending ? "Logging out…" : "Log out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
