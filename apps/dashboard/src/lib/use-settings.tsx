"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  defaultSettings,
  loadSettings,
  saveSettings,
  type DashboardSettings,
} from "./settings";

interface SettingsContextValue {
  settings: DashboardSettings;
  ready: boolean;
  update: (patch: Partial<DashboardSettings> | ((prev: DashboardSettings) => DashboardSettings)) => void;
  reset: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<DashboardSettings>(defaultSettings);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
    setReady(true);
  }, []);

  const update = useCallback(
    (patch: Partial<DashboardSettings> | ((prev: DashboardSettings) => DashboardSettings)) => {
      setSettings((prev) => {
        const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
        saveSettings(next);
        return next;
      });
    },
    [],
  );

  const reset = useCallback(() => {
    const next = defaultSettings();
    saveSettings(next);
    setSettings(next);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, ready, update, reset }}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
