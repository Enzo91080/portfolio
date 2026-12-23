import type { CreneoCaseStudy as CreneoContent, SiteContent } from "@portfolio/content";
import type { OutlineItem } from "@/components/ide/outline";
import { StackLine } from "@/components/ide/stack-line";
import { MediaFrame } from "@/components/primitives/media-frame";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CASE_PADDING, CaseSection, H3, outlineItem, Pane, PROSE } from "./case-section";

type SkillGroups = SiteContent["skills"]["groups"];

/** Section anchors, also used by the outline. */
const IDS = {
  context: "contexte",
  solution: "solution",
  features: "fonctionnalites",
  architecture: "architecture",
  decisions: "choix",
  challenges: "challenges",
  gallery: "galerie",
  outcome: "resultat",
} as const;

export function creneoOutline(study: CreneoContent): OutlineItem[] {
  return [
    outlineItem(IDS.context, study.context.label),
    outlineItem(IDS.solution, study.solution.label),
    outlineItem(IDS.features, study.features.label),
    outlineItem(IDS.architecture, study.architecture.label),
    outlineItem(IDS.decisions, study.decisions.label),
    outlineItem(IDS.challenges, study.challenges.label),
    outlineItem(IDS.gallery, study.gallery.label),
    outlineItem(IDS.outcome, study.outcome.label),
  ];
}

type CreneoCaseStudyProps = {
  study: CreneoContent;
  counter: string;
  skillGroups: SkillGroups;
};

/** Product case study, read as `projets/creneo.md`. */
export function CreneoCaseStudy({ study, counter, skillGroups }: CreneoCaseStudyProps) {
  return (
    <>
      <Header study={study} counter={counter} skillGroups={skillGroups} />
      <CaseSection id={IDS.context} label={study.context.label} title={study.context.title}>
        <p className={cn(PROSE, "mt-6 text-[17px]")}>{study.context.body}</p>
      </CaseSection>
      <Solution solution={study.solution} />
      <Features features={study.features} />
      <Architecture architecture={study.architecture} />
      <Decisions decisions={study.decisions} />
      <NumberedGrid
        id={IDS.challenges}
        label={study.challenges.label}
        title={study.challenges.title}
        items={study.challenges.items}
        marker={(index) => `// ${String(index + 1).padStart(2, "0")}`}
      />
      <Gallery gallery={study.gallery} />
      <NumberedGrid
        id={IDS.outcome}
        label={study.outcome.label}
        title={study.outcome.title}
        items={study.outcome.items}
        marker={() => "✓"}
        markerClass="text-str"
      />
    </>
  );
}

