import type { SiteContent } from "@portfolio/content";
import { FileSection, SectionHeading } from "@/components/ide/file-section";
import { GitLog } from "@/components/ide/git-log";

type JourneySectionProps = {
  journey: SiteContent["journey"];
  certifications: SiteContent["certifications"];
};

/** parcours.log: the journey as a git history, then diplomas as a footnote. */
export function JourneySection({ journey, certifications }: JourneySectionProps) {
  return (
    <FileSection id="parcours" firstLine={193} labelledBy="parcours-title">
      <div className="max-w-[960px]">
        <SectionHeading
          id="parcours-title"
          comment={`${journey.label} · ${journey.command}`}
          title={journey.titleLines.join(" ")}
        />
        <GitLog journey={journey} />

        {/* Built as a list so further certifications slot in without layout work. */}
        <div className="border-line text-muted mt-6 border-t pt-5 font-mono text-[13px] leading-[1.8]">
          <h3 className="text-comment font-normal">{`// ${certifications.label}`}</h3>
          <ul>
            {certifications.items.map((item) => (
              <li key={item.title}>
                <span className="text-ink">{item.title}</span>
                {` · ${item.issuer} · `}
                <span className="text-num">{item.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </FileSection>
  );
}
