import type { SiteContent } from "@portfolio/content";
import type { Locale } from "@portfolio/contracts";
import type { ReactNode } from "react";
import type { IdeFile } from "@/lib/ide-files";
import { ActiveFileProvider } from "./active-file";
import { EditorHeader } from "./editor-header";
import { Explorer } from "./explorer";
import { StatusBar } from "./status-bar";
import { TitleBar } from "./title-bar";

type IdeShellProps = {
  locale: Locale;
  content: SiteContent;
  /** Set outside the home page: the file open instead of the home sections. */
  file?: IdeFile;
  /** Extra explorer panel, e.g. a case study's outline. */
  explorerPanel?: ReactNode;
  /** Page content; must contain the `<main id="contenu">` landmark. */
  children: ReactNode;
};

/**
 * The editor window around every page: title bar, explorer, tabs and
 * breadcrumb, then the page, then the status bar. The page scrolls the window;
 * the chrome stays put with sticky / fixed positioning.
 */
export function IdeShell({ locale, content, file, explorerPanel, children }: IdeShellProps) {
  const { ide, a11y, nav, links } = content;
  const rootName = ide.windowTitle.split(" ")[0] ?? ide.windowTitle;

  return (
    <ActiveFileProvider file={file}>
      <a
        href="#contenu"
        className="focus:bg-accent focus:text-on-accent sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-[100] focus:rounded-md focus:px-3.5 focus:py-2 focus:font-mono focus:text-[13px]"
      >
        {a11y.skipToContent}
      </a>
      <div className="min-h-dvh pb-11 md:pb-7">
        <TitleBar ide={ide} footerLines={nav.menuFooter} cvHref={links.cv} />
        <div className="flex items-start">
          <Explorer navLabel={ide.filesNavLabel} title={ide.explorerTitle} cvHref={links.cv}>
            {explorerPanel}
          </Explorer>
          <div className="min-w-0 flex-1">
            <EditorHeader tabsLabel={ide.openFilesLabel} rootName={rootName} cvHref={links.cv} />
            {children}
          </div>
        </div>
      </div>
      <StatusBar locale={locale} ide={ide} a11y={a11y} themeNames={nav.themeNames} />
    </ActiveFileProvider>
  );
}
