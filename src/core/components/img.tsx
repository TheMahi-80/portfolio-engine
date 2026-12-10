/* eslint-disable @next/next/no-img-element -- static export: no image optimizer, plain <img> is correct */
import { cn } from "@/core/lib/cn";
import { IMAGES } from "@/core/lib/images.generated";

/** Written by `npm run sync` for every photo in client/assets. */
export interface ImageInfo {
  width: number;
  height: number;
  /** Widths of the smaller copies next to the file, e.g. [640, 1080]. */
  variants: number[];
}

/** "/assets/x.jpg" + 640 → "/assets/x-640w.jpg" (same rule as scripts/optimize-images.ts). */
function variantSrc(src: string, width: number): string {
  const dot = src.lastIndexOf(".");
  return `${src.slice(0, dot)}-${width}w${src.slice(dot)}`;
}

/**
 * Image from config. Lazy by default; pass `priority` for the one image at
 * the top of the page (hero) so it loads first. Size it with CSS
 * (aspect ratio + object-cover) so the layout never jumps.
 *
 * Local photos get a srcset of the smaller copies made by `npm run sync`;
 * `sizes` tells the browser how wide the image is shown, so phones download
 * a small file. Default: full viewport width.
 */
export function Img({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const info: ImageInfo | undefined = IMAGES[src];
  const srcSet = info?.variants.length
    ? [...info.variants.map((w) => `${variantSrc(src, w)} ${w}w`), `${src} ${info.width}w`].join(", ")
    : undefined;
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={info?.width}
      height={info?.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={cn("block", className)}
    />
  );
}
