"use client";

import { ShieldCheck, Wallet, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function WalletModal() {
  const { walletOpen, setWalletOpen, t, connectTronLink, connectDemo, walletError } = useApp();
  if (!walletOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-navy/50"
        aria-label={t("walletClose")}
        onClick={() => setWalletOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wallet-title"
        className="relative w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-lift"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="wallet-title" className="text-lg font-semibold text-navy">
              {t("walletTitle")}
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">{t("walletBody")}</p>
          </div>
          <button
            type="button"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy"
            onClick={() => setWalletOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => void connectTronLink()}
            className="flex w-full items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:border-accent/40 hover:bg-slate-50"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white">
              <Wallet className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-navy">{t("walletTronLink")}</span>
              <span className="block text-xs text-slate-500">{t("walletTronLinkHint")}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={connectDemo}
            className="flex w-full items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:border-accent/40 hover:bg-slate-50"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-navy">{t("walletDemo")}</span>
              <span className="block text-xs text-slate-500">{t("walletDemoHint")}</span>
            </span>
          </button>
        </div>
        {walletError && <p className="mt-3 text-sm text-crimson">{walletError}</p>}
      </div>
    </div>
  );
}
