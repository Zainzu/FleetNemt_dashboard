"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { NavKey } from "@/config/nav";

const TARGET: Record<NavKey, { path: string; placeholder: string }> = {
  admin: { path: "/admin/companies", placeholder: "Search companies…" },
  company: { path: "/company/drivers", placeholder: "Search drivers…" },
};

/** Opens the main list filtered by the text. Hidden on that list, which has its own search box. */
export function HeaderSearch({ nav }: { nav: NavKey }) {
  const { path, placeholder } = TARGET[nav];
  const router = useRouter();
  if (usePathname() === path) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("search")).trim();
    if (text) router.push(`${path}?${new URLSearchParams({ search: text })}`);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="relative hidden w-full max-w-sm md:block">
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-primary" />
      <input
        name="search"
        type="search"
        maxLength={100}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-10 w-full rounded-xl border border-border/70 bg-accent/60 pr-3 pl-11 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
    </form>
  );
}
