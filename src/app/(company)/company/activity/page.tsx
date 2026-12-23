import type { Metadata } from "next";
import { ActivityView } from "@/components/activity/activity-view";
import { parseActivityParams } from "@/lib/activity-params";

export const metadata: Metadata = { title: "Activity" };

export default async function CompanyActivityPage({ searchParams }: PageProps<"/company/activity">) {
  return <ActivityView filters={parseActivityParams(await searchParams)} scope="company" />;
}