function Header({ study, counter, skillGroups }: CreneoCaseStudyProps) {
  const facts = study.facts;
  return (
    <header className={cn("border-line border-b", CASE_PADDING)}>
      <div className="max-w-[1000px]">
        <p className="text-comment flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[12.5px]">
          <span>{`// ${counter} ${study.number}`}</span>
          <span>{study.meta.join(" · ")}</span>
          <span className="text-str rounded border border-current px-2 py-[3px] text-[11px] font-medium">
            {study.status.value}
          </span>
        </p>
        <h1 className="mt-4 font-mono text-[length:clamp(64px,10vw,152px)] leading-[0.85] font-extrabold tracking-[-0.07em]">
          {study.title}
        </h1>
        <p className="mt-7 max-w-[36ch] font-mono text-[length:clamp(20px,2vw,27px)] leading-[1.35] font-medium tracking-[-0.025em] text-pretty">
          {study.lead}
        </p>
        <p className="mt-5">
          <StackLine value={study.stack} groups={skillGroups} />
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Button asChild>
            <a href={study.demo.href}>
              {study.demo.label} <span aria-hidden="true">↗</span>
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={study.repository.href}>
              {study.repository.label} <span aria-hidden="true">↗</span>
            </a>
          </Button>
        </div>
        <dl className="border-line mt-12 grid gap-6 border-y py-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="text-comment font-mono text-[12px]">{fact.term}</dt>
              <dd className="mt-1.5 text-[14.5px] leading-normal">{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-comment font-mono text-[12px]">{study.status.term}</dt>
            <dd className="text-str mt-1.5 text-[14.5px] leading-normal">
              <span aria-hidden="true">● </span>
              {study.status.value}
            </dd>
          </div>
        </dl>
        <MediaFrame
          media={study.heroMedia}
          sizes="(min-width: 1024px) 1000px, 100vw"
          className="mt-12 aspect-[16/9] rounded-md"
        />
      </div>
    </header>
  );
}

function Solution({ solution }: { solution: CreneoContent["solution"] }) {
  return (
    <CaseSection
      id={IDS.solution}
      label={solution.label}
      title={
        <>
          {solution.titleBefore}
          <span className="text-fn">{solution.titleHighlight}</span>
        </>
      }
    >
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {solution.items.map((item) => (
          <div key={item.title} className="border-line bg-surface rounded-md border p-5">
            <h3 className={H3}>{item.title}</h3>
            <p className={cn(PROSE, "mt-2 text-[15px]")}>{item.body}</p>
          </div>
        ))}
      </div>
    </CaseSection>
  );
}

const FEATURE_ROW =
  "border-line grid items-center gap-10 border-b py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]";

function FeatureText({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className={H3}>{title}</h3>
      <p className={cn(PROSE, "mt-2 text-[15px]")}>{body}</p>
    </div>
  );
}

function Features({ features }: { features: CreneoContent["features"] }) {
  const { agenda, booking, services, clients } = features;
  return (
    <CaseSection id={IDS.features} label={features.label} title={features.title}>
      <div className="border-line mt-10 border-t">
        <div className={FEATURE_ROW}>
          <FeatureText title={agenda.title} body={agenda.body} />
          <MediaFrame
            media={agenda.media}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[16/10] rounded-md"
          />
        </div>
        <div className={FEATURE_ROW}>
          <FeatureText title={booking.title} body={booking.body} />
          <div className="grid grid-cols-3 gap-4">
            {booking.media.map((media) => (
              <MediaFrame
                key={media.placeholder}
                media={media}
                sizes="(min-width: 1024px) 180px, 30vw"
                className="aspect-[9/19] rounded-md"
              />
            ))}
          </div>
        </div>
        {[services, clients].map((item) => (
          <div key={item.title} className={FEATURE_ROW}>
            <FeatureText title={item.title} body={item.body} />
            <MediaFrame
              media={item.media}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[16/10] rounded-md"
            />
          </div>
        ))}
      </div>
    </CaseSection>
  );
}

/** Layer name colours follow the stack colours: front, API and back, data. */
const LAYER_COLORS = ["text-fn", "text-kw", "text-kw", "text-num"];

function Architecture({ architecture }: { architecture: CreneoContent["architecture"] }) {
  return (
    <CaseSection id={IDS.architecture} label={architecture.label} title={architecture.title}>
      <p className={cn(PROSE, "mt-5")}>{architecture.body}</p>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="border-fn text-fn mb-1.5 rounded-md border px-4 py-3 font-mono text-[12.5px] font-medium">
            {architecture.proxyTag}
          </p>
          <div className="border-line rounded-lg border border-dashed p-4">
            <p className="text-comment mb-3 font-mono text-[11.5px]">{architecture.runtimeTag}</p>
            <ol>
              {architecture.layers.map((layer, index) => (
                <li key={layer.name}>
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="text-comment block text-center font-mono text-[12px] leading-[22px]"
                    >
                      ↓
                    </span>
                  ) : null}
                  <div className="border-line bg-surface flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border px-4 py-3.5 font-mono text-[13px]">
                    <span className={cn("text-[14px] font-bold", LAYER_COLORS[index])}>
                      {layer.name}
                    </span>
                    <span className="text-comment">{layer.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Pane
          header={
            <>
              <span aria-hidden="true" className="text-str">
                ●
              </span>
              {architecture.pipelineLabel}
            </>
          }
        >
          <ol className="px-4 pt-1 pb-2 font-mono text-[13.5px]">
            {architecture.pipeline.map((step) => (
              <li
                key={step}
                className="border-line flex h-11 items-center gap-3 border-b last:border-b-0"
              >
                <span aria-hidden="true" className="text-str">
                  ✓
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Pane>
      </div>
    </CaseSection>
  );
}

function Decisions({ decisions }: { decisions: CreneoContent["decisions"] }) {
  return (
    <CaseSection id={IDS.decisions} label={decisions.label} title={decisions.title}>
      <dl className="border-line mt-10 border-t">
        {decisions.items.map((item) => (
          <div
            key={item.term}
            className="border-line grid gap-2 border-b py-[18px] md:grid-cols-[240px_1fr] md:gap-6"
          >
            <dt className="text-fn font-mono text-[14px] font-medium">{item.term}</dt>
            <dd className="text-muted m-0">{item.value}</dd>
          </div>
        ))}
      </dl>
    </CaseSection>
  );
}

type NumberedGridProps = {
  id: string;
  label: string;
  title: string;
  items: { title: string; body: string }[];
  marker: (index: number) => string;
  markerClass?: string;
};

function NumberedGrid({ id, label, title, items, marker, markerClass }: NumberedGridProps) {
  return (
    <CaseSection id={id} label={label} title={title}>
      <ul className="mt-10 grid gap-x-7 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.title}>
            <span
              aria-hidden="true"
              className={cn("text-comment font-mono text-[12px]", markerClass)}
            >
              {marker(index)}
            </span>
            <h3 className={cn(H3, "mt-2")}>{item.title}</h3>
            <p className="text-muted mt-2 text-[15px]">{item.body}</p>
          </li>
        ))}
      </ul>
    </CaseSection>
  );
}

function Gallery({ gallery }: { gallery: CreneoContent["gallery"] }) {
  return (
    <CaseSection id={IDS.gallery} label={gallery.label} title={gallery.title}>
      <MediaFrame
        media={gallery.wide}
        sizes="(min-width: 1024px) 1000px, 100vw"
        className="mt-8 aspect-[21/9] rounded-md"
      />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {gallery.items.map((media) => (
          <MediaFrame
            key={media.placeholder}
            media={media}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="aspect-[4/3] rounded-md"
          />
        ))}
      </div>
    </CaseSection>
  );
}
