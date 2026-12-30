"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function SecurityPage() {
  const { t, locale } = useApp();
  const items =
    locale === "zh"
      ? [
          ["资金路径", "用户支付租赁费后，平台仅发起资源委托。Energy 进入用户指定地址，而不是平台控制的匿名合约。"],
          ["密钥安全", "网站不会索取助记词或私钥。钱包弹窗只请求公开地址授权。"],
          ["可核验性", "每笔 Delegate Resource 均可在 TRONSCAN 检索。订单页应展示交易哈希、数量与到期时间。"],
          ["风险提示", "请核对域名与收款说明。任何要求“先转入全部资产才能解锁能量”的话术都不属于本产品流程。"],
        ]
      : [
          ["Fund flow", "After the rental fee is paid, the platform only delegates resources to the address you specify."],
          ["Key safety", "This site never asks for a seed phrase or private key. The wallet modal only requests a public address."],
          ["Verifiability", "Each Delegate Resource transaction can be inspected on TRONSCAN with hash, amount, and expiry."],
          ["Risk notice", "Verify the domain and payment instructions. Any request to deposit all assets to unlock energy is outside this product flow."],
        ];

  return (
    <>
      <PageHero titleKey="securityPageTitle" body={t("securitySubtitle")} />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2">
        {items.map(([title, body]) => (
          <article key={title} className="card p-6">
            <h2 className="font-semibold text-navy">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </article>
        ))}
      </section>
    </>
  );
}
