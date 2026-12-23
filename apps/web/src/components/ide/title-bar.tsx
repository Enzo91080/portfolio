"use client";

import type { SiteContent } from "@portfolio/content";
import { Dialog } from "radix-ui";
import { useRef, useState, type MouseEvent } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { explorerTree, filePath, type IdeFile } from "@/lib/ide-files";
import { useActiveFile } from "./active-file";
import { FileBadge } from "./file-badge";
import { FileLink } from "./file-link";

const DESKTOP_QUERY = "(min-width: 768px)";

/** Files a phone visitor can open; the placeholder has nothing to show yet. */
const SHEET_FILES = explorerTree.filter((file) => file.target.kind !== "placeholder");

type TitleBarProps = {
  ide: SiteContent["ide"];
  footerLines: string[];
  cvHref: string;
};

/**
 * Window title on tablet and desktop; on phones, the current file and the
 * "Files" button that opens the explorer full screen (Radix: focus trap, Escape).
 */
export function TitleBar({ ide, footerLines, cvHref }: TitleBarProps) {
  const { current, onHome } = useActiveFile();
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const pendingAnchor = useRef<string | null>(null);

  // Scroll once the dialog has released the scroll lock and restored focus.
  function handleCloseAutoFocus(event: Event) {
    const id = pendingAnchor.current;
    if (!id) return;
    event.preventDefault();
    pendingAnchor.current = null;
    document.getElementById(id)?.scrollIntoView();
    history.replaceState(null, "", `#${id}`);
  }

  function openFile(file: IdeFile) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      if (onHome && file.target.kind === "section") {
        event.preventDefault();
        pendingAnchor.current = file.target.section;
      }
      setOpen(false);
    };
  }

  return (
    <header className="border-line bg-side text-muted sticky top-0 z-40 flex h-[52px] items-center gap-3 border-b px-4 font-mono text-[12px] md:h-9 md:px-3.5">
      <div aria-hidden="true" className="hidden gap-[7px] md:flex">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="border-line bg-surface size-[11px] rounded-full border" />
        ))}
      </div>
      <p className="hidden flex-1 text-center md:block">{ide.windowTitle}</p>

      <p className="text-ink flex min-w-0 flex-1 items-center gap-2 text-[13px] md:hidden">
        <FileBadge ext={current.ext} className="w-auto" />
        <span className="truncate">{filePath(current)}</span>
      </p>

      <Dialog.Root open={open && !isDesktop} onOpenChange={setOpen}>
        <Dialog.Trigger className="border-line text-ink h-11 cursor-pointer rounded-md border px-3 font-medium md:hidden">
          {ide.filesButton}
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={handleCloseAutoFocus}
            className="bg-bg text-ink fixed inset-0 z-[60] flex flex-col overflow-y-auto px-5 pt-4 pb-10"
          >
            <div className="flex h-12 items-center justify-between">
              <Dialog.Title className="text-comment font-mono text-[12px] font-medium tracking-[0.08em] uppercase">
                {ide.explorerTitle}
              </Dialog.Title>
              <Dialog.Close className="border-line h-11 cursor-pointer rounded-md border px-4 font-mono text-[13px]">
                {ide.filesClose}
              </Dialog.Close>
            </div>

            <nav aria-label={ide.filesNavLabel}>
              <ol className="mt-6">
                {SHEET_FILES.map((file, index) => (
                  <li key={file.name}>
                    <FileLink
                      file={file}
                      onHome={onHome}
                      cvHref={cvHref}
                      onClick={openFile(file)}
                      aria-current={file.name === current.name ? "location" : undefined}
                      className="border-line aria-[current=location]:text-accent flex items-baseline gap-4 border-b py-3.5 font-mono text-[24px] font-bold tracking-[-0.04em]"
                    >
                      <span className="text-comment w-6 text-[12px] font-normal tracking-normal">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {filePath(file)}
                    </FileLink>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="text-comment mt-auto flex flex-col gap-1.5 pt-10 font-mono text-[12px]">
              {footerLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
