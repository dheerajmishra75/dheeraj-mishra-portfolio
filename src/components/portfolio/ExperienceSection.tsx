import { experience } from "@/data/portfolio";
import { Chip, Section } from "./primitives";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Professional Experience"
      title="Internships, open source and a community I built."
    >
      <ol className="border-t border-border">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.org}`}
            className="grid gap-4 border-b border-border py-10 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="text-sm font-medium text-foreground">{item.period}</p>
              {item.meta ? <p className="mt-1 text-sm text-muted-foreground">{item.meta}</p> : null}
            </div>
            <div className="md:col-span-9">
              <h3 className="font-display text-3xl leading-tight text-foreground">
                {item.role}
                <span className="text-muted-foreground"> — </span>
                <span className="text-primary">{item.org}</span>
              </h3>
              {item.intro ? (
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.intro}
                </p>
              ) : null}
              <ul className="mt-5 grid gap-x-8 gap-y-2 text-[0.9375rem] text-foreground/85 sm:grid-cols-2">
                {item.work.map((w) => (
                  <li key={w} className="flex gap-2.5">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
              {item.tools.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <Chip key={tool}>{tool}</Chip>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
