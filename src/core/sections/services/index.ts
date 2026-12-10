import type { SectionDefinition } from "@/core/lib/section-registry";
import { ServicesCards, ServicesIcons, ServicesList } from "@/core/sections/services/services";

export const servicesSection: SectionDefinition = {
  variants: { cards: ServicesCards, list: ServicesList, icons: ServicesIcons },
  hasContent: (c) => c.services.length > 0,
};
