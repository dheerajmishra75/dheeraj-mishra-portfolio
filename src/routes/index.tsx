import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import {
  AchievementsSection,
  CertificationsSection,
  EducationSection,
} from "@/components/portfolio/CredentialsSections";
import { DrishtiSection } from "@/components/portfolio/DrishtiSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { Footer } from "@/components/portfolio/Footer";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { JokerSection } from "@/components/portfolio/JokerSection";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProfilesSection } from "@/components/portfolio/ProfilesSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dheeraj Mishra | Data Analyst | Python, SQL & Data Analytics" },
      {
        name: "description",
        content:
          "Portfolio of Dheeraj Mishra, a Data Analytics-focused Computer Science Engineering student: projects, internships, achievements and skills in Python and SQL.",
      },
      { property: "og:title", content: "Dheeraj Mishra | Data Analyst" },
      {
        property: "og:description",
        content: "Data Analytics portfolio: projects, internships, achievements and skills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <DrishtiSection />
        <ExperienceSection />
        <SkillsSection />
        <JokerSection />
        <EducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ProfilesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
