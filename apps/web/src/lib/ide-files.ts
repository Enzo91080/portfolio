import type { ProjectSlug, SectionId } from "@portfolio/content";

/**
 * The portfolio as a repository: the explorer tree, tabs, breadcrumbs and the
 * mobile "Files" sheet all read from here. File names are identical in every
 * locale, so they live in code rather than in translated content.
 */

/** File-type badge; each maps to a syntax colour in the explorer. */
export type IdeFileExt = "md" | "dir" | "tsx" | "log" | "sh" | "pdf";

export type IdeFileTarget =
  | { kind: "section"; section: SectionId }
  | { kind: "case-study"; slug: ProjectSlug }
  | { kind: "download" }
  | { kind: "placeholder" };

export interface IdeFile {
  name: string;
  ext: IdeFileExt;
  /** 0 = repository root, 1 = inside `projets/`. */
  depth: 0 | 1;
  target: IdeFileTarget;
}

export const sectionFiles = {
  accueil: {
    name: "README.md",
    ext: "md",
    depth: 0,
    target: { kind: "section", section: "accueil" },
  },
  projets: {
    name: "projets/",
    ext: "dir",
    depth: 0,
    target: { kind: "section", section: "projets" },
  },
  apropos: {
    name: "about.tsx",
    ext: "tsx",
    depth: 0,
    target: { kind: "section", section: "apropos" },
  },
  parcours: {
    name: "parcours.log",
    ext: "log",
    depth: 0,
    target: { kind: "section", section: "parcours" },
  },
  contact: {
    name: "contact.sh",
    ext: "sh",
    depth: 0,
    target: { kind: "section", section: "contact" },
  },
} as const satisfies Record<SectionId, IdeFile>;

export const caseStudyFiles = {
  creneo: {
    name: "creneo.md",
    ext: "md",
    depth: 1,
    target: { kind: "case-study", slug: "creneo" },
  },
  webcms: {
    name: "webcms.md",
    ext: "md",
    depth: 1,
    target: { kind: "case-study", slug: "webcms" },
  },
} as const satisfies Record<ProjectSlug, IdeFile>;

export const upcomingFile = {
  name: "a-venir.md",
  ext: "md",
  depth: 1,
  target: { kind: "placeholder" },
} as const satisfies IdeFile;

export const cvFile = {
  name: "enzo-aime-cv.pdf",
  ext: "pdf",
  depth: 0,
  target: { kind: "download" },
} as const satisfies IdeFile;

/** Shown in the tabs and breadcrumb of the 404 page; not part of the tree. */
export const missingFile = {
  name: "404.md",
  ext: "md",
  depth: 0,
  target: { kind: "placeholder" },
} as const satisfies IdeFile;

/** Explorer order: README, the projects folder and its files, then the rest. */
export const explorerTree: readonly IdeFile[] = [
  sectionFiles.accueil,
  sectionFiles.projets,
  caseStudyFiles.creneo,
  caseStudyFiles.webcms,
  upcomingFile,
  sectionFiles.apropos,
  sectionFiles.parcours,
  sectionFiles.contact,
  cvFile,
];

/** Path shown in breadcrumbs and the mobile title bar, e.g. `projets/creneo.md`. */
export function filePath(file: IdeFile): string {
  return file.depth === 1 ? `projets/${file.name}` : file.name;
}
