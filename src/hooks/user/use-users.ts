import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { UserService } from "@/services/user.service";
import type { UserListParams } from "@/types/user";
import { userKeys } from "./user-keys";

export function useUsers(params: UserListParams) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => UserService.list(params),
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}
