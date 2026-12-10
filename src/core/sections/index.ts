/**
 * Every section the engine ships, by key. Each lives in its own folder and
 * exports a SectionDefinition (variants + when to hide it). To add a design
 * for a section, add a variant there; to add a section, add a folder and
 * register it here, then place it in a preset.
 */
import type { SectionRegistry } from "@/core/lib/section-registry";
import { aboutSection } from "@/core/sections/about";
import { appointmentSection } from "@/core/sections/appointment";
import { chambersSection } from "@/core/sections/chambers";
import { contactSection } from "@/core/sections/contact";
import { faqSection } from "@/core/sections/faq";
import { footerSection } from "@/core/sections/footer";
import { gallerySection } from "@/core/sections/gallery";
import { heroSection } from "@/core/sections/hero";
import { navbarSection } from "@/core/sections/navbar";
import { qualificationsSection } from "@/core/sections/qualifications";
import { servicesSection } from "@/core/sections/services";
import { testimonialsSection } from "@/core/sections/testimonials";

export const coreSections: SectionRegistry = {
  navbar: navbarSection,
  hero: heroSection,
  about: aboutSection,
  services: servicesSection,
  chambers: chambersSection,
  appointment: appointmentSection,
  qualifications: qualificationsSection,
  testimonials: testimonialsSection,
  gallery: gallerySection,
  faq: faqSection,
  contact: contactSection,
  footer: footerSection,
};
