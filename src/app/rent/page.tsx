"use client";

import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";
import {
  burnTrxForEnergy,
  formatTrx,
  formatUsd,
  isTronAddress,
  REFERENCE_TRX_USD,
  rentTrxForEnergy,
  type DurationKey,
} from "@/lib/energy";

function RentConsole() {
  const params = useSearchParams();
  const { t, address, setWalletOpen, walletMode } = useApp();
  const [receive, setReceive] = useState("");
  useEffect(() => {
    if (address && !receive) setReceive(address);
  }, [address, receive]);
  const [energy, setEnergy] = useState(Number(params.get("energy")) || 65000);
  const [duration, setDuration] = useState<DurationKey>((params.get("duration") as DurationKey) || "1h");
  const [error, setError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const rent = useMemo(() => rentTrxForEnergy(energy, duration), [energy, duration]);
  const burn = useMemo(() => burnTrxForEnergy(energy), [energy]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!address) {
      setWalletOpen(true);
      setError(t("rentNeedWallet"));
      return;
    }
    if (!isTronAddress(receive) && receive !== address) {
      // demo address is allowed for walkthrough
      if (!(walletMode === "demo" && receive.startsWith("T"))) {
        setError(t("rentInvalid"));
        return;
      }
    }
    const id = `TP-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      id,
      receive,
      energy,
      duration,
      rent,
      createdAt: new Date().toISOString(),
      mode: "demo",
    };
    const existing = JSON.parse(window.localStorage.getItem("tp-orders") || "[]") as unknown[];
    window.localStorage.setItem("tp-orders", JSON.stringify([record, ...existing].slice(0, 20)));
    setOrderId(id);
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="card space-y-4 p-6">
        <label className="block text-sm font-medium text-navy">
          {t("rentAddress")}
          <input
            value={receive}
            onChange={(e) => setReceive(e.target.value.trim())}
            placeholder="T..."
            className="mt-2 h-11 w-full rounded-xl border border-line px-3 font-mono text-sm"
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          {t("rentEnergy")}
          <input
            type="number"
            min={32000}
            step={1000}
            value={energy}
            onChange={(e) => setEnergy(Math.max(32000, Number(e.target.value) || 32000))}
            className="mt-2 h-11 w-full rounded-xl border border-line px-3 text-sm"
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          {t("rentDuration")}
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value as DurationKey)}
            className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm"
          >
            <option value="1h">{t("duration1h")}</option>
            <option value="1d">{t("duration1d")}</option>
            <option value="3d">{t("duration3d")}</option>
          </select>
        </label>
        {error && <p className="text-sm text-crimson">{error}</p>}
        <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white hover:bg-blue-700">
          {address ? t("rentSubmit") : t("rentNeedWallet")}
        </button>
      </form>
      <aside className="space-y-4">
        <div className="card p-6">
          <p className="text-sm text-slate-500">{t("rentQuote")}</p>
          <p className="mt-2 text-3xl font-semibold text-navy">{formatTrx(rent)} TRX</p>
          <p className="text-sm text-slate-500">{formatUsd(rent * REFERENCE_TRX_USD)}</p>
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">{t("rentBurnCompare")}</span>
              <span className="font-mono">{formatTrx(burn)} TRX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t("calcSave")}</span>
              <span className="font-mono text-emerald">{formatTrx(Math.max(0, burn - rent))} TRX</span>
            </div>
          </div>
        </div>
        {orderId && (
          <div className="rounded-2xl border border-emerald/20 bg-emerald/5 p-5">
            <p className="font-semibold text-emerald">{t("rentSuccess")}</p>
            <p className="mt-1 font-mono text-sm text-navy">{orderId}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t("rentSuccessBody")}</p>
          </div>
        )}
      </aside>
    </section>
  );
}

export default function RentPage() {
  const { t } = useApp();
  return (
    <>
      <PageHero titleKey="rentTitle" body={t("rentSubtitle")} />
      <Suspense fallback={<div className="px-4 py-10 text-sm text-slate-500">Loading…</div>}>
        <RentConsole />
      </Suspense>
    </>
  );
}
