# Munafa Roadmap

Living checklist. North-star narrative lives in [`docs/MUNAFA_HARNESS_PLAN.md`](./docs/MUNAFA_HARNESS_PLAN.md).

## Shipped (2026-08-04)

- [x] Monorepo: SDK, harness, core engine, LLM, notifications, workflows, integrations, agent, dashboard, landing
- [x] Deterministic `decideDiscount` with tier bounds
- [x] Agent demo mode: `GET /v1/demo`, `MUNAFA_DEMO=1`, mock LLM + dry-run notify
- [x] Harness tools: margin, coupon, score, fraud / inventory helpers
- [x] Master plan + agentic-commerce addendum (§12)
- [x] Viral README + preview assets + getting-started / harness / integrations docs
- [x] Landing redesign (brand-first, quickstart, skills, GitHub CTA)
- [x] `DiscountMandate` + `/.well-known/munafa` + `@munafa/mcp` stub
- [x] Fraud heuristics: velocity / churn / redemption anomaly
- [x] Config `brandId` foundation

## Now

- [ ] Persist dashboard settings to server (beyond localStorage)
- [ ] Live README GIF (`docs/assets/demo.gif`)
- [ ] Publish `@munafa/sdk` / `@munafa/core` npm preview
- [ ] Fraud-guard packaged skill
- [ ] Hot-load `skills/*`

## Next 2 weeks

- [ ] `create-munafa` one-command scaffold (published packages)
- [ ] Guest identity stitch + LTV metrics scaffolding
- [ ] Load test cart ingest → decide → notify

## Public launch

- [ ] Tagged `v0.1.0` + munafa.zyuga.ai live funnel
- [ ] Mandate public-key signing + Best Price Seen
- [ ] First production design partner

## Post-v0.1

- [ ] `@munafa/bandit` (default off)
- [ ] AP2 / UCP certification
- [ ] Skill marketplace revenue share
