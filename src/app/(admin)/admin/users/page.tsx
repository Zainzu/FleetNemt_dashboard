import type { Metadata } from "next";
import { UsersView } from "@/components/users/users-view";
import { parsePageSize } from "@/lib/page-size";
import type { UserRole } from "@/types/auth";
import type { UserAccess } from "@/types/user";

export const metadata: Metadata = { title: "Users" };

const ROLES: UserRole[] = ["SUPER_ADMIN", "COMPANY_ADMIN", "DRIVER"];
const ACCESS: UserAccess[] = ["ACTIVE", "PENDING", "DEACTIVATED", "COMPANY_BLOCKED", "NO_SUBSCRIPTION"];

export default async function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  const { page, limit, search, role, access } = await searchParams;

  return (
    <UsersView
      page={Math.max(1, Number(page) || 1)}
      limit={parsePageSize(limit)}
      search={typeof search === "string" ? search.trim().slice(0, 100) : ""}
      role={ROLES.find((r) => r === role)} // ignore anything unknown
      access={ACCESS.find((a) => a === access)}
    />
  );
}
