import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { Section } from "./primitives";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetails } from "./ProjectDetails";

export function ProjectsSection() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <Section
      id="projects"
      index="02"
      eyebrow="Featured Projects"
      title="Selected work, from raw data to findings."
      lead="Data analysis and SQL projects first, followed by supporting work in NLP, Machine Learning, Computer Vision and AI. Open any case study for the full breakdown."
    >
      <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} featured={i === 0} onOpen={setActive} />
        ))}
      </div>
      <ProjectDetails project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
