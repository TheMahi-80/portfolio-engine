/**
 * Contact links. There is no backend, so every "action" on the site is a
 * tel:, wa.me, mailto: or Google Maps link built here.
 */
import type { ResolvedConfig } from "@/core/lib/schema";

/**
 * Digits only, in international form. Local Bangladeshi numbers get +880:
 * "01712345678" → "8801712345678", "02-9661234" → "88029661234"
 * (leading 0 dropped). "00…" international prefixes are stripped.
 */
export function internationalDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (/^0[1-9]/.test(digits)) return `880${digits.slice(1)}`;
  return digits;
}

export function telHref(phone: string): string {
  return `tel:+${internationalDigits(phone)}`;
}

export function whatsappHref(phone: string, message?: string): string {
  const base = `https://wa.me/${internationalDigits(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoHref(email: string): string {
  return `mailto:${email}`;
}

/** A readable phone number: "+880 1712-345678" for Bangladeshi mobiles. */
export function formatPhone(phone: string): string {
  const digits = internationalDigits(phone);
  const bd = /^880(1\d{3})(\d{6})$/.exec(digits);
  return bd ? `+880 ${bd[1]}-${bd[2]}` : phone.trim();
}

/** Google Maps search link when a chamber has no mapUrl. */
export function mapsSearchHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * The number behind generic "Call" buttons: contact.phone, else the first
 * chamber's serial number, else the WhatsApp number.
 */
export function primaryPhone(config: ResolvedConfig): string | undefined {
  return config.contact.phone ?? config.chambers.find((c) => c.serialPhone)?.serialPhone ?? config.contact.whatsapp;
}
