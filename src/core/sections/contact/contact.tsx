import { ArrowUpRight, Mail, MapPin, Phone, Siren } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/core/components/brand-icons";
import { Card } from "@/core/components/card";
import { IconBadge } from "@/core/components/icon-badge";
import { cn } from "@/core/lib/cn";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import { formatPhone, mailtoHref, mapsSearchHref, primaryPhone, telHref, whatsappHref } from "@/core/lib/contact";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

interface Method {
  key: string;
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

function MethodCard({ method, newTab, wide }: { method: Method; newTab: string; wide: boolean }) {
  const body = (
    <>
      <IconBadge>{method.icon}</IconBadge>
      <span className="min-w-0">
        <span className="block text-sm text-ink-muted">{method.label}</span>
        <span className="mt-0.5 block font-semibold break-words text-ink">{method.value}</span>
      </span>
    </>
  );
  return (
    <Card as="li" padded={false} hover={!!method.href} className={cn("reveal", wide && "sm:col-span-2")}>
      {method.href ? (
        <a
          href={method.href}
          {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex h-full items-center gap-4 rounded-card p-5"
        >
          {body}
          {method.external && <span className="sr-only"> {newTab}</span>}
        </a>
      ) : (
        <div className="flex h-full items-center gap-4 p-5">{body}</div>
      )}
    </Card>
  );
}

/** All ways to reach the doctor, chamber locations, and an optional map. */
export function Contact(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  const { contact, chambers, doctor } = config;
  const phone = primaryPhone(config);
  const newTab = i18n.ui("common.opensInNewTab");

  const methods: Method[] = [];
  if (phone) {
    methods.push({ key: "phone", icon: <Phone />, label: i18n.ui("contact.phone"), value: i18n.digits(formatPhone(phone)), href: telHref(phone) });
  }
  if (contact.whatsapp) {
    methods.push({
      key: "whatsapp",
      icon: <WhatsAppIcon />,
      label: i18n.ui("contact.whatsapp"),
      value: i18n.digits(formatPhone(contact.whatsapp)),
      href: whatsappHref(contact.whatsapp, i18n.ui("whatsapp.message", { name: i18n.t(doctor.name) })),
      external: true,
    });
  }
  if (contact.email) {
    methods.push({ key: "email", icon: <Mail />, label: i18n.ui("contact.email"), value: contact.email, href: mailtoHref(contact.email) });
  }
  if (contact.address) {
    methods.push({ key: "address", icon: <MapPin />, label: i18n.ui("contact.address"), value: i18n.t(contact.address) });
  }

  return (
    <Section id={sectionKey} labelledBy="contact-title" tone={sectionTone(props)}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            eyebrow={i18n.ui("contact.eyebrow")}
            title={i18n.ui("contact.title")}
            intro={i18n.ui("contact.intro")}
          />
          <p className="mt-6 flex gap-3 rounded-card border border-accent-200 bg-accent-50 p-4 text-sm text-ink">
            <Siren aria-hidden="true" className="size-5 shrink-0 text-accent-ink" />
            {i18n.ui("contact.emergency")}
          </p>
        </div>

        <div className="lg:col-span-7">
          {methods.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2">
              {methods.map((m, i) => (
                <MethodCard
                  key={m.key}
                  method={m}
                  newTab={newTab}
                  wide={methods.length % 2 === 1 && i === methods.length - 1}
                />
              ))}
            </ul>
          )}

          {chambers.length > 0 && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-ink">{i18n.ui("contact.locations")}</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {chambers.map((c) => {
                  const name = i18n.t(c.name);
                  return (
                    <li key={name}>
                      <a
                        href={c.mapUrl ?? mapsSearchHref(`${name}, ${i18n.t(c.address)}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4 py-4"
                      >
                        <span>
                          <span className="block font-semibold text-ink group-hover:text-primary-ink">{name}</span>
                          <span className="block text-sm text-ink-muted">{i18n.t(c.address)}</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary-ink" />
                        <span className="sr-only">
                          {i18n.ui("cta.directions")} {newTab}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {contact.mapEmbedUrl && (
            <iframe
              src={contact.mapEmbedUrl}
              title={i18n.ui("contact.mapTitle")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-10 aspect-video w-full rounded-card border border-line bg-surface-alt"
            />
          )}
        </div>
      </div>
    </Section>
  );
}
