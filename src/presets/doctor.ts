import type { PresetDefinition } from "@/presets/types";

/** Doctor / specialist website (Bangladesh-first: chambers and serial booking). */
export const doctorPreset: PresetDefinition = {
  id: "doctor",
  label: "Doctor",
  sections: [
    { key: "navbar" },
    { key: "hero", variant: "split" },
    { key: "about" },
    { key: "services", variant: "cards" },
    { key: "chambers" },
    { key: "appointment" },
    { key: "qualifications" },
    { key: "testimonials" },
    { key: "gallery" },
    { key: "faq" },
    { key: "contact" },
    { key: "footer" },
  ],
  nav: ["about", "services", "chambers", "qualifications", "faq", "contact"],
  strings: {
    "cta.book": { en: "Book serial", bn: "সিরিয়াল নিন" },
    "nav.services": { en: "Treatments", bn: "চিকিৎসাসমূহ" },
    "services.eyebrow": { en: "Treatments", bn: "চিকিৎসাসমূহ" },
    "services.title": { en: "Areas of treatment", bn: "যেসব রোগের চিকিৎসা দেওয়া হয়" },
    "appointment.title": { en: "How to get a serial", bn: "যেভাবে সিরিয়াল নেবেন" },
    "whatsapp.message": {
      en: "Hello, I would like to book a serial with {name}.",
      bn: "আসসালামু আলাইকুম, আমি {name}-এর সিরিয়াল নিতে চাই।",
    },
  },
};
