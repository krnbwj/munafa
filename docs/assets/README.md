# Preview assets

Committed visuals for README / docs embeds (GitHub-relative paths).

| File | Use |
| --- | --- |
| `landing-hero-banner.jpg` | README hero banner |
| `landing-hero.svg` | Landing first-viewport mock |
| `dashboard-overview.svg` | Operator dashboard preview |
| `agent-demo-terminal.svg` | `curl /v1/demo` terminal capture |
| `architecture.svg` | Decide-loop diagram |

Regenerate SVGs:

```bash
node scripts/gen-preview-assets.mjs
```

Record a live GIF: see [getting-started/demo-gif.md](../getting-started/demo-gif.md).
