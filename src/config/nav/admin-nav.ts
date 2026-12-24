import { Building2, History, LayoutDashboard, Package, Settings, ShieldAlert, Users } from "lucide-react";
import type { NavItem } from "@/types/nav";

export const adminNav: NavItem[] = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Companies", href: "/admin/companies", icon: Building2 },
  { title: "Packages", href: "/admin/packages", icon: Package },
  { title: "Users", href: "/admin/users", icon: Users },
  { title: "Activity", href: "/admin/activity", icon: History },
  { title: "Impersonation log", href: "/admin/impersonation", icon: ShieldAlert },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];
