import { Container } from "@/components/layout/container";
import { getDictionary, isLocale } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type ServicesPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ServicesPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "services");
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const services = dict.services as {
    title: string;
    intro: string;
    list: string[];
    homeServiceTitle: string;
    homeServicePoints: string[];
    faqTitle: string;
    faq: Array<{ q: string; a: string }>;
  };

  return (
    <div className="py-14">
      <Container className="space-y-10">
        <section>
          <h1 className="font-[var(--font-cormorant)] text-5xl">{services.title}</h1>
          <p className="mt-5 max-w-3xl text-[#1F2937]">{services.intro}</p>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-[var(--font-cormorant)] text-3xl">{dict.nav.items.services}</h2>
            <ul className="mt-5 space-y-3 text-[#1F2937]">
              {services.list.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#64748B]">◆</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-[var(--font-cormorant)] text-3xl">{services.homeServiceTitle}</h2>
            <ul className="mt-5 space-y-3 text-[#1F2937]">
              {services.homeServicePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-2xl border border-[#64748B]/25 bg-[#FFFFFF] p-6">
          <h2 className="font-[var(--font-cormorant)] text-3xl">{services.faqTitle}</h2>
          <div className="mt-6 grid gap-4">
            {services.faq.map((item) => (
              <details key={item.q} className="rounded-lg border border-[#64748B]/20 bg-[#F5F5F6] p-4">
                <summary className="cursor-pointer text-[#111827]">{item.q}</summary>
                <p className="mt-2 text-[#1F2937]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
