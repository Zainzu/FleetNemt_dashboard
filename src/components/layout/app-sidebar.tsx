"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/store/auth-store";
import { NAV, type NavKey } from "@/config/nav";

/** Same sidebar for every role: each role's layout picks its menu by key. */
export function AppSidebar({ nav }: { nav: NavKey }) {
  const items = NAV[nav];
  const pathname = usePathname();
  const companyName = useAuthStore((s) => s.user?.company?.name);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-18 justify-center border-b border-sidebar-border/60">
        <Link href={items[0].href} className="flex items-center gap-2.5 px-2.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Image src="/icon.png" alt="" width={32} height={32} className="size-8 shrink-0" />
          <span className="text-lg font-extrabold italic tracking-tight text-primary group-data-[collapsible=icon]:hidden">
            Fleet<span className="text-[oklch(0.62_0.19_252)]">Nemt</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 pt-6">
          <SidebarMenu className="gap-1.5">
            {items.map(({ title, href, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  isActive={pathname === href || pathname.startsWith(`${href}/`)}
                  tooltip={title}
                  className="h-11 gap-3 px-3 text-[0.9rem] text-sidebar-foreground/75 [&_svg]:size-5 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center"
                  render={<Link href={href} />}
                >
                  <Icon />
                  <span>{title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 py-3 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
        {companyName ?? "Super admin"}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
