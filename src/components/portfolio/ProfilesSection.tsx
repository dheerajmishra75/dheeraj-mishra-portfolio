import { ArrowUpRight, Code2, Github, Linkedin, Terminal } from "lucide-react";
import type { ComponentType } from "react";
import { codingProfiles, selectedRepos } from "@/data/portfolio";
import { ExternalLink, Section, XIcon } from "./primitives";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: XIcon,
  LeetCode: Code2,
  HackerRank: Terminal,
};

export function ProfilesSection() {
  return (
    <Section
      id="profiles"
      index="10"
      eyebrow="Coding Profiles & GitHub"
      title="Where the work lives."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <ul className="grid gap-px self-start overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:col-span-7">
          {codingProfiles.map((profile, i) => {
            const Icon = icons[profile.label] ?? Code2;
            const last = i === codingProfiles.length - 1 && codingProfiles.length % 2 === 1;
            return (
              <li key={profile.label} className={last ? "sm:col-span-2" : undefined}>
                <ExternalLink
                  href={profile.href}
                  label={`${profile.label} profile: ${profile.handle} (opens in a new tab)`}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 bg-card p-5 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                >
                  <Icon className="size-5 shrink-0 text-primary" />
                  <span className="min-w-0">
                    <span className="block text-[0.9375rem] font-medium text-foreground">
                      {profile.label}
                    </span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {profile.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </ExternalLink>
              </li>
            );
          })}
        </ul>

        <div className="lg:col-span-5">
          <h3 className="eyebrow text-primary">Selected repositories</h3>
          <ul className="mt-4 border-t border-border">
            {selectedRepos.map((repo) => (
              <li key={repo.href} className="border-b border-border">
                <ExternalLink
                  href={repo.href}
                  label={`${repo.name} repository on GitHub (opens in a new tab)`}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3.5 text-[0.9375rem] text-foreground"
                >
                  <span className="truncate underline-offset-4 group-hover:underline">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
