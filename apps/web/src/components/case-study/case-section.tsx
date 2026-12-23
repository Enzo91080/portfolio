import type { ReactNode } from "react";
import type { OutlineItem } from "@/components/ide/outline";
import { cn } from "@/lib/utils";

/** "01 — Contexte" → { number: "01", text: "Contexte" }. */
export function splitLabel(label: string): { number: string; text: string } {
  const [number = "", ...rest] = label.split(" — ");
  return rest.length ? { number, text: rest.join(" — ") } : { number: "", text: label };
}

/** Outline entry for a section whose content label reads "NN — Name". */
export function outlineItem(id: string, label: string, short?: string): OutlineItem {
  const { number, text } = splitLabel(label);
  return { id, number, label: short ?? text };
}

/** Editor padding shared by the case-study header, sections and footer nav. */
export const CASE_PADDING =
  "px-5 pt-14 pb-16 md:px-8 md:pt-[72px] md:pb-[88px] lg:pt-[88px] lg:pr-14 lg:pb-24 lg:pl-28";

type CaseSectionProps = {
  id: string;
  /** Numbered comment line, e.g. "01 — Contexte". */
  label: string;
  /** Section title; without one, the comment line itself is the heading. */
  title?: ReactNode;
  className?: string;
  children?: ReactNode;
};

/** One chapter of a case study: `// label`, title, content, bottom rule. */
export function CaseSection({ id, label, title, className, children }: CaseSectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-line border-b", CASE_PADDING, className)}
    >
      <div className="max-w-[1000px]">
        {title ? (
          <>
            <p className="text-comment font-mono text-[13px]">{`// ${label}`}</p>
            <h2
              id={headingId}
              className="mt-3.5 max-w-[28ch] font-mono text-[length:clamp(26px,3vw,42px)] leading-[1.1] font-bold tracking-[-0.045em] text-balance"
            >
              {title}
            </h2>
          </>
        ) : (
          <h2 id={headingId} className="text-comment font-mono text-[13px] font-normal">
            {`// ${label}`}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

/** Small mono-titled panel with a file-like header, as in the editor. */
export function Pane({
  header,
  className,
  children,
}: {
  header: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("border-line bg-surface overflow-hidden rounded-md border", className)}>
      <div className="border-line text-muted flex h-[34px] items-center gap-2 border-b px-3.5 font-mono text-[12px]">
        {header}
      </div>
      {children}
    </div>
  );
}

export const H3 = "font-mono text-[19px] leading-[1.3] font-bold tracking-[-0.025em]";
export const PROSE = "text-muted max-w-[64ch] text-pretty";
