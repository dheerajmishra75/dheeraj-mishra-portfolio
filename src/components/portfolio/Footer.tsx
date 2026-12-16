import { links, profile, resume } from "@/data/portfolio";
import { ExternalLink } from "./primitives";

const linkClass =
  "text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl leading-none text-foreground">{profile.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{profile.shortTagline}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <ExternalLink href={links.linkedin} label="LinkedIn (opens in a new tab)" className={linkClass}>
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={links.github} label="GitHub (opens in a new tab)" className={linkClass}>
              GitHub
            </ExternalLink>
          </li>
          <li>
            <a href={links.email} className={linkClass}>
              Email
            </a>
          </li>
          {resume.available ? (
            <li>
              <a href={resume.href} download={resume.filename} className={linkClass}>
                Resume
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </footer>
  );
}
