import { Plus } from "lucide-react";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import type { SectionProps } from "@/core/lib/section-registry";
import { paragraphs, sectionTone } from "@/core/sections/shared";

/** Accordion built on <details>: keyboard-accessible, no JavaScript. */
export function Faq(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  return (
    <Section id={sectionKey} labelledBy="faq-title" tone={sectionTone(props)}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            eyebrow={i18n.ui("faq.eyebrow")}
            title={i18n.ui("faq.title")}
            intro={i18n.ui("faq.intro")}
          />
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {config.faq.map((item) => (
            <details key={i18n.t(item.q)} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span>{i18n.t(item.q)}</span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-ink transition-transform duration-200 group-open:rotate-45"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <div className="space-y-3 pr-12 pb-6 leading-relaxed text-ink-muted">
                {paragraphs(i18n.t(item.a)).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
