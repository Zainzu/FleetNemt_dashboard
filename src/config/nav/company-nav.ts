import { CarFront, History, LayoutDashboard, Settings, UserRound } from "lucide-react";
import type { NavItem } from "@/types/nav";

/** Only pages that exist. Add trips and riders here when they're built. */
export const companyNav: NavItem[] = [
  { title: "Dashboard", href: "/company/dashboard", icon: LayoutDashboard },
  { title: "Drivers", href: "/company/drivers", icon: UserRound },
  { title: "Vehicles", href: "/company/vehicles", icon: CarFront },
  { title: "Activity", href: "/company/activity", icon: History },
  { title: "Settings", href: "/company/settings", icon: Settings },
];
