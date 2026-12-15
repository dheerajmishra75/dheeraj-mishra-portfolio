import { ArrowUpRight, BookOpen, ExternalLink as ExternalIcon, Github, Plus } from "lucide-react";
import type { Project, ProjectLink } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ExternalLink } from "./primitives";

const linkIcons = {
  live: ExternalIcon,
  github: Github,
  notebook: BookOpen,
  post: ArrowUpRight,
} as const;

export function ProjectLinks({ links, name }: { links: ProjectLink[]; name: string }) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = linkIcons[link.kind];
        return (
          <li key={link.href}>
            <ExternalLink
              href={link.href}
              label={`${link.label} for ${name} (opens in a new tab)`}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-sm font-medium transition-colors",
                link.kind === "live"
                  ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-foreground/20 text-foreground hover:border-foreground",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {link.label}
            </ExternalLink>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
        className={cn("aspect-video w-full rounded-sm border border-border object-cover", className)}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex aspect-video w-full flex-col justify-between rounded-sm border border-border bg-secondary p-6",
        className,
      )}
    >
      <span className="eyebrow text-muted-foreground">{project.category}</span>
      <span className="font-display text-4xl leading-none text-foreground/80 sm:text-5xl">
        {project.name}
      </span>
    </div>
  );
}

export function ProjectCard({
  project,
  featured = false,
  onOpen,
}: {
  project: Project;
  featured?: boolean;
  onOpen: (project: Project) => void;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-6",
        featured && "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-8",
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open case study: ${project.name}`}
        className={cn(
          "block overflow-hidden rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          featured && "md:col-span-7",
        )}
      >
        <ProjectCover
          project={project}
          className="transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </button>

      <div className={cn("flex flex-1 flex-col", featured && "md:col-span-5")}>
        <p className="eyebrow text-muted-foreground">
          <span className="text-primary">{project.number}</span>
          <span className="mx-2 text-border">/</span>
          {project.category}
        </p>
        <h3 className="mt-3 font-display text-3xl leading-tight text-foreground">{project.name}</h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-foreground/70">
          {project.tools.map((tool, i) => (
            <li key={tool} className="flex items-center gap-3">
              {i > 0 ? <span className="text-border" aria-hidden="true">·</span> : null}
              {tool}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <ProjectLinks links={project.links} name={project.name} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex h-9 items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Case study
          </button>
        </div>
      </div>
    </article>
  );
}
