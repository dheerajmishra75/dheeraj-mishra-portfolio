import type { Project } from "@/data/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Chip } from "./primitives";
import { ProjectCover, ProjectLinks } from "./ProjectCard";

export function ProjectDetails({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      {project ? (
        <DialogContent className="max-h-[90vh] max-w-3xl gap-0 overflow-y-auto p-0">
          {project.image ? (
            <ProjectCover project={project} className="rounded-none border-0 border-b" />
          ) : null}
          <div className="space-y-8 p-6 sm:p-10">
            <DialogHeader className="space-y-3 text-left">
              <p className="eyebrow text-muted-foreground">
                <span className="text-primary">{project.number}</span>
                <span className="mx-2 text-border">/</span>
                {project.category}
              </p>
              <DialogTitle className="font-display text-4xl font-normal leading-tight">
                {project.name}
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed text-muted-foreground">
                {project.summary}
              </DialogDescription>
            </DialogHeader>

            <div>
              <h4 className="eyebrow text-primary">The problem</h4>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/85">
                {project.problem}
              </p>
            </div>

            {project.sections.map((section) => (
              <div key={section.title}>
                <h4 className="eyebrow text-primary">{section.title}</h4>
                {section.text ? (
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/85">
                    {section.text}
                  </p>
                ) : null}
                {section.items ? (
                  <ul className="mt-3 grid gap-x-8 gap-y-2 text-[0.9375rem] text-foreground/85 sm:grid-cols-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2.5 h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.note ? (
                  <p className="mt-4 border-l-2 border-clay pl-3 text-sm leading-relaxed text-muted-foreground">
                    {section.note}
                  </p>
                ) : null}
              </div>
            ))}

            <div>
              <h4 className="eyebrow text-primary">Tools and technologies</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <Chip key={tool}>{tool}</Chip>
                ))}
              </ul>
            </div>

            {project.links.length > 0 ? (
              <div className="border-t border-border pt-6">
                <ProjectLinks links={project.links} name={project.name} />
              </div>
            ) : null}
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
