"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function StatusPage() {
  const { t, locale } = useApp();
  const rows = [
    { name: locale === "zh" ? "网站与控制台" : "Website and console", state: "operational" },
    { name: locale === "zh" ? "报价引擎" : "Quote engine", state: "operational" },
    { name: locale === "zh" ? "主网委托通道" : "Mainnet delegation", state: "demo" },
    { name: locale === "zh" ? "到账回调" : "Delivery webhooks", state: "demo" },
  ];
  return (
    <>
      <PageHero titleKey="status" body={t("trustNote")} />
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="card divide-y divide-line">
          {rows.map((row) => (
            <div key={row.name} className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="text-navy">{row.name}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${row.state === "operational" ? "bg-emerald/10 text-emerald" : "bg-slate-100 text-slate-600"}`}>
                {row.state === "operational" ? (locale === "zh" ? "正常" : "Operational") : locale === "zh" ? "演示" : "Demo"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
