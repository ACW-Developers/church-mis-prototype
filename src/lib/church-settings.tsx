import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type ChurchSettings = {
  churchName: string;
  adminName: string;
  email: string;
  phone: string;
  address: string;
  currency: string;
};

export const currencyOptions = [
  "USD",
  "EUR",
  "GBP",
  "KES",
  "UGX",
  "TZS",
  "NGN",
  "GHS",
  "ZAR",
] as const;

const defaultSettings: ChurchSettings = {
  churchName: "Grace Harbor Church",
  adminName: "",
  email: "",
  phone: "",
  address: "",
  currency: "USD",
};

type ChurchSettingsContextValue = {
  settings: ChurchSettings;
  updateSettings: (changes: Partial<ChurchSettings>) => void;
};

const ChurchSettingsContext = createContext<ChurchSettingsContextValue | null>(null);

export function ChurchSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(defaultSettings);
  const updateSettings = useCallback((changes: Partial<ChurchSettings>) => {
    setSettings((current) => ({ ...current, ...changes }));
  }, []);
  const value = useMemo(() => ({ settings, updateSettings }), [settings, updateSettings]);
  return <ChurchSettingsContext.Provider value={value}>{children}</ChurchSettingsContext.Provider>;
}

export function useChurchSettings() {
  const context = useContext(ChurchSettingsContext);
  if (!context) {
    throw new Error("useChurchSettings must be used within a ChurchSettingsProvider");
  }
  return context;
}

export function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.charAt(0) ?? "";
  const second = parts[1]?.charAt(0) ?? "";
  return (first + second).toUpperCase() || "GH";
}
