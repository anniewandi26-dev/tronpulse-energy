"use client";

import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";
import { FAQ_ITEMS } from "@/lib/content";

export default function FaqPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero titleKey="faqPageTitle" body={t("howSubtitle")} />
      <section className="mx-auto max-w-4xl space-y-4 px-4 py-10 sm:px-6">
        {FAQ_ITEMS[locale].map((item) => (
          <details key={item.q} className="card group p-5">
            <summary className="cursor-pointer list-none font-semibold text-navy">{item.q}</summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
