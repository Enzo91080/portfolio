import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { IdeFile } from "@/lib/ide-files";

type FileLinkProps = {
  file: IdeFile;
  /** On the home page sections are plain anchors; elsewhere they route home first. */
  onHome: boolean;
  cvHref: string;
  className?: string;
  children: ReactNode;
  onClick?: ComponentProps<"a">["onClick"];
  "aria-current"?: ComponentProps<"a">["aria-current"];
  title?: string;
};

/** Opens a file of the portfolio: a section anchor, a case study, the CV, or nothing yet. */
export function FileLink({ file, onHome, cvHref, children, ...props }: FileLinkProps) {
  const { target } = file;

  switch (target.kind) {
    case "section":
      return onHome ? (
        <a href={`#${target.section}`} {...props}>
          {children}
        </a>
      ) : (
        <Link href={{ pathname: "/", hash: target.section }} {...props}>
          {children}
        </Link>
      );
    case "case-study":
      return (
        <Link href={{ pathname: "/projets/[slug]", params: { slug: target.slug } }} {...props}>
          {children}
        </Link>
      );
    case "download":
      return (
        <a href={cvHref} download {...props}>
          {children}
        </a>
      );
    case "placeholder":
      return (
        <span className={props.className} title={props.title} aria-disabled="true">
          {children}
        </span>
      );
  }
}
