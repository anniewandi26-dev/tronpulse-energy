"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

const ENDPOINTS = [
  {
    method: "POST",
    path: "/v1/energy/quote",
    descZh: "按地址、Energy 数量与时长返回应付 TRX 与报价有效期。",
    descEn: "Returns TRX due and quote expiry for an address, Energy amount, and duration.",
  },
  {
    method: "POST",
    path: "/v1/energy/orders",
    descZh: "创建租赁订单。生产环境需签名与幂等键。",
    descEn: "Creates a rental order. Production requires a signature and idempotency key.",
  },
  {
    method: "GET",
    path: "/v1/energy/orders/{id}",
    descZh: "查询订单状态、委托交易哈希与到期时间。",
    descEn: "Returns order status, delegation transaction hash, and expiry.",
  },
  {
    method: "POST",
    path: "/v1/webhooks/delivery",
    descZh: "到账回调。请校验签名后再更新内部账本。",
    descEn: "Delivery callback. Verify the signature before updating internal ledgers.",
  },
];

export default function DocsPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="docsTitle" body={t("docsIntro")} />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          {ENDPOINTS.map((item) => (
            <article key={item.path} className="card p-5">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-navy px-2 py-1 font-mono text-[11px] text-white">{item.method}</span>
                <code className="text-sm text-navy">{item.path}</code>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{locale === "zh" ? item.descZh : item.descEn}</p>
            </article>
          ))}
        </div>
        <pre className="h-fit overflow-x-auto rounded-2xl bg-navy p-5 text-xs leading-6 text-slate-200">
{`curl -X POST https://api.tronpulse.example/v1/energy/quote \\
  -H "Authorization: Bearer <demo-key>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "address": "TXyz...",
    "energy": 65000,
    "duration": "1h"
  }'`}
        </pre>
      </section>
    </>
  );
}
