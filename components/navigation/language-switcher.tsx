"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales, switchLocaleInPath } from "@/src/lib/i18n";
import type { Locale } from "@/src/types/messages";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  label: string;
};

export function LanguageSwitcher({ currentLocale, label }: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs uppercase tracking-[0.2em] text-[#374151]">{label}</span>
      <div className="flex gap-1">
        {locales.map((locale) => (
          <Link
            key={locale}
            href={switchLocaleInPath(pathname, locale)}
            className={`inline-flex rounded-sm border border-[#64748B] px-2 py-1 text-xs uppercase tracking-[0.18em] transition ${
              locale === currentLocale
                ? "border-[#334155] bg-[#E5E7EB] text-[#111827]"
                : "bg-[#334155]/50 text-[#1F2937] hover:bg-[#334155]/60"
            }`}
            aria-label={`Passa a ${locale.toUpperCase()}`}
          >
            {locale}
          </Link>
        ))}
      </div>
    </div>
  );
}
