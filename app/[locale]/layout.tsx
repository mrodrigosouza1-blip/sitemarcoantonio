import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { siteConfig } from "@/src/config/site";
import { getDictionary, isLocale, locales } from "@/src/lib/i18n";
import { organizationJsonLd } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: maybeLocale } = await params;
  if (!isLocale(maybeLocale)) notFound();
  const locale = maybeLocale as Locale;
  const dictionary = getDictionary(locale);

  const whatsappByLocale: Record<Locale, string> = {
    it: siteConfig.whatsappMessage,
    en: "Hello, I would like to receive information and book a consultation.",
    es: "Hola, me gustaría recibir información y reservar una consulta.",
    pt: "Olá, gostaria de receber informações e agendar uma consulta.",
  };

  return (
    <>
      <HtmlLangSync />
      <SiteHeader locale={locale} messages={dictionary} />
      <main className="pt-20">{children}</main>
      <SiteFooter locale={locale} messages={dictionary} />
      <WhatsAppFloat message={whatsappByLocale[locale]} label={dictionary.common.whatsapp} />
      <CookieConsent messages={dictionary.cookies} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
}
