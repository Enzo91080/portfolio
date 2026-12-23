"use client";

import type { SectionId } from "@portfolio/content";
import { createContext, use, useMemo, type ReactNode } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { sectionFiles, type IdeFile } from "@/lib/ide-files";

type ActiveFile = {
  /** File shown in the editor: the visible home section, or the page's own file. */
  current: IdeFile;
  /** True on the home page, where sections are in-page anchors. */
  onHome: boolean;
};

const SECTION_IDS = Object.keys(sectionFiles) as SectionId[];
const NO_SECTIONS: SectionId[] = [];

const ActiveFileContext = createContext<ActiveFile | null>(null);

/** The single piece of shared shell state: which file the visitor is reading. */
export function ActiveFileProvider({
  file,
  children,
}: {
  /** Set outside the home page: the file this page is (a case study, the 404). */
  file?: IdeFile;
  children: ReactNode;
}) {
  const section = useActiveSection(file ? NO_SECTIONS : SECTION_IDS);

  const value = useMemo<ActiveFile>(
    () =>
      file
        ? { current: file, onHome: false }
        : { current: sectionFiles[section ?? "accueil"], onHome: true },
    [file, section],
  );

  return <ActiveFileContext value={value}>{children}</ActiveFileContext>;
}

export function useActiveFile(): ActiveFile {
  const value = use(ActiveFileContext);
  if (!value) throw new Error("useActiveFile must be used inside <ActiveFileProvider>");
  return value;
}
