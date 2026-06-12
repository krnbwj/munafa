import type { NotificationChannel, NotifyPayload, NotifyResult } from "../types.js";

export function createSMSChannel(opts: { dryRun?: boolean } = {}): NotificationChannel {
  return {
    id: "sms",
    async send(payload: NotifyPayload): Promise<NotifyResult> {
      if (opts.dryRun) {
        return { channel: "sms", ok: true, providerId: "dry-run" };
      }
      // Adapter boundary — wire Twilio / Meta / FCM / websocket in production.
      console.info("[munafa:sms]", payload.to, payload.offer.code, payload.offer.percent + "%");
      return { channel: "sms", ok: true, providerId: "log" };
    },
  };
}
