import type { Media } from "@portfolio/content";
import Image from "next/image";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  media: Media;
  sizes: string;
  className?: string;
};

/** Screenshot frame: surface background and 1px hairline; radius set by caller. */
export function MediaFrame({ media, sizes, className }: MediaFrameProps) {
  return (
    <div className={cn("border-line bg-surface relative overflow-hidden border", className)}>
      {media.image ? (
        <Image
          src={media.image.src}
          alt={media.image.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <MediaPlaceholder label={media.placeholder} />
      )}
    </div>
  );
}

function MediaPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="text-muted absolute inset-0 grid place-items-center p-4 text-center font-mono text-[11px] leading-snug"
    >
      <span aria-hidden="true" className="max-w-[32ch]">
        {label}
      </span>
    </div>
  );
}
