"use client";

import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";
import { PRICE_ROWS } from "@/lib/content";
import { formatTrx, formatUsd, rentTrxForEnergy, REFERENCE_TRX_USD } from "@/lib/energy";

export default function PricingPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="pricingPageTitle" body={t("pricingSubtitle")} />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {PRICE_ROWS.map((row) => {
            const trx = rentTrxForEnergy(row.exampleEnergy, row.duration);
            return (
              <article key={row.duration} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson">{t(`duration${row.duration}`)}</p>
                <p className="mt-3 text-3xl font-semibold text-navy">
                  {row.sun}
                  <span className="ml-1 text-sm font-medium text-slate-500">SUN / Energy</span>
                </p>
                <p className="mt-2 text-sm text-slate-600">{locale === "zh" ? row.noteZh : row.noteEn}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">65,000 Energy</dt>
                    <dd className="font-mono text-navy">{formatTrx(trx)} TRX</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">USD ref.</dt>
                    <dd className="font-mono text-navy">{formatUsd(trx * REFERENCE_TRX_USD)}</dd>
                  </div>
                </dl>
                <Link
                  href={`/rent?energy=65000&duration=${row.duration}`}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {t("rentNow")}
                </Link>
              </article>
            );
          })}
        </div>
        <div className="card mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">{t("calcDuration")}</th>
                <th className="px-4 py-3 font-medium">SUN / Energy</th>
                <th className="px-4 py-3 font-medium">65,000 Energy</th>
                <th className="px-4 py-3 font-medium">131,000 Energy</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_ROWS.map((row) => (
                <tr key={row.duration} className="border-t border-line">
                  <td className="px-4 py-3 text-navy">{t(`duration${row.duration}`)}</td>
                  <td className="px-4 py-3 font-mono">{row.sun}</td>
                  <td className="px-4 py-3 font-mono">{formatTrx(rentTrxForEnergy(65000, row.duration))} TRX</td>
                  <td className="px-4 py-3 font-mono">{formatTrx(rentTrxForEnergy(131000, row.duration))} TRX</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">{t("estimateDisclaimer")}</p>
      </section>
    </>
  );
}
