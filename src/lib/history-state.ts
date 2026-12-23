import type { PackageHistoryItem } from "@/types/company";
import type { PackageState } from "@/types/package-state";
import { stateOfPackage } from "./package-state";

export type HistoryState = Exclude<PackageState, "NONE"> | "PAST";

/** The current package's own state; an earlier one was cancelled or replaced (PAST). */
export function historyStateOf(item: PackageHistoryItem): HistoryState {
  if (!item.isCurrent) return item.cancelledAt ? "CANCELLED" : "PAST";
  return stateOfPackage(item) as HistoryState;
}
