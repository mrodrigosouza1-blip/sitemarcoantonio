import type { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { defaultLocale, locales, localizedPath, routeSegments } from "@/src/lib/i18n";
import type { Locale, RouteKey } from "@/src/types/messages";
import { getDictionary } from "@/src/lib/i18n";

const baseUrl = "https://example.com";

export const buildPageMetadata = (locale: Locale, page: RouteKey): Metadata => {
  const dict = getDictionary(locale);
  const key = page === "cookiePolicy" ? "cookiePolicy" : page;
  const pageMeta = dict.meta[key];
  const canonicalPath = localizedPath(locale, page);

  const languages = Object.fromEntries(
    locales.map((current) => [current, `${baseUrl}${localizedPath(current, page)}`]),
  );

  return {
    metadataBase: new URL(baseUrl),
    title: pageMeta.title,
    description: pageMeta.description,
    alternates: {
      canonical: `${baseUrl}${canonicalPath}`,
      languages,
    },
    openGraph: {
      title: pageMeta.title,
      description: pageMeta.description,
      url: `${baseUrl}${canonicalPath}`,
      siteName: `${siteConfig.brandName} ${siteConfig.tagline}`,
      locale,
      type: "website",
      images: [`${baseUrl}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
      images: [`${baseUrl}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
};

export const allLocalizedPages = locales.flatMap((locale) =>
  Object.entries(routeSegments).map(([key]) => ({
    locale,
    key: key as RouteKey,
  })),
);

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brandName,
  slogan: siteConfig.tagline,
  areaServed: "sob consulta",
  description:
    "Servizio professionale di sistemi capillari maschili personalizzati, con consulenza riservata e applicazione a domicilio.",
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  url: `${baseUrl}/${defaultLocale}`,
  serviceType: "Sistemi capillari personalizzati a domicilio",
  sameAs: [siteConfig.instagramUrl, siteConfig.facebookUrl, siteConfig.tiktokUrl].filter(
    Boolean,
  ),
};
