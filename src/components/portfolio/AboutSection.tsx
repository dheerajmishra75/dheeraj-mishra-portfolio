import { about } from "@/data/portfolio";
import { Chip, Section } from "./primitives";

export function AboutSection() {
  return (
    <Section id="about" index="01" eyebrow="About" title="An analyst's mindset, built on practice.">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="space-y-5 text-base leading-relaxed text-foreground/85 md:col-span-6 md:col-start-4 lg:col-span-5 lg:col-start-4">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg text-foreground" : undefined}>
              {p}
            </p>
          ))}
        </div>

        <div className="space-y-10 md:col-span-9 md:col-start-4 lg:col-span-4 lg:col-start-9">
          <div>
            <h3 className="eyebrow text-primary">Primary focus</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.primaryFocus.map((s) => (
                <Chip key={s} tone="primary">
                  {s}
                </Chip>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-muted-foreground">Supporting knowledge</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.supporting.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
