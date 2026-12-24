import type { ProjectSlug } from "@portfolio/content";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { caseStudyFiles, filePath } from "@/lib/ide-files";

type NextProjectProps = {
  /** Accessible name of the navigation landmark. */
  navLabel: string;
  backLabel: string;
  nextLabel: string;
  next: { slug: ProjectSlug; title: string };
};

/** End of a case study: back to the projects folder, or open the next file. */
export function NextProject({ navLabel, backLabel, nextLabel, next }: NextProjectProps) {
  return (
    <nav
      aria-label={navLabel}
      className="flex flex-wrap items-center justify-between gap-6 px-5 py-10 md:px-8 md:py-12 lg:py-14 lg:pr-14 lg:pl-28"
    >
      <Button asChild variant="outline">
        <Link href={{ pathname: "/", hash: "projets" }}>
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
      </Button>
      <Link
        href={{ pathname: "/projets/[slug]", params: { slug: next.slug } }}
        className="group flex flex-col gap-1.5"
      >
        <span className="text-comment font-mono text-[12.5px]">
          {nextLabel} <span aria-hidden="true">→</span> {filePath(caseStudyFiles[next.slug])}
        </span>
        <span className="group-hover:text-accent font-mono text-[length:clamp(36px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.06em] transition-colors">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}
