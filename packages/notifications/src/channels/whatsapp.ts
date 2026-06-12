import type { NotificationChannel, NotifyPayload, NotifyResult } from "../types.js";

export function createWhatsAppChannel(opts: { dryRun?: boolean } = {}): NotificationChannel {
  return {
    id: "whatsapp",
    async send(payload: NotifyPayload): Promise<NotifyResult> {
      if (opts.dryRun) {
        return { channel: "whatsapp", ok: true, providerId: "dry-run" };
      }
      // Adapter boundary — wire Twilio / Meta / FCM / websocket in production.
      console.info("[munafa:whatsapp]", payload.to, payload.offer.code, payload.offer.percent + "%");
      return { channel: "whatsapp", ok: true, providerId: "log" };
    },
  };
}
