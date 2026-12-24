import type { PlanOption } from "@/types/company-package";

const count = (n: number) => `${n} active ${n === 1 ? "driver" : "drivers"}`;

/** Active drivers the plan has no seat for: they must be deactivated before it can be bought. */
export const excessDrivers = (activeDrivers: number, plan: Pick<PlanOption, "maxDrivers">) =>
  Math.max(0, activeDrivers - plan.maxDrivers);

export const tooSmallMessage = (activeDrivers: number, plan: Pick<PlanOption, "name" | "maxDrivers">) =>
  `You have ${count(activeDrivers)} and ${plan.name} allows ${plan.maxDrivers}. Deactivate at least ${excessDrivers(activeDrivers, plan)} to continue.`;

/** The drivers page, remembering the plan being bought. */
export const makeRoomPath = (planId: string) => `/company/drivers?status=ACTIVE&plan=${encodeURIComponent(planId)}`;

/** Back from there: opens the confirmation of that plan. */
export const continuePlanPath = (planId: string) => `/choose-package?plan=${encodeURIComponent(planId)}`;
