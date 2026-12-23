import { UserPlus, UserRound } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "login", label: "Login", href: "/login", icon: UserRound },
  { key: "register", label: "Sign Up", href: "/register", icon: UserPlus },
] as const;

/** Switches between the company login and signup pages. */
export function AuthTabs({ current }: { current: (typeof TABS)[number]["key"] }) {
  return (
    <nav aria-label="Login or sign up" className="mt-7 grid grid-cols-2 rounded-2xl border border-input">
      {TABS.map(({ key, label, href, icon: Icon }) => (
        <Link
          key={key}
          href={href}
          aria-current={key === current ? "page" : undefined}
          className={cn(
            "-m-px flex h-12 items-center justify-center gap-2.5 rounded-2xl font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
            key === current ? "bg-linear-to-r from-brand-strong to-primary text-white" : "text-foreground hover:text-brand-strong",
          )}
        >
          <Icon className="size-5" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
