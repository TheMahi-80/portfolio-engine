import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/core/components/brand-icons";
import { ButtonLink } from "@/core/components/button";
import { Section } from "@/core/components/section";
import { primaryPhone, telHref, whatsappHref } from "@/core/lib/contact";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

const STEPS = [
  ["appointment.step1.title", "appointment.step1.text"],
  ["appointment.step2.title", "appointment.step2.text"],
  ["appointment.step3.title", "appointment.step3.text"],
] as const;

/** Brand-colored panel: three booking steps and the call/WhatsApp buttons. */
export function Appointment(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  const phone = primaryPhone(config);
  const { whatsapp } = config.contact;

  return (
    <Section id={sectionKey} labelledBy="appointment-title" tone={sectionTone(props)}>
      <div className="reveal relative isolate overflow-hidden rounded-card bg-primary px-6 py-12 text-on-primary [--focus-ring:var(--color-on-primary)] sm:px-12 sm:py-16">
        <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-on-primary/10" />
        <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-72 rounded-full bg-on-primary/5" />

        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wider uppercase">
            {i18n.ui("appointment.eyebrow")}
          </p>
          <h2 id="appointment-title" className="mt-3 text-display-2">
            {i18n.ui("appointment.title")}
          </h2>
        </div>

        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="flex gap-4 md:flex-col">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-on-primary/15 font-heading text-lg font-semibold ring-1 ring-on-primary/25"
              >
                {i18n.digits(i + 1)}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{i18n.ui(title)}</h3>
                <p className="mt-1.5 leading-relaxed">{i18n.ui(text)}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-on-primary/20 pt-8">
          {phone && (
            <ButtonLink href={telHref(phone)} variant="inverse" size="lg" icon={<Phone />}>
              {i18n.ui("cta.callForSerial")}
            </ButtonLink>
          )}
          {whatsapp && (
            <ButtonLink
              href={whatsappHref(whatsapp, i18n.ui("whatsapp.message", { name: i18n.t(config.doctor.name) }))}
              variant="whatsapp"
              size="lg"
              external
              newTabHint={i18n.ui("common.opensInNewTab")}
              icon={<WhatsAppIcon />}
            >
              {i18n.ui("cta.whatsappUs")}
            </ButtonLink>
          )}
        </div>
      </div>
    </Section>
  );
}
