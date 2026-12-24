import type { SiteContent, WebcmsCaseStudy as WebcmsContent } from "@portfolio/content";
import type { OutlineItem } from "@/components/ide/outline";
import { StackLine } from "@/components/ide/stack-line";
import { MediaFrame } from "@/components/primitives/media-frame";
import { cn } from "@/lib/utils";
import { CASE_PADDING, CaseSection, H3, outlineItem } from "./case-section";

type SkillGroups = SiteContent["skills"]["groups"];

/** Section anchors, also used by the outline. */
const IDS = {
  context: "contexte",
  role: "role",
  features: "fonctionnalites",
  architecture: "architecture",
  problems: "problemes",
  environment: "environnement",
  learnings: "apports",
} as const;

export function webcmsOutline(study: WebcmsContent): OutlineItem[] {
  return [
    outlineItem(IDS.context, study.context.label, study.context.navLabel),
    outlineItem(IDS.role, study.role.label, study.role.navLabel),
    outlineItem(IDS.features, study.features.label, study.features.navLabel),
    outlineItem(IDS.architecture, study.architecture.label, study.architecture.navLabel),
    outlineItem(IDS.problems, study.problems.label, study.problems.navLabel),
    outlineItem(IDS.environment, study.environment.label, study.environment.navLabel),
    outlineItem(IDS.learnings, study.learnings.label, study.learnings.navLabel),
  ];
}

type WebcmsCaseStudyProps = {
  study: WebcmsContent;
  counter: string;
  skillGroups: SkillGroups;
};

/**
 * Professional case study on the Créneo template, read as `projets/webcms.md`.
 * Presentable without access to the private repository.
 */
export function WebcmsCaseStudy({ study, counter, skillGroups }: WebcmsCaseStudyProps) {
  return (
    <>
      <Header study={study} counter={counter} />
      <CaseSection id={IDS.context} label={study.context.label} title={study.context.title}>
        <ul className="mt-9 grid gap-x-10 text-[15.5px] md:grid-cols-2">
          {study.context.points.map((point) => (
            <li key={point} className="border-line flex gap-3 border-t py-3.5">
              <span aria-hidden="true" className="text-comment font-mono">
                -
              </span>
              {point}
            </li>
          ))}
        </ul>
      </CaseSection>
      <Role role={study.role} />
      <Features features={study.features} />
      <Architecture architecture={study.architecture} />
      <Problems problems={study.problems} />
      <CaseSection id={IDS.environment} label={study.environment.label}>
        <p className="mt-6">
          <StackLine
            value={study.environment.items.join(" · ")}
            groups={skillGroups}
            className="text-[length:clamp(16px,1.6vw,20px)]"
          />
        </p>
      </CaseSection>
      <CaseSection id={IDS.learnings} label={study.learnings.label}>
        <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
          {study.learnings.items.map((item) => (
            <li key={item.title} className="border-line border-t py-[18px]">
              <h3 className={H3}>{item.title}</h3>
              <p className="text-muted mt-1.5 text-[15px]">{item.body}</p>
            </li>
          ))}
        </ul>
      </CaseSection>
    </>
  );
}

