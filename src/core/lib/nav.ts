/**
 * Navbar/footer links and the main "book" call to action, derived from the
 * preset's nav list and the sections actually shown on the page.
 */
import type { I18n } from "@/core/i18n";
import { UI_STRINGS, type UiStringKey } from "@/core/i18n/strings";
import { primaryPhone, telHref, whatsappHref } from "@/core/lib/contact";
import type { ResolvedConfig } from "@/core/lib/schema";
import { customSections } from "@/custom/sections";
import { presets } from "@/presets";

export interface NavItem {
  href: string;
  label: string;
}

export function getNavItems(config: ResolvedConfig, visible: readonly string[], i18n: I18n): NavItem[] {
  const items: NavItem[] = [];
  for (const key of presets[config.preset].nav) {
    const uiKey = `nav.${key}`;
    if (visible.includes(key) && uiKey in UI_STRINGS) {
      items.push({ href: `#${key}`, label: i18n.ui(uiKey as UiStringKey) });
    }
  }
  // Custom sections opt in to the nav by giving a navLabel.
  for (const [key, def] of Object.entries(customSections)) {
    if (def.navLabel && visible.includes(key) && !items.some((i) => i.href === `#${key}`)) {
      items.push({ href: `#${key}`, label: i18n.t(def.navLabel) });
    }
  }
  return items;
}

export interface BookAction {
  href: string;
  label: string;
  external: boolean;
}

/**
 * Where "Book serial" goes: the appointment section, else the chambers
 * list, else a direct call, else WhatsApp.
 */
export function getBookAction(config: ResolvedConfig, visible: readonly string[], i18n: I18n): BookAction | undefined {
  const label = i18n.ui("cta.book");
  if (visible.includes("appointment")) return { href: "#appointment", label, external: false };
  if (visible.includes("chambers")) return { href: "#chambers", label, external: false };
  const phone = primaryPhone(config);
  if (phone) return { href: telHref(phone), label, external: false };
  if (config.contact.whatsapp) {
    const message = i18n.ui("whatsapp.message", { name: i18n.t(config.doctor.name) });
    return { href: whatsappHref(config.contact.whatsapp, message), label, external: true };
  }
  return undefined;
}
