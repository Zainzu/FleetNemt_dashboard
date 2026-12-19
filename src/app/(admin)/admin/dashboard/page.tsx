import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <div className="px-6 py-8 md:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
    </div>
  );
}
