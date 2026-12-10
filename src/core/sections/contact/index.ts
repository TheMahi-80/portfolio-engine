import type { SectionDefinition } from "@/core/lib/section-registry";
import { Contact } from "@/core/sections/contact/contact";

export const contactSection: SectionDefinition = {
  variants: { default: Contact },
  hasContent: (c) =>
    !!(c.contact.phone || c.contact.whatsapp || c.contact.email || c.contact.address || c.chambers.length),
};
