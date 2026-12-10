import type { SectionDefinition } from "@/core/lib/section-registry";
import { Faq } from "@/core/sections/faq/faq";

export const faqSection: SectionDefinition = {
  variants: { default: Faq },
  hasContent: (c) => c.faq.length > 0,
};
