import { Quote, Star } from "lucide-react";
import { Card } from "@/core/components/card";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import { cn } from "@/core/lib/cn";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

/** Patient quotes on cards, with optional star rating. */
export function Testimonials(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="testimonials-title" tone={sectionTone(props)}>
      <SectionHeading
        id="testimonials-title"
        eyebrow={i18n.ui("testimonials.eyebrow")}
        title={i18n.ui("testimonials.title")}
        align="center"
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {config.testimonials.map((item, i, all) => (
          <li
            key={i}
            // Two-column tablets: an odd last card spans the row instead of sitting alone.
            className={cn("reveal flex", all.length % 2 === 1 && i === all.length - 1 && "md:col-span-2 lg:col-span-1")}
          >
            <Card as="figure" className="flex w-full flex-col">
              <Quote aria-hidden="true" className="size-8 fill-accent-100 text-accent-ink" />
              {item.rating && (
                <p className="mt-4 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      aria-hidden="true"
                      className={cn("size-4", n <= (item.rating ?? 0) ? "fill-accent text-accent-ink" : "text-line")}
                    />
                  ))}
                  <span className="sr-only">{i18n.ui("testimonials.rating", { count: item.rating })}</span>
                </p>
              )}
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">{i18n.t(item.text)}</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <span className="block font-semibold text-ink">{i18n.t(item.name)}</span>
                {item.role && <span className="block text-sm text-ink-muted">{i18n.t(item.role)}</span>}
              </figcaption>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
