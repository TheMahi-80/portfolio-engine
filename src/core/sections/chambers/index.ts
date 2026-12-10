import type { SectionDefinition } from "@/core/lib/section-registry";
import { Chambers } from "@/core/sections/chambers/chambers";

export const chambersSection: SectionDefinition = {
  variants: { default: Chambers },
  hasContent: (c) => c.chambers.length > 0,
};
