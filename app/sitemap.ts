import type { MetadataRoute } from "next";
import { allLocalizedPages } from "@/src/lib/seo";
import { localizedPath } from "@/src/lib/i18n";

const baseUrl = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return allLocalizedPages.map(({ locale, key }) => ({
    url: `${baseUrl}${localizedPath(locale, key)}`,
    changeFrequency: "weekly",
    priority: key === "home" ? 1 : 0.7,
  }));
}
