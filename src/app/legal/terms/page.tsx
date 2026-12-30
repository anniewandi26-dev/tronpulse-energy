"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function TermsPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="terms" />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-sm leading-7 text-slate-600 sm:px-6">
        {locale === "zh" ? (
          <>
            <p>本网站展示的价格、到账时间与看板数据用于产品说明。演示环境不会广播链上交易，也不会实际扣取 TRX。</p>
            <p>使用者应自行通过区块浏览器核验任何生产环境中的委托结果，并妥善保管钱包密钥。</p>
          </>
        ) : (
          <>
            <p>Prices, delivery times, and dashboard figures on this site are for product explanation. The demo does not broadcast chain transactions or collect TRX.</p>
            <p>Users should verify production delegations on a block explorer and safeguard wallet keys themselves.</p>
          </>
        )}
      </section>
    </>
  );
}
