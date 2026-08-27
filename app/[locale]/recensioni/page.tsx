import Link from "next/link";
import { Container } from "@/components/layout/container";
import { publishedReviews } from "@/src/data/reviews";
import { getDictionary, isLocale, localizedPath } from "@/src/lib/i18n";
import { buildPageMetadata } from "@/src/lib/seo";
import type { Locale } from "@/src/types/messages";

type ReviewsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ReviewsPageProps) {
  const { locale } = await params;
  return buildPageMetadata((isLocale(locale) ? locale : "it") as Locale, "reviews");
}

export default async function ReviewsPage({ params }: ReviewsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const dict = getDictionary(locale);
  const page = dict.reviews as { title: string; intro: string; empty: string; cta: string };

  return (
    <div className="py-14">
      <Container className="space-y-10">
        <section>
          <h1 className="font-[var(--font-cormorant)] text-5xl">{page.title}</h1>
          <p className="mt-5 max-w-3xl text-[#1F2937]">{page.intro}</p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {publishedReviews.length === 0 ? (
            Array.from({ length: 4 }).map((_, index) => (
              <article
                key={`empty-review-${index}`}
                className="rounded-2xl border border-dashed border-[#64748B]/35 bg-[#FFFFFF] p-6"
              >
                <p className="text-[#374151]">{page.empty}</p>
              </article>
            ))
          ) : (
            publishedReviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-[#64748B]/20 bg-[#FFFFFF] p-6">
                <p className="text-[#111827]">{review.text}</p>
                <p className="mt-3 text-sm text-[#374151]">
                  {review.nameOrInitials} · {review.date}
                </p>
              </article>
            ))
          )}
        </section>

        <Link href={localizedPath(locale, "contact")} className="inline-flex text-[#64748B]">
          {page.cta}
        </Link>
      </Container>
    </div>
  );
}
