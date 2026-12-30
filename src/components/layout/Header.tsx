"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useApp, shortenAddress } from "@/context/AppContext";

const NAV = [
  { href: "/", key: "navHome" },
  { href: "/calculator", key: "navCalculator" },
  { href: "/pricing", key: "navPricing" },
  { href: "/docs", key: "navDocs" },
  { href: "/faq", key: "navFaq" },
];

export function Header() {
  const pathname = usePathname();
  const { t, address, setWalletOpen, disconnect } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active ? "bg-slate-100 text-navy" : "text-slate-600 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {address ? (
            <div className="flex items-center gap-2">
              <Link
                href="/rent"
                className="rounded-xl border border-line px-2.5 py-2 font-mono text-xs text-navy hover:bg-slate-50 sm:px-3"
              >
                {shortenAddress(address)}
              </Link>
              <button
                type="button"
                onClick={disconnect}
                className="hidden rounded-xl px-3 py-2 text-sm text-slate-500 hover:text-navy sm:inline-flex"
              >
                {t("disconnect")}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setWalletOpen(true)}
              className="hidden h-10 items-center rounded-xl border border-line px-3 text-sm font-medium text-navy hover:bg-slate-50 sm:inline-flex"
            >
              {t("connectWallet")}
            </button>
          )}
          <Link
            href="/rent"
            className="inline-flex h-10 items-center rounded-xl bg-accent px-3.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {t("rentNow")}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("menu")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-slate-50"
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link href="/security" className="rounded-lg px-3 py-2 text-sm text-navy" onClick={() => setOpen(false)}>
              {t("navSecurity")}
            </Link>
            {!address ? (
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-accent"
                onClick={() => {
                  setOpen(false);
                  setWalletOpen(true);
                }}
              >
                {t("connectWallet")}
              </button>
            ) : (
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600"
                onClick={() => {
                  disconnect();
                  setOpen(false);
                }}
              >
                {t("disconnect")}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
