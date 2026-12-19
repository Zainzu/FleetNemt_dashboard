import type { Metadata } from "next";
import { ChoosePackageView } from "@/components/billing/choose-package-view";

export const metadata: Metadata = { title: "Choose your plan" };

export default function ChoosePackagePage() {
  return <ChoosePackageView />;
}
