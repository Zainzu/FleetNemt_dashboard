import {
  BarChart3,
  Building2,
  ClipboardCheck,
  type LucideIcon,
  MapPin,
  Package,
  Route,
  Settings,
  UsersRound,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";

export type AuthPortal = "company" | "admin";

interface Intro {
  title: string;
  highlight: string;
  text: string;
  features: { icon: LucideIcon; label: string }[];
}

const INTRO: Record<AuthPortal, Intro> = {
  company: {
    title: "Smarter Fleet Management,",
    highlight: "Greater Control",
    text: "Manage your drivers, track your fleet, and optimize operations, all in one powerful platform.",
    features: [
      { icon: Building2, label: "Company Registration & Packages" },
      { icon: MapPin, label: "Live Tracking" },
      { icon: UsersRound, label: "Driver Management" },
      { icon: ClipboardCheck, label: "Driver App Submissions & Reports" },
      { icon: Route, label: "Trip Management" },
      { icon: BarChart3, label: "Analytics Dashboard" },
    ],
  },
  admin: {
    title: "Every Company,",
    highlight: "One Control Center",
    text: "Run FleetNemt: companies, their packages and subscriptions, and everyone who uses the platform.",
    features: [
      { icon: Building2, label: "Companies" },
      { icon: Package, label: "Packages & Subscriptions" },
      { icon: UsersRound, label: "Users" },
      { icon: Settings, label: "Account Settings" },
    ],
  },
};

/**
 * Logo, headline and features over the photo. Sized by viewport width, like the photo, so the text
 * stays above the trucks and clear of the wave. On wide, short windows the logo goes first (the card
 * has one too); on even shorter ones the features go instead.
 */
export function AuthIntro({ portal }: { portal: AuthPortal }) {
  const { title, highlight, text, features } = INTRO[portal];

  return (
    <div className="w-[40vw]">
      <Logo className="mb-[1.7vw] w-[11.5vw] [@media(min-aspect-ratio:184/100)_and_(max-aspect-ratio:213/100)]:hidden" />
      <p className="text-[2.9vw] leading-[1.06] font-bold whitespace-nowrap tracking-tight text-primary">
        {title}
        <span className="block text-brand-strong">{highlight}</span>
      </p>
      <p className="mt-[1vw] max-w-[33vw] text-[1.3vw] leading-snug text-foreground">{text}</p>
      <ul className="mt-[1.5vw] grid grid-cols-2 gap-x-4 gap-y-[0.7vw] [@media(min-aspect-ratio:213/100)]:hidden">
        {features.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 text-[max(0.75rem,1vw)] leading-tight text-foreground">
            <span className="flex size-[3.2vw] shrink-0 items-center justify-center rounded-xl bg-white/75 text-brand-strong shadow-sm ring-1 ring-white">
              <Icon className="size-1/2" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
