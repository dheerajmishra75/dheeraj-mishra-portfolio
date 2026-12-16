import { ArrowUpRight } from "lucide-react";
import { joker } from "@/data/portfolio";
import { ExternalLink } from "./primitives";

export function JokerSection() {
  return (
    <section
      id="joker-esports"
      aria-labelledby="joker-esports-heading"
      className="scroll-mt-16 bg-joker py-20 text-joker-foreground md:py-28"
    >
      <div className="container-page">
        <header className="mb-12 grid gap-4 md:mb-16 md:grid-cols-12 md:gap-8">
          <p className="eyebrow text-joker-muted md:col-span-3">
            <span className="text-joker-accent">06</span>
            <span className="mx-2 text-joker-border">/</span>
            Joker Esports
          </p>
          <div className="md:col-span-9">
            <h2
              id="joker-esports-heading"
              className="font-display text-4xl leading-[1.05] md:text-5xl"
            >
              Founder of a BGMI community, since December 2022.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-joker-muted">
              {joker.intro}
            </p>
          </div>
        </header>

        <ul className="grid grid-cols-2 items-end gap-4 lg:grid-cols-4 lg:gap-6">
          {joker.gallery.map((image) => (
            <li key={image.src}>
              <figure>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  className="h-auto w-full rounded-sm border border-joker-border"
                />
                <figcaption className="eyebrow mt-3 text-joker-muted">{image.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 border-t border-joker-border pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <h3 className="eyebrow text-joker-accent">What it built in me</h3>
            <ul className="mt-4 space-y-1.5 font-display text-2xl leading-tight">
              {joker.themes.map((theme) => (
                <li key={theme}>{theme}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="eyebrow text-joker-accent">What I run</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-2">
              {joker.activities.map((activity) => (
                <li key={activity} className="flex gap-2.5">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-joker-accent" aria-hidden="true" />
                  {activity}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="eyebrow text-joker-accent">Find the community</h3>
            <p className="mt-4 text-sm leading-relaxed text-joker-muted">{joker.collaboration}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {joker.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink
                    href={link.href}
                    label={`Joker Esports on ${link.label} (opens in a new tab)`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-joker-border px-3 text-sm font-medium transition-colors hover:border-joker-accent hover:text-joker-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-joker-accent"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
