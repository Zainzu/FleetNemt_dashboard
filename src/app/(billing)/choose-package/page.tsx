import type { Metadata } from "next";
import { ChoosePackageView } from "@/components/billing/choose-package-view";

export const metadata: Metadata = { title: "Choose your plan" };

export default async function ChoosePackagePage({ searchParams }: PageProps<"/choose-package">) {
  const { plan } = await searchParams;
  return <ChoosePackageView planId={typeof plan === "string" ? plan : undefined} />;
}
