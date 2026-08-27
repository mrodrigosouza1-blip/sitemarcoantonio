"use client";

import { useEffect, useState } from "react";
import { readCookiePreferences } from "@/components/consent/cookie-consent";
import { siteConfig } from "@/src/config/site";

type ContactCalendarProps = {
  title: string;
  pendingText: string;
  externalLabel: string;
};

export function ContactCalendar({ title, pendingText, externalLabel }: ContactCalendarProps) {
  const [functionalConsent, setFunctionalConsent] = useState(false);

  useEffect(() => {
    const sync = () => setFunctionalConsent(readCookiePreferences().functional);
    sync();
    window.addEventListener("cookie-preferences-updated", sync);
    return () => window.removeEventListener("cookie-preferences-updated", sync);
  }, []);

  const hasEmbed = Boolean(siteConfig.calendarEmbedUrl);
  const hasExternal = Boolean(siteConfig.calendarExternalUrl);
  const canLoad = hasEmbed && functionalConsent;

  if (!hasEmbed) {
    return (
      <div className="rounded-2xl border border-[#64748B]/30 bg-[#FFFFFF] p-6 text-[#1F2937]">
        <p>{pendingText}</p>
      </div>
    );
  }

  if (!canLoad) {
    return (
      <div className="rounded-2xl border border-[#64748B]/30 bg-[#FFFFFF] p-6 text-[#1F2937]">
        <p>{pendingText}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-[#64748B]/25">
        <div className="aspect-[16/10] w-full">
          <iframe
            src={siteConfig.calendarEmbedUrl}
            title={title}
            loading="lazy"
            className="h-full w-full bg-[#F5F5F6]"
          />
        </div>
      </div>
      {hasExternal && (
        <a
          href={siteConfig.calendarExternalUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded border border-[#64748B]/60 bg-[#334155] px-4 py-2 text-sm text-white transition hover:bg-[#1E293B]"
        >
          {externalLabel}
        </a>
      )}
    </div>
  );
}
