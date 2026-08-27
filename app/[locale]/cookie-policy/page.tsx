import { Container } from "@/components/layout/container";
import { getDictionary, isLocale } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type CookiePolicyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: CookiePolicyPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "cookiePolicy");
}

export default async function CookiePolicyPage({ params }: CookiePolicyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <Container className="space-y-8">
        <h1 className="font-[var(--font-cormorant)] text-5xl">{dict.cookiePolicy.heading}</h1>
        {dict.cookiePolicy.sections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-[var(--font-cormorant)] text-3xl">{section.title}</h2>
            <p className="mt-3 text-[#1F2937]">{section.content}</p>
          </section>
        ))}
        <p className="text-sm text-[#374151]">{dict.cookiePolicy.legalNote}</p>
      </Container>
    </div>
  );
}
