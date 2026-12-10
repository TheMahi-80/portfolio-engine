import type { PresetId } from "@/core/lib/schema";
import { doctorPreset } from "@/presets/doctor";
import type { PresetDefinition } from "@/presets/types";

export const presets: Record<PresetId, PresetDefinition> = {
  doctor: doctorPreset,
};
