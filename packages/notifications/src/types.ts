import type { DiscountOffer } from "@munafa/core";
import type { Channel } from "@munafa/config";

export interface NotifyPayload {
  to: string;
  offer: DiscountOffer;
  templateId?: string;
  locale?: string;
}

export interface NotifyResult {
  channel: Channel;
  ok: boolean;
  providerId?: string;
  error?: string;
}

export interface NotificationChannel {
  id: Channel;
  send(payload: NotifyPayload): Promise<NotifyResult>;
}
