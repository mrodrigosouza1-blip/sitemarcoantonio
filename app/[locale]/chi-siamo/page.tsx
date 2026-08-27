import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { getDictionary, isLocale, localizedPath } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "about");
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const about = dict.about as {
    heroTitle: string;
    intro: string;
    story: string;
    philosophy: string;
    valuesTitle: string;
    values: string[];
    pendingPhoto: string;
    cta: string;
  };

  return (
    <div className="py-14">
      <Container className="space-y-10">
        <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#64748B]">{dict.nav.items.about}</p>
            <h1 className="mt-3 font-[var(--font-cormorant)] text-5xl leading-[0.95]">{about.heroTitle}</h1>
            <p className="mt-6 text-lg text-[#1F2937]">{about.intro}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#64748B]/25">
            <Image
              src="/images/references/00FC6B0C-CF39-4403-8B6C-7C58F345E17F.JPG"
              alt={about.pendingPhoto}
              width={1200}
              height={900}
              className="h-[440px] w-full object-cover"
            />
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-[var(--font-cormorant)] text-3xl">{dict.nav.items.about}</h2>
            <p className="mt-4 text-[#1F2937]">{about.story}</p>
            <p className="mt-4 text-[#1F2937]">{about.philosophy}</p>
          </article>
          <article className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
            <h2 className="font-[var(--font-cormorant)] text-3xl">{about.valuesTitle}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.values.map((value) => (
                <div key={value} className="rounded-lg border border-[#64748B]/25 bg-[#F5F5F6] p-4 text-center">
                  {value}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#374151]">{about.pendingPhoto}</p>
          </article>
        </section>

        <section className="rounded-2xl border border-[#64748B]/30 bg-[#FFFFFF] p-8 text-center">
          <h2 className="font-[var(--font-cormorant)] text-4xl">{about.cta}</h2>
          <Link
            href={localizedPath(locale, "contact")}
            className="mt-6 inline-flex rounded-sm border border-[#64748B] bg-[#334155]/50 px-5 py-3 text-sm uppercase tracking-[0.14em]"
          >
            {dict.common.schedule}
          </Link>
        </section>
      </Container>
    </div>
  );
}
