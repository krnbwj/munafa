"use client";

export type ChannelId = "whatsapp" | "sms" | "push" | "in_app";

export interface DashboardSettings {
  workflows: Array<{ id: string; name: string; status: "live" | "draft" | "paused" }>;
  channels: Record<ChannelId, boolean>;
  llm: {
    provider: string;
    model: string;
    apiKey: string;
  };
  tiers: Array<{ id: string; name: string; minOrders: number; boostPercent: number }>;
  skills: Record<string, boolean>;
}

export const STORAGE_KEY = "munafa.dashboard.settings.v1";

export const defaultSettings = (): DashboardSettings => ({
  workflows: [
    { id: "remorse-rescue", name: "Remorse Rescue", status: "live" },
    { id: "abandon-winback", name: "Abandon Winback", status: "live" },
    { id: "aov-ladder", name: "AOV Ladder", status: "draft" },
    { id: "vip-flash", name: "VIP Flash", status: "paused" },
  ],
  channels: {
    whatsapp: true,
    sms: true,
    push: false,
    in_app: true,
  },
  llm: {
    provider: "openai",
    model: "gpt-4.1-mini",
    apiKey: "",
  },
  tiers: [
    { id: "new", name: "New", minOrders: 0, boostPercent: 0 },
    { id: "repeat", name: "Repeat", minOrders: 2, boostPercent: 2 },
    { id: "vip", name: "VIP", minOrders: 10, boostPercent: 5 },
  ],
  skills: {
    "remorse-guard": true,
    "discount-optimizer": true,
    "loyalty-tier": true,
    "abandone-cart-rescue": false,
    "aov-booster": true,
    "shopify-cart": false,
  },
});

export function loadSettings(): DashboardSettings {
  if (typeof window === "undefined") return defaultSettings();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings();
    return { ...defaultSettings(), ...JSON.parse(raw) } as DashboardSettings;
  } catch {
    return defaultSettings();
  }
}

export function saveSettings(settings: DashboardSettings) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  // Also mirror LLM key into a session hint (never send to a server from this demo UI)
  if (settings.llm.apiKey) {
    sessionStorage.setItem("MUNAFA_LLM_API_KEY_HINT", settings.llm.provider);
  }
}

export function exportEnvSnippet(settings: DashboardSettings): string {
  return [
    `# Munafa local env (generated from dashboard)`,
    `MUNAFA_LLM_PROVIDER=${settings.llm.provider}`,
    `MUNAFA_LLM_MODEL=${settings.llm.model}`,
    settings.llm.apiKey ? `MUNAFA_LLM_API_KEY=${settings.llm.apiKey}` : `# MUNAFA_LLM_API_KEY=`,
    `MUNAFA_DRY_RUN=1`,
    `MUNAFA_CHANNELS=${Object.entries(settings.channels)
      .filter(([, on]) => on)
      .map(([id]) => id)
      .join(",")}`,
    `MUNAFA_SKILLS=${Object.entries(settings.skills)
      .filter(([, on]) => on)
      .map(([id]) => id)
      .join(",")}`,
  ].join("\n");
}
