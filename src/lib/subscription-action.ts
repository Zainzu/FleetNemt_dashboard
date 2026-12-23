import { CalendarPlus, CirclePause, CirclePlay, CircleX, type LucideIcon } from "lucide-react";
import type { SubscriptionAction } from "@/types/company";
import type { PackageState } from "@/types/package-state";

/** The actions allowed in each state. The backend enforces the same rule. */
export const NEXT_ACTIONS: Record<PackageState, SubscriptionAction[]> = {
  ACTIVE: ["EXTENDED", "PAUSED", "CANCELLED"],
  PAUSED: ["RESUMED", "EXTENDED", "CANCELLED"],
  EXPIRED: ["EXTENDED"],
  CANCELLED: [],
  NONE: [],
};

interface ActionInfo {
  label: string;
  icon: LucideIcon;
  description: string;
  blocking: boolean; // locks the company's drivers out, so it needs a reason
}

export const SUBSCRIPTION_ACTION: Record<SubscriptionAction, ActionInfo> = {
  EXTENDED: {
    label: "Extend",
    icon: CalendarPlus,
    description: "Adds days to this subscription. An expired one gets them from today and works again.",
    blocking: false,
  },
  PAUSED: {
    label: "Pause",
    icon: CirclePause,
    description:
      "The days left are kept for when you resume it. Until then its drivers can't log in, and its admins only see that it is paused.",
    blocking: true,
  },
  RESUMED: {
    label: "Resume",
    icon: CirclePlay,
    description: "It continues with the days it had left. Its drivers can log in again.",
    blocking: false,
  },
  CANCELLED: {
    label: "Cancel subscription",
    icon: CircleX,
    description:
      "It ends now and can't be resumed. Its drivers can't log in until the company gets a new package, which its admins can choose themselves. No data is deleted.",
    blocking: true,
  },
};
