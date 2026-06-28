# Architecture

```
Storefront / OMS
    │ CartEvent
    ▼
@munafa/sdk ──► Agent (apps/agent)
                  │
                  ├─ skills-runtime
                  ├─ harness (loop + tools)
                  ├─ llm router
                  ├─ discount engine (core)
                  └─ notifications
```

Self-host everything or point the SDK at `https://api.munafa.zyuga.ai`.
