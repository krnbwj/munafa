import { describe, it, expect } from "vitest";
import { NotificationDispatcher } from "./dispatcher.js";
import { createSMSChannel } from "./channels/sms.js";

describe("NotificationDispatcher", () => {
  it("dry-runs sms", async () => {
    const d = new NotificationDispatcher();
    d.register(createSMSChannel({ dryRun: true }));
    const res = await d.send("sms", {
      to: "+910000000000",
      offer: {
        code: "MUNA1",
        percent: 10,
        currency: "INR",
        expiresAt: new Date().toISOString(),
        reason: "test",
        channel: "sms",
        userId: "u",
      },
    });
    expect(res.ok).toBe(true);
  });
});