function Header({ study, counter }: { study: WebcmsContent; counter: string }) {
  const rows = [...study.facts, study.confidentiality];
  return (
    <header className={cn("border-line border-b", CASE_PADDING)}>
      <div className="max-w-[1000px]">
        <p className="text-comment flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[12.5px]">
          <span>{`// ${counter} ${study.number}`}</span>
          <span>{study.meta.join(" · ")}</span>
        </p>
        <h1 className="mt-4 font-mono text-[length:clamp(56px,8vw,120px)] leading-[0.88] font-extrabold tracking-[-0.06em]">
          {study.title}
        </h1>
        <p className="text-muted mt-3 font-mono text-[length:clamp(18px,1.8vw,24px)] font-medium">
          {study.subtitle}
        </p>
        <p className="mt-7 max-w-[36ch] font-mono text-[length:clamp(20px,2vw,27px)] leading-[1.35] font-medium tracking-[-0.025em] text-pretty">
          {study.lead}
        </p>
        <dl className="border-line mt-12 grid gap-6 border-y py-5 sm:grid-cols-2 lg:grid-cols-5">
          {rows.map((row) => (
            <div key={row.term}>
              <dt className="text-comment font-mono text-[12px]">{row.term}</dt>
              <dd
                className={cn(
                  "mt-1.5 text-[14.5px] leading-normal",
                  row === study.confidentiality && "text-num",
                )}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
        <MediaFrame
          media={study.heroMedia}
          sizes="(min-width: 1024px) 1000px, 100vw"
          className="mt-12 aspect-[16/8] rounded-md"
        />
      </div>
    </header>
  );
}

function Role({ role }: { role: WebcmsContent["role"] }) {
  return (
    <CaseSection id={IDS.role} label={role.label}>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {role.items.map((item) => (
          <li key={item.title} className="border-line bg-surface rounded-md border p-5">
            <span className="text-kw font-mono text-[11.5px]">{item.tag}</span>
            <p className="mt-2 font-mono text-[16px] font-bold tracking-[-0.02em]">{item.title}</p>
          </li>
        ))}
      </ul>
    </CaseSection>
  );
}

function Features({ features }: { features: WebcmsContent["features"] }) {
  return (
    <CaseSection id={IDS.features} label={features.label}>
      <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
        {features.items.map((item, index) => (
          <li
            key={item}
            className="border-line flex items-baseline gap-4 border-t py-3 font-mono text-[16px] font-medium"
          >
            <span aria-hidden="true" className="text-comment text-[12px]">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ol>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {features.figures.map((figure) => (
          <figure key={figure.caption} className="m-0">
            <MediaFrame
              media={figure.media}
              sizes="(min-width: 768px) 480px, 100vw"
              className="aspect-[4/3] rounded-md"
            />
            <figcaption className="text-comment mt-2.5 font-mono text-[12px]">{`// ${figure.caption}`}</figcaption>
          </figure>
        ))}
      </div>
    </CaseSection>
  );
}

function Architecture({ architecture }: { architecture: WebcmsContent["architecture"] }) {
  return (
    <CaseSection id={IDS.architecture} label={architecture.label}>
      <ol className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[13.5px]">
        {architecture.nodes.map((node, index) => {
          const highlighted = index === architecture.highlighted;
          return (
            <li key={node} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-comment">
                  →
                </span>
              ) : null}
              <span
                className={cn(
                  "bg-surface rounded-md border px-3.5 py-2.5",
                  highlighted ? "border-fn text-fn font-medium" : "border-line",
                )}
              >
                {node}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-comment mt-5 max-w-[64ch] font-mono text-[12.5px]">{`// ${architecture.note}`}</p>
    </CaseSection>
  );
}

function Problems({ problems }: { problems: WebcmsContent["problems"] }) {
  const row = "grid gap-x-8 gap-y-1.5 md:grid-cols-3";
  return (
    <CaseSection id={IDS.problems} label={problems.label}>
      <div role="table" aria-labelledby={`${IDS.problems}-title`} className="mt-6">
        <div role="rowgroup" className="max-md:sr-only">
          <div
            role="row"
            className={cn(row, "border-line text-comment border-b py-2.5 font-mono text-[12px]")}
          >
            {problems.headers.map((header) => (
              <span key={header} role="columnheader">
                {header}
              </span>
            ))}
          </div>
        </div>
        <div role="rowgroup">
          {problems.rows.map((item) => (
            <div
              key={item.problem}
              role="row"
              className={cn(row, "border-line border-b py-5 text-[15px]")}
            >
              <span role="rowheader" className="font-mono text-[15px] font-bold">
                {item.problem}
              </span>
              <span role="cell" className="text-muted">
                {item.analysis}
              </span>
              <span role="cell">
                <span aria-hidden="true" className="text-str font-mono">
                  ✓{" "}
                </span>
                {item.solution}
              </span>
            </div>
          ))}
        </div>
      </div>
    </CaseSection>
  );
}
