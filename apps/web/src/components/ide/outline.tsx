"use client";

import { useMemo } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export type OutlineItem = { id: string; number: string; label: string };

type OutlineProps = { title: string; items: OutlineItem[] };

/** A case study's table of contents under the explorer tree; follows the scroll. */
export function Outline({ title, items }: OutlineProps) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const active = useActiveSection(ids);

  return (
    <>
      <h2 className="text-comment px-4 pt-3.5 pb-2.5 text-[11px] font-medium tracking-[0.08em] uppercase">
        {title}
      </h2>
      <ol aria-label={title} className="pb-4">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "text-muted hover:bg-hover hover:text-ink flex min-h-7 items-center gap-2.5 border-l-2 border-transparent px-4 text-[12px]",
                  isActive && "border-accent text-ink",
                )}
              >
                <span className="text-comment text-[11px]">{item.number}</span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );
}
