import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { NavKey } from "@/config/nav";
import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";

/** Sidebar + header + page content, shared by every role. */
export function AppShell({ nav, children }: { nav: NavKey; children: React.ReactNode }) {
  return (
    <SidebarProvider style={{ "--sidebar-width-icon": "4rem" } as React.CSSProperties}>
      <AppSidebar nav={nav} />
      <SidebarInset className="min-w-0 bg-[oklch(0.985_0.004_255)]">
        <AppHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
