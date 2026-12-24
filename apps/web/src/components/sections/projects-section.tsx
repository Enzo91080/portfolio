import type { SiteContent, Term } from "@portfolio/content";
import { FileSection, SectionHeading } from "@/components/ide/file-section";
import { StackLine } from "@/components/ide/stack-line";
import { MediaFrame } from "@/components/primitives/media-frame";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { caseStudyFiles, filePath, upcomingFile } from "@/lib/ide-files";

type Projects = SiteContent["projects"];
type SkillGroups = SiteContent["skills"]["groups"];

type ProjectsSectionProps = {
  projects: Projects;
  skillGroups: SkillGroups;
};

/** projets/: Créneo as the featured file, WebCMS beside its screenshot, a placeholder to come. */
export function ProjectsSection({ projects, skillGroups }: ProjectsSectionProps) {
  return (
    <FileSection id="projets" firstLine={49} labelledBy="projets-title">
      <div className="max-w-[960px]">
        <SectionHeading id="projets-title" comment={projects.label} title={projects.title} />
        <p className="text-comment mt-3 font-mono text-[13px]">{`// ${projects.summary}`}</p>

        <div className="border-line mt-10 border-t">
          <FeaturedProject project={projects.featured} skillGroups={skillGroups} />
          <SecondaryProject project={projects.secondary} skillGroups={skillGroups} />
          <p className="text-comment flex flex-wrap justify-between gap-3 py-7 font-mono text-[13px]">
            <span>
              <span aria-hidden="true" className="text-fn font-bold">
                md&nbsp;&nbsp;
              </span>
              {`${filePath(upcomingFile)} — ${projects.upcoming.title}`}
            </span>
            <span>{projects.upcoming.status}</span>
          </p>
        </div>
      </div>
    </FileSection>
  );
}

function FileLine({ path, meta, status }: { path: string; meta: string[]; status?: string }) {
  return (
    <p className="text-comment flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[12.5px]">
      <span className="text-fn group-hover:text-accent text-[14px] font-medium transition-colors">
        {path}
      </span>
      <span>{meta.join(" · ")}</span>
      {status ? (
        <span className="text-str rounded border border-current px-2 py-[3px] text-[11px] font-medium">
          {status}
        </span>
      ) : null}
    </p>
  );
}

function Details({ details, skillGroups }: { details: Term[]; skillGroups: SkillGroups }) {
  return (
    <dl className="mt-5 grid gap-x-5 gap-y-0.5 text-[14.5px] md:grid-cols-[110px_1fr] md:gap-y-2.5">
      {details.map((detail) => (
        <div key={detail.term} className="contents">
          <dt className="text-comment font-mono text-[12px] leading-[1.9]">{detail.term}</dt>
          <dd className="m-0 max-md:mb-2.5">
            {detail.value.includes(" · ") ? (
              <StackLine value={detail.value} groups={skillGroups} />
            ) : (
              detail.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const shotClass =
  "transition-transform duration-300 ease-soft group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";

function FeaturedProject({
  project,
  skillGroups,
}: {
  project: Projects["featured"];
  skillGroups: SkillGroups;
}) {
  const titleId = `t-${project.slug}`;
  return (
    <article aria-labelledby={titleId} className="group border-line grid gap-7 border-b py-10">
      <FileLine
        path={filePath(caseStudyFiles[project.slug])}
        meta={project.meta}
        status={project.status}
      />
      <div className={shotClass}>
        <MediaFrame
          media={project.media}
          sizes="(min-width: 1024px) 960px, 100vw"
          className="aspect-[16/10] rounded-md"
        />
      </div>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3
            id={titleId}
            className="font-mono text-[length:clamp(40px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.06em]"
          >
            {project.title}
          </h3>
          <p className="text-muted mt-4 max-w-[64ch] text-pretty">{project.description}</p>
        </div>
        <div>
          <Details details={project.details} skillGroups={skillGroups} />
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button asChild>
              <Link href={{ pathname: "/projets/[slug]", params: { slug: project.slug } }}>
                {project.caseStudyCta} <span aria-hidden="true">→</span>
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={project.demo.href}>
                {project.demo.label} <span aria-hidden="true">↗</span>
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={project.repository.href}>
                {project.repository.label} <span aria-hidden="true">↗</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

function SecondaryProject({
  project,
  skillGroups,
}: {
  project: Projects["secondary"];
  skillGroups: SkillGroups;
}) {
  const titleId = `t-${project.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="group border-line grid gap-10 border-b py-10 lg:grid-cols-2"
    >
      <div>
        <FileLine path={filePath(caseStudyFiles[project.slug])} meta={project.meta} />
        <h3
          id={titleId}
          className="mt-2.5 font-mono text-[length:clamp(34px,3.6vw,52px)] leading-[0.95] font-extrabold tracking-[-0.06em]"
        >
          {project.title}
        </h3>
        <p className="text-muted mt-1.5 font-mono text-[14px]">{`— ${project.subtitle}`}</p>
        <p className="text-muted mt-4 max-w-[64ch] text-pretty">{project.description}</p>
        <Details details={project.details} skillGroups={skillGroups} />
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Button asChild variant="outline">
            <Link href={{ pathname: "/projets/[slug]", params: { slug: project.slug } }}>
              {project.caseStudyCta} <span aria-hidden="true">→</span>
            </Link>
          </Button>
        </div>
      </div>
      <div>
        <div className={shotClass}>
          <MediaFrame
            media={project.media}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="aspect-[4/3] rounded-md"
          />
        </div>
        <p className="text-comment mt-2.5 font-mono text-[12px]">{`// ${project.captions.join(" · ")}`}</p>
      </div>
    </article>
  );
}
