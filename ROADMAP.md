# Munafa Roadmap

Living checklist. North-star narrative lives in [`docs/MUNAFA_HARNESS_PLAN.md`](./docs/MUNAFA_HARNESS_PLAN.md).

## Shipped (2026-08-04)

- [x] Monorepo: SDK, harness, core engine, LLM, notifications, workflows, integrations, agent, dashboard, landing
- [x] Deterministic `decideDiscount` with tier bounds
- [x] Agent demo mode: `GET /v1/demo`, `MUNAFA_DEMO=1`, mock LLM + dry-run notify
- [x] Harness tools: `estimate_margin`, `coupon_collision`, `score_cart`, fraud / inventory helpers
- [x] Discount agent: tool traces + optional LLM polish (mock or live)
- [x] Builtin skills wired in pipeline (remorse, optimizer, loyalty, AOV, abandon rescue)
- [x] Shopify webhook HMAC + normalize; custom OMS adapter + tests
- [x] SDK retries, typed `MunafaError`, local-agent README
- [x] Master plan doc + README pointer

## Now

- [ ] Persist dashboard settings to server (beyond localStorage)
- [ ] End-to-end example: `examples/shopify` with `MUNAFA_DEMO=1`
- [ ] Wire fraud_signal veto into default pipeline when `block: true`
- [ ] Publish `@munafa/sdk` / `@munafa/core` npm preview

## Next 2 weeks

- [ ] `create-munafa` one-command scaffold (Shopify + custom OMS)
- [ ] Remorse-rescue workflow audit API
- [ ] Landing CTAs → GitHub + quickstart
- [ ] Load test cart ingest → decide → notify

## Public launch

- [ ] README demo GIF + tagged `v0.1.0`
- [ ] munafa.zyuga.ai live funnel
- [ ] First production design partner
