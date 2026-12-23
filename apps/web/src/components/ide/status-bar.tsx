"use client";

import { locales, type Locale } from "@portfolio/contracts";
import type { SiteContent } from "@portfolio/content";
import { useLocaleSwitch } from "@/hooks/use-locale-switch";
import { filePath } from "@/lib/ide-files";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useActiveFile } from "./active-file";

type StatusBarProps = {
  locale: Locale;
  ide: SiteContent["ide"];
  a11y: SiteContent["a11y"];
  themeNames: SiteContent["nav"]["themeNames"];
};

const button =
  "h-9 min-w-11 cursor-pointer rounded px-2 text-muted transition-colors hover:bg-hover hover:text-ink md:h-[22px] md:min-w-0";

/** Bottom bar: availability, current file, language and theme. Always visible. */
export function StatusBar({ locale, ide, a11y, themeNames }: StatusBarProps) {
  const { current } = useActiveFile();
  const { theme, setTheme } = useTheme();
  const switchTo = useLocaleSwitch(locale);

  return (
    <section
      aria-label={ide.statusBarLabel}
      className="border-line bg-side text-muted fixed inset-x-0 bottom-0 z-50 flex h-11 items-center gap-1 border-t px-2 font-mono text-[11.5px] md:h-7"
    >
      <span aria-hidden="true" className="hidden px-2 md:inline">
        ⎇ {ide.status.branch}
      </span>
      <span className="text-str flex items-center gap-1.5 px-2">
        <span aria-hidden="true">●</span>
        {ide.status.availability}
      </span>
      <span className="hidden px-2 md:inline">{filePath(current)}</span>
      <span className="flex-1" />

      <div role="group" aria-label={a11y.language} className="flex items-center">
        {locales.map((code) => {
          const isCurrent = code === locale;
          return (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={isCurrent}
              onClick={() => switchTo(code)}
              className={cn(button, isCurrent && "bg-hover text-ink")}
            >
              {code.toUpperCase()}
              <span className="sr-only"> — {a11y.switchToLocale[code]}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={`${themeNames[theme]} — ${theme === "dark" ? a11y.themeToLight : a11y.themeToDark}`}
        className={button}
      >
        <span aria-hidden="true">◐ </span>
        {themeNames[theme]}
      </button>

      <span aria-hidden="true" className="hidden px-2 md:inline">
        {ide.status.encoding}
      </span>
    </section>
  );
}
