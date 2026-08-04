# Contributing to Munafa

Thanks for helping make personalized discounts open source.

## Setup

1. Node 20+, pnpm 9+
2. `pnpm install`
3. `pnpm build` then `pnpm test`
4. Smoke demo (no paid keys):

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
curl -s http://localhost:8787/v1/demo | jq '.decision.offer'
```

## Branch & commits

- Conventional commits: `feat|fix|docs|chore|refactor(scope): …`
- Prefer small PRs scoped to one package
- Add tests for discount math, mandate signing helpers, and harness tool calls
- **Demo mode is sacred** — do not break `MUNAFA_DEMO=1` / `GET /v1/demo`

## What to work on

See [`docs/ROADMAP.md`](./docs/ROADMAP.md) and the north-star plan [`docs/MUNAFA_HARNESS_PLAN.md`](./docs/MUNAFA_HARNESS_PLAN.md). High-impact areas:

- Fraud-guard hardening (velocity / churn / redemption)
- Skills in `skills/*` with a short README
- Docs clarity for &lt;5 min time-to-first-coupon
- Agentic stubs: well-known manifest, MCP, mandates

## Code of conduct

Be kind. No spam coupons in issues. No force-push to `main`.
