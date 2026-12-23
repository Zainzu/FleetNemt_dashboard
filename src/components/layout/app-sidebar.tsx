"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NAV, type NavKey } from "@/config/nav";
import { SidebarAccount } from "./sidebar-account";

const ITEM =
  "relative h-12 gap-4 rounded-none px-6 text-[0.95rem] text-white/85 [&_svg]:size-5 " +
  "data-active:bg-linear-to-r data-active:from-primary data-active:to-brand-strong data-active:text-white " +
  "data-active:before:absolute data-active:before:inset-y-0 data-active:before:left-0 data-active:before:w-1 data-active:before:bg-white " +
  "group-data-[collapsible=icon]:h-12! group-data-[collapsible=icon]:w-full! group-data-[collapsible=icon]:justify-center";

/** Same sidebar for every role: each role's layout picks its menu by key. */
export function AppSidebar({ nav }: { nav: NavKey }) {
  const items = NAV[nav];
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <Link href={items[0].href} aria-label="FleetNemt dashboard" className="flex justify-center">
          <Image src="/brand/logo-light.webp" alt="" width={800} height={413} priority className="h-auto w-38 group-data-[collapsible=icon]:hidden" />
          <span className="hidden size-10 shrink-0 items-center justify-center rounded-xl bg-white group-data-[collapsible=icon]:flex">
            <Image src="/icon.png" alt="" width={36} height={36} className="size-9" />
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="gap-0 py-3">
          {items.map(({ title, href, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton isActive={pathname === href || pathname.startsWith(`${href}/`)} tooltip={title} className={ITEM} render={<Link href={href} />}>
                <Icon />
                <span className="group-data-[collapsible=icon]:hidden">{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="gap-5 p-4 group-data-[collapsible=icon]:hidden">
        <SidebarAccount />
        <div className="relative isolate h-48 overflow-hidden rounded-xl p-4 [@media(max-height:760px)]:hidden">
          <Image src="/brand/auth-road.webp" alt="" fill sizes="240px" className="-z-10 object-cover object-[40%_100%]" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary via-primary/45 to-transparent" />
          <p className="text-sm font-semibold text-white">Manage your fleet smarter with FleetNemt</p>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
