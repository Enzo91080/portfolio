import type { SiteContent } from "@portfolio/content";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

type SkillGroups = SiteContent["skills"]["groups"];

/** Same colour per layer everywhere: front blue, back pink, data orange, ops green. */
const groupColor: Record<string, string> = {
  frontend: "text-fn",
  backend: "text-kw",
  data: "text-num",
  devops: "text-str",
};

const SEPARATOR = " · ";

type StackLineProps = {
  /** Technologies joined by " · ", as written in the content. */
  value: string;
  groups: SkillGroups;
  className?: string;
};

/** A stack list with each known technology coloured by its skill group. */
export function StackLine({ value, groups, className }: StackLineProps) {
  const colorOf = (tech: string) => {
    const group = groups.find((candidate) => candidate.list.includes(tech));
    return group ? groupColor[group.key] : undefined;
  };

  return (
    <span className={cn("font-mono text-[13px] leading-[1.8]", className)}>
      {value.split(SEPARATOR).map((tech, index) => (
        <Fragment key={tech}>
          {index > 0 ? SEPARATOR : null}
          <span className={colorOf(tech)}>{tech}</span>
        </Fragment>
      ))}
    </span>
  );
}
