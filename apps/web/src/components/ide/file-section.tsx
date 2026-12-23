import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Enough numbers to run past the tallest section; the column clips the rest. */
const GUTTER_LINES = 140;

type GutterProps = { firstLine: number };

/** Decorative line numbers down the left edge of a section, hidden below 768px. */
export function Gutter({ firstLine }: GutterProps) {
  return (
    <div
      aria-hidden="true"
      className="text-comment pointer-events-none absolute inset-y-0 left-0 hidden w-12 overflow-hidden pt-20 text-right font-mono text-[12px] leading-6 opacity-55 select-none md:block lg:w-16 lg:pt-24"
    >
      {Array.from({ length: GUTTER_LINES }, (_, index) => (
        <span key={index} className="block pr-[18px]">
          {firstLine + index}
        </span>
      ))}
    </div>
  );
}

type FileSectionProps = {
  id: string;
  /** First line number printed in the gutter, so numbering runs on across the page. */
  firstLine: number;
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
};

/** One home section rendered as an open file: gutter, editor padding, bottom rule. */
export function FileSection({
  id,
  firstLine,
  labelledBy,
  label,
  className,
  children,
}: FileSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn(
        "border-line relative border-b px-5 pt-16 pb-[72px] md:pt-20 md:pr-8 md:pb-24 md:pl-20 lg:pt-24 lg:pr-14 lg:pb-28 lg:pl-28",
        className,
      )}
    >
      <Gutter firstLine={firstLine} />
      {children}
    </section>
  );
}

type SectionHeadingProps = {
  id: string;
  comment: string;
  title: string;
};

/** `// label` comment line, then the section title. */
export function SectionHeading({ id, comment, title }: SectionHeadingProps) {
  return (
    <>
      <p className="text-comment font-mono text-[13px]">{`// ${comment}`}</p>
      <h2
        id={id}
        className="mt-3.5 font-mono text-[length:clamp(28px,3.2vw,44px)] leading-[1.08] font-bold tracking-[-0.045em] text-balance"
      >
        {title}
      </h2>
    </>
  );
}
