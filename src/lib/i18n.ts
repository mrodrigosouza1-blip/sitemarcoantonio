import type { Locale, Messages, RouteKey } from "@/src/types/messages";
import en from "@/messages/en";
import es from "@/messages/es";
import it from "@/messages/it";
import pt from "@/messages/pt";

export const locales: Locale[] = ["it", "en", "es", "pt"];
export const defaultLocale: Locale = "it";

export const routeSegments: Record<RouteKey, string> = {
  home: "",
  about: "chi-siamo",
  services: "servizi",
  results: "risultati",
  reviews: "recensioni",
  contact: "contatti",
  privacy: "privacy",
  cookiePolicy: "cookie-policy",
};

const dictionaries: Record<Locale, Messages> = { it, en, es, pt };

export const getDictionary = (locale: Locale): Messages =>
  dictionaries[locale] ?? dictionaries[defaultLocale];

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);

export const localizedPath = (locale: Locale, key: RouteKey): string => {
  const slug = routeSegments[key];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
};

export const switchLocaleInPath = (pathname: string, locale: Locale): string => {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) {
    return `/${locale}`;
  }
  if (isLocale(parts[0])) {
    parts[0] = locale;
    return `/${parts.join("/")}`;
  }
  return `/${locale}/${parts.join("/")}`;
};

export const pageBySlug = (slug?: string): RouteKey => {
  const found = Object.entries(routeSegments).find(([, value]) => value === slug);
  return (found?.[0] as RouteKey) ?? "home";
};
