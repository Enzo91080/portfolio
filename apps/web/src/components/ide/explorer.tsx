"use client";

import type { ReactNode } from "react";
import { explorerTree } from "@/lib/ide-files";
import { cn } from "@/lib/utils";
import { useActiveFile } from "./active-file";
import { FileBadge } from "./file-badge";
import { FileLink } from "./file-link";

type ExplorerProps = {
  navLabel: string;
  title: string;
  cvHref: string;
  /** Case studies add their outline under the tree. */
  children?: ReactNode;
};

/**
 * The repository tree is the site navigation. Full width from 1024px, a column
 * of file badges on tablets (names stay available to assistive technology),
 * replaced by the "Files" sheet on phones.
 */
export function Explorer({ navLabel, title, cvHref, children }: ExplorerProps) {
  const { current, onHome } = useActiveFile();

  return (
    <nav
      aria-label={navLabel}
      className="border-line bg-side sticky top-9 hidden h-[calc(100dvh-64px)] w-[52px] shrink-0 overflow-y-auto border-r font-mono text-[13px] md:block lg:w-[248px]"
    >
      <h2 className="text-comment hidden px-4 pt-3.5 pb-2.5 text-[11px] font-medium tracking-[0.08em] uppercase lg:block">
        {title}
      </h2>
      <ul className="pt-2 pb-4 lg:pt-0">
        {explorerTree.map((file) => {
          const isCurrent = file.name === current.name;
          const isPlaceholder = file.target.kind === "placeholder";
          return (
            <li key={file.name}>
              <FileLink
                file={file}
                onHome={onHome}
                cvHref={cvHref}
                title={file.name}
                aria-current={isCurrent ? (onHome ? "location" : "page") : undefined}
                className={cn(
                  "text-muted flex h-[30px] items-center justify-center gap-2.5 border-l-2 border-transparent transition-colors lg:justify-start lg:px-4",
                  file.depth === 1 && "lg:pl-9",
                  isPlaceholder ? "opacity-75" : "hover:bg-hover hover:text-ink",
                  isCurrent && "border-accent bg-surface text-ink",
                )}
              >
                <FileBadge ext={file.ext} className="text-center lg:text-left" />
                <span className="max-lg:sr-only">{file.name}</span>
              </FileLink>
            </li>
          );
        })}
      </ul>
      {children ? <div className="border-line hidden border-t lg:block">{children}</div> : null}
    </nav>
  );
}
