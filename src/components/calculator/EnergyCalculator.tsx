"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  formatInt,
  formatTrx,
  formatUsd,
  quoteTransfer,
  type DurationKey,
  type RecipientType,
} from "@/lib/energy";

type Period = "daily" | "once";

export function EnergyCalculator({ compact = false }: { compact?: boolean }) {
  const { t } = useApp();
  const [period, setPeriod] = useState<Period>("daily");
  const [transfers, setTransfers] = useState(40);
  const [recipient, setRecipient] = useState<RecipientType>("held");
  const [duration, setDuration] = useState<DurationKey>("1h");

  const quote = useMemo(
    () => quoteTransfer({ transfers, recipient, duration }),
    [transfers, recipient, duration],
  );

  const maxBar = Math.max(quote.burnTotal, quote.rentTotal, 1);

  return (
    <div className={`card ${compact ? "p-5" : "p-6 sm:p-7"}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson">Live quote</p>
          <h2 className="mt-1 text-lg font-semibold text-navy">{t("calcTitle")}</h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">{t("calcHint")}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/10 px-2.5 py-1 text-[11px] font-medium text-emerald">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
          {t("liveOnline")}
        </span>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2">
        {(["daily", "once"] as Period[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPeriod(item)}
            className={`rounded-xl border px-3 py-2 text-sm font-medium ${
              period === item ? "border-navy bg-navy text-white" : "border-line bg-white text-slate-600"
            }`}
          >
            {item === "daily" ? t("calcPeriodDaily") : t("calcPeriodOnce")}
          </button>
        ))}
      </div>

      <label className="block text-sm font-medium text-navy">
        {t("calcTransfers")}
        <div className="mt-2 flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={period === "daily" ? 500 : 50}
            value={Math.min(transfers, period === "daily" ? 500 : 50)}
            onChange={(e) => setTransfers(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <input
            type="number"
            min={1}
            max={5000}
            value={transfers}
            onChange={(e) => setTransfers(Math.max(1, Number(e.target.value) || 1))}
            className="h-10 w-20 rounded-xl border border-line px-2 text-right text-sm"
          />
        </div>
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy">
          {t("calcRecipient")}
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value as RecipientType)}
            className="mt-2 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm"
          >
            <option value="held">{t("calcHeld")}</option>
            <option value="new">{t("calcNew")}</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          {t("calcDuration")}
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value as DurationKey)}
            className="mt-2 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm"
          >
            <option value="1h">{t("duration1h")}</option>
            <option value="1d">{t("duration1d")}</option>
            <option value="3d">{t("duration3d")}</option>
          </select>
        </label>
      </div>

      <div className="mt-5 space-y-3">
        <Bar label={t("calcBurn")} value={quote.burnTotal} max={maxBar} tone="navy" />
        <Bar label={t("calcRent")} value={quote.rentTotal} max={maxBar} tone="accent" />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Metric label={t("calcBurn")} value={`${formatTrx(quote.burnTotal)} TRX`} sub={formatUsd(quote.burnUsd)} />
        <Metric label={t("calcRent")} value={`${formatTrx(quote.rentTotal)} TRX`} sub={formatUsd(quote.rentUsd)} />
        <Metric
          label={t("calcSave")}
          value={`${formatTrx(quote.savedTrx)} TRX`}
          sub={formatUsd(quote.savedUsd)}
          accent
        />
        <Metric label={t("calcSavePct")} value={`${quote.savedPct.toFixed(1)}%`} sub={`${formatInt(quote.energyTotal)} Energy`} accent />
      </div>

      <p className="mt-4 text-[11px] leading-5 text-slate-500">{t("estimateDisclaimer")}</p>
      <Link
        href={`/rent?energy=${quote.energyEach}&duration=${duration}&count=${transfers}`}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-white hover:bg-blue-700"
      >
        {t("calcCta")}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  tone: "navy" | "accent";
}) {
  const width = `${Math.max(6, (value / max) * 100)}%`;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
        <span>{label}</span>
        <span className="font-mono text-navy">{formatTrx(value)} TRX</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${tone === "navy" ? "bg-navy" : "bg-accent"}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div className={`rounded-xl border px-3 py-3 ${accent ? "border-emerald/20 bg-emerald/5" : "border-line bg-slate-50"}`}>
      <p className="text-[11px] text-slate-500">{label}</p>
      <p className={`mt-1 text-sm font-semibold ${accent ? "text-emerald" : "text-navy"}`}>{value}</p>
      <p className="text-[11px] text-slate-500">{sub}</p>
    </div>
  );
}
