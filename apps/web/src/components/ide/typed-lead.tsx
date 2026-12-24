"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Whole lead typed in this time, whatever its length. */
const TYPING_MS = 1200;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type TypedLeadProps = { text: string; className?: string };

/**
 * The hero lead types itself once, then a block caret blinks. Screen readers
 * get the full sentence at once; the typed copy is decorative. Until hydration
 * the visible copy is hidden by CSS (`html.js [data-typing="pending"]`), so the
 * sentence never flashes in full before typing starts.
 */
export function TypedLead({ text, className }: TypedLeadProps) {
  const [shown, setShown] = useState<number | null>(null);
  const [phase, setPhase] = useState<"pending" | "running" | "done">("pending");

  useEffect(() => {
    const motion = window.matchMedia(REDUCED_MOTION);
    let frame = 0;

    const finish = () => {
      cancelAnimationFrame(frame);
      setShown(null);
      setPhase("done");
    };

    if (motion.matches) {
      frame = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now();
    const tick = (now: number) => {
      // A frame timestamp can precede `start`: clamp, or slice(0, -n) shows it all.
      const count = Math.max(0, Math.ceil(((now - start) / TYPING_MS) * text.length));
      if (count >= text.length) {
        finish();
        return;
      }
      setShown(count);
      setPhase("running");
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onChange = () => {
      if (motion.matches) finish();
    };
    motion.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", onChange);
    };
  }, [text]);

  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-typing={phase}>
        {shown === null ? text : text.slice(0, shown)}
        {/* Zero-width anchor: the caret never changes where lines wrap. */}
        <span className="relative">
          <span
            className={cn(
              "bg-accent absolute top-[0.05em] left-1 h-[1.05em] w-[0.55em]",
              "motion-safe:animate-[caret-blink_1s_steps(1)_infinite]",
            )}
          />
        </span>
        {/* The untyped rest keeps its space, so nothing below moves while typing. */}
        {shown === null ? null : <span className="invisible">{text.slice(shown)}</span>}
      </span>
    </p>
  );
}
