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

## Next (viral OSS + agentic stubs)

- [ ] Viral README (problem → SDK → demo curl → mermaid → stars)
- [ ] Landing wow for munafa.zyuga.ai + GitHub / 60s quickstart CTAs
- [ ] Getting-started: clone → demo coupon in &lt;5 min (`MUNAFA_DEMO=1`)
- [ ] `DiscountMandate` schema in `@munafa/core` (+ self-signed helper)
- [ ] `GET /.well-known/munafa` on agent (static JSON, no signing yet)
- [ ] `@munafa/mcp` stub: `get_discount_mandate` against demo mode
- [ ] Fraud-guard harden: velocity / churn / redemption anomalies (launch-blocking)
- [ ] Persist dashboard settings to agent config file / API
- [ ] Hot-load `skills/*` packages (single source vs builtin mirror)
- [ ] Redis-backed coupon collision + session store
- [ ] Publish `@munafa/sdk` / `@munafa/core` npm preview
- [ ] Config: `brand_id` namespace + multi-currency foundations
- [ ] Design-partner Shopify install path

## Public launch

- [ ] README GIF + tagged `v0.1.0`
- [ ] munafa.zyuga.ai live funnel
- [ ] `DiscountMandate` signing (AP2-compatible, self-signed OK)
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
