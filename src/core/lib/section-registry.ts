/**
 * Section registry: maps section keys ("hero", "chambers", ...) and variant
 * names ("split", "cards", ...) to components, and works out the final list
 * of sections for a page:
 *
 *   preset order → client's layout.sections / layout.hide → src/custom
 *   additions and replacements → drop sections whose data is empty.
 */
import type { ComponentType } from "react";
import type { I18n } from "@/core/i18n";
import { coreSections } from "@/core/sections";
import { ConfigError } from "@/core/lib/validate-config";
import type { Lang, Localized, ResolvedConfig } from "@/core/lib/schema";
import { presets } from "@/presets";
import { customSections } from "@/custom/sections";

/** Props every section component receives. */
export interface SectionProps {
  config: ResolvedConfig;
  lang: Lang;
  defaultLang: Lang;
  /** Translation helpers for `lang`: i18n.t(field), i18n.ui(key), i18n.digits(n). */
  i18n: I18n;
  /** Key of this section, e.g. "hero"; also used as the anchor id. */
  sectionKey: string;
  variant: string;
  /** Keys of every section shown on this page, in order (for nav links). */
  visibleSections: readonly string[];
}

export type SectionComponent = ComponentType<SectionProps>;

export interface SectionDefinition {
  /** Variant name → component. A section with one design has one entry. */
  variants: Record<string, SectionComponent>;
  /** Page region. Defaults to "main". */
  region?: "header" | "main" | "footer";
  /** Return false to hide the section automatically (e.g. an empty list). */
  hasContent?: (config: ResolvedConfig) => boolean;
  /** Navbar/footer link label. Built-in sections use "nav.<key>" UI strings instead. */
  navLabel?: Localized;
}

export type SectionRegistry = Record<string, SectionDefinition>;

/** A section from src/custom. Same key as a core section = replaces it. */
export interface CustomSectionDefinition extends SectionDefinition {
  /**
   * Where a NEW section goes when the client config doesn't set
   * layout.sections. Without it the section is added before the footer.
   */
  placement?: { after: string } | { before: string };
}

export type CustomSections = Record<string, CustomSectionDefinition>;

export interface ResolvedSection {
  key: string;
  variant: string;
  region: NonNullable<SectionDefinition["region"]>;
  Component: SectionComponent;
}

/** Variant names the client can pick per section in `layout`. */
type LayoutVariantKey = "hero" | "services";
const VARIANT_KEYS: readonly LayoutVariantKey[] = ["hero", "services"];

export function resolveSections(
  config: ResolvedConfig,
  custom: CustomSections = customSections,
): ResolvedSection[] {
  const preset = presets[config.preset];
  const registry: SectionRegistry = { ...coreSections, ...custom };
  const known = Object.keys(registry);
  const problems: string[] = [];

  // 1. Order: the client's explicit list, or the preset order plus custom additions.
  let order: string[];
  if (config.layout.sections) {
    order = config.layout.sections;
  } else {
    order = preset.sections.map((s) => s.key);
    for (const [key, def] of Object.entries(custom)) {
      if (order.includes(key)) continue; // replacement: keeps its slot
      const anchor = def.placement && ("after" in def.placement ? def.placement.after : def.placement.before);
      const at = anchor ? order.indexOf(anchor) : -1;
      if (at === -1) {
        const footer = order.indexOf("footer");
        order.splice(footer === -1 ? order.length : footer, 0, key);
      } else {
        order.splice(def.placement && "after" in def.placement ? at + 1 : at, 0, key);
      }
    }
  }

  const unknown = (list: string[], field: string) =>
    list.forEach((key, i) => {
      if (!registry[key]) {
        problems.push(
          `layout.${field}[${i}]\n     Unknown section "${key}". Available sections: ${known.join(", ")}.`,
        );
      }
    });
  unknown(order, "sections");
  unknown(config.layout.hide, "hide");
  if (problems.length) throw new ConfigError(problems);

  // 2. Variants, visibility.
  const resolved: ResolvedSection[] = [];
  for (const key of [...new Set(order)]) {
    if (config.layout.hide.includes(key)) continue;
    const def = registry[key];
    if (!def || (def.hasContent && !def.hasContent(config))) continue;

    const requested =
      (VARIANT_KEYS as readonly string[]).includes(key)
        ? config.layout[key as LayoutVariantKey]
        : undefined;
    const presetDefault = preset.sections.find((s) => s.key === key)?.variant;
    const names = Object.keys(def.variants);
    // Custom replacements may not have the same variant names: use their first.
    const variant =
      [requested, presetDefault, "default"].find((v): v is string => !!v && v in def.variants) ?? names[0];
    const Component = variant ? def.variants[variant] : undefined;
    if (!variant || !Component) {
      throw new ConfigError([`layout.${key}\n     Section "${key}" has no variants registered.`]);
    }
    resolved.push({ key, variant, region: def.region ?? "main", Component });
  }
  return resolved;
}
