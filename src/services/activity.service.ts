import { api } from "@/lib/api/client";
import type { Activity, ActivityListParams } from "@/types/activity";
import type { ApiPaginated } from "@/types/api";

/** Midnight at the start of a day in the user's own time zone, as the API's exact moment. */
const startOf = (day?: string, addDays = 0) => {
  if (!day) return undefined;
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date + addDays).toISOString();
};

export const ActivityService = {
  /** Super admins get everything, company admins their own company. */
  async list({ from, to, ...params }: ActivityListParams) {
    const { data } = await api.get<ApiPaginated<Activity>>("/activity", {
      params: { ...params, from: startOf(from), to: startOf(to, 1) }, // up to the end of the last day
    });
    return { items: data.data, meta: data.meta };
  },
};
