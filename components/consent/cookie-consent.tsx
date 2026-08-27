"use client";

import { useEffect, useState } from "react";
import type { Messages } from "@/src/types/messages";

const STORAGE_KEY = "marcantonio-cookie-preferences";
const CONSENT_VERSION = 1;
const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 180 days

export type CookiePreferences = {
  necessary: true;
  functional: boolean;
  optional: boolean;
  decided: boolean;
  decidedAt?: number;
  version?: number;
};

const defaultPreferences: CookiePreferences = {
  necessary: true,
  functional: false,
  optional: false,
  decided: false,
};

export const readCookiePreferences = (): CookiePreferences => {
  if (typeof window === "undefined") return defaultPreferences;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultPreferences;
  try {
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    const decidedAt = typeof parsed.decidedAt === "number" ? parsed.decidedAt : 0;
    const version = typeof parsed.version === "number" ? parsed.version : 0;
    const isExpired = Date.now() - decidedAt > CONSENT_TTL_MS;
    const isOutdated = version !== CONSENT_VERSION;

    if (!decidedAt || isExpired || isOutdated) {
      return defaultPreferences;
    }

    return {
      ...defaultPreferences,
      ...parsed,
      necessary: true,
      decided: true,
      decidedAt,
      version: CONSENT_VERSION,
    };
  } catch {
    return defaultPreferences;
  }
};

const persistPreferences = (preferences: CookiePreferences) => {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...preferences,
      decidedAt: Date.now(),
      version: CONSENT_VERSION,
    }),
  );
  window.dispatchEvent(new Event("cookie-preferences-updated"));
};

type CookieConsentProps = {
  messages: Messages["cookies"];
};

export function CookieConsent({ messages }: CookieConsentProps) {
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
  const [isHydrated, setIsHydrated] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  const openPreferences = () => setShowPreferences(true);

  useEffect(() => {
    setPreferences(readCookiePreferences());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    const open = () => setShowPreferences(true);
    window.addEventListener("open-cookie-preferences", open);
    return () => window.removeEventListener("open-cookie-preferences", open);
  }, []);

  const save = (next: CookiePreferences) => {
    setPreferences(next);
    persistPreferences(next);
    setShowPreferences(false);
  };

  const acceptOptional = () =>
    save({ necessary: true, functional: true, optional: true, decided: true });
  const rejectOptional = () =>
    save({ necessary: true, functional: false, optional: false, decided: true });

  return (
    <>
      {isHydrated && !preferences.decided && (
        <div className="fixed inset-x-4 bottom-4 z-90 pointer-events-auto rounded-xl border border-[#64748B]/40 bg-[#FFFFFF] p-4 shadow-2xl shadow-black/50 sm:inset-x-auto sm:right-4 sm:max-w-lg">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#111827]">
            {messages.bannerTitle}
          </h2>
          <p className="mt-2 text-sm text-[#1F2937]">{messages.bannerDescription}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptOptional}
              className="relative z-10 cursor-pointer rounded border border-[#64748B] bg-[#334155] px-3 py-2 text-xs uppercase tracking-[0.12em] text-white"
            >
              {messages.accept}
            </button>
            <button
              type="button"
              onClick={rejectOptional}
              className="relative z-10 cursor-pointer rounded border border-[#64748B]/45 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#111827]"
            >
              {messages.reject}
            </button>
            <button
              type="button"
              onPointerDown={openPreferences}
              onTouchEnd={openPreferences}
              onClick={openPreferences}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openPreferences();
                }
              }}
              className="relative z-10 cursor-pointer rounded border border-[#64748B]/45 bg-[#FFFFFF] px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#111827] active:scale-[0.99]"
            >
              {messages.preferences}
            </button>
          </div>
        </div>
      )}

      {showPreferences && (
        <div className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#64748B]/40 bg-[#FFFFFF] p-5">
            <h3 className="text-lg text-[#111827]">{messages.modalTitle}</h3>
            <div className="mt-4 space-y-3 text-sm text-[#1F2937]">
              <p>{messages.necessary}</p>
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <span>{messages.functional}</span>
                <span className="inline-flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      preferences.functional ? "text-[#334155]" : "text-[#64748B]"
                    }`}
                  >
                    {preferences.functional ? "ON" : "OFF"}
                  </span>
                  <input
                    type="checkbox"
                    checked={preferences.functional}
                    onChange={(event) =>
                      setPreferences((prev) => ({ ...prev, functional: event.target.checked }))
                    }
                    className="h-5 w-5 cursor-pointer rounded border-2 border-[#64748B]/70 bg-white accent-[#334155] focus:outline-none focus:ring-2 focus:ring-[#64748B]/40"
                  />
                </span>
              </label>
              <p className="text-xs text-[#374151]">{messages.optional}</p>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  save({
                    ...preferences,
                    decided: true,
                    optional: preferences.functional,
                  })
                }
                className="rounded border border-[#64748B] bg-[#334155] px-3 py-2 text-xs uppercase tracking-[0.12em] text-white"
              >
                {messages.save}
              </button>
              <button
                type="button"
                onClick={() => setShowPreferences(false)}
                className="rounded border border-[#64748B]/45 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#111827]"
              >
                {messages.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
