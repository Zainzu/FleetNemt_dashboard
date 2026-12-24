import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ImpersonationService } from "@/services/impersonation.service";

export function useImpersonations(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: ["impersonation", "list", params],
    queryFn: () => ImpersonationService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useImpersonationEvents(id: string, params: { page: number; limit: number }) {
  return useQuery({
    queryKey: ["impersonation", "events", id, params],
    queryFn: () => ImpersonationService.events(id, params),
    placeholderData: keepPreviousData,
  });
}

export function useFailedStarts(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: ["impersonation", "failed", params],
    queryFn: () => ImpersonationService.failedStarts(params),
    placeholderData: keepPreviousData,
  });
}
