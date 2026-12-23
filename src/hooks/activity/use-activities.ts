import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ActivityService } from "@/services/activity.service";
import type { ActivityListParams } from "@/types/activity";

export function useActivities(params: ActivityListParams) {
  return useQuery({
    queryKey: ["activity", params],
    queryFn: () => ActivityService.list(params),
    staleTime: 0, // anything the user just did belongs in it
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}
