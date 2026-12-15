import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-sm px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const buttonVariants = {
  solid: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-foreground/25 text-foreground hover:border-foreground hover:bg-secondary",
  ghost: "text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground px-0",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function ExternalLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...(label ? { "aria-label": label } : {})}
    >
      {children}
    </a>
  );
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-16 border-t border-border py-20 md:py-28", className)}
    >
      <div className="container-page">
        <header className="mb-12 grid gap-4 md:mb-16 md:grid-cols-12 md:gap-8">
          <p className="eyebrow text-muted-foreground md:col-span-3">
            <span className="text-primary">{index}</span>
            <span className="mx-2 text-border">/</span>
            {eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2
              id={headingId}
              className="font-display text-4xl leading-[1.05] text-foreground md:text-5xl"
            >
              {title}
            </h2>
            {lead ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {lead}
              </p>
            ) : null}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}

export function Chip({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "primary" }) {
  return (
    <li
      className={cn(
        "rounded-sm border px-2.5 py-1 text-[0.8125rem] leading-5",
        tone === "primary"
          ? "border-primary/25 bg-accent text-accent-foreground"
          : "border-border bg-card text-foreground/80",
      )}
    >
      {children}
    </li>
  );
}

export function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
