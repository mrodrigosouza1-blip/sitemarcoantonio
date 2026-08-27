"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isLocale } from "@/src/lib/i18n";

export function HtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    const first = pathname.split("/").filter(Boolean)[0];
    if (first && isLocale(first)) {
      document.documentElement.lang = first;
    }
  }, [pathname]);

  return null;
}
