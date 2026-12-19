import { Accessibility, CalendarClock, LayoutDashboard, Settings, Truck, UserRound } from "lucide-react";
import type { NavItem } from "@/types/nav";

export const companyNav: NavItem[] = [
  { title: "Dashboard", href: "/company/dashboard", icon: LayoutDashboard },
  { title: "Drivers", href: "/company/drivers", icon: UserRound },
  { title: "Trips", href: "/company/trips", icon: CalendarClock },
  { title: "Vehicles", href: "/company/vehicles", icon: Truck },
  { title: "Riders", href: "/company/riders", icon: Accessibility },
  { title: "Settings", href: "/company/settings", icon: Settings },
];
