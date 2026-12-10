import type { SectionDefinition } from "@/core/lib/section-registry";
import { HeroCentered } from "@/core/sections/hero/centered";
import { HeroImageBg } from "@/core/sections/hero/image-bg";
import { HeroSplit } from "@/core/sections/hero/split";

export const heroSection: SectionDefinition = {
  variants: { split: HeroSplit, centered: HeroCentered, "image-bg": HeroImageBg },
};
