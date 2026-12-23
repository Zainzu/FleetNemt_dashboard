/**
 * Made-up numbers for the dashboard cards whose features (vehicles, trips, tracking, submissions)
 * don't exist yet. Every card using them carries a "Sample" tag. Swap each for its API when that's built.
 */
export const RANGES = [
  { value: "7", label: "Last 7 Days" },
  { value: "30", label: "Last 30 Days" },
  { value: "90", label: "Last 90 Days" },
] as const;

export type Range = (typeof RANGES)[number]["value"];

interface Stat {
  value: number;
  change: number; // percent against the period before
}

export const STATS: Record<Range, { vehicles: Stat; trips: Stat; tasks: Stat }> = {
  "7": { vehicles: { value: 48, change: 2 }, trips: { value: 296, change: 4 }, tasks: { value: 281, change: 5 } },
  "30": { vehicles: { value: 48, change: 12 }, trips: { value: 1248, change: 15 }, tasks: { value: 1180, change: 14 } },
  "90": { vehicles: { value: 48, change: 20 }, trips: { value: 3610, change: 22 }, tasks: { value: 3402, change: 21 } },
};

export const FLEET = [
  { label: "Active", value: 42, color: "var(--brand)" },
  { label: "In Maintenance", value: 4, color: "var(--chart-warning)" },
  { label: "Inactive", value: 2, color: "var(--chart-critical)" },
];

export const PERFORMANCE = [
  { label: "On Time Trips", value: 1122, change: 16, color: "var(--chart-good)" },
  { label: "Late Trips", value: 78, change: -8, color: "var(--chart-warning)" },
  { label: "Missed Trips", value: 48, change: -12, color: "var(--chart-critical)" },
];

/** Share of trips on time each month, in percent. */
export const ON_TIME_BY_MONTH = [
  { month: "Jan", value: 86 },
  { month: "Feb", value: 88 },
  { month: "Mar", value: 85 },
  { month: "Apr", value: 89 },
  { month: "May", value: 87 },
  { month: "Jun", value: 90 },
];

export type TripStatus = "On Going" | "Scheduled" | "Completed";

export const TRIPS: { id: string; driver: string; vehicle: string; status: TripStatus; eta: string }[] = [
  { id: "TRP-1024", driver: "Ahmed Khan", vehicle: "V-024", status: "On Going", eta: "12 min" },
  { id: "TRP-1023", driver: "Sara Ahmed", vehicle: "V-017", status: "Scheduled", eta: "1 hr" },
  { id: "TRP-1022", driver: "Ali Hassan", vehicle: "V-011", status: "Completed", eta: "-" },
  { id: "TRP-1021", driver: "Omar Khaled", vehicle: "V-008", status: "On Going", eta: "25 min" },
  { id: "TRP-1020", driver: "Fatima Noor", vehicle: "V-006", status: "Completed", eta: "-" },
];

export const ACTIVITIES = [
  { kind: "trip", title: "Trip #TRP-1024 completed", detail: "by Ahmed Khan", time: "2 min ago" },
  { kind: "location", title: "New location update", detail: "Vehicle #V-024", time: "5 min ago" },
  { kind: "task", title: "Driver submitted a task", detail: "Photo & Report", time: "12 min ago" },
  { kind: "driver", title: "New driver added", detail: "Mohamed Ali", time: "1 hour ago" },
  { kind: "plan", title: "Subscription upgraded", detail: "to Pro Plan", time: "2 hours ago" },
] as const;

export const SUBMISSIONS = [
  { kind: "inspection", title: "Inspection Report", by: "Ahmed Khan", time: "2h ago" },
  { kind: "delivery", title: "Delivery Proof", by: "Sara Ahmed", time: "3h ago" },
  { kind: "task", title: "Task Completion", by: "Ali Hassan", time: "4h ago" },
] as const;

/** Vehicles on the map, in the map drawing's own coordinates. */
export const MAP_VEHICLES = [
  { id: "V-024", driver: "Ahmed Khan", x: 312, y: 82, speed: 65, eta: "12 min" },
  { id: "V-017", driver: "Sara Ahmed", x: 136, y: 100, speed: 48, eta: "31 min" },
  { id: "V-011", driver: "Ali Hassan", x: 94, y: 206, speed: 52, eta: "18 min" },
  { id: "V-008", driver: "Omar Khaled", x: 302, y: 212, speed: 40, eta: "25 min" },
  { id: "V-006", driver: "Fatima Noor", x: 472, y: 248, speed: 58, eta: "9 min" },
  { id: "V-003", driver: "Mohamed Ali", x: 490, y: 142, speed: 61, eta: "14 min" },
];
