import { Card } from "@/core/components/card";
import { cn } from "@/core/lib/cn";
import { IconBadge } from "@/core/components/icon-badge";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import { ServiceIcon } from "@/core/components/service-icon";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

function Heading({ i18n, align }: Pick<SectionProps, "i18n"> & { align?: "left" | "center" }) {
  return (
    <SectionHeading
      id="services-title"
      eyebrow={i18n.ui("services.eyebrow")}
      title={i18n.ui("services.title")}
      intro={i18n.ui("services.intro")}
      align={align}
    />
  );
}

/** "cards": a card per service with icon, title and description. */
export function ServicesCards(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="services-title" tone={sectionTone(props)}>
      <Heading i18n={i18n} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {config.services.map((s) => (
          <Card as="li" key={i18n.t(s.title)} hover className="reveal flex gap-4 sm:flex-col sm:gap-5">
            <IconBadge>
              <ServiceIcon name={s.icon} />
            </IconBadge>
            <div>
              <h3 className="text-lg font-semibold text-ink">{i18n.t(s.title)}</h3>
              {s.description && <p className="mt-2 leading-relaxed text-ink-muted">{i18n.t(s.description)}</p>}
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}

/** "list": compact two-column list; good for many services. */
export function ServicesList(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="services-title" tone={sectionTone(props)}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Heading i18n={i18n} />
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
          {config.services.map((s) => (
            <li key={i18n.t(s.title)} className="reveal flex gap-4 border-b border-line py-5">
              <ServiceIcon name={s.icon} className="mt-0.5 size-6 shrink-0 text-primary-ink" />
              <div>
                <h3 className="font-semibold text-ink">{i18n.t(s.title)}</h3>
                {s.description && <p className="mt-1 text-sm leading-relaxed text-ink-muted">{i18n.t(s.description)}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** "icons": centered grid of large round icons; descriptions kept short. */
export function ServicesIcons(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="services-title" tone={sectionTone(props)}>
      <Heading i18n={i18n} align="center" />
      <ul
        className={cn(
          "mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3",
          // Four columns only when they fill evenly (4, 8, ...); otherwise three avoids an orphan row.
          config.services.length % 4 === 0 && "lg:grid-cols-4",
        )}
      >
        {config.services.map((s) => (
          <li key={i18n.t(s.title)} className="reveal flex flex-col items-center text-center">
            <IconBadge shape="circle" size="lg" className="ring-8 ring-primary-50/50">
              <ServiceIcon name={s.icon} />
            </IconBadge>
            <h3 className="mt-4 font-semibold text-ink">{i18n.t(s.title)}</h3>
            {s.description && (
              <p className="mt-1 line-clamp-3 max-w-56 text-sm leading-relaxed text-ink-muted">{i18n.t(s.description)}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
