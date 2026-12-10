import type { UiStringKey } from "@/core/i18n/strings";
import type { PresetId } from "@/core/lib/schema";

/**
 * A preset turns the generic engine into a niche product (doctor,
 * restaurant, engineer, ...). Adding a niche means: build any new sections
 * in src/core/sections, register them in core/sections/index.ts, write a
 * preset file here, and add its id to PRESET_IDS in core/lib/schema.ts.
 */
export interface PresetDefinition {
  id: PresetId;
  /** Human name, for docs and logs. */
  label: string;
  /** Sections in page order, with the default design for each. */
  sections: ReadonlyArray<{ key: string; variant?: string }>;
  /** Sections linked from the navbar, in order (hidden ones are skipped). */
  nav: readonly string[];
  /** Niche wording for UI labels, overriding src/core/i18n/strings.ts. */
  strings?: Partial<Record<UiStringKey, { en: string; bn?: string }>>;
}
