import { Img } from "@/core/components/img";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

/** Photo grid (lazy-loaded). Alt text comes from config and is required. */
export function Gallery(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="gallery-title" tone={sectionTone(props)}>
      <SectionHeading id="gallery-title" eyebrow={i18n.ui("gallery.eyebrow")} title={i18n.ui("gallery.title")} />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {config.gallery.map((item) => (
          <li key={item.src} className="reveal">
            <figure>
              <Img
                src={item.src}
                alt={i18n.t(item.alt)}
                sizes="(min-width: 1024px) 384px, 50vw"
                className="aspect-[4/3] w-full rounded-image bg-surface-alt object-cover"
              />
              {item.caption && <figcaption className="mt-2 text-sm text-ink-muted">{i18n.t(item.caption)}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
