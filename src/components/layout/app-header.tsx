import { SidebarTrigger } from "@/components/ui/sidebar";
import type { NavKey } from "@/config/nav";
import { HeaderSearch } from "./header-search";
import { NotificationsMenu } from "./notifications-menu";
import { UserMenu } from "./user-menu";

export function AppHeader({ nav }: { nav: NavKey }) {
  return (
    <header className="sticky top-0 z-10 flex h-18 items-center gap-5 border-b border-border/60 bg-white/85 px-6 py-3 backdrop-blur md:px-8">
      <SidebarTrigger className="size-9 text-primary" />
      <HeaderSearch nav={nav} />
      <div className="ml-auto flex items-center gap-3">
        <NotificationsMenu />
        <UserMenu />
      </div>
    </header>
  );
}
