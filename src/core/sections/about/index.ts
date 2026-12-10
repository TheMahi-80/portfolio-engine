import type { SectionDefinition } from "@/core/lib/section-registry";
import { About } from "@/core/sections/about/about";

export const aboutSection: SectionDefinition = {
  variants: { default: About },
  hasContent: (c) => !!(c.doctor.bio || c.doctor.designation || c.doctor.yearsExperience),
};
