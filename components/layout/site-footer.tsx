"use client";

import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { siteConfig } from "@/src/config/site";
import { buildWhatsAppUrl } from "@/src/lib/contact";
import { localizedPath } from "@/src/lib/i18n";
import type { Locale, Messages } from "@/src/types/messages";

type SiteFooterProps = {
  locale: Locale;
  messages: Messages;
};

export function SiteFooter({ locale, messages }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const socials = [
    { label: "Instagram", href: siteConfig.instagramUrl },
    { label: "Facebook", href: siteConfig.facebookUrl },
    { label: "TikTok", href: siteConfig.tiktokUrl },
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-[#64748B]/20 bg-[#F5F5F6] pb-20 pt-14 lg:pb-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <BrandMark />
          <p className="text-xs tracking-[0.14em] text-[#374151]">{siteConfig.tagline}</p>
        </div>

        <div>
          <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#374151]">Menu</h2>
          <div className="space-y-2 text-sm text-[#1F2937]">
            <Link className="block hover:text-[#111827]" href={localizedPath(locale, "home")}>
              {messages.nav.items.home}
            </Link>
            <Link className="block hover:text-[#111827]" href={localizedPath(locale, "about")}>
              {messages.nav.items.about}
            </Link>
            <Link className="block hover:text-[#111827]" href={localizedPath(locale, "services")}>
              {messages.nav.items.services}
            </Link>
            <Link className="block hover:text-[#111827]" href={localizedPath(locale, "contact")}>
              {messages.nav.items.contact}
            </Link>
          </div>
        </div>

        <div className="space-y-3 text-sm text-[#1F2937]">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#374151]">{messages.footer.follow}</h2>
          {socials.length > 0 ? (
            socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-[#111827]"
              >
                {social.label}
              </a>
            ))
          ) : (
            <p className="text-[#374151]">{messages.common.pendingContentNote}</p>
          )}
        </div>

        <div className="space-y-3 text-sm text-[#1F2937]">
          <a className="block hover:text-[#111827]" href={buildWhatsAppUrl(siteConfig.whatsappMessage)} target="_blank" rel="noreferrer">
            {messages.common.whatsapp}: {siteConfig.phoneDisplay}
          </a>
          <a className="block hover:text-[#111827]" href={`tel:${siteConfig.phoneHref}`}>
            {messages.common.phone}: {siteConfig.phoneDisplay}
          </a>
          <a className="block hover:text-[#111827]" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <Link className="block hover:text-[#111827]" href={localizedPath(locale, "privacy")}>
            Privacy
          </Link>
          <Link className="block hover:text-[#111827]" href={localizedPath(locale, "cookiePolicy")}>
            Cookie policy
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-cookie-preferences"))}
            className="text-left text-sm text-[#1F2937] underline-offset-2 hover:text-[#111827] hover:underline"
          >
            {messages.cookies.reopen}
          </button>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-[#374151]">
        © {year} {siteConfig.brandName}. {messages.footer.rights}
      </p>
    </footer>
  );
}
