import Link from "next/link";
import { Container } from "@/components/layout/container";
import { publishedResults } from "@/src/data/results";
import { getDictionary, isLocale, localizedPath } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type ResultsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ResultsPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "results");
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.results as { title: string; intro: string; empty: string; consentNote: string; cta: string };

  return (
    <div className="py-14">
      <Container className="space-y-10">
        <section>
          <h1 className="font-[var(--font-cormorant)] text-5xl">{page.title}</h1>
          <p className="mt-5 max-w-3xl text-[#1F2937]">{page.intro}</p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {publishedResults.length === 0 &&
            Array.from({ length: 6 }).map((_, index) => (
              <article
                key={`placeholder-${index}`}
                className="rounded-2xl border border-dashed border-[#64748B]/35 bg-[#FFFFFF] p-6"
              >
                <div className="h-40 rounded-lg border border-[#64748B]/20 bg-[#F5F5F6]" />
                <p className="mt-4 text-sm text-[#374151]">{page.empty}</p>
              </article>
            ))}

          {publishedResults.map((item) => (
            <article key={item.id} className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
              <h2 className="font-[var(--font-cormorant)] text-2xl">{item.resultType}</h2>
              <p className="mt-2 text-sm text-[#1F2937]">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
          <p className="text-[#1F2937]">{page.consentNote}</p>
          <Link href={localizedPath(locale, "contact")} className="mt-5 inline-flex text-[#64748B]">
            {page.cta}
          </Link>
        </section>
      </Container>
    </div>
  );
}
