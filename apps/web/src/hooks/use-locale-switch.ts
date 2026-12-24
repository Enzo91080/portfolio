"use client";

import type { Locale } from "@portfolio/contracts";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";

const SCROLL_KEY = "locale-switch-scroll";

/**
 * Switching language is a full document navigation: the root layout changes
 * (`<html lang>`, metadata, every string), and remounting it client-side would
 * re-create the theme <script>, which React rejects. Pages are static, so the
 * reload is cheap; the scroll position is carried over.
 */
export function useLocaleSwitch(locale: Locale) {
  const pathname = usePathname();
  const params = useParams();

  useEffect(() => {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved === null) return;
    sessionStorage.removeItem(SCROLL_KEY);
    window.scrollTo({ top: Number(saved), behavior: "instant" });
  }, []);

  return function switchTo(next: Locale) {
    if (next === locale) return;
    const href = { pathname, params } as Parameters<typeof getPathname>[0]["href"];
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    window.location.assign(getPathname({ locale: next, href }));
  };
}
