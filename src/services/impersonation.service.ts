import { api } from "@/lib/api/client";
import type { ApiPaginated } from "@/types/api";
import type { FailedStart, Impersonation, ImpersonationEvent, StartImpersonationInput } from "@/types/impersonation";

interface PageParams {
  page: number;
  limit: number;
}

async function getPage<T>(path: string, params: PageParams) {
  const { data } = await api.get<ApiPaginated<T>>(path, { params });
  return { items: data.data, meta: data.meta };
}

/** Super admins only; the API checks everything itself. */
export const ImpersonationService = {
  /** Switches this login to the company on the server. Reload afterwards: see switchMode. */
  async start(input: StartImpersonationInput) {
    await api.post("/impersonation", input);
  },

  async exit() {
    await api.post("/impersonation/exit");
  },

  list: (params: PageParams) => getPage<Impersonation>("/impersonation", params),
  events: (id: string, params: PageParams) => getPage<ImpersonationEvent>(`/impersonation/${id}/events`, params),
  failedStarts: (params: PageParams) => getPage<FailedStart>("/impersonation/failed-starts", params),
};
