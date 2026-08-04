# Install Munafa

## Prerequisites

- **Node.js 20+**
- **pnpm 9+** (`corepack enable && corepack prepare pnpm@9.15.0 --activate`)

## From source (recommended while packages are private)

```bash
git clone https://github.com/krnbwj/munafa.git
cd munafa
pnpm install
pnpm build   # optional; agent can run from workspace packages
```

## SDK only (when published)

```bash
pnpm add @munafa/sdk
```

## Scaffold a local agent

```bash
pnpm --filter @munafa/cli start init my-store
cd my-store
MUNAFA_DEMO=1 pnpm start   # or: node ./agent.mjs
curl -s http://localhost:8787/v1/demo | jq .
```

## Verify

```bash
MUNAFA_DEMO=1 pnpm --filter @munafa/cli start doctor
```

Next: **[Quickstart](./quickstart.md)** — clone → demo coupon in under 5 minutes.
