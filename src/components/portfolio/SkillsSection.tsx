import { skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Chip, Section } from "./primitives";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      index="05"
      eyebrow="Technical Skills"
      title="Data Analytics first. Everything else supports it."
    >
      <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className={cn("bg-card p-6 sm:p-8", group.primary && "bg-accent/60 md:col-span-2 lg:col-span-3")}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className={cn(
                  "font-display leading-tight text-foreground",
                  group.primary ? "text-3xl" : "text-2xl",
                )}
              >
                {group.title}
              </h3>
              {group.primary ? <p className="eyebrow text-primary">Primary focus</p> : null}
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Chip key={skill} tone={group.primary ? "primary" : "neutral"}>
                  {skill}
                </Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
