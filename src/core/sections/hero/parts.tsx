/** Building blocks shared by the three hero designs. */
import { Phone, Stethoscope } from "lucide-react";
import { WhatsAppIcon } from "@/core/components/brand-icons";
import { ButtonLink, type ButtonVariant } from "@/core/components/button";
import { cn } from "@/core/lib/cn";
import { primaryPhone, telHref, whatsappHref } from "@/core/lib/contact";
import type { SectionProps } from "@/core/lib/section-registry";

/** Specialty pill above the name, e.g. "Medicine Specialist". */
export function SpecialtyChip({ i18n, config, tone = "light" }: SectionProps & { tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
        tone === "light"
          ? "bg-surface text-primary-ink shadow-sm ring-1 ring-line"
          : "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur",
      )}
    >
      <Stethoscope aria-hidden="true" className="size-4" />
      {i18n.t(config.doctor.title)}
    </p>
  );
}

/** "Call for serial" + "WhatsApp" buttons. */
export function HeroActions({
  config,
  i18n,
  primaryVariant = "primary",
  className,
}: SectionProps & { primaryVariant?: ButtonVariant; className?: string }) {
  const phone = primaryPhone(config);
  const { whatsapp } = config.contact;
  if (!phone && !whatsapp) return null;
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {phone && (
        <ButtonLink href={telHref(phone)} variant={primaryVariant} size="lg" icon={<Phone />}>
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
          {i18n.ui("cta.whatsapp")}
        </ButtonLink>
      )}
    </div>
  );
}

/** Trust facts: years of experience, number of chambers, BMDC number (those that are set). */
export function heroFacts({ config, i18n }: Pick<SectionProps, "config" | "i18n">) {
  const { doctor, chambers } = config;
  return [
    doctor.yearsExperience ? { value: `${i18n.digits(doctor.yearsExperience)}+`, label: i18n.ui("hero.factYears") } : null,
    chambers.length ? { value: i18n.digits(chambers.length), label: i18n.ui("hero.factChambers") } : null,
    doctor.bmdcReg ? { value: doctor.bmdcReg, label: i18n.ui("doctor.bmdc") } : null,
  ].filter((f) => f !== null);
}

export function HeroFacts({
  config,
  i18n,
  tone = "light",
  align = "start",
  className,
}: SectionProps & {
  tone?: "light" | "dark";
  align?: "start" | "center";
  /** Spacing/borders only; layout and gaps are set here. */
  className?: string;
}) {
  const center = align === "center";
  const facts = heroFacts({ config, i18n });
  if (!facts.length) return null;
  return (
    <dl
      className={cn(
        // Phones: equal columns so up to three facts always fit on one row; labels may wrap.
        "grid auto-cols-fr grid-flow-col gap-x-4 sm:flex sm:flex-wrap sm:gap-y-4",
        center ? "text-center sm:justify-center sm:gap-x-12" : "sm:gap-x-8",
        className,
      )}
    >
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end">
          <dt className={cn("text-sm", tone === "light" ? "text-ink-muted" : "text-white/85")}>{f.label}</dt>
          <dd className={cn("font-heading text-xl font-semibold sm:text-2xl", tone === "light" ? "text-ink" : "text-white")}>
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
