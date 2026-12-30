"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function AboutPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="about" body={t("tagline")} />
      <section className="mx-auto max-w-3xl px-4 py-10 text-sm leading-7 text-slate-600 sm:px-6">
        {locale === "zh" ? (
          <>
            <p>TronPulse Energy 面向需要稳定 TRC20 出金能力的团队，提供 Energy 询价、租赁与到账核验界面。产品定位是网络资源基础设施，而不是收益型理财或托管理财。</p>
            <p className="mt-4">当前站点用于展示完整信息架构、报价逻辑与控制台交互。正式主网结算、商务合同与审计报告将在生产环境单独披露。</p>
          </>
        ) : (
          <>
            <p>TronPulse Energy provides quoting, rental, and delivery verification for teams that need reliable TRC20 throughput. It is resource infrastructure, not a yield or custody product.</p>
            <p className="mt-4">This site demonstrates information architecture, pricing logic, and console interaction. Production settlement, contracts, and audit reports will be disclosed separately.</p>
          </>
        )}
      </section>
    </>
  );
}
