import { WhatsAppIcon } from "@/core/components/brand-icons";
import type { I18n } from "@/core/i18n";
import { whatsappHref } from "@/core/lib/contact";
import type { ResolvedConfig } from "@/core/lib/schema";

/** Floating WhatsApp button (features.whatsappButton + contact.whatsapp). No JavaScript. */
export function WhatsAppFloat({ config, i18n }: { config: ResolvedConfig; i18n: I18n }) {
  const number = config.contact.whatsapp;
  if (!config.features.whatsappButton || !number) return null;
  const message = i18n.ui("whatsapp.message", { name: i18n.t(config.doctor.name) });
  return (
    <a
      href={whatsappHref(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-whatsapp-hover sm:right-6 sm:bottom-6 print:hidden"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">
        {i18n.ui("whatsapp.floatLabel")} {i18n.ui("common.opensInNewTab")}
      </span>
    </a>
  );
}
