"use client";

import { useEffect } from "react";
import { THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme-script";

/** Same work as the inline script, for pages where it never ran. */
function applyStoredTheme() {
  const root = document.documentElement;
  root.classList.add("js");
  if (root.dataset.theme) return;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Storage unavailable: keep the dark default.
  }
  root.dataset.theme = stored === "light" ? "light" : "dark";
}

/**
 * Inline theme script for the document head. On a full page load it runs while
 * the HTML is parsed, before first paint. When React renders it in the browser
 * (client navigation, or the 404 rebuilt on the client) it is `text/plain` and
 * inert, per Next's "Preventing flash before hydration" guide; the effect then
 * applies the stored theme if the inline copy never ran.
 */
export function ThemeScript() {
  useEffect(applyStoredTheme, []);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeInitScript }}
    />
  );
}
