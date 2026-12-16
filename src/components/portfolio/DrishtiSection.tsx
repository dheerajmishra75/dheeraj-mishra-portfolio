import { Cpu, Trophy } from "lucide-react";
import { drishti } from "@/data/portfolio";
import { Chip, Section } from "./primitives";

export function DrishtiSection() {
  return (
    <Section
      id="ai-manthan"
      index="03"
      eyebrow="AI MANTHAN 1.0"
      title="Third place with a room that knows when it's occupied."
      className="bg-secondary/60"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 rounded-sm bg-primary p-8 text-primary-foreground lg:col-span-5">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">{drishti.event}</p>
            <Trophy className="size-5 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-7xl leading-none sm:text-8xl">{drishti.recognition}</p>
            <p className="mt-5 font-display text-3xl leading-tight">{drishti.project}</p>
            <p className="mt-1 text-sm text-primary-foreground/80">{drishti.expansion}</p>
          </div>
          <p className="border-t border-primary-foreground/25 pt-4 text-sm leading-relaxed text-primary-foreground/85">
            {drishti.teamNote}
          </p>
        </div>

        <div className="space-y-8 lg:col-span-7">
          <p className="text-lg leading-relaxed text-foreground">{drishti.overview}</p>

          <dl className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {drishti.facts.map((fact, i) => (
              <div
                key={fact.label}
                className={
                  i === drishti.facts.length - 1 && drishti.facts.length % 2 === 1
                    ? "bg-card p-5 sm:col-span-2"
                    : "bg-card p-5"
                }
              >
                <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="eyebrow inline-flex items-center gap-2 text-primary">
              <Cpu className="size-3.5" aria-hidden="true" />
              My contribution
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {drishti.contributions.map((item) => (
                <Chip key={item} tone="primary">
                  {item}
                </Chip>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
