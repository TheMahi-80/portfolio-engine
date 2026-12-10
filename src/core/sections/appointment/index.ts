import type { SectionDefinition } from "@/core/lib/section-registry";
import { Appointment } from "@/core/sections/appointment/appointment";

export const appointmentSection: SectionDefinition = {
  variants: { default: Appointment },
  hasContent: (c) => !!(c.contact.phone || c.contact.whatsapp || c.chambers.some((ch) => ch.serialPhone)),
};
