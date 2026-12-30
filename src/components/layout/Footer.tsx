"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { useApp } from "@/context/AppContext";

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo inverted />
          <p className="mt-4 text-sm leading-6 text-slate-400">{t("footerBlurb")}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t("footerProduct")}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/calculator">{t("navCalculator")}</Link></li>
            <li><Link className="hover:text-white" href="/pricing">{t("navPricing")}</Link></li>
            <li><Link className="hover:text-white" href="/rent">{t("navRent")}</Link></li>
            <li><Link className="hover:text-white" href="/docs">{t("navDocs")}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t("footerCompany")}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about">{t("about")}</Link></li>
            <li><Link className="hover:text-white" href="/security">{t("navSecurity")}</Link></li>
            <li><Link className="hover:text-white" href="/status">{t("status")}</Link></li>
            <li><Link className="hover:text-white" href="/faq">{t("navFaq")}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t("footerLegal")}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/legal/privacy">{t("privacy")}</Link></li>
            <li><Link className="hover:text-white" href="/legal/terms">{t("terms")}</Link></li>
            <li>
              <a className="hover:text-white" href="https://tronscan.org" target="_blank" rel="noreferrer">
                TRONSCAN
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{t("rights")}</p>
          <p>TRON Mainnet · Energy rental interface</p>
        </div>
      </div>
    </footer>
  );
}
