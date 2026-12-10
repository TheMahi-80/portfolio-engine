import { Container } from "@/core/components/container";
import { DoctorPhoto } from "@/core/components/doctor-photo";
import { t } from "@/core/i18n/t";
import type { SectionProps } from "@/core/lib/section-registry";
import { HeroActions, HeroFacts, heroFacts, SpecialtyChip } from "@/core/sections/hero/parts";

/** Round portrait on top, everything centered. Calm and classic. */
export function HeroCentered(props: SectionProps) {
  const { config, i18n } = props;
  const { doctor, hero } = config;
  const name = i18n.t(doctor.name);

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-surface-alt minimal:border-b minimal:border-line">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-linear-to-b from-primary-50 to-transparent minimal:hidden"
      />
      <Container className="flex flex-col items-center py-14 text-center sm:py-20 lg:py-24">
        <DoctorPhoto
          src={doctor.photo}
          alt={name}
          monogramFrom={t(doctor.name, "en")}
          priority
          sizes="160px"
          className="size-32 rounded-full shadow-card ring-4 ring-surface sm:size-40"
        />
        <div className="mt-8">
          <SpecialtyChip {...props} />
        </div>
        <h1 className="mt-5 max-w-3xl text-display-1 text-ink">{name}</h1>
        <p className="mt-4 text-lg font-semibold text-primary-ink">{doctor.degrees}</p>
        {doctor.designation && <p className="mt-1 text-ink-muted">{i18n.t(doctor.designation)}</p>}
        {hero.tagline && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{i18n.t(hero.tagline)}</p>
        )}
        <HeroActions {...props} className="mt-8 justify-center" />
        {heroFacts(props).length > 0 && (
          <div className="mx-auto mt-12 w-fit max-w-full rounded-card card-border bg-surface px-5 py-6 shadow-card sm:px-8">
            <HeroFacts {...props} align="center" />
          </div>
        )}
      </Container>
    </section>
  );
}
