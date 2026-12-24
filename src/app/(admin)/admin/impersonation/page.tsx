import type { Metadata } from "next";
import { ImpersonationLogView } from "@/components/impersonation/impersonation-log-view";
import { parsePageSize } from "@/lib/page-size";

export const metadata: Metadata = { title: "Impersonation log" };

export default async function ImpersonationLogPage({ searchParams }: PageProps<"/admin/impersonation">) {
  const { page, limit, tab } = await searchParams;
  return <ImpersonationLogView page={Math.max(1, Number(page) || 1)} limit={parsePageSize(limit)} tab={tab === "failed" ? tab : undefined} />;
}
