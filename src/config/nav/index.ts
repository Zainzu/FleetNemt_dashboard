import type { NavItem } from "@/types/nav";
import { adminNav } from "./admin-nav";
import { companyNav } from "./company-nav";

/** Layouts pass a key, not the items: icons can't cross from server to client components. */
export const NAV = {
  admin: adminNav,
  company: companyNav,
} satisfies Record<string, NavItem[]>;

export type NavKey = keyof typeof NAV;
