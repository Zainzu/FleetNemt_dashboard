import type { PackageHistoryItem } from "@/types/company";

export type HistoryState = "ACTIVE" | "EXPIRED" | "PAST";

/** Current and running = ACTIVE, current but ended = EXPIRED, replaced by a later purchase = PAST. */
export function historyStateOf(item: PackageHistoryItem): HistoryState {
  if (!item.isCurrent) return "PAST";
  return new Date(item.endsAt).getTime() > Date.now() ? "ACTIVE" : "EXPIRED";
}
