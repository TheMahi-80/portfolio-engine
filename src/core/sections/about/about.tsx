import { Award, BadgeCheck, Briefcase, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "@/core/components/card";
import { IconBadge } from "@/core/components/icon-badge";
import { Section } from "@/core/components/section";
import { SectionHeading } from "@/core/components/section-heading";
import type { SectionProps } from "@/core/lib/section-registry";
import { paragraphs, sectionTone } from "@/core/sections/shared";

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <IconBadge size="sm">{icon}</IconBadge>
      <p className="min-w-0">
        <span className="block text-sm text-ink-muted">{label}</span>
        <span className="mt-0.5 block font-semibold text-ink">{children}</span>
      </p>
    </li>
  );
}

/** Bio on the left, key credentials on a card on the right. */
export function About(props: SectionProps) {
  const { config, i18n, sectionKey } = props;
  const { doctor } = config;
  const bio = paragraphs(i18n.t(doctor.bio));

  return (
    <Section id={sectionKey} labelledBy="about-title" tone={sectionTone(props)}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            id="about-title"
            eyebrow={i18n.ui("about.eyebrow")}
            title={i18n.ui("about.title", { name: i18n.t(doctor.name) })}
          />
          {bio.length > 0 && (
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-muted">
              {bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
        </div>

        <Card className="reveal self-start lg:col-span-5">
          <ul className="divide-y divide-line">
            {doctor.yearsExperience !== undefined && doctor.yearsExperience > 0 && (
              <Fact icon={<Award />} label={i18n.ui("hero.factYears")}>
                <span className="font-heading text-2xl text-primary-ink">{i18n.digits(doctor.yearsExperience)}+</span>
              </Fact>
            )}
            {doctor.designation && (
              <Fact icon={<Briefcase />} label={i18n.ui("about.designation")}>
                {i18n.t(doctor.designation)}
              </Fact>
            )}
            <Fact icon={<GraduationCap />} label={i18n.ui("about.degrees")}>
              {doctor.degrees}
            </Fact>
            {doctor.bmdcReg && (
              <Fact icon={<BadgeCheck />} label={i18n.ui("doctor.bmdc")}>
                {doctor.bmdcReg}
              </Fact>
            )}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
