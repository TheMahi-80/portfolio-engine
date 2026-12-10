import type { SectionDefinition } from "@/core/lib/section-registry";
import { Testimonials } from "@/core/sections/testimonials/testimonials";

export const testimonialsSection: SectionDefinition = {
  variants: { default: Testimonials },
  hasContent: (c) => c.testimonials.length > 0,
};
