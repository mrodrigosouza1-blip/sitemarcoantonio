import type { Locale } from "@/src/types/messages";

export type ReviewItem = {
  id: string;
  nameOrInitials: string;
  text: string;
  date: string;
  language: Locale;
  source: string;
  verified: boolean;
  consentToPublish: boolean;
};

export const reviewsData: ReviewItem[] = [
  // TODO: sostituire con recensioni reali verificabili e autorizzate
  // {
  //   id: "review-001",
  //   nameOrInitials: "M.R.",
  //   text: "Testo autorizzato dal cliente.",
  //   date: "2026-08-10",
  //   language: "it",
  //   source: "Messaggio verificato",
  //   verified: true,
  //   consentToPublish: true,
  // },
];

export const publishedReviews = reviewsData.filter(
  (item) => item.verified && item.consentToPublish,
);
