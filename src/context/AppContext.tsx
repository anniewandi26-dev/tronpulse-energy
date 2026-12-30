"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LOCALES, t as translate, type Locale } from "@/lib/i18n";

type WalletMode = "tronlink" | "demo" | null;

type AppContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  address: string | null;
  walletMode: WalletMode;
  walletOpen: boolean;
  setWalletOpen: (open: boolean) => void;
  connectTronLink: () => Promise<void>;
  connectDemo: () => void;
  disconnect: () => void;
  walletError: string | null;
};

const AppContext = createContext<AppContextValue | null>(null);
const DEMO_ADDRESS = "TDemoPulseEnergy111111111111111111";

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "zh";
  const stored = window.localStorage.getItem("tp-locale") as Locale | null;
  if (stored && LOCALES.some((item) => item.code === stored)) return stored;
  return "zh";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("zh");
  const [address, setAddress] = useState<string | null>(null);
  const [walletMode, setWalletMode] = useState<WalletMode>(null);
  const [walletOpen, setWalletOpen] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);

  useEffect(() => {
    setLocaleState(readStoredLocale());
    const saved = window.localStorage.getItem("tp-wallet");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as { address: string; mode: WalletMode };
        if (parsed.address && parsed.mode) {
          setAddress(parsed.address);
          setWalletMode(parsed.mode);
        }
      } catch {
        window.localStorage.removeItem("tp-wallet");
      }
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("tp-locale", next);
    document.documentElement.lang = next === "zh" ? "zh-CN" : next;
  }, []);

  const persistWallet = (nextAddress: string | null, mode: WalletMode) => {
    setAddress(nextAddress);
    setWalletMode(mode);
    if (nextAddress && mode) {
      window.localStorage.setItem("tp-wallet", JSON.stringify({ address: nextAddress, mode }));
    } else {
      window.localStorage.removeItem("tp-wallet");
    }
  };

  const connectTronLink = useCallback(async () => {
    setWalletError(null);
    const tronLink = window.tronLink;
    if (!tronLink) {
      setWalletError(translate(locale, "walletInstall"));
      return;
    }
    try {
      await tronLink.request({ method: "tron_requestAccounts" });
      const base58 =
        window.tronWeb?.defaultAddress?.base58 ||
        tronLink.tronWeb?.defaultAddress?.base58;
      if (!base58 || typeof base58 !== "string") {
        setWalletError(translate(locale, "walletInstall"));
        return;
      }
      persistWallet(base58, "tronlink");
      setWalletOpen(false);
    } catch {
      setWalletError(translate(locale, "walletInstall"));
    }
  }, [locale]);

  const connectDemo = useCallback(() => {
    persistWallet(DEMO_ADDRESS, "demo");
    setWalletError(null);
    setWalletOpen(false);
  }, []);

  const disconnect = useCallback(() => {
    persistWallet(null, null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key: string) => translate(locale, key),
      address,
      walletMode,
      walletOpen,
      setWalletOpen,
      connectTronLink,
      connectDemo,
      disconnect,
      walletError,
    }),
    [
      locale,
      setLocale,
      address,
      walletMode,
      walletOpen,
      connectTronLink,
      connectDemo,
      disconnect,
      walletError,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function shortenAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
