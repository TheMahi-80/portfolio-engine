import { CalendarDays, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { ButtonLink } from "@/core/components/button";
import { Card } from "@/core/components/card";
import { Img } from "@/core/components/img";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import { cn } from "@/core/lib/cn";
import { formatPhone, mapsSearchHref, telHref } from "@/core/lib/contact";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

/**
 * One card per chamber: schedule up front, then a big "Call for serial"
 * button. Bangladeshi doctors often sit at 2–3 chambers; this is the
 * section patients use most.
 */
export function Chambers(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  const { chambers, contact } = config;

  return (
    <Section id={sectionKey} labelledBy="chambers-title" tone={sectionTone(props)}>
      <SectionHeading
        id="chambers-title"
        eyebrow={i18n.ui("chambers.eyebrow")}
        title={i18n.ui("chambers.title")}
        intro={i18n.ui("chambers.intro")}
      />
      <ul className={cn("mt-12 grid gap-6 md:grid-cols-2", chambers.length >= 3 && "lg:grid-cols-3")}>
        {chambers.map((chamber) => {
          const name = i18n.t(chamber.name);
          const address = i18n.t(chamber.address);
          const phone = chamber.serialPhone ?? contact.phone;
          const mapHref = chamber.mapUrl ?? mapsSearchHref(`${name}, ${i18n.t(chamber.address)}`);
          return (
            <Card as="li" key={name} padded={false} hover className="reveal flex flex-col overflow-hidden">
              {chamber.photo && <Img src={chamber.photo} alt={name} sizes="(min-width: 768px) 560px, 100vw" className="aspect-[16/9] w-full object-cover" />}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-ink">{name}</h3>
                <p className="mt-2 flex gap-2 text-ink-muted">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-ink" />
                  <span>{address}</span>
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-button bg-line">
                  <div className="bg-surface-alt p-4">
                    <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
                      <CalendarDays aria-hidden="true" className="size-4" />
                      {i18n.ui("chambers.days")}
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">{i18n.t(chamber.days)}</dd>
                  </div>
                  <div className="bg-surface-alt p-4">
                    <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
                      <Clock aria-hidden="true" className="size-4" />
                      {i18n.ui("chambers.time")}
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">{i18n.t(chamber.time)}</dd>
                  </div>
                </dl>

                {chamber.note && <p className="mt-4 text-sm text-ink-muted">{i18n.t(chamber.note)}</p>}

                {phone && (
                  <p className="mt-5 text-sm text-ink-muted">
                    {i18n.ui("chambers.serial")}:{" "}
                    <a href={telHref(phone)} className="font-semibold text-ink hover:text-primary-ink">
                      {i18n.digits(formatPhone(phone))}
                    </a>
                  </p>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {phone && (
                    <ButtonLink href={telHref(phone)} icon={<Phone />} className="flex-1">
                      {i18n.ui("cta.callForSerial")}
                    </ButtonLink>
                  )}
                  <ButtonLink
                    href={mapHref}
                    variant="outline"
                    icon={<Navigation />}
                    external
                    newTabHint={i18n.ui("common.opensInNewTab")}
                    className="flex-1"
                  >
                    {i18n.ui("cta.directions")}
                  </ButtonLink>
                </div>
              </div>
            </Card>
          );
        })}
      </ul>
    </Section>
  );
}
