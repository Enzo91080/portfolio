import type { SiteContent } from "@portfolio/content";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Journey = SiteContent["journey"];
type Step = Journey["steps"][number];

type Merge = Journey["merges"][number];
type Row = { kind: "step"; step: Step; join: boolean } | { kind: "merge"; merge: Merge };

/**
 * Newest commit first, like `git log`. Each branch's merge commit sits right
 * above its newest commit; the first main commit below a branch draws the
 * fork-off.
 */
function buildRows(journey: Journey): Row[] {
  const rows: Row[] = [];
  let previous: string | undefined;

  for (const step of [...journey.steps].reverse()) {
    const branch = step.commit.lane === "branch" ? step.commit.branch : undefined;
    if (branch !== undefined && branch !== previous) {
      const merge = journey.merges.find((candidate) => candidate.branch === branch);
      if (merge) rows.push({ kind: "merge", merge });
    }
    rows.push({ kind: "step", step, join: previous !== undefined && branch === undefined });
    previous = branch;
  }
  return rows;
}

const MAIN_X = "left-[15px]";
const BRANCH_X = "left-[47px]";

/** Graph column of one row: lanes, curve and dot, all decorative. */
function Graph({ row, first, last }: { row: Row; first: boolean; last: boolean }) {
  const onBranch = row.kind === "step" && row.step.commit.lane === "branch";
  const isHead = row.kind === "step" && row.step.current;

  return (
    <div aria-hidden="true" className="relative">
      <span
        className={cn(
          "bg-line absolute w-0.5",
          MAIN_X,
          first ? "top-[22px]" : "top-0",
          last ? "h-[22px]" : "bottom-0",
        )}
      />
      {onBranch ? <span className={cn("bg-fn absolute inset-y-0 w-0.5", BRANCH_X)} /> : null}
      {row.kind === "merge" ? (
        <span className="border-fn absolute top-[22px] bottom-0 left-4 w-8 rounded-tr-[18px] border-t-2 border-r-2" />
      ) : null}
      {row.kind === "step" && row.join ? (
        <span className="border-fn absolute top-0 left-4 h-[22px] w-8 rounded-br-[18px] border-r-2 border-b-2" />
      ) : null}
      <span
        className={cn(
          "absolute top-[15px] box-border size-3.5 rounded-full border-2",
          onBranch ? "border-fn bg-bg left-[41px]" : "left-[9px]",
          !onBranch && (isHead ? "border-accent bg-accent" : "border-muted bg-bg"),
        )}
      />
    </div>
  );
}

function RefLabel({ value }: { value: string }) {
  const isHead = value.startsWith("HEAD");
  return <span className={cn("font-medium", isHead ? "text-accent" : "text-fn")}>({value})</span>;
}

/** The journey as a `git log --graph`: main lane, work-study branches, amber HEAD. */
export function GitLog({ journey }: { journey: Journey }) {
  const rows = buildRows(journey);

  return (
    <ol className="mt-10">
      {rows.map((row, index) => {
        const first = index === 0;
        const last = index === rows.length - 1;
        const hash = row.kind === "step" ? row.step.commit.hash : row.merge.hash;

        return (
          <li key={hash} className="grid min-h-[88px] grid-cols-[72px_minmax(0,1fr)]">
            <Graph row={row} first={first} last={last} />
            <div className="pt-2.5 pb-7">
              <div className="text-comment flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12.5px]">
                <span aria-hidden="true">{hash}</span>
                {row.kind === "step" ? (
                  <>
                    {row.step.commit.refs?.map((ref) => (
                      <RefLabel key={ref} value={ref} />
                    ))}
                    {row.step.commit.tag ? (
                      <span className="text-str font-medium">(tag: {row.step.commit.tag})</span>
                    ) : null}
                    <span className="text-num">{row.step.period}</span>
                  </>
                ) : (
                  <span className="text-num">{row.merge.period}</span>
                )}
              </div>
              {row.kind === "step" ? (
                <>
                  <p className="mt-1.5 font-mono text-[length:clamp(17px,1.6vw,21px)] leading-[1.35] font-medium tracking-[-0.02em]">
                    {row.step.title}
                  </p>
                  {row.step.caseStudy ? (
                    <Link
                      href={{
                        pathname: "/projets/[slug]",
                        params: { slug: row.step.caseStudy.slug },
                      }}
                      className="text-fn mt-2 inline-flex border-b border-current font-mono text-[13px] font-medium"
                    >
                      {row.step.caseStudy.label} <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  ) : null}
                </>
              ) : (
                <p className="text-muted mt-1.5 font-mono text-[length:clamp(17px,1.6vw,21px)] leading-[1.35] font-medium tracking-[-0.02em]">
                  {row.merge.message} <span className="text-fn">{row.merge.branch}</span>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
