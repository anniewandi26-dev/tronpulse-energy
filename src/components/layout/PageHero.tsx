"use client";

import { useApp } from "@/context/AppContext";

export function PageHero({ titleKey, body }: { titleKey: string; body?: string }) {
  const { t } = useApp();
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">TronPulse Energy</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{t(titleKey)}</h1>
        {body ? <p className="mt-3 max-w-3xl text-slate-600">{body}</p> : null}
      </div>
    </section>
  );
}
