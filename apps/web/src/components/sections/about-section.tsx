import type { SiteContent } from "@portfolio/content";
import { CodeBlock, Token } from "@/components/ide/code-block";
import { FileSection, SectionHeading } from "@/components/ide/file-section";
import { Button } from "@/components/ui/button";

type AboutSectionProps = {
  about: SiteContent["about"];
  skills: SiteContent["skills"];
  cvHref: string;
};

/** about.tsx: a short statement and key facts, then the skills as an `export const`. */
export function AboutSection({ about, skills, cvHref }: AboutSectionProps) {
  const keyWidth = Math.max(...skills.groups.map((group) => group.key.length)) + 1;

  return (
    <FileSection id="apropos" firstLine={145} labelledBy="apropos-title">
      <div className="max-w-[960px]">
        <SectionHeading id="apropos-title" comment={about.label} title={about.title} />

        <div className="mt-8 grid gap-12 2xl:grid-cols-2">
          <div>
            <p className="text-muted m-0 font-mono text-[length:clamp(20px,1.9vw,26px)] leading-[1.4] font-medium tracking-[-0.02em] text-pretty">
              {about.text.before}
              <strong className="text-ink font-bold">{about.text.highlight}</strong>
              {about.text.after}
            </p>
            <dl className="mt-7 grid grid-cols-[90px_1fr] gap-x-3 gap-y-1.5 font-mono text-[13px]">
              {about.details.map((detail) => (
                <div key={detail.term} className="contents">
                  <dt className="text-comment">{detail.term}</dt>
                  <dd className={/^\d/.test(detail.value) ? "text-num m-0" : "text-str m-0"}>
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Button asChild variant="outline">
                <a href={cvHref} download>
                  {about.cvLink} <span aria-hidden="true">↓</span>
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-comment mb-3 font-mono text-[13px] font-normal">
              <span className="sr-only">{skills.label} — </span>
              {`// ${skills.intro}`}
            </h3>
            <CodeBlock label={skills.codeLabel}>
              <Token kind="kw">export const</Token> <Token kind="fn">skills</Token> = {"{\n"}
              {skills.groups.map((group) => (
                <span key={group.key}>
                  {`  ${`${group.key}:`.padEnd(keyWidth)} [`}
                  {group.list.map((item, index) => (
                    <span key={item}>
                      {index > 0 ? ", " : null}
                      <Token kind="str">{`"${item}"`}</Token>
                    </span>
                  ))}
                  {"],\n"}
                </span>
              ))}
              {"} "}
              <Token kind="kw">as const</Token>;
            </CodeBlock>
          </div>
        </div>
      </div>
    </FileSection>
  );
}
