import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserMenu } from "./user-menu";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-18 items-center justify-between border-b border-border/60 bg-white/80 px-6 py-3 backdrop-blur md:px-8">
      <SidebarTrigger className="size-9 text-muted-foreground" />
      <UserMenu />
    </header>
  );
}
