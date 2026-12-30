"use client";

import { EnergyCalculator } from "@/components/calculator/EnergyCalculator";
import { PageHero } from "@/components/layout/PageHero";
import { useApp } from "@/context/AppContext";

export default function CalculatorPage() {
  const { t } = useApp();
  return (
    <>
      <PageHero titleKey="calcPageTitle" body={t("calcHint")} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-navy">{t("howTitle")}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t("howSubtitle")}</p>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li>1. {t("how1Body")}</li>
            <li>2. {t("how2Body")}</li>
            <li>3. {t("how3Body")}</li>
          </ul>
          <p className="mt-5 text-xs leading-5 text-slate-500">{t("estimateDisclaimer")}</p>
        </div>
        <EnergyCalculator />
      </section>
    </>
  );
}
