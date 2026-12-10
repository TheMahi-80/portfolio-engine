/**
 * Icons a client can pick for services (`services[].icon`).
 * Names are lucide.dev icon names in kebab-case. A curated list keeps the
 * config documentable and stops typos from shipping an empty icon. The
 * component that maps names to lucide-react icons lives in core/components.
 *
 * Pure data: the Zod schema imports this list.
 */
export const SERVICE_ICON_NAMES = [
  "stethoscope",
  "user-round-stethoscope",
  "heart-pulse",
  "heart",
  "hand-heart",
  "activity",
  "scan-heart",
  "brain",
  "eye",
  "ear",
  "bone",
  "baby",
  "smile",
  "venus",
  "accessibility",
  "person-standing",
  "footprints",
  "wind",
  "pill",
  "pill-bottle",
  "tablets",
  "syringe",
  "droplet",
  "droplets",
  "thermometer",
  "microscope",
  "test-tube",
  "test-tubes",
  "dna",
  "radiation",
  "scan-face",
  "bandage",
  "cross",
  "shield-plus",
  "clipboard-plus",
  "clipboard-list",
  "calendar-check",
  "hospital",
  "ambulance",
  "apple",
  "salad",
  "weight",
  "scale",
  "ribbon",
  "video",
] as const;

export type ServiceIconName = (typeof SERVICE_ICON_NAMES)[number];
