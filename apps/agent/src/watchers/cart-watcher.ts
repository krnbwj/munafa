import type { CartEvent } from "@munafa/core";

export type CartHandler = (event: CartEvent) => Promise<void> | void;

/** Simple in-process watcher; swap for Redis/Kafka in production. */
export class CartWatcher {
  private handlers: CartHandler[] = [];

  onEvent(handler: CartHandler) {
    this.handlers.push(handler);
  }

  async ingest(event: CartEvent) {
    for (const h of this.handlers) await h(event);
  }
}
