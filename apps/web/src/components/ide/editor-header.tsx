"use client";

import { filePath, sectionFiles, type IdeFile } from "@/lib/ide-files";
import { cn } from "@/lib/utils";
import { useActiveFile } from "./active-file";
import { FileBadge } from "./file-badge";
import { FileLink } from "./file-link";

const HOME_TABS: readonly IdeFile[] = Object.values(sectionFiles);

type EditorHeaderProps = {
  tabsLabel: string;
  rootName: string;
  cvHref: string;
};

/** Open-file tabs (links) and the breadcrumb of the current file. Hidden on phones. */
export function EditorHeader({ tabsLabel, rootName, cvHref }: EditorHeaderProps) {
  const { current, onHome } = useActiveFile();
  const tabs = onHome ? HOME_TABS : [sectionFiles.accueil, current];
  const crumbs = filePath(current).split("/").filter(Boolean);

  return (
    <div className="sticky top-9 z-30 hidden md:block">
      <nav
        aria-label={tabsLabel}
        className="border-line bg-side flex [scrollbar-width:none] overflow-x-auto border-b"
      >
        {tabs.map((file) => {
          const isCurrent = file.name === current.name;
          return (
            <FileLink
              key={file.name}
              file={file}
              onHome={onHome}
              cvHref={cvHref}
              aria-current={isCurrent ? (onHome ? "location" : "page") : undefined}
              className={cn(
                "border-line text-muted hover:text-ink flex h-[38px] items-center gap-2 border-r px-4 font-mono text-[12.5px] whitespace-nowrap transition-colors",
                isCurrent && "bg-bg text-ink shadow-[inset_0_2px_0_var(--accent)]",
              )}
            >
              <FileBadge ext={file.ext} className="w-auto" />
              {file.name}
            </FileLink>
          );
        })}
      </nav>
      <div
        aria-hidden="true"
        className="border-line bg-bg text-comment flex h-[30px] items-center gap-1.5 border-b px-6 font-mono text-[12px]"
      >
        <span>{rootName}</span>
        {crumbs.map((part, index) => (
          <span key={part} className="flex items-center gap-1.5">
            <span>›</span>
            <span className={cn(index === crumbs.length - 1 && "text-ink font-medium")}>
              {part}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
