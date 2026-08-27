"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { localizedPath } from "@/src/lib/i18n";
import type { Locale, Messages, NavItemKey } from "@/src/types/messages";

type SiteHeaderProps = {
  locale: Locale;
  messages: Messages;
};

const orderedNavKeys: NavItemKey[] = [
  "home",
  "about",
  "services",
  "results",
  "reviews",
  "contact",
];

export function SiteHeader({ locale, messages }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navItems = useMemo(
    () =>
      orderedNavKeys.map((key) => ({
        key,
        label: messages.nav.items[key],
        href:
          key === "home"
            ? localizedPath(locale, "home")
            : localizedPath(
                locale,
                key === "about"
                  ? "about"
                  : key === "services"
                    ? "services"
                    : key === "results"
                      ? "results"
                      : key === "reviews"
                        ? "reviews"
                        : "contact",
              ),
      })),
    [locale, messages.nav.items],
  );

  const ctaHref = localizedPath(locale, "contact");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#64748B]/20 bg-[#F5F5F6]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={localizedPath(locale, "home")} aria-label="Home">
          <BrandMark compact />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== localizedPath(locale, "home") && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm tracking-[0.12em] transition ${
                  active ? "text-[#111827]" : "text-[#1F2937] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher currentLocale={locale} label={messages.nav.language} />
          <Link
            href={ctaHref}
            className="inline-flex rounded-sm border border-[#64748B] bg-[#334155]/50 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em]"
          >
            {messages.nav.cta}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-md border border-[#64748B]/40 p-2 text-[#111827] lg:hidden"
          aria-label={open ? messages.nav.close : messages.nav.menu}
          aria-expanded={open}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="fixed inset-0 top-20 bg-[#F5F5F6]/95">
            <nav className="mx-auto flex h-full max-w-6xl flex-col gap-6 overflow-auto px-6 py-8">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`border-b border-[#D1D5DB] pb-3 text-lg tracking-[0.12em] ${
                      active ? "text-[#111827]" : "text-[#1F2937]"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <LanguageSwitcher currentLocale={locale} label={messages.nav.language} />
              <Link
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-fit rounded-sm border border-[#64748B] bg-[#334155]/50 px-4 py-3 text-sm uppercase tracking-[0.14em]"
              >
                {messages.nav.cta}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
