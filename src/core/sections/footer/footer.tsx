import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/core/components/brand-icons";
import { Container } from "@/core/components/container";
import { LanguageToggle } from "@/core/components/language-toggle";
import { AGENCY } from "@/core/lib/agency";
import { formatPhone, mailtoHref, primaryPhone, telHref, whatsappHref } from "@/core/lib/contact";
import { getNavItems } from "@/core/lib/nav";
import type { SectionProps } from "@/core/lib/section-registry";

const SOCIALS = [
  { key: "facebook", Icon: FacebookIcon },
  { key: "youtube", Icon: YouTubeIcon },
  { key: "linkedin", Icon: LinkedInIcon },
  { key: "instagram", Icon: InstagramIcon },
] as const;

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="font-heading text-sm font-semibold tracking-wider text-footer-ink uppercase">{children}</h2>;
}

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-0.5 text-footer-accent [&>svg]:size-5">
        {icon}
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

const linkClass = "rounded-sm transition-colors hover:text-footer-ink";

export function Footer({ config, i18n, visibleSections }: SectionProps) {
  const { doctor, contact, socials, features } = config;
  const name = i18n.t(doctor.name);
  const items = getNavItems(config, visibleSections, i18n);
  const phone = primaryPhone(config);
  const socialLinks = SOCIALS.flatMap((s) => {
    const url = socials[s.key];
    return url ? [{ ...s, url }] : [];
  });
  const newTab = i18n.ui("common.opensInNewTab");
  const year = i18n.digits(new Date().getFullYear());

  return (
    <footer className="bg-footer text-footer-text [--focus-ring:var(--color-footer-ink)]">
      <Container className="grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="font-heading text-xl font-semibold text-footer-ink">{name}</p>
          <p className="mt-1">{i18n.t(doctor.title)}</p>
          <p className="mt-3 text-sm">{doctor.degrees}</p>
          {doctor.bmdcReg && (
            <p className="mt-1 text-sm">
              {i18n.ui("doctor.bmdc")} {doctor.bmdcReg}
            </p>
          )}
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label={i18n.ui("footer.followUs")}>
              {socialLinks.map(({ key, Icon, url }) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-10 items-center justify-center rounded-full bg-footer-chip text-footer-ink transition-colors hover:bg-footer-line"
                  >
                    <Icon className="size-[1.1rem]" />
                    <span className="sr-only">
                      {i18n.ui(`social.${key}`)} {newTab}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <nav aria-labelledby="footer-links" className="md:col-span-3">
            <FooterHeading>
              <span id="footer-links">{i18n.ui("footer.quickLinks")}</span>
            </FooterHeading>
            <ul className="mt-4 grid gap-2.5">
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(phone || contact.whatsapp || contact.email || contact.address) && (
          <div className="md:col-span-4">
            <FooterHeading>{i18n.ui("footer.contact")}</FooterHeading>
            <ul className="mt-4 grid gap-3">
              {phone && (
                <ContactLine icon={<Phone />}>
                  <a href={telHref(phone)} className={linkClass}>
                    {i18n.digits(formatPhone(phone))}
                  </a>
                </ContactLine>
              )}
              {contact.whatsapp && (
                <ContactLine icon={<WhatsAppIcon />}>
                  <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {i18n.ui("cta.whatsapp")}: {i18n.digits(formatPhone(contact.whatsapp))}
                    <span className="sr-only"> {newTab}</span>
                  </a>
                </ContactLine>
              )}
              {contact.email && (
                <ContactLine icon={<Mail />}>
                  <a href={mailtoHref(contact.email)} className={`${linkClass} break-all`}>
                    {contact.email}
                  </a>
                </ContactLine>
              )}
              {contact.address && <ContactLine icon={<MapPin />}>{i18n.t(contact.address)}</ContactLine>}
            </ul>
          </div>
        )}
      </Container>

      <div className="border-t border-footer-line">
        <Container
          className={`flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between ${
            // Room for the floating WhatsApp button so it never covers the credit/toggle.
            features.whatsappButton && contact.whatsapp ? "pb-24" : ""
          }`}
        >
          <div className="space-y-1">
            <p>
              © {year} {name}. {i18n.ui("footer.rights")}
            </p>
            <p className="text-xs text-footer-muted">{i18n.ui("footer.disclaimer")}</p>
          </div>
          <div className="flex items-center gap-4">
            {features.karigorCredit && (
              <p className="text-xs text-footer-muted">
                {i18n.ui("footer.websiteBy")}{" "}
                {AGENCY.url ? (
                  <a href={AGENCY.url} target="_blank" rel="noopener" className="font-semibold text-footer-text hover:text-footer-ink">
                    {i18n.t(AGENCY.name)}
                  </a>
                ) : (
                  <span className="font-semibold text-footer-text">{i18n.t(AGENCY.name)}</span>
                )}
              </p>
            )}
            <LanguageToggle i18n={i18n} tone="footer" />
          </div>
        </Container>
      </div>
    </footer>
  );
}
