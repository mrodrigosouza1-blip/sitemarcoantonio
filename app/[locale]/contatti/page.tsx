import Link from "next/link";
import { ContactCalendar } from "@/components/sections/contact-calendar";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/src/config/site";
import { buildWhatsAppUrl } from "@/src/lib/contact";
import { getDictionary, isLocale } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ContactPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "contact");
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.contact as {
    title: string;
    intro: string;
    serviceArea: string;
    pricing: string;
    hours: string;
    calendarPending: string;
    openCalendar: string;
    calendarTitle: string;
  };

  const whatsappByLocale: Record<Locale, string> = {
    it: siteConfig.whatsappMessage,
    en: "Hello, I would like to receive information and book a consultation.",
    es: "Hola, me gustaría recibir información y reservar una consulta.",
    pt: "Olá, gostaria de receber informações e agendar uma consulta.",
  };

  return (
    <div className="py-14">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <section className="space-y-5">
          <h1 className="font-[var(--font-cormorant)] text-5xl">{page.title}</h1>
          <p className="text-[#1F2937]">{page.intro}</p>
          <p className="text-[#1F2937]">{page.serviceArea}</p>
          <p className="text-[#1F2937]">{page.pricing}</p>
          <p className="text-[#1F2937]">{page.hours}</p>
          <p className="text-[#1F2937]">{dict.common.budgetAfterAssessment}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(whatsappByLocale[locale])}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-[#64748B] bg-[#334155]/50 px-4 py-3 text-sm uppercase tracking-[0.12em]"
            >
              {dict.common.whatsapp}
            </a>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="rounded-sm border border-[#64748B]/45 px-4 py-3 text-sm uppercase tracking-[0.12em] text-[#1F2937]"
            >
              {dict.common.phone}
            </a>
            {siteConfig.calendarExternalUrl && (
              <Link
                href={siteConfig.calendarExternalUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-[#64748B]/45 px-4 py-3 text-sm uppercase tracking-[0.12em] text-[#1F2937]"
              >
                {page.openCalendar}
              </Link>
            )}
          </div>
        </section>

        <section>
          <ContactCalendar
            title={page.calendarTitle}
            pendingText={page.calendarPending}
            externalLabel={page.openCalendar}
          />
        </section>
      </Container>
    </div>
  );
}
