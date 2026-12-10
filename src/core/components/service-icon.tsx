import {
  Accessibility, Activity, Ambulance, Apple, Baby, Bandage, Bone, Brain, CalendarCheck, ClipboardList,
  ClipboardPlus, Cross, Dna, Droplet, Droplets, Ear, Eye, Footprints, HandHeart, Heart, HeartPulse, Hospital,
  Microscope, PersonStanding, Pill, PillBottle, Radiation, Ribbon, Salad, Scale, ScanFace, ScanHeart,
  ShieldPlus, Smile, Stethoscope, Syringe, Tablets, TestTube, TestTubes, Thermometer, UserRoundStethoscope,
  Venus, Video, Weight, Wind, type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/core/lib/icon-names";

// Record type = TypeScript fails if a name in icon-names.ts has no icon here.
const ICONS: Record<ServiceIconName, LucideIcon> = {
  stethoscope: Stethoscope,
  "user-round-stethoscope": UserRoundStethoscope,
  "heart-pulse": HeartPulse,
  heart: Heart,
  "hand-heart": HandHeart,
  activity: Activity,
  "scan-heart": ScanHeart,
  brain: Brain,
  eye: Eye,
  ear: Ear,
  bone: Bone,
  baby: Baby,
  smile: Smile,
  venus: Venus,
  accessibility: Accessibility,
  "person-standing": PersonStanding,
  footprints: Footprints,
  wind: Wind,
  pill: Pill,
  "pill-bottle": PillBottle,
  tablets: Tablets,
  syringe: Syringe,
  droplet: Droplet,
  droplets: Droplets,
  thermometer: Thermometer,
  microscope: Microscope,
  "test-tube": TestTube,
  "test-tubes": TestTubes,
  dna: Dna,
  radiation: Radiation,
  "scan-face": ScanFace,
  bandage: Bandage,
  cross: Cross,
  "shield-plus": ShieldPlus,
  "clipboard-plus": ClipboardPlus,
  "clipboard-list": ClipboardList,
  "calendar-check": CalendarCheck,
  hospital: Hospital,
  ambulance: Ambulance,
  apple: Apple,
  salad: Salad,
  weight: Weight,
  scale: Scale,
  ribbon: Ribbon,
  video: Video,
};

/** Decorative icon for a service, chosen by name in the config. */
export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className={className ?? "size-6"} strokeWidth={1.75} />;
}
