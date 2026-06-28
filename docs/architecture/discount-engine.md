# Discount engine

`decideDiscount` in `@munafa/core`:

1. Ignore non-actionable events
2. Score regret risk + margin + loyalty
3. Clamp to configured bounds
4. Respect absolute currency caps
5. Emit code + TTL + channel
