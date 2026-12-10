import { Briefcase, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import { cn } from "@/core/lib/cn";
import type { SectionProps } from "@/core/lib/section-registry";
import { sectionTone } from "@/core/sections/shared";

interface TimelineItem {
  key: string;
  meta?: string;
  title: string;
  detail?: string;
}

function Timeline({ icon, title, items }: { icon: ReactNode; title: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-xl font-semibold text-ink">
        <span aria-hidden="true" className="text-primary-ink [&>svg]:size-6">
          {icon}
        </span>
        {title}
      </h3>
      <ol className="mt-6 ml-2.5 space-y-8 border-l-2 border-primary-100">
        {items.map((item) => (
          <li key={item.key} className="reveal relative pl-7">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[9px] size-4 rounded-full border-[3px] border-surface bg-primary ring-1 ring-primary-200"
            />
            {item.meta && <p className="text-sm font-semibold text-primary-ink">{item.meta}</p>}
            <p className="mt-0.5 text-lg font-semibold text-ink">{item.title}</p>
            {item.detail && <p className="mt-0.5 text-ink-muted">{item.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Education and work history as two vertical timelines. */
export function Qualifications(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  const education = config.qualifications.map((q, i) => ({
    key: `q${i}`,
    meta: q.year ? i18n.digits(q.year) : undefined,
    title: i18n.t(q.degree),
    detail: i18n.t(q.institution),
  }));
  const experience = config.experience.map((e, i) => ({
    key: `e${i}`,
    meta: e.period ? i18n.digits(i18n.t(e.period)) : undefined,
    title: i18n.t(e.role),
    detail: i18n.t(e.place),
  }));
  const both = education.length > 0 && experience.length > 0;

  return (
    <Section id={sectionKey} labelledBy="qualifications-title" tone={sectionTone(props)}>
      <SectionHeading
        id="qualifications-title"
        eyebrow={i18n.ui("qualifications.eyebrow")}
        title={i18n.ui("qualifications.title")}
      />
      <div className={cn("mt-12 grid gap-12", both && "lg:grid-cols-2 lg:gap-16")}>
        {education.length > 0 && (
          <Timeline icon={<GraduationCap />} title={i18n.ui("qualifications.education")} items={education} />
        )}
        {experience.length > 0 && (
          <Timeline icon={<Briefcase />} title={i18n.ui("qualifications.experience")} items={experience} />
        )}
      </div>
    </Section>
  );
}
