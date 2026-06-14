import type { Channel } from "@munafa/config";
import type { NotificationChannel, NotifyPayload, NotifyResult } from "./types.js";

export class NotificationDispatcher {
  private channels = new Map<Channel, NotificationChannel>();

  register(channel: NotificationChannel) {
    this.channels.set(channel.id, channel);
  }

  async send(channel: Channel, payload: NotifyPayload): Promise<NotifyResult> {
    const c = this.channels.get(channel);
    if (!c) return { channel, ok: false, error: `channel not registered: ${channel}` };
    return c.send(payload);
  }
}
