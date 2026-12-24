import type { IdeFileExt } from "@/lib/ide-files";
import { cn } from "@/lib/utils";

const COLOR: Record<IdeFileExt, string> = {
  md: "text-fn",
  dir: "text-muted",
  tsx: "text-kw",
  log: "text-num",
  sh: "text-str",
  pdf: "text-num",
};

const LABEL: Record<IdeFileExt, string> = {
  md: "md",
  dir: "▾",
  tsx: "tsx",
  log: "log",
  sh: "sh",
  pdf: "pdf",
};

/** File-type badge: the syntax colour tells the kind of file. Decorative. */
export function FileBadge({ ext, className }: { ext: IdeFileExt; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("w-[26px] shrink-0 font-mono text-[10px] font-bold", COLOR[ext], className)}
    >
      {LABEL[ext]}
    </span>
  );
}
