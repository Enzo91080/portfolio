"use client";

import { useEffect, useState } from "react";

/** How far below the sticky header a section must start to count as read. */
const READ_LINE_OFFSET = 40;

/**
 * Tracks the section being read: the last one whose top has passed a line just
 * under the sticky header (the `scroll-padding-top` of the page). At the very
 * bottom of the page the last section wins, so short closing sections still
 * activate. Works for anchor jumps, whatever the section's height.
 */
export function useActiveSection<T extends string>(ids: readonly T[]): T | undefined {
  const [active, setActive] = useState<T | undefined>(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const line = padding + READ_LINE_OFFSET;
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;

      let current = elements[0];
      if (atBottom) {
        current = elements[elements.length - 1];
      } else {
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= line) current = el;
          else break;
        }
      }
      if (current) setActive(current.id as T);
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  return active;
}
