import type { ImageAsset } from "@portfolio/content";
import Image from "next/image";
import { cn } from "@/lib/utils";

type ImagePaneProps = {
  image: ImageAsset;
  /** Small "preview" tag in the pane header (decorative). */
  previewLabel: string;
  /** Dimensions and format line under the image. */
  meta: string;
  sizes: string;
  className?: string;
};

/** The portrait opened as an image file: file name header, picture, metadata footer. */
export function ImagePane({ image, previewLabel, meta, sizes, className }: ImagePaneProps) {
  const fileName = image.src.split("/").pop() ?? image.src;
  const ext = fileName.split(".").pop() ?? "";

  return (
    <figure
      className={cn("border-line bg-surface m-0 overflow-hidden rounded-md border", className)}
    >
      <div className="border-line text-muted flex h-[34px] items-center justify-between border-b px-3 font-mono text-[12px]">
        <span className="text-ink flex items-center gap-2">
          <span aria-hidden="true" className="text-num text-[10px] font-bold">
            {ext}
          </span>
          {fileName}
        </span>
        <span aria-hidden="true">{previewLabel}</span>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading="eager"
        fetchPriority="high"
        className="block aspect-[5/6] h-auto w-full object-cover"
      />
      <figcaption className="border-line text-comment border-t px-3 py-2 font-mono text-[11px]">
        {meta}
      </figcaption>
    </figure>
  );
}
