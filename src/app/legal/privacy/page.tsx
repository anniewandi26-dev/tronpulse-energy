"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function PrivacyPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="privacy" />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-sm leading-7 text-slate-600 sm:px-6">
        {locale === "zh" ? (
          <>
            <p>本演示站点仅在浏览器本地保存语言偏好、演示钱包地址与本地订单草稿，不会主动采集助记词或私钥。</p>
            <p>若接入生产系统，将另行披露账户、订单与日志的保存期限、跨境传输与用户权利请求渠道。</p>
          </>
        ) : (
          <>
            <p>This demo stores language preference, demo wallet address, and local order drafts in the browser only. It does not collect seed phrases or private keys.</p>
            <p>A production deployment will separately disclose retention, cross-border transfer, and data-subject request channels.</p>
          </>
        )}
      </section>
    </>
  );
}
