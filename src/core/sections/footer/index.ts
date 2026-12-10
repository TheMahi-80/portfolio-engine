import type { SectionDefinition } from "@/core/lib/section-registry";
import { Footer } from "@/core/sections/footer/footer";

export const footerSection: SectionDefinition = {
  region: "footer",
  variants: { default: Footer },
};
