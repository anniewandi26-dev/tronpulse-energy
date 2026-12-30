"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileSearch,
  Lock,
  Shield,
  Zap,
} from "lucide-react";
import { EnergyCalculator } from "@/components/calculator/EnergyCalculator";
import { useApp } from "@/context/AppContext";
import { FAQ_ITEMS, PARTNERS, PRICE_ROWS } from "@/lib/content";
import { formatTrx, quoteTransfer, rentTrxForEnergy } from "@/lib/energy";

export function HomePage() {
  const { t, locale } = useApp();
  const sample = quoteTransfer({ transfers: 1, recipient: "held", duration: "1h" });
  const faqs = FAQ_ITEMS[locale].slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              {t("heroKicker")}
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
              {t("heroTitle")}
              <span className="mt-2 block text-accent">{t("heroTitleAccent")}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">{t("heroSubtitle")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/calculator"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {t("heroCtaPrimary")}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center rounded-xl border border-line bg-white px-5 text-sm font-semibold text-navy hover:bg-slate-50"
              >
                {t("heroCtaSecondary")}
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[t("heroPoint1"), t("heroPoint2"), t("heroPoint3")].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <EnergyCalculator compact />
        </div>
      </section>

      <section className="border-b border-line bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <Stat label={t("trustSaved")} value="18,420,663" suffix="TRX" />
          <Stat label={t("trustTx")} value="6,204,118" />
          <Stat label={t("trustSpeed")} value="1.2s" />
          <Stat label={t("trustUptime")} value="99.99%" />
        </div>
        <p className="mx-auto max-w-7xl px-4 pb-6 text-xs text-slate-400 sm:px-6">{t("trustNote")}</p>
      </section>

      <section className="border-b border-line bg-canvas py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{t("partnersTitle")}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{t("partnersSubtitle")}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-6">
            {PARTNERS.map((item) => (
              <div key={item.name} className="card flex h-16 items-center justify-center px-3 text-center text-xs font-medium text-slate-600">
                {locale === "zh" ? item.zh : item.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-navy">{t("howTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("howSubtitle")}</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4 md:grid-cols-3">
              <Step n="01" title={t("how1Title")} body={t("how1Body")} />
              <Step n="02" title={t("how2Title")} body={t("how2Body")} />
              <Step n="03" title={t("how3Title")} body={t("how3Body")} />
            </div>
            <FlowDiagram />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-canvas py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-navy">{t("compareTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("estimateDisclaimer")}</p>
            <div className="mt-8 space-y-5">
              <CompareRow label={t("compareBurn")} trx={sample.burnEach} max={sample.burnEach} tone="navy" />
              <CompareRow label={t("compareRent")} trx={sample.rentEach} max={sample.burnEach} tone="emerald" />
            </div>
            <p className="mt-6 text-sm font-medium text-emerald">
              {t("calcSave")} {formatTrx(sample.savedTrx)} TRX · {sample.savedPct.toFixed(1)}%
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-navy">{t("pricingTitle")}</h3>
            <p className="mt-2 text-sm text-slate-600">{t("pricingSubtitle")}</p>
            <div className="mt-5 divide-y divide-line">
              {PRICE_ROWS.map((row) => (
                <div key={row.duration} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-navy">{t(`duration${row.duration}`)}</p>
                    <p className="text-xs text-slate-500">{row.sun} SUN / Energy</p>
                  </div>
                  <p className="font-mono text-navy">{formatTrx(rentTrxForEnergy(row.exampleEnergy, row.duration))} TRX</p>
                </div>
              ))}
            </div>
            <Link href="/pricing" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              {t("pricingCta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-navy">{t("securityTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("securitySubtitle")}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Feature icon={Lock} title={locale === "zh" ? "不触碰私钥" : "No key custody"} body={locale === "zh" ? "连接钱包仅读取公开地址。任何索要助记词的请求都应视为风险。" : "Wallet connect only reads a public address. Any seed-phrase request is a risk signal."} />
            <Feature icon={FileSearch} title={locale === "zh" ? "链上可核验" : "On-chain proof"} body={locale === "zh" ? "每笔委托都可在 TRONSCAN 按交易哈希或地址检索。" : "Every delegation can be inspected on TRONSCAN by hash or address."} />
            <Feature icon={Shield} title={locale === "zh" ? "费用事前展示" : "Fee shown first"} body={locale === "zh" ? "下单前展示 Energy、时长、单价与应付 TRX，避免隐性费用。" : "Energy, duration, unit price, and TRX due are shown before you confirm."} />
            <Feature icon={Clock3} title={locale === "zh" ? "时效可预期" : "Predictable window"} body={locale === "zh" ? "1 小时 / 1 天 / 3 天到期回收，避免长期占用资源。" : "1 hour, 1 day, or 3 day windows keep resource usage bounded."} />
          </div>
          <Link href="/security" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
            {t("navSecurity")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-canvas py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-navy">{t("apiTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("apiSubtitle")}</p>
            <Link href="/docs" className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-navy px-5 text-sm font-semibold text-white hover:bg-slate-800">
              {t("navDocs")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <pre className="overflow-x-auto rounded-2xl bg-navy p-5 text-xs leading-6 text-slate-200 shadow-lift">
{`POST /v1/energy/quote
{
  "address": "TXyz...",
  "energy": 65000,
  "duration": "1h"
}

200 OK
{
  "price_trx": "2.73",
  "sun_per_energy": 42,
  "expires_in_sec": 30
}`}
          </pre>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-tight text-navy">{t("faqTitle")}</h2>
            <Link href="/faq" className="text-sm font-semibold text-accent">
              {t("faqMore")}
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqs.map((item) => (
              <article key={item.q} className="card p-5">
                <h3 className="font-semibold text-navy">{item.q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-emerald">
              <Zap className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">Ready</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight">{t("ctaTitle")}</h2>
            <p className="mt-3 max-w-2xl text-slate-300">{t("ctaBody")}</p>
          </div>
          <Link href="/rent" className="inline-flex h-12 items-center rounded-xl bg-accent px-6 text-sm font-semibold text-white hover:bg-blue-700">
            {t("rentNow")}
          </Link>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold">
        {value}
        {suffix ? <span className="ml-1 text-sm font-medium text-slate-400">{suffix}</span> : null}
      </p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <article className="card p-5">
      <p className="font-mono text-xs text-crimson">{n}</p>
      <h3 className="mt-3 font-semibold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </article>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Lock;
  title: string;
  body: string;
}) {
  return (
    <article className="card p-5">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-semibold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </article>
  );
}

function CompareRow({
  label,
  trx,
  max,
  tone,
}: {
  label: string;
  trx: number;
  max: number;
  tone: "navy" | "emerald";
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-mono font-medium text-navy">{formatTrx(trx)} TRX</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-line">
        <div
          className={`h-full ${tone === "navy" ? "bg-navy" : "bg-emerald"}`}
          style={{ width: `${Math.max(8, (trx / max) * 100)}%` }}
        />
      </div>
    </div>
  );
}

function FlowDiagram() {
  return (
    <div className="card flex items-center justify-center p-6">
      <svg viewBox="0 0 420 280" className="h-auto w-full" role="img" aria-label="Energy rental flow">
        <rect x="16" y="28" width="110" height="64" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="71" y="56" textAnchor="middle" fontSize="11" fill="#0F172A">Wallet</text>
        <text x="71" y="74" textAnchor="middle" fontSize="10" fill="#64748B">USDT transfer</text>
        <rect x="155" y="28" width="110" height="64" rx="12" fill="#0F172A" />
        <text x="210" y="56" textAnchor="middle" fontSize="11" fill="#F8FAFC">Need Energy</text>
        <text x="210" y="74" textAnchor="middle" fontSize="10" fill="#94A3B8">65,000</text>
        <rect x="294" y="28" width="110" height="64" rx="12" fill="#FEF2F2" stroke="#FECDD3" />
        <text x="349" y="56" textAnchor="middle" fontSize="11" fill="#E11D48">Burn TRX</text>
        <text x="349" y="74" textAnchor="middle" fontSize="10" fill="#9F1239">~13.65 TRX</text>
        <path d="M126 60h29" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M265 60h29" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="16" y="168" width="110" height="64" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="71" y="196" textAnchor="middle" fontSize="11" fill="#0F172A">Rent order</text>
        <text x="71" y="214" textAnchor="middle" fontSize="10" fill="#64748B">1 hour</text>
        <rect x="155" y="168" width="110" height="64" rx="12" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="210" y="196" textAnchor="middle" fontSize="11" fill="#2563EB">Delegate</text>
        <text x="210" y="214" textAnchor="middle" fontSize="10" fill="#1D4ED8">on-chain</text>
        <rect x="294" y="168" width="110" height="64" rx="12" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="349" y="196" textAnchor="middle" fontSize="11" fill="#059669">Rent fee</text>
        <text x="349" y="214" textAnchor="middle" fontSize="10" fill="#047857">~2.73 TRX</text>
        <path d="M126 200h29" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M265 200h29" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M210 92v76" stroke="#CBD5E1" strokeDasharray="4 4" />
        <text x="210" y="140" textAnchor="middle" fontSize="10" fill="#64748B">same transfer, lower cost</text>
      </svg>
    </div>
  );
}
