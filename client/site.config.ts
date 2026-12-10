/**
 * ZONE 2: this client's website. The one file to edit per client.
 * Every field is explained in docs/CONFIG_REFERENCE.md.
 *
 * Text fields take either one string ("Same in every language") or
 * { en: "English", bn: "বাংলা" }. A missing `bn` falls back to English.
 * Images go in client/assets/ and are written as "/assets/<file name>".
 *
 * DEMO CLIENT: Karigor's public sales demo. Dr. Demo Rahman, the chambers and
 * the reviews are fictional, and the images in client/assets are generated
 * illustrations (no real people). For a new client, replace this file's
 * content and the files in client/assets (see docs/NEW_CLIENT.md).
 */
import type { SiteConfig } from "@/core/lib/schema";

export default {
  preset: "doctor",

  site: {
    url: "https://demo-doctor.pages.dev",
    languages: ["en", "bn"],
  },

  doctor: {
    name: { en: "Dr. Demo Rahman", bn: "ডা. ডেমো রহমান" },
    title: { en: "Medicine Specialist", bn: "মেডিসিন বিশেষজ্ঞ" },
    degrees: "MBBS, FCPS (Medicine)",
    bmdcReg: "A-00000",
    designation: { en: "Associate Professor, Demo Medical College", bn: "সহযোগী অধ্যাপক, ডেমো মেডিকেল কলেজ" },
    bio: {
      en: "Dr. Demo Rahman is a fictional medicine specialist created to preview the Karigor Portfolio Engine. He focuses on long-term conditions such as diabetes, high blood pressure and thyroid problems.\n\nHis approach is simple: listen carefully, explain clearly, and give every patient a plan they can follow at home.",
      bn: "ডা. ডেমো রহমান কারিগর পোর্টফোলিও ইঞ্জিন দেখানোর জন্য তৈরি একজন কাল্পনিক মেডিসিন বিশেষজ্ঞ। তিনি ডায়াবেটিস, উচ্চ রক্তচাপ ও থাইরয়েডের মতো দীর্ঘমেয়াদি রোগের চিকিৎসায় বিশেষ মনোযোগ দেন।\n\nতাঁর পদ্ধতি সহজ: মনোযোগ দিয়ে শোনা, পরিষ্কারভাবে বোঝানো এবং প্রত্যেক রোগীকে এমন পরিকল্পনা দেওয়া যা বাড়িতে মেনে চলা যায়।",
    },
    yearsExperience: 12,
    photo: "/assets/doctor-portrait.svg",
  },

  hero: {
    // Used by the "image-bg" hero layout (set layout.hero to "image-bg" to see it).
    image: "/assets/hero-clinic.svg",
    tagline: {
      en: "Clear, unhurried care for diabetes, blood pressure and everyday illness.",
      bn: "ডায়াবেটিস, উচ্চ রক্তচাপ ও সাধারণ অসুখে যত্নশীল ও বিস্তারিত চিকিৎসা।",
    },
  },

  theme: {
    primary: "#0E7C66",
    accent: "#F4B400",
    style: "modern",
    fontLatin: "Inter",
  },

  layout: {
    hero: "split",
    services: "cards",
  },

  chambers: [
    {
      name: { en: "Demo Specialized Hospital", bn: "ডেমো স্পেশালাইজড হাসপাতাল" },
      address: { en: "House 1, Road 1, Dhanmondi, Dhaka", bn: "বাড়ি ১, রোড ১, ধানমন্ডি, ঢাকা" },
      days: { en: "Sat–Wed", bn: "শনি–বুধ" },
      time: { en: "5pm–9pm", bn: "বিকাল ৫টা–রাত ৯টা" },
      serialPhone: "+8801000000001",
      photo: "/assets/chamber-dhanmondi.svg",
      note: { en: "Serials open from 10am on the same day.", bn: "একই দিন সকাল ১০টা থেকে সিরিয়াল দেওয়া হয়।" },
    },
    {
      name: { en: "Demo Diagnostic Centre", bn: "ডেমো ডায়াগনস্টিক সেন্টার" },
      address: { en: "Road 2, Mirpur 10, Dhaka", bn: "রোড ২, মিরপুর ১০, ঢাকা" },
      days: { en: "Thu", bn: "বৃহস্পতি" },
      time: { en: "3pm–6pm", bn: "বিকাল ৩টা–সন্ধ্যা ৬টা" },
      serialPhone: "+8801000000002",
      photo: "/assets/chamber-mirpur.svg",
      note: { en: "Report checks are usually seen first.", bn: "রিপোর্ট দেখানো রোগীদের সাধারণত আগে দেখা হয়।" },
    },
  ],

  services: [
    {
      title: { en: "Diabetes care", bn: "ডায়াবেটিস চিকিৎসা" },
      description: { en: "Diagnosis, medicine and diet plans, and regular sugar reviews.", bn: "রোগ নির্ণয়, ওষুধ ও খাদ্য পরিকল্পনা এবং নিয়মিত সুগার পর্যালোচনা।" },
      icon: "droplet",
    },
    {
      title: { en: "High blood pressure", bn: "উচ্চ রক্তচাপ" },
      description: { en: "Finding the cause and keeping pressure under control long term.", bn: "কারণ খুঁজে বের করা এবং দীর্ঘমেয়াদে রক্তচাপ নিয়ন্ত্রণে রাখা।" },
      icon: "heart-pulse",
    },
    {
      title: { en: "Thyroid problems", bn: "থাইরয়েড সমস্যা" },
      description: { en: "Hypo- and hyperthyroidism, with clear follow-up schedules.", bn: "হাইপো ও হাইপারথাইরয়েডিজম, নিয়মিত ফলো-আপসহ।" },
      icon: "activity",
    },
    {
      title: { en: "Fever and infections", bn: "জ্বর ও সংক্রমণ" },
      description: { en: "Dengue, typhoid, and seasonal fevers in adults.", bn: "প্রাপ্তবয়স্কদের ডেঙ্গু, টাইফয়েড ও মৌসুমি জ্বর।" },
      icon: "thermometer",
    },
    {
      title: { en: "Asthma and breathing", bn: "অ্যাজমা ও শ্বাসকষ্ট" },
      description: { en: "Inhaler technique, triggers, and long-term control.", bn: "ইনহেলার ব্যবহারের নিয়ম, ট্রিগার ও দীর্ঘমেয়াদি নিয়ন্ত্রণ।" },
      icon: "wind",
    },
    {
      title: { en: "Health check-ups", bn: "হেলথ চেকআপ" },
      description: { en: "Yearly check-ups and test reviews for the whole family.", bn: "পুরো পরিবারের জন্য বার্ষিক চেকআপ ও টেস্ট রিপোর্ট পর্যালোচনা।" },
      icon: "clipboard-plus",
    },
  ],

  qualifications: [
    { degree: "FCPS (Medicine)", institution: { en: "Bangladesh College of Physicians and Surgeons", bn: "বাংলাদেশ কলেজ অব ফিজিশিয়ানস অ্যান্ড সার্জনস" }, year: "2016" },
    { degree: "MBBS", institution: { en: "Demo Medical College, Dhaka", bn: "ডেমো মেডিকেল কলেজ, ঢাকা" }, year: "2009" },
  ],

  experience: [
    { role: { en: "Associate Professor of Medicine", bn: "মেডিসিন বিভাগের সহযোগী অধ্যাপক" }, place: { en: "Demo Medical College", bn: "ডেমো মেডিকেল কলেজ" }, period: { en: "2021 – present", bn: "২০২১ – বর্তমান" } },
    { role: { en: "Assistant Professor of Medicine", bn: "মেডিসিন বিভাগের সহকারী অধ্যাপক" }, place: { en: "Demo Medical College", bn: "ডেমো মেডিকেল কলেজ" }, period: "2017 – 2021" },
    { role: { en: "Medical Officer", bn: "মেডিকেল অফিসার" }, place: { en: "Upazila Health Complex, Demo", bn: "উপজেলা স্বাস্থ্য কমপ্লেক্স, ডেমো" }, period: "2010 – 2014" },
  ],

  testimonials: [
    {
      name: { en: "Sample patient A.", bn: "নমুনা রোগী ক." },
      role: { en: "Diabetes patient", bn: "ডায়াবেটিস রোগী" },
      text: { en: "He explained my reports patiently and my sugar has been under control since.", bn: "তিনি ধৈর্য নিয়ে রিপোর্ট বুঝিয়ে দিয়েছেন, তারপর থেকে আমার সুগার নিয়ন্ত্রণে আছে।" },
      rating: 5,
    },
    {
      name: { en: "Sample patient B.", bn: "নমুনা রোগী খ." },
      text: { en: "Getting a serial on WhatsApp was easy, and the chamber ran on time.", bn: "হোয়াটসঅ্যাপে সিরিয়াল নেওয়া সহজ ছিল, আর চেম্বারও সময়মতো চলেছে।" },
      rating: 5,
    },
    {
      name: { en: "Sample patient C.", bn: "নমুনা রোগী গ." },
      role: { en: "Family check-up", bn: "পারিবারিক চেকআপ" },
      text: { en: "Clear advice for my parents, with a diet chart we could actually follow.", bn: "আমার বাবা-মায়ের জন্য পরিষ্কার পরামর্শ, আর এমন খাদ্যতালিকা যা সত্যিই মেনে চলা যায়।" },
      rating: 4,
    },
  ],

  faq: [
    {
      q: { en: "How do I get a serial?", bn: "কীভাবে সিরিয়াল নেব?" },
      a: { en: "Call the serial number of the chamber you want to visit, or send a WhatsApp message with the patient's name and age.", bn: "যে চেম্বারে দেখাতে চান সেই চেম্বারের সিরিয়াল নম্বরে কল করুন, অথবা রোগীর নাম ও বয়স লিখে হোয়াটসঅ্যাপে মেসেজ দিন।" },
    },
    {
      q: { en: "What should I bring?", bn: "সঙ্গে কী আনতে হবে?" },
      a: { en: "Bring your previous prescriptions, recent test reports and the medicines you are taking.", bn: "আগের প্রেসক্রিপশন, সাম্প্রতিক টেস্ট রিপোর্ট এবং যে ওষুধগুলো খাচ্ছেন সেগুলো সঙ্গে আনুন।" },
    },
    {
      q: { en: "Can I show reports after the visit?", bn: "দেখানোর পরে কি রিপোর্ট দেখাতে পারব?" },
      a: { en: "Yes. Report checks within 7 days of your visit are usually free. Please confirm when you book.", bn: "হ্যাঁ। সাধারণত দেখানোর ৭ দিনের মধ্যে রিপোর্ট দেখানো ফ্রি। সিরিয়াল নেওয়ার সময় নিশ্চিত হয়ে নিন।" },
    },
    {
      q: { en: "Is the chamber open on public holidays?", bn: "সরকারি ছুটির দিনে কি চেম্বার খোলা থাকে?" },
      a: { en: "Usually not. Call the chamber before you come.", bn: "সাধারণত না। আসার আগে চেম্বারে কল করে নিন।" },
    },
  ],

  gallery: [
    { src: "/assets/gallery-reception.svg", alt: { en: "Illustration of a chamber reception desk", bn: "চেম্বারের রিসেপশন ডেস্কের ছবি (অলংকরণ)" }, caption: { en: "Reception", bn: "রিসেপশন" } },
    { src: "/assets/gallery-consultation.svg", alt: { en: "Illustration of a consultation room", bn: "রোগী দেখার কক্ষের ছবি (অলংকরণ)" }, caption: { en: "Consultation room", bn: "রোগী দেখার কক্ষ" } },
    { src: "/assets/gallery-waiting.svg", alt: { en: "Illustration of a patient waiting area", bn: "রোগীদের অপেক্ষার জায়গার ছবি (অলংকরণ)" }, caption: { en: "Waiting area", bn: "অপেক্ষার জায়গা" } },
    { src: "/assets/gallery-lab.svg", alt: { en: "Illustration of a diagnostic lab counter", bn: "ডায়াগনস্টিক ল্যাবের ছবি (অলংকরণ)" }, caption: { en: "Diagnostic lab", bn: "ডায়াগনস্টিক ল্যাব" } },
    { src: "/assets/gallery-desk.svg", alt: { en: "Illustration of a prescription pad and stethoscope", bn: "প্রেসক্রিপশন প্যাড ও স্টেথোস্কোপের ছবি (অলংকরণ)" }, caption: { en: "Every visit ends with a written plan", bn: "প্রতিবার লিখিত চিকিৎসা পরিকল্পনা" } },
    { src: "/assets/gallery-certificates.svg", alt: { en: "Illustration of framed certificates on a wall", bn: "দেয়ালে বাঁধানো সনদের ছবি (অলংকরণ)" }, caption: { en: "Training and certificates", bn: "প্রশিক্ষণ ও সনদ" } },
  ],

  // Karigor's own number, so doctors who try the buttons reach the agency.
  // (The chamber serial numbers above are placeholders on the unassigned 010 prefix.)
  contact: {
    whatsapp: "+8801334826547",
    phone: "+8801334826547",
    email: "hello@example.com",
  },

  socials: {
    facebook: "https://www.facebook.com/karigor.agency",
  },
} satisfies SiteConfig;
