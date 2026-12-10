import type { SectionDefinition } from "@/core/lib/section-registry";
import { Gallery } from "@/core/sections/gallery/gallery";

export const gallerySection: SectionDefinition = {
  variants: { default: Gallery },
  hasContent: (c) => c.gallery.length > 0,
};
