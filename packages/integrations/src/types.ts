import type { CartEvent } from "@munafa/core";

export interface IntegrationAdapter {
  id: string;
  normalize(payload: unknown): CartEvent;
}
