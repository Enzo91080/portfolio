import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TokenKind = "kw" | "str" | "fn" | "num" | "comment";

const tokenClass: Record<TokenKind, string> = {
  kw: "text-kw",
  str: "text-str",
  fn: "text-fn",
  num: "text-num",
  comment: "text-comment",
};

/** One highlighted token; the caller decides the colouring, there is no parser. */
export function Token({ kind, children }: { kind: TokenKind; children: ReactNode }) {
  return <span className={tokenClass[kind]}>{children}</span>;
}

type CodeBlockProps = {
  /** Plain-language reading of the code, given to assistive technology instead of the code. */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * Read-only code panel. The code is decorative for screen readers, which get
 * `label` instead. Long lines wrap rather than scroll, so the block never
 * needs a keyboard-focusable scroll area.
 */
export function CodeBlock({ label, className, children }: CodeBlockProps) {
  return (
    <div className={className}>
      <p className="sr-only">{label}</p>
      <pre
        aria-hidden="true"
        className={cn(
          "border-line bg-surface m-0 rounded-md border px-[22px] py-5 font-mono text-[13.5px] leading-[1.8] break-words whitespace-pre-wrap",
        )}
      >
        {children}
      </pre>
    </div>
  );
}
