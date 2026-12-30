"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LOCALES } from "@/lib/i18n";
import { useApp } from "@/context/AppContext";

function Flag({ region }: { region: string }) {
  if (region === "CN") {
    return (
      <svg width="18" height="12" viewBox="0 0 18 12" className="rounded-[2px]" aria-hidden>
        <rect width="18" height="12" fill="#E11D48" />
        <polygon points="3.2,2.2 3.7,3.6 5.2,3.6 4,4.5 4.5,5.9 3.2,5 1.9,5.9 2.4,4.5 1.2,3.6 2.7,3.6" fill="#FDE68A" />
      </svg>
    );
  }
  if (region === "US") {
    return (
      <svg width="18" height="12" viewBox="0 0 18 12" className="rounded-[2px]" aria-hidden>
        <rect width="18" height="12" fill="#F8FAFC" />
        <rect width="18" height="1.4" y="0" fill="#E11D48" />
        <rect width="18" height="1.4" y="2.8" fill="#E11D48" />
        <rect width="18" height="1.4" y="5.6" fill="#E11D48" />
        <rect width="18" height="1.4" y="8.4" fill="#E11D48" />
        <rect width="8" height="6.4" fill="#1D4ED8" />
      </svg>
    );
  }
  if (region === "JP") {
    return (
      <svg width="18" height="12" viewBox="0 0 18 12" className="rounded-[2px] ring-1 ring-line" aria-hidden>
        <rect width="18" height="12" fill="#FFFFFF" />
        <circle cx="9" cy="6" r="3.1" fill="#E11D48" />
      </svg>
    );
  }
  if (region === "KR") {
    return (
      <svg width="18" height="12" viewBox="0 0 18 12" className="rounded-[2px] ring-1 ring-line" aria-hidden>
        <rect width="18" height="12" fill="#FFFFFF" />
        <circle cx="9" cy="6" r="3" fill="#E11D48" />
        <path d="M6 6a3 3 0 0 0 6 0" fill="#1D4ED8" />
      </svg>
    );
  }
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" className="rounded-[2px]" aria-hidden>
      <rect width="18" height="12" fill="#E11D48" />
      <rect width="18" height="6" y="3" fill="#FBBF24" />
    </svg>
  );
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm text-navy hover:bg-slate-50"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language")}
      >
        <Flag region={current.region} />
        <span className="hidden sm:inline">{current.native}</span>
        <span className="sm:hidden">{current.code.toUpperCase()}</span>
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>
      {open && (
        <ul
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-white py-1 shadow-lift"
          role="listbox"
        >
          {LOCALES.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50"
                onClick={() => {
                  setLocale(item.code);
                  setOpen(false);
                }}
              >
                <Flag region={item.region} />
                <span className="flex-1">{item.native}</span>
                {item.code === locale && <Check className="h-4 w-4 text-accent" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
