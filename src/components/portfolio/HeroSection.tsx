import { ArrowDown, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { buttonBase, buttonVariants } from "./primitives";
import { ResumeDownloadButton } from "./ResumeDownloadButton";

function ChartDetail() {
  // Decorative only: an abstract chart motif, not real data.
  const bars = [18, 30, 24, 40, 34, 52, 46, 64];
  return (
    <div
      aria-hidden="true"
      className="absolute -bottom-4 -left-2 w-44 rounded-sm border border-border bg-card p-4 shadow-sm sm:-left-8 sm:w-52"
    >
      <p className="eyebrow text-muted-foreground">Explore · Analyze · Explain</p>
      <svg viewBox="0 0 176 76" className="mt-3 w-full">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 22 + 2}
            y={72 - h}
            width="12"
            height={h}
            className={i === bars.length - 1 ? "fill-clay" : "fill-primary/25"}
          />
        ))}
        <polyline
          points={bars.map((h, i) => `${i * 22 + 8},${66 - h}`).join(" ")}
          fill="none"
          strokeWidth="1.5"
          className="stroke-primary"
        />
        <line x1="0" y1="72.5" x2="176" y2="72.5" strokeWidth="1" className="stroke-border" />
      </svg>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="scroll-mt-16">
      <div className="container-page grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-7">
          <p className="eyebrow inline-flex items-center gap-2 text-primary">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Open to Data Analytics opportunities
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-5xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl"
          >
            Turning Data Into <em className="text-primary">Meaningful</em> Insights.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hi, I'm <span className="font-medium text-foreground">Dheeraj Mishra</span>, a Computer
            Science Engineering student focused on Data Analytics. I work with Python, SQL and
            analytical tools to explore data, identify patterns and communicate meaningful insights.
            I also explore Data Science, Machine Learning and AI through practical projects.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={cn(buttonBase, buttonVariants.solid)}>
              View Projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <ResumeDownloadButton />
            <a href="#contact" className={cn(buttonBase, buttonVariants.ghost)}>
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>{profile.tagline}</p>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:ml-auto lg:mr-0">
            <div className="absolute -right-3 -top-3 size-full rounded-full border border-primary/30" aria-hidden="true" />
            <img
              src={profile.photo}
              alt="Portrait of Dheeraj Mishra"
              width={858}
              height={858}
              fetchPriority="high"
              className="relative aspect-square w-full rounded-full object-cover"
            />
            <ChartDetail />
          </div>
        </div>
      </div>
    </section>
  );
}
