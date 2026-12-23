import type { UserRole } from "./auth";

export type ActivityType = "LOGIN" | "DRIVER" | "VEHICLE" | "COMPANY" | "PACKAGE" | "SUBSCRIPTION";

export type ActivityAction =
  | "LOGGED_IN"
  | "DRIVER_ADDED"
  | "DRIVER_EDITED"
  | "DRIVER_ACTIVATED"
  | "DRIVER_DEACTIVATED"
  | "VEHICLE_ADDED"
  | "VEHICLE_EDITED"
  | "VEHICLE_ACTIVATED"
  | "VEHICLE_IN_MAINTENANCE"
  | "VEHICLE_DEACTIVATED"
  | "VEHICLE_ASSIGNED"
  | "VEHICLE_UNASSIGNED"
  | "COMPANY_ADDED"
  | "COMPANY_EDITED"
  | "COMPANY_SUSPENDED"
  | "COMPANY_DEACTIVATED"
  | "COMPANY_REACTIVATED"
  | "PACKAGE_ADDED"
  | "PACKAGE_EDITED"
  | "PACKAGE_TURNED_ON"
  | "PACKAGE_TURNED_OFF"
  | "SUBSCRIPTION_STARTED"
  | "SUBSCRIPTION_EXTENDED"
  | "SUBSCRIPTION_PAUSED"
  | "SUBSCRIPTION_RESUMED"
  | "SUBSCRIPTION_CANCELLED";

export interface Activity {
  id: string;
  action: ActivityAction;
  targetName: string | null; // the driver, vehicle, company or package it was done to
  detail: string | null;
  createdAt: string;
  actor: { name: string; role: UserRole }; // companies see "FleetNemt" for super admins
  company: { id: string; name: string } | null;
}

export interface ActivityListParams {
  page: number;
  limit: number;
  search?: string;
  type?: ActivityType;
  from?: string; // first day, YYYY-MM-DD
  to?: string; // last day, included
}
