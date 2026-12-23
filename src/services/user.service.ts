import { api } from "@/lib/api/client";
import type { ApiPaginated } from "@/types/api";
import type { UserListItem, UserListParams } from "@/types/user";

export const UserService = {
  async list(params: UserListParams) {
    const { data } = await api.get<ApiPaginated<UserListItem>>("/users", { params });
    return { items: data.data, meta: data.meta };
  },
};
