import { Github, Linkedin, MessageCircle } from "lucide-react";
import { links, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { buttonBase, buttonVariants, ExternalLink } from "./primitives";
import { ResumeDownloadButton } from "./ResumeDownloadButton";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-border bg-secondary/60 py-24 md:py-32"
    >
      <div className="container-page">
        <p className="eyebrow text-muted-foreground">
          <span className="text-primary">11</span>
          <span className="mx-2 text-border">/</span>
          Contact
        </p>
        <h2
          id="contact-heading"
          className="mt-6 font-display text-6xl leading-none text-foreground sm:text-7xl md:text-8xl"
        >
          Let's <em className="text-primary">Connect.</em>
        </h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
          I'm open to Data Analytics opportunities, internships, collaborative projects and
          conversations around Data Science and AI.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="https://wa.me/918958974819"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp (+91 8958974819, opens in a new tab)"
            className={cn(buttonBase, buttonVariants.solid)}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            +91 8958974819
          </a>
          <ExternalLink
            href={links.linkedin}
            label="LinkedIn (opens in a new tab)"
            className={cn(buttonBase, buttonVariants.outline)}
          >
            <Linkedin className="size-4" aria-hidden="true" />
            LinkedIn
          </ExternalLink>
          <ExternalLink
            href={links.github}
            label="GitHub (opens in a new tab)"
            className={cn(buttonBase, buttonVariants.outline)}
          >
            <Github className="size-4" aria-hidden="true" />
            GitHub
          </ExternalLink>
          <ResumeDownloadButton />
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Or write to{" "}
          <a
            href={links.email}
            className="break-all text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            {profile.email}
          </a>
        </p>
      </div>
    </section>
  );
}
