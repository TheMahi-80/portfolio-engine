import { Clock } from "lucide-react";
import { Container } from "@/core/components/container";
import { DoctorPhoto } from "@/core/components/doctor-photo";
import { t } from "@/core/i18n/t";
import type { SectionProps } from "@/core/lib/section-registry";
import { HeroActions, HeroFacts, SpecialtyChip } from "@/core/sections/hero/parts";

/** Text left, portrait right, with the first chamber's hours on a floating card. */
export function HeroSplit(props: SectionProps) {
  const { config, i18n } = props;
  const { doctor, hero, chambers } = config;
  const name = i18n.t(doctor.name);
  const firstChamber = chambers[0];

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-surface-alt minimal:border-b minimal:border-line">
      <div
        aria-hidden="true"
        className="absolute -top-48 -right-48 -z-10 size-[42rem] rounded-full bg-primary-100/60 blur-3xl minimal:hidden"
      />
      <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-7">
          <SpecialtyChip {...props} />
          <h1 className="mt-6 text-display-1 text-ink">{name}</h1>
          <p className="mt-4 text-lg font-semibold text-primary-ink">{doctor.degrees}</p>
          {doctor.designation && <p className="mt-1 text-ink-muted">{i18n.t(doctor.designation)}</p>}
          {hero.tagline && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{i18n.t(hero.tagline)}</p>
          )}
          <HeroActions {...props} className="mt-8" />
          <HeroFacts {...props} className="mt-10 border-t border-line pt-8" />
        </div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-image bg-primary-100 classic:bg-accent-100 minimal:hidden" aria-hidden="true" />
          <DoctorPhoto
            src={doctor.photo}
            alt={name}
            monogramFrom={t(doctor.name, "en")}
            priority
            sizes="(min-width: 1024px) 480px, 384px"
            className="relative aspect-[4/5] w-full rounded-image shadow-card"
          />
          {firstChamber && (
            <div className="absolute -bottom-6 left-4 max-w-[85%] rounded-card card-border bg-surface p-4 shadow-card sm:-left-6">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary-ink uppercase">
                <Clock aria-hidden="true" className="size-4" />
                {i18n.ui("hero.schedule")}
              </p>
              <p className="mt-1.5 font-semibold text-ink">
                {i18n.t(firstChamber.days)} · {i18n.t(firstChamber.time)}
              </p>
              <p className="truncate text-sm text-ink-muted">{i18n.t(firstChamber.name)}</p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
