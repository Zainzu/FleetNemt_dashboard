import { api } from "@/lib/api/client";
import type { ApiSuccess } from "@/types/api";
import type { ConfirmIdentityPayload, MfaSetup, MfaStatus } from "@/types/auth";

/** A super admin's own two-step login. */
export const MfaService = {
  async status() {
    const { data } = await api.get<ApiSuccess<MfaStatus>>("/auth/mfa");
    return data.data;
  },

  /** The old phone goes on working until confirmPhone. */
  async changePhone(payload: ConfirmIdentityPayload) {
    const { data } = await api.post<ApiSuccess<MfaSetup>>("/auth/mfa/phone", payload);
    return data.data;
  },

  async confirmPhone(code: string) {
    await api.post("/auth/mfa/phone/confirm", { code });
  },

  /** The old codes stop working. */
  async renewRecoveryCodes(payload: ConfirmIdentityPayload) {
    const { data } = await api.post<ApiSuccess<{ recoveryCodes: string[] }>>("/auth/mfa/recovery-codes", payload);
    return data.data.recoveryCodes;
  },
};
