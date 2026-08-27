import Image from "next/image";
import Link from "next/link";
import { Feather, Fingerprint, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";
import { isLocale, localizedPath } from "@/src/lib/i18n";
import { getDictionary } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

const benefitIcons = [Sparkles, Feather, Fingerprint, ShieldCheck];

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "home");
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);

  const home = dict.home as {
    hero: Record<string, string>;
    benefits: Array<{ title: string; description: string }>;
    presentation: Record<string, string>;
    process: { title: string; steps: string[] };
    results: Record<string, string>;
    reviews: Record<string, string>;
    finalCta: Record<string, string>;
  };

  return (
    <div className="py-14">
      <Container className="space-y-10">
        <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#64748B]">{home.hero.eyebrow}</p>
            <h1 className="mt-3 font-(--font-cormorant) text-5xl leading-[0.95] text-[#111827] sm:text-6xl">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#1F2937]">{home.hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localizedPath(locale, "contact")}
                className="inline-flex rounded-sm border border-[#64748B] bg-[#334155]/50 px-5 py-3 text-sm uppercase tracking-[0.14em]"
              >
                {home.hero.primary}
              </Link>
              <Link
                href={localizedPath(locale, "services")}
                className="rounded-sm border border-[#64748B]/45 px-5 py-3 text-sm uppercase tracking-[0.14em] text-[#1F2937]"
              >
                {home.hero.secondary}
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#64748B]/25">
            <Image
              src="/images/references/205D4F99-76F3-434D-858D-E4AC3C35039C.JPG"
              alt={home.hero.visualLabel}
              width={1000}
              height={1400}
              className="h-130 w-full object-cover object-center"
              priority
            />
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.benefits.map((item, index) => {
            const Icon = benefitIcons[index];
            return (
              <article key={item.title} className="rounded-xl border border-[#64748B]/20 bg-[#FFFFFF] p-5">
                <Icon className="h-5 w-5 text-[#64748B]" aria-hidden />
                <h2 className="mt-4 font-(--font-cormorant) text-2xl">{item.title}</h2>
                <p className="mt-2 text-sm text-[#1F2937]">{item.description}</p>
              </article>
            );
          })}
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-(--font-cormorant) text-4xl text-[#111827]">{home.presentation.title}</h2>
            <p className="mt-5 text-[#1F2937]">{home.presentation.description}</p>
          </article>
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <p className="text-xs tracking-[0.2em] text-[#64748B]">{home.process.title}</p>
            <ol className="mt-5 space-y-3 text-[#1F2937]">
              {home.process.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="text-[#64748B]">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-(--font-cormorant) text-3xl">{home.results.title}</h2>
            <p className="mt-3 text-[#1F2937]">{home.results.note}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-dashed border-[#64748B]/35 bg-[#F5F5F6] p-4 text-xs text-[#374151]">
                Placeholder risultato A
              </div>
              <div className="rounded-lg border border-dashed border-[#64748B]/35 bg-[#F5F5F6] p-4 text-xs text-[#374151]">
                Placeholder risultato B
              </div>
            </div>
            <Link href={localizedPath(locale, "results")} className="mt-5 inline-flex text-sm text-[#64748B]">
              {home.results.cta}
            </Link>
          </article>

          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-(--font-cormorant) text-3xl">{home.reviews.title}</h2>
            <p className="mt-3 text-[#1F2937]">{home.reviews.note}</p>
            <div className="mt-5 rounded-lg border border-dashed border-[#64748B]/35 bg-[#F5F5F6] p-4 text-sm text-[#374151]">
              {home.reviews.note}
            </div>
            <Link href={localizedPath(locale, "services")} className="mt-5 inline-flex text-sm text-[#64748B]">
              {home.reviews.cta}
            </Link>
          </article>
        </section>

        <section className="rounded-2xl border border-[#64748B]/30 bg-[#FFFFFF] p-8 text-center">
          <h2 className="font-(--font-cormorant) text-4xl">{home.finalCta.title}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-[#1F2937]">{home.finalCta.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={localizedPath(locale, "contact")}
              className="inline-flex rounded-sm border border-[#64748B] bg-[#334155]/50 px-5 py-3 text-sm uppercase tracking-[0.14em]"
            >
              {home.finalCta.primary}
            </Link>
            <Link
              href={localizedPath(locale, "contact")}
              className="rounded-sm border border-[#64748B]/45 px-5 py-3 text-sm uppercase tracking-[0.14em] text-[#1F2937]"
            >
              {home.finalCta.secondary}
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
