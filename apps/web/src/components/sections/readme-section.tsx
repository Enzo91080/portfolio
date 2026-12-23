import type { SiteContent } from "@portfolio/content";
import { FileSection } from "@/components/ide/file-section";
import { ImagePane } from "@/components/ide/image-pane";
import { TypedLead } from "@/components/ide/typed-lead";
import { Button } from "@/components/ui/button";

type ReadmeSectionProps = {
  hero: SiteContent["hero"];
  person: SiteContent["person"];
  cvHref: string;
  imagePane: SiteContent["ide"]["imagePane"];
};

/**
 * README.md: who, what, and the portrait opened as an image file beside it.
 * Below 1024px the portrait drops under the name instead of beside the text.
 */
export function ReadmeSection({ hero, person, cvHref, imagePane }: ReadmeSectionProps) {
  const portrait = hero.portrait.image;

  return (
    <FileSection id="accueil" firstLine={1} label={hero.ariaLabel}>
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:grid-rows-[auto_1fr]">
        <div>
          <p className="text-comment font-mono text-[13px]">{`// ${hero.meta.join(" · ")}`}</p>
          <h1 className="mt-[18px] font-mono text-[length:clamp(56px,7vw,112px)] leading-[0.92] font-extrabold tracking-[-0.06em]">
            {person.titleLines[0]}
            <br />
            {person.titleLines[1]}
          </h1>
        </div>

        {portrait ? (
          <ImagePane
            image={portrait}
            previewLabel={imagePane.preview}
            meta={imagePane.meta}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 360px, 100vw"
            className="md:max-w-[360px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none"
          />
        ) : null}

        <div>
          <p className="text-fn font-mono text-[15px] font-medium">{`<${hero.role} />`}</p>
          <TypedLead
            text={hero.lead}
            className="mt-7 min-h-[2.6em] max-w-[30ch] font-mono text-[length:clamp(22px,2vw,28px)] leading-[1.3] font-medium tracking-[-0.025em]"
          />
          <p className="text-muted mt-5 max-w-[64ch] text-pretty">{hero.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {hero.stack.map((tech) => (
              <li
                key={tech}
                className="border-line text-muted rounded-md border px-2.5 py-[5px] font-mono text-[12px]"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projets">
                {hero.ctaProjects} <span aria-hidden="true">↓</span>
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={cvHref} download>
                {hero.ctaCv}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">{hero.ctaContact}</a>
            </Button>
          </div>
          <p className="text-str mt-7 inline-flex items-center gap-2.5 font-mono text-[13px]">
            <span aria-hidden="true" className="bg-str size-2 rounded-full" />
            {hero.availability}
          </p>
        </div>
      </div>
    </FileSection>
  );
}
