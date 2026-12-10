import { Navbar } from "@/core/components/navbar";
import type { SectionDefinition } from "@/core/lib/section-registry";

export const navbarSection: SectionDefinition = {
  region: "header",
  variants: { default: Navbar },
};
