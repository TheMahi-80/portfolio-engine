import type { SectionDefinition } from "@/core/lib/section-registry";
import { Qualifications } from "@/core/sections/qualifications/qualifications";

export const qualificationsSection: SectionDefinition = {
  variants: { default: Qualifications },
  hasContent: (c) => c.qualifications.length > 0 || c.experience.length > 0,
};
