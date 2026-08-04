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
- [x] Master plan + agentic-commerce addendum (§12 tracks A–H)
- [x] Viral README + preview assets + getting-started / harness / integrations docs
- [x] Landing wow (Syne/Outfit, brand-first, quickstart + skills + GitHub CTA)
- [x] `DiscountMandate` schema + signing helper in `@munafa/core`
- [x] `GET /.well-known/munafa` + `POST /v1/offer` on agent
- [x] `@munafa/mcp` stub: `get_discount_mandate` against demo engine
- [x] Fraud heuristics: session velocity / churn / redemption anomaly (+ force block)
- [x] Config `brandId` namespace foundation

## Next

- [ ] Persist dashboard settings to agent config file / API
- [ ] Hot-load `skills/*` packages (single source vs builtin mirror)
- [ ] Redis-backed coupon collision + session store
- [ ] Publish `@munafa/sdk` / `@munafa/core` npm preview
- [ ] Live GIF for README (`docs/assets/demo.gif`)
- [ ] Fraud-guard as packaged skill (beyond builtin tool)
- [ ] Design-partner Shopify install path

## Public launch

- [ ] Tagged `v0.1.0` + munafa.zyuga.ai live funnel
- [ ] `DiscountMandate` public-key signing
- [ ] Guest-checkout identity stitching
- [ ] LTV-adjusted metrics in dashboard
- [ ] Best Price Seen trust hook
- [ ] First production design partner

## Post-v0.1

- [ ] `@munafa/bandit` (Thompson sampling within engine bounds; default off)
- [ ] Full AP2 / UCP certification (when a design partner needs it)
- [ ] Skill marketplace revenue share for third-party authors
- [ ] Multi-brand dashboard UI

## Non-goals (v0.1)

- Multi-tenant SaaS billing
- LLM-decided unlimited discounts
- Full CDP / ESP replacement
- Full AP2 / UCP protocol certification
