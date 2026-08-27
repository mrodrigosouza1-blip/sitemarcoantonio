export type Locale = "it" | "en" | "es" | "pt";

export type NavItemKey =
  | "home"
  | "about"
  | "services"
  | "results"
  | "reviews"
  | "contact";

export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "results"
  | "reviews"
  | "contact"
  | "privacy"
  | "cookiePolicy";

export type Messages = {
  localeLabel: string;
  meta: Record<
    string,
    {
      title: string;
      description: string;
    }
  >;
  nav: {
    items: Record<NavItemKey, string>;
    cta: string;
    language: string;
    menu: string;
    close: string;
  };
  common: {
    schedule: string;
    discoverMethod: string;
    whatsapp: string;
    phone: string;
    serviceArea: string;
    budgetAfterAssessment: string;
    pendingContentNote: string;
  };
  home: Record<string, unknown>;
  about: Record<string, unknown>;
  services: Record<string, unknown>;
  results: Record<string, unknown>;
  reviews: Record<string, unknown>;
  contact: Record<string, unknown>;
  privacy: {
    heading: string;
    sections: Array<{ title: string; content: string }>;
    legalNote: string;
  };
  cookiePolicy: {
    heading: string;
    sections: Array<{ title: string; content: string }>;
    legalNote: string;
  };
  cookies: {
    bannerTitle: string;
    bannerDescription: string;
    accept: string;
    reject: string;
    preferences: string;
    modalTitle: string;
    necessary: string;
    functional: string;
    optional: string;
    save: string;
    cancel: string;
    reopen: string;
  };
  footer: {
    follow: string;
    rights: string;
  };
};
