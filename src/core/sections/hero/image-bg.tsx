import { Container } from "@/core/components/container";
import { Img } from "@/core/components/img";
import type { SectionProps } from "@/core/lib/section-registry";
import { HeroActions, HeroFacts, SpecialtyChip } from "@/core/sections/hero/parts";

/**
 * Full-width photo (hero.image, else the doctor's photo) under a dark brand
 * overlay. Without any photo it falls back to a brand gradient.
 */
export function HeroImageBg(props: SectionProps) {
  const { config, i18n } = props;
  const { doctor, hero } = config;
  const image = hero.image ?? doctor.photo;

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-primary-950 text-white [--focus-ring:#ffffff]">
      {image ? (
        <Img src={image} alt="" priority className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]" />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_80%_20%,var(--color-primary-600),transparent_55%),radial-gradient(circle_at_10%_90%,var(--color-primary-800),transparent_50%)]"
        />
      )}
      <div
        aria-hidden="true"
        // Phones: text spans the full width, so the overlay is evenly dark. Wider: the
        // text sits on the left, so the photo shows through on the right.
        className="absolute inset-0 -z-10 bg-primary-950/85 lg:bg-transparent lg:bg-linear-to-r lg:from-primary-950 lg:via-primary-950/85 lg:to-primary-950/35"
      />
      <Container className="py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <SpecialtyChip {...props} tone="dark" />
          <h1 className="mt-6 text-display-1 text-white">{i18n.t(doctor.name)}</h1>
          <p className="mt-4 text-lg font-semibold text-white/90">{doctor.degrees}</p>
          {doctor.designation && <p className="mt-1 text-white/85">{i18n.t(doctor.designation)}</p>}
          {hero.tagline && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{i18n.t(hero.tagline)}</p>
          )}
          <HeroActions {...props} primaryVariant="accent" className="mt-8" />
          <HeroFacts {...props} tone="dark" className="mt-10 border-t border-white/15 pt-8" />
        </div>
      </Container>
    </section>
  );
}
