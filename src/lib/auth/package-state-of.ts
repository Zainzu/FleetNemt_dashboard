import { stateOfPackage } from "@/lib/package-state";
import type { User } from "@/types/auth";

export const packageStateOf = (user: User) => stateOfPackage(user.currentPackage);
