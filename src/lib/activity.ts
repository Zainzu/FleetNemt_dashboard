import { Building2, CarFront, CreditCard, LogIn, type LucideIcon, Package, UserRound } from "lucide-react";
import type { ActivityAction, ActivityType } from "@/types/activity";

/** What each action is called on screen. */
export const ACTIVITY_LABEL: Record<ActivityAction, string> = {
  LOGGED_IN: "Logged in",
  DRIVER_ADDED: "Driver added",
  DRIVER_EDITED: "Driver edited",
  DRIVER_ACTIVATED: "Driver activated",
  DRIVER_DEACTIVATED: "Driver deactivated",
  VEHICLE_ADDED: "Vehicle added",
  VEHICLE_EDITED: "Vehicle edited",
  VEHICLE_ACTIVATED: "Vehicle set active",
  VEHICLE_IN_MAINTENANCE: "Vehicle in maintenance",
  VEHICLE_DEACTIVATED: "Vehicle deactivated",
  VEHICLE_ASSIGNED: "Vehicle assigned",
  VEHICLE_UNASSIGNED: "Vehicle unassigned",
  COMPANY_ADDED: "Company added",
  COMPANY_EDITED: "Company edited",
  COMPANY_SUSPENDED: "Company suspended",
  COMPANY_DEACTIVATED: "Company deactivated",
  COMPANY_REACTIVATED: "Company reactivated",
  PACKAGE_ADDED: "Package added",
  PACKAGE_EDITED: "Package edited",
  PACKAGE_TURNED_ON: "Package turned on",
  PACKAGE_TURNED_OFF: "Package turned off",
  SUBSCRIPTION_STARTED: "Subscription started",
  SUBSCRIPTION_EXTENDED: "Subscription extended",
  SUBSCRIPTION_PAUSED: "Subscription paused",
  SUBSCRIPTION_RESUMED: "Subscription resumed",
  SUBSCRIPTION_CANCELLED: "Subscription cancelled",
};

export const ACTIVITY_TYPES: { value: ActivityType; label: string }[] = [
  { value: "LOGIN", label: "Logins" },
  { value: "DRIVER", label: "Drivers" },
  { value: "VEHICLE", label: "Vehicles" },
  { value: "COMPANY", label: "Company" },
  { value: "PACKAGE", label: "Packages" },
  { value: "SUBSCRIPTION", label: "Subscription" },
];

const TYPE_ICON: Record<ActivityType, { icon: LucideIcon; color: string }> = {
  LOGIN: { icon: LogIn, color: "bg-slate-500" },
  DRIVER: { icon: UserRound, color: "bg-brand-strong" },
  VEHICLE: { icon: CarFront, color: "bg-sky-700" },
  COMPANY: { icon: Building2, color: "bg-emerald-600" },
  PACKAGE: { icon: Package, color: "bg-amber-600" },
  SUBSCRIPTION: { icon: CreditCard, color: "bg-violet-600" },
};

/** Actions are named after their type (DRIVER_ADDED), except logging in. */
export const activityIcon = (action: ActivityAction) =>
  TYPE_ICON[action === "LOGGED_IN" ? "LOGIN" : (action.split("_")[0] as ActivityType)];

/** A day from the URL, or undefined when it isn't a real date. */
export const parseDay = (value: unknown) =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) ? value : undefined;
