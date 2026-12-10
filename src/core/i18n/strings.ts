/**
 * Generic UI labels in every language. Client content never goes here; it
 * lives in client/site.config.ts.
 *
 * Override order (later wins): these defaults → the preset's `strings`
 * (src/presets/*.ts) → the client's `strings` in site.config.ts.
 *
 * `{name}`-style placeholders are filled by ui(key, vars).
 * Pure data: the Zod schema imports the key list.
 */
export const UI_STRINGS = {
  // Navigation
  "nav.about": { en: "About", bn: "পরিচিতি" },
  "nav.services": { en: "Services", bn: "সেবাসমূহ" },
  "nav.chambers": { en: "Chambers", bn: "চেম্বার" },
  "nav.appointment": { en: "Appointment", bn: "অ্যাপয়েন্টমেন্ট" },
  "nav.qualifications": { en: "Qualifications", bn: "যোগ্যতা" },
  "nav.testimonials": { en: "Reviews", bn: "রোগীদের মতামত" },
  "nav.gallery": { en: "Gallery", bn: "গ্যালারি" },
  "nav.faq": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.menu": { en: "Menu", bn: "মেনু" },
  "nav.openMenu": { en: "Open menu", bn: "মেনু খুলুন" },
  "nav.closeMenu": { en: "Close menu", bn: "মেনু বন্ধ করুন" },
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.skipToContent": { en: "Skip to main content", bn: "মূল অংশে যান" },

  // Calls to action
  "cta.book": { en: "Book appointment", bn: "অ্যাপয়েন্টমেন্ট নিন" },
  "cta.call": { en: "Call now", bn: "কল করুন" },
  "cta.callForSerial": { en: "Call for serial", bn: "সিরিয়ালের জন্য কল করুন" },
  "cta.whatsapp": { en: "WhatsApp", bn: "হোয়াটসঅ্যাপ" },
  "cta.whatsappUs": { en: "Message on WhatsApp", bn: "হোয়াটসঅ্যাপে মেসেজ দিন" },
  "cta.directions": { en: "Get directions", bn: "লোকেশন দেখুন" },
  "cta.email": { en: "Send an email", bn: "ইমেইল করুন" },
  "whatsapp.message": {
    en: "Hello, I would like to book an appointment with {name}.",
    bn: "আসসালামু আলাইকুম, আমি {name}-এর অ্যাপয়েন্টমেন্ট নিতে চাই।",
  },
  "whatsapp.floatLabel": { en: "Chat on WhatsApp", bn: "হোয়াটসঅ্যাপে কথা বলুন" },

  // Language switcher
  "lang.label": { en: "Language", bn: "ভাষা" },
  "lang.en": { en: "English", bn: "English" },
  "lang.bn": { en: "বাংলা", bn: "বাংলা" },
  "lang.enShort": { en: "EN", bn: "EN" },
  "lang.bnShort": { en: "বাং", bn: "বাং" },

  // Doctor facts
  "doctor.bmdc": { en: "BMDC Reg. No.", bn: "বিএমডিসি রেজি. নং" },
  "doctor.yearsExperience": { en: "{count}+ years of experience", bn: "{count}+ বছরের অভিজ্ঞতা" },

  // Footer
  "footer.quickLinks": { en: "Quick links", bn: "দ্রুত লিংক" },
  "footer.contact": { en: "Contact", bn: "যোগাযোগ" },
  "footer.followUs": { en: "Follow", bn: "ফলো করুন" },
  "footer.rights": { en: "All rights reserved.", bn: "সর্বস্বত্ব সংরক্ষিত।" },
  "footer.websiteBy": { en: "Website by", bn: "ওয়েবসাইট তৈরি করেছে" },
  "footer.disclaimer": {
    en: "Information on this website is not a substitute for a medical consultation.",
    bn: "এই ওয়েবসাইটের তথ্য চিকিৎসকের পরামর্শের বিকল্প নয়।",
  },

  // Social networks (accessible names for icon links)
  "social.facebook": { en: "Facebook", bn: "ফেসবুক" },
  "social.youtube": { en: "YouTube", bn: "ইউটিউব" },
  "social.linkedin": { en: "LinkedIn", bn: "লিংকডইন" },
  "social.instagram": { en: "Instagram", bn: "ইনস্টাগ্রাম" },

  // Hero
  "hero.factYears": { en: "Years of experience", bn: "বছরের অভিজ্ঞতা" },
  "hero.factChambers": { en: "Chambers", bn: "চেম্বার" },
  "hero.schedule": { en: "Chamber hours", bn: "চেম্বারের সময়" },

  // About
  "about.eyebrow": { en: "About", bn: "পরিচিতি" },
  "about.title": { en: "Meet {name}", bn: "{name} সম্পর্কে জানুন" },
  "about.designation": { en: "Current position", bn: "বর্তমান পদ" },
  "about.degrees": { en: "Degrees", bn: "ডিগ্রি" },

  // Services
  "services.eyebrow": { en: "Services", bn: "সেবাসমূহ" },
  "services.title": { en: "What we offer", bn: "আমাদের সেবা" },
  "services.intro": { en: "", bn: "" },

  // Chambers
  "chambers.eyebrow": { en: "Chambers", bn: "চেম্বার" },
  "chambers.title": { en: "Where to consult", bn: "কোথায় দেখাবেন" },
  "chambers.intro": {
    en: "Call the chamber for a serial. Schedules can change on public holidays, so please confirm before you come.",
    bn: "সিরিয়ালের জন্য চেম্বারে কল করুন। সরকারি ছুটির দিনে সময়সূচি বদলাতে পারে, তাই আসার আগে নিশ্চিত হয়ে নিন।",
  },
  "chambers.days": { en: "Days", bn: "বার" },
  "chambers.time": { en: "Time", bn: "সময়" },
  "chambers.serial": { en: "Serial number", bn: "সিরিয়াল নম্বর" },

  // Appointment
  "appointment.eyebrow": { en: "Appointment", bn: "অ্যাপয়েন্টমেন্ট" },
  "appointment.title": { en: "How to book", bn: "যেভাবে অ্যাপয়েন্টমেন্ট নেবেন" },
  "appointment.step1.title": { en: "Call or WhatsApp", bn: "কল বা হোয়াটসঅ্যাপ করুন" },
  "appointment.step1.text": {
    en: "Call the chamber's number or send a message on WhatsApp.",
    bn: "চেম্বারের নম্বরে কল করুন অথবা হোয়াটসঅ্যাপে মেসেজ দিন।",
  },
  "appointment.step2.title": { en: "Share patient details", bn: "রোগীর তথ্য দিন" },
  "appointment.step2.text": {
    en: "Tell us the patient's name, age, and the chamber and day you prefer.",
    bn: "রোগীর নাম, বয়স এবং কোন চেম্বারে কোন দিন দেখাতে চান তা জানান।",
  },
  "appointment.step3.title": { en: "Come on your day", bn: "নির্ধারিত দিনে আসুন" },
  "appointment.step3.text": {
    en: "Arrive a little early and bring previous prescriptions and test reports.",
    bn: "একটু আগে আসুন এবং আগের প্রেসক্রিপশন ও টেস্ট রিপোর্ট সঙ্গে আনুন।",
  },

  // Qualifications
  "qualifications.eyebrow": { en: "Qualifications", bn: "যোগ্যতা" },
  "qualifications.title": { en: "Education and experience", bn: "শিক্ষা ও অভিজ্ঞতা" },
  "qualifications.education": { en: "Education", bn: "শিক্ষাগত যোগ্যতা" },
  "qualifications.experience": { en: "Experience", bn: "কর্মঅভিজ্ঞতা" },

  // Testimonials
  "testimonials.eyebrow": { en: "Reviews", bn: "মতামত" },
  "testimonials.title": { en: "What patients say", bn: "রোগীরা যা বলেন" },
  "testimonials.rating": { en: "{count} out of 5 stars", bn: "৫-এর মধ্যে {count} তারা" },

  // Gallery
  "gallery.eyebrow": { en: "Gallery", bn: "গ্যালারি" },
  "gallery.title": { en: "A look inside", bn: "এক নজরে" },

  // FAQ
  "faq.eyebrow": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "faq.title": { en: "Common questions", bn: "সাধারণ জিজ্ঞাসা" },
  "faq.intro": {
    en: "Didn't find your answer? Call or send a message on WhatsApp.",
    bn: "উত্তর খুঁজে না পেলে কল করুন অথবা হোয়াটসঅ্যাপে মেসেজ দিন।",
  },

  // Contact
  "contact.eyebrow": { en: "Contact", bn: "যোগাযোগ" },
  "contact.title": { en: "Get in touch", bn: "যোগাযোগ করুন" },
  "contact.intro": {
    en: "Call for a serial or send a message on WhatsApp. We reply during chamber hours.",
    bn: "সিরিয়ালের জন্য কল করুন অথবা হোয়াটসঅ্যাপে মেসেজ দিন। চেম্বারের সময়ে উত্তর দেওয়া হয়।",
  },
  "contact.emergency": {
    en: "In an emergency, go to the nearest hospital or call 999.",
    bn: "জরুরি প্রয়োজনে নিকটস্থ হাসপাতালে যান অথবা ৯৯৯-এ কল করুন।",
  },
  "contact.phone": { en: "Phone", bn: "ফোন" },
  "contact.whatsapp": { en: "WhatsApp", bn: "হোয়াটসঅ্যাপ" },
  "contact.email": { en: "Email", bn: "ইমেইল" },
  "contact.address": { en: "Address", bn: "ঠিকানা" },
  "contact.locations": { en: "Chamber locations", bn: "চেম্বারের ঠিকানা" },
  "contact.mapTitle": { en: "Map", bn: "ম্যাপ" },

  // Search results (used when seo.description isn't set)
  "seo.description": {
    en: "{name}, {title}, {degrees}.{chambers} Call or WhatsApp for a serial.",
    bn: "{name}, {title}, {degrees}।{chambers} সিরিয়ালের জন্য কল বা হোয়াটসঅ্যাপ করুন।",
  },
  "seo.chambers": { en: " Consults at {list}.", bn: " চেম্বার: {list}।" },

  // 404
  "notFound.title": { en: "This page doesn't exist", bn: "পেজটি খুঁজে পাওয়া যায়নি" },
  "notFound.back": { en: "Go to the home page", bn: "হোম পেজে ফিরে যান" },

  // Misc
  "common.opensInNewTab": { en: "(opens in a new tab)", bn: "(নতুন ট্যাবে খুলবে)" },
} as const satisfies Record<string, { en: string; bn: string }>;

export type UiStringKey = keyof typeof UI_STRINGS;
export const UI_STRING_KEYS = Object.keys(UI_STRINGS) as [UiStringKey, ...UiStringKey[]];
