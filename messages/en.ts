import type { Messages } from "@/src/types/messages";

const en: Messages = {
  localeLabel: "English",
  meta: {
    home: {
      title: "Marcantonio | Personalized at-home hair systems",
      description:
        "Tailored men’s hair system solutions with private consultation and at-home application.",
    },
    about: {
      title: "About | Marcantonio",
      description:
        "Passion, technique, and professional care focused on natural and discreet results.",
    },
    services: {
      title: "Services | Marcantonio",
      description:
        "Private consultation, custom design, at-home application, and ongoing support.",
    },
    results: {
      title: "Results | Marcantonio",
      description: "Results section ready for authorized real client publications.",
    },
    reviews: {
      title: "Reviews | Marcantonio",
      description: "Verified reviews area, published only with explicit consent.",
    },
    contact: {
      title: "Contact | Marcantonio",
      description: "Book a private consultation via WhatsApp, phone, or online calendar.",
    },
    privacy: { title: "Privacy | Marcantonio", description: "Draft privacy model page." },
    cookiePolicy: {
      title: "Cookie Policy | Marcantonio",
      description: "Draft cookie policy model page.",
    },
  },
  nav: {
    items: {
      home: "Home",
      about: "About",
      services: "Services",
      results: "Results",
      reviews: "Reviews",
      contact: "Contact",
    },
    cta: "Book a consultation",
    language: "Language",
    menu: "Open menu",
    close: "Close menu",
  },
  common: {
    schedule: "Book a consultation",
    discoverMethod: "Discover the method",
    whatsapp: "WhatsApp",
    phone: "Phone",
    serviceArea: "Service area on request",
    budgetAfterAssessment: "Pricing is provided after assessment.",
    pendingContentNote: "Editorial content pending update.",
  },
  home: {
    hero: {
      eyebrow: "THE ART OF FINDING YOURSELF AGAIN",
      title: "NATURAL. DISCREET. YOURS.",
      description:
        "Personalized men’s hair systems, applied directly at your home with maximum privacy.",
      primary: "BOOK YOUR CONSULTATION",
      secondary: "DISCOVER THE METHOD",
      visualLabel: "Hero visual area awaiting approved official photography.",
    },
    benefits: [
      { title: "Naturalness", description: "A realistic look aligned with your personal image." },
      { title: "Lightness", description: "Daily comfort and balanced wear." },
      { title: "Customization", description: "Every detail is designed around your profile." },
      { title: "Privacy", description: "Private appointment and at-home service." },
    ],
    presentation: {
      title: "PASSION, TECHNIQUE, EXPERIENCE.",
      description:
        "Marcantonio delivers bespoke solutions that respect your image, style, and needs. The service is performed at your residence to ensure comfort, privacy, and one-to-one support.",
    },
    process: {
      title: "HOW IT WORKS",
      steps: [
        "Private consultation",
        "Analysis and selection",
        "Customization",
        "At-home application",
        "Support and maintenance",
      ],
    },
    results: {
      title: "REAL RESULTS",
      note: "Real results will be published exclusively with client consent.",
      cta: "Go to results page",
    },
    reviews: {
      title: "REVIEWS",
      note: "Verified reviews will be available soon.",
      cta: "Learn about the method",
    },
    finalCta: {
      title: "YOUR IMAGE, ON YOUR TERMS.",
      description:
        "Private consultation, tailored planning, and budget presented after assessment.",
      primary: "Book a consultation",
      secondary: "Message us on WhatsApp",
    },
  },
  about: {
    heroTitle: "PASSION. EXPERIENCE. REAL RESULTS.",
    intro: "Every transformation starts with listening, precision, and professional discretion.",
    story:
      "Marcantonio was built on a clear vision: offer an elegant, discreet, and fully personalized men’s hair system service.",
    philosophy:
      "The approach combines aesthetics, technique, and comfort. The goal is not to standardize, but to enhance your identity naturally.",
    valuesTitle: "Values",
    values: ["Experience", "Technique", "Innovation", "Customization"],
    pendingPhoto: "Reserved area for a future approved professional portrait.",
    cta: "Book your private consultation",
  },
  services: {
    title: "PERSONALIZED SERVICES",
    intro:
      "Every solution is built around your needs, with no fixed formula and no fixed published pricing.",
    list: [
      "Private initial consultation",
      "Needs analysis",
      "Hair system selection",
      "Customization of cut, density, color, and finish",
      "At-home application",
      "Usage guidance",
      "Maintenance planning",
      "Individual follow-up",
    ],
    homeServiceTitle: "At home",
    homeServicePoints: [
      "Appointment only",
      "Maximum privacy",
      "Comfort in your own environment",
      "Service area: sob consulta",
      "Address confirmed after booking",
    ],
    faqTitle: "FAQ",
    faq: [
      {
        q: "How long does the consultation take?",
        a: "Timing depends on your case and is confirmed at booking.",
      },
      {
        q: "Do I need to prepare anything?",
        a: "Just a comfortable private space. We provide practical guidance before the meeting.",
      },
      { q: "Is maintenance included?", a: "Maintenance is planned according to your custom path." },
      {
        q: "Will the result look natural?",
        a: "The goal is a balanced result aligned with your features and style.",
      },
      {
        q: "Can I know the price in advance?",
        a: "Each case is custom. Pricing is shared after assessment.",
      },
    ],
  },
  results: {
    title: "RESULTS",
    intro:
      "This page is prepared for real before/after cases published only with explicit authorization.",
    empty: "There are currently no publishable cases with active consent.",
    consentNote: "Only cases with explicit publication consent are displayed.",
    cta: "Request a personalized assessment",
  },
  reviews: {
    title: "VERIFIED REVIEWS",
    intro:
      "This area is prepared for real, verifiable reviews with explicit publication consent.",
    empty: "Verified reviews will be added soon.",
    cta: "Book a private consultation",
  },
  contact: {
    title: "CONTACT & BOOKING",
    intro: "Book a private at-home consultation. Service area is available on request.",
    serviceArea: "Service area: sob consulta.",
    pricing: "No fixed prices published: quote after assessment.",
    hours: "Schedule availability confirmed during booking.",
    calendarPending:
      "Online calendar will be available soon. In the meantime, use WhatsApp or phone.",
    openCalendar: "Open calendar in a new tab",
    calendarTitle: "Marcantonio booking calendar",
  },
  privacy: {
    heading: "Privacy Notice (draft)",
    sections: [
      {
        title: "Purpose",
        content:
          "Information shared through contact channels is used only to respond and organize consultation requests.",
      },
      {
        title: "Legal review",
        content:
          "This is an informational draft and should be reviewed by legal counsel before final publication.",
      },
      {
        title: "Your rights",
        content: "You can request updates or deletion of data via the provided contact channels.",
      },
    ],
    legalNote: "Note: this page is not legal advice.",
  },
  cookiePolicy: {
    heading: "Cookie Policy (draft)",
    sections: [
      {
        title: "Necessary cookies",
        content: "Necessary cookies are used for essential operation and consent preferences.",
      },
      {
        title: "Optional cookies",
        content:
          "No analytics or marketing cookies are enabled in this first version of the website.",
      },
      {
        title: "External content",
        content:
          "Future Google Calendar embedding may load external resources after functional consent.",
      },
    ],
    legalNote: "Note: preliminary informational model pending legal review.",
  },
  cookies: {
    bannerTitle: "Cookie preferences",
    bannerDescription:
      "We use necessary cookies and, with consent, functional cookies for external content like calendar embeds.",
    accept: "Accept optional",
    reject: "Reject optional",
    preferences: "Preferences",
    modalTitle: "Manage cookie preferences",
    necessary: "Necessary cookies (always on)",
    functional: "Functional cookies (e.g. external calendar)",
    optional: "Optional cookies",
    save: "Save preferences",
    cancel: "Cancel",
    reopen: "Change cookie preferences",
  },
  footer: {
    follow: "Follow us",
    rights: "All rights reserved.",
  },
};

export default en;
