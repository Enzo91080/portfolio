"use client";

import { locales, type Locale } from "@portfolio/contracts";
import { useLocaleSwitch } from "@/hooks/use-locale-switch";
import { cn } from "@/lib/utils";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
  switchLabels: Record<Locale, string>;
};

/** FR / EN segmented pill (previous design; replaced by the IDE status bar). */
export function LocaleSwitcher({ locale, label, switchLabels }: LocaleSwitcherProps) {
  const switchTo = useLocaleSwitch(locale);

  return (
    <div
      role="group"
      aria-label={label}
      className="border-line-strong flex rounded-full border p-0.5 font-mono text-[11px]"
    >
      {locales.map((code) => {
        const isCurrent = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isCurrent}
            onClick={() => switchTo(code)}
            className={cn(
              "min-h-7 cursor-pointer rounded-full px-2.5 py-1.5 transition-colors",
              isCurrent ? "bg-ink text-bg" : "text-muted bg-transparent",
            )}
          >
            {code.toUpperCase()}
            <span className="sr-only"> — {switchLabels[code]}</span>
          </button>
        );
      })}
    </div>
  );
}
