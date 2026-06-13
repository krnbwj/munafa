import type { NotificationChannel, NotifyPayload, NotifyResult } from "../types.js";

export function createInAppChannel(opts: { dryRun?: boolean } = {}): NotificationChannel {
  return {
    id: "in_app",
    async send(payload: NotifyPayload): Promise<NotifyResult> {
      if (opts.dryRun) {
        return { channel: "in_app", ok: true, providerId: "dry-run" };
      }
      // Adapter boundary — wire Twilio / Meta / FCM / websocket in production.
      console.info("[munafa:in_app]", payload.to, payload.offer.code, payload.offer.percent + "%");
      return { channel: "in_app", ok: true, providerId: "log" };
    },
  };
}
