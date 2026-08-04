# Munafa Roadmap

Living checklist — north star: [`MUNAFA_HARNESS_PLAN.md`](./MUNAFA_HARNESS_PLAN.md)

## Shipped

- [x] Monorepo: core, sdk, harness, llm, notifications, workflows, integrations, cli
- [x] Agent demo mode (`GET /v1/demo`) + mock LLM/notify
- [x] Engine-first discount decide + margin / fraud / inventory tools
- [x] Unified pipeline: skills → **one** agent decide → notify → `MemoryStore`
- [x] Session cooldown, event dedupe, rate limit, audit log
- [x] Remorse scheduler (`MUNAFA_REMORSE_MS`, default immediate in demo)
- [x] Offers + traces APIs (`/v1/offers`, `/v1/traces`, `/v1/users/:id/offers`)
- [x] Dashboard live health / demo fire / traces page
- [x] Shopify bridge example (`examples/shopify-app/server.mjs`)
- [x] `munafa init` + `munafa doctor` (agent reachability + demo)

## Next

- [ ] Persist dashboard settings to agent config file / API
- [ ] Hot-load `skills/*` packages (single source vs builtin mirror)
- [ ] Redis-backed coupon collision + session store
- [ ] Publish `@munafa/sdk` / `@munafa/core` npm preview
- [ ] Landing GIF + munafa.zyuga.ai deploy
- [ ] Design-partner Shopify install path

## Non-goals (v0.1)

- Multi-tenant SaaS billing
- LLM-decided unlimited discounts
- Full CDP / ESP replacement
