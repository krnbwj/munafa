# Demo GIF instructions

Landing and README both reference a short **60-second** capture of the demo path.

## What to film

1. Terminal: `MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev`
2. Second pane: `curl -s http://localhost:8787/v1/demo | jq '.decision.offer'`
3. Optional: dashboard at `http://localhost:3001` — click **Fire demo** and show traces

## Capture tips

- 1280×720 or 1080×1080, ≤ 8 MB for GitHub README
- Prefer `asciinema` → GIF, or QuickTime + [gifski](https://gif.ski)
- No secrets on screen; demo mode only

## Drop the file

```text
docs/assets/demo.gif
```

Then embed in root `README.md`:

```md
![Munafa demo](./docs/assets/demo.gif)
```

Until the asset lands, the README links here and shows the curl snippet instead.
