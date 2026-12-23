import type { User } from "@/types/auth";
import { packageStateOf } from "./package-state-of";

export const hasActivePackage = (user: User) => packageStateOf(user) === "ACTIVE";
