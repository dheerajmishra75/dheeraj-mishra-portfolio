import { achievements, certifications, education } from "@/data/portfolio";
import { Section } from "./primitives";

export function EducationSection() {
  return (
    <Section id="education" index="07" eyebrow="Education" title={education.degree}>
      <div className="grid gap-4 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-9 md:col-start-4">
          <p className="text-lg text-foreground">{education.school}</p>
          <p className="mt-2 text-sm text-muted-foreground">{education.batch}</p>
        </div>
      </div>
    </Section>
  );
}

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      index="08"
      eyebrow="Certifications & Learning"
      title="Courses, programs and credentials."
    >
      <ul className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <li key={`${cert.issuer}-${cert.title}`} className="bg-card p-6">
            <p className="eyebrow text-primary">{cert.issuer}</p>
            <p className="mt-3 text-[0.9375rem] font-medium leading-snug text-foreground">
              {cert.title}
            </p>
            {cert.details ? (
              <ul className="mt-3 space-y-1.5 text-sm leading-snug text-muted-foreground">
                {cert.details.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span className="mt-2 h-px w-2.5 shrink-0 bg-border" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function AchievementsSection() {
  return (
    <Section
      id="achievements"
      index="09"
      eyebrow="Achievements"
      title="Recognition, participation and community."
    >
      <ul className="border-t border-border">
        {achievements.map((item) => (
          <li
            key={item.title}
            className="grid gap-1 border-b border-border py-5 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <p className="eyebrow text-clay md:col-span-3">{item.kind}</p>
            <p className="font-display text-2xl leading-tight text-foreground md:col-span-6">
              {item.title}
            </p>
            <p className="text-sm text-muted-foreground md:col-span-3">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
