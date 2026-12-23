import { ACTIVITY_TYPES, parseDay } from "@/lib/activity";
import { parsePageSize } from "@/lib/page-size";
import type { ActivityListParams } from "@/types/activity";

/** Reads the Activity page's filters from its URL, ignoring anything unknown. */
export function parseActivityParams(params: Record<string, string | string[] | undefined>): ActivityListParams {
  return {
    page: Math.max(1, Number(params.page) || 1),
    limit: parsePageSize(params.limit),
    search: (typeof params.search === "string" && params.search.trim().slice(0, 100)) || undefined,
    type: ACTIVITY_TYPES.find(({ value }) => value === params.type)?.value,
    from: parseDay(params.from),
    to: parseDay(params.to),
  };
}
