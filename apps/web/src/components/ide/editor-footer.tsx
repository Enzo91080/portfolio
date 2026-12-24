import type { SiteContent } from "@portfolio/content";

/** Last lines of the editor, under the contact file. */
export function EditorFooter({ footer }: { footer: SiteContent["footer"] }) {
  return (
    <footer className="text-comment flex flex-wrap justify-between gap-3 px-5 py-6 font-mono text-[12px] md:pr-8 md:pl-20 lg:py-7 lg:pr-14 lg:pl-28">
      <span>{`${footer.copyright} · ${footer.credit}`}</span>
      <a href="#accueil" className="hover:text-ink">
        {footer.backToTop} <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
