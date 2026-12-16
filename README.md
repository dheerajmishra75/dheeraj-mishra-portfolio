# Dheeraj Mishra Portfolio

A modern, responsive personal portfolio website built to showcase professional experience, data analytics projects, technical skills, achievements, certifications, and contact information.

🌐 **Live Website:** [dheeraj-mishra-portfolio-eight.vercel.app](https://dheeraj-mishra-portfolio-eight.vercel.app/)

📂 **GitHub Repository:** [dheerajmishra75/dheeraj-mishra-portfolio](https://github.com/dheerajmishra75/dheeraj-mishra-portfolio)

---

## Overview

This project is a single-page personal portfolio developed to establish a professional online presence and present technical work in a structured, accessible format.

The website focuses primarily on Data Analytics while also showcasing projects and experience in Data Science, Machine Learning, Natural Language Processing, Artificial Intelligence, and Computer Vision.

It also highlights leadership and community-building experience through Joker Esports.

The portfolio is designed for recruiters, hiring managers, developers, and collaborators who want to explore projects, understand technical capabilities, and access professional profiles.

## Features

- **Responsive Design:** Layout adapts to desktop, tablet, and mobile screens.
- **Hero Section:** Introduction, professional positioning, and résumé access.
- **About Section:** Professional summary and primary areas of focus.
- **Projects Showcase:** Project cards with descriptions, technologies, and external links.
- **Project Details:** Problem statements, workflows, datasets, methods, and findings.
- **Experience Timeline:** Professional internships and contributor experience.
- **Skills Section:** Categorized technical skills and technologies.
- **Achievements:** Awards, recognitions, and project accomplishments.
- **Drishti Project:** Dedicated presentation of the AI MANTHAN 1.0 project.
- **Joker Esports:** Separate section highlighting community leadership and activities.
- **Education and Certifications:** Academic background and professional learning.
- **Coding Profiles:** GitHub, LinkedIn, LeetCode, HackerRank, and X links.
- **Résumé Download:** Direct access to the PDF résumé.
- **Contact Section:** Email and professional social links.
- **SEO Metadata:** Page title, description, Open Graph metadata, and Twitter card metadata.
- **Accessibility:** Semantic page structure, skip-to-content link, and reduced-motion support.
- **Smooth Navigation:** Single-page navigation using section anchors.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| TypeScript | Static typing and maintainable code |
| TanStack Start | Application framework and server rendering setup |
| TanStack Router | File-based routing |
| Vite 8 | Development server and build tooling |
| Tailwind CSS 4 | Utility-first styling |
| shadcn/ui and Radix UI | Reusable UI primitives |
| Lucide React | Icon library |
| Recharts | Charting library available in the project dependencies |
| Vitest | Testing framework |
| ESLint | Code quality and linting |
| Prettier | Code formatting |
| Vercel | Production deployment |

## Architecture

The application follows a component-based architecture.

The main portfolio route composes individual sections, while the portfolio content is maintained separately in a centralized data file.

This separation makes it easier to update personal information, projects, skills, experience, and external links without rewriting the page layout.

### Application Flow

```text
                 Browser
                    |
                    v
              TanStack Start
                    |
                    v
              TanStack Router
                    |
                    v
             src/routes/index.tsx
                    |
                    v
           Portfolio Page Sections
                    |
       +------------+------------+
       |            |            |
       v            v            v
     Hero         About       Projects
       |            |            |
       +------------+------------+
                    |
                    v
              Other Sections
                    |
                    v
            Portfolio Data Layer
             src/data/portfolio.ts
                    |
                    v
             Rendered Portfolio
```

## Project Structure

```text
dheeraj-mishra-portfolio/
│
├── public/
│   ├── favicon.svg
│   │
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── joker-esports/
│   │
│   ├── resume/
│   │   └── Dheeraj-Mishra-Resume.pdf
│   │
│   └── robots.txt
│
├── src/
│   │
│   ├── components/
│   │   ├── portfolio/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── CredentialsSections.tsx
│   │   │   ├── DrishtiSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── JokerSection.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProfilesSection.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectDetails.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ResumeDownloadButton.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   └── primitives.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── data/
│   │   └── portfolio.ts
│   │
│   ├── hooks/
│   │   └── use-mobile.tsx
│   │
│   ├── lib/
│   │   ├── error-capture.ts
│   │   ├── error-page.ts
│   │   ├── lovable-error-reporting.ts
│   │   └── utils.ts
│   │
│   ├── routes/
│   │   ├── __root.tsx
│   │   └── index.tsx
│   │
│   ├── routeTree.gen.ts
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css
│
├── AGENTS.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## How It Works

### 1. Centralized Portfolio Data

The main portfolio information is stored in:

```text
src/data/portfolio.ts
```

This file contains structured data for:

- Personal profile and contact details.
- Social and coding profile links.
- About section content.
- Featured projects and project links.
- Project descriptions and technical details.
- Professional experience.
- Technical skills.
- Joker Esports information.
- Education.
- Certifications.
- Achievements.

The components import this data and render it into the appropriate sections.

This approach keeps content separate from presentation.

### 2. Component-Based UI

The website is divided into reusable React components.

For example:

| Component | Responsibility |
|---|---|
| Navbar | Navigation between portfolio sections |
| HeroSection | Main introduction and résumé access |
| AboutSection | Professional summary |
| ProjectsSection | Displays featured projects |
| ProjectCard | Individual project presentation |
| ProjectDetails | Expanded project information |
| ExperienceSection | Internship and experience details |
| SkillsSection | Technical skill categories |
| JokerSection | Joker Esports presentation |
| DrishtiSection | AI MANTHAN project presentation |
| ContactSection | Contact information |
| Footer | Website footer |

The main route combines these components into one complete page.

### 3. Styling System

The styling system uses Tailwind CSS 4 with custom CSS design tokens.

Main styling file:

```text
src/styles.css
```

It defines:

- Global color variables.
- Typography tokens.
- Background and foreground colors.
- Component design tokens.
- Joker Esports-specific colors.
- Responsive layout utilities.
- Smooth scrolling.
- Reduced-motion preferences.

The primary design uses a warm neutral background, dark text, and restrained green accents. The Joker Esports section has its own visual theme.

### 4. Routing

The application uses TanStack Router.

The portfolio is presented through a single main route:

```text
src/routes/index.tsx
```

The page uses section anchors for navigation rather than separate pages for every portfolio section.

### 5. Résumé Integration

The résumé is stored inside the public directory:

```text
public/resume/Dheeraj-Mishra-Resume.pdf
```

Its configuration is maintained in `src/data/portfolio.ts`.

The résumé download component uses this configured path to provide direct access to the PDF.

---

## Installation and Local Setup

### Prerequisites

Make sure the following are installed:

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dheerajmishra75/dheeraj-mishra-portfolio.git
```

### 2. Navigate to the Project

```bash
cd dheeraj-mishra-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Vite will start the development server. Open the local URL displayed in your terminal.

---

## Available Scripts

The following scripts are defined in `package.json`.

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run build:dev` | Creates a development-mode build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |
| `npm run format` | Formats project files with Prettier |
| `npm run test` | Runs the Vitest test suite |
| `npm run test:watch` | Runs tests in watch mode |

## Updating Portfolio Content

Most portfolio content can be updated without changing the UI components.

Open:

```text
src/data/portfolio.ts
```

Update the relevant exports:

```typescript
profile
links
about
projects
experience
skillGroups
joker
education
certifications
achievements
```

### Updating Project Images

Project images are stored under:

```text
public/images/projects/
```

Update the corresponding image path in the relevant project entry in `portfolio.ts`.

### Updating the Résumé

Replace the existing PDF while keeping the filename:

```text
public/resume/Dheeraj-Mishra-Resume.pdf
```

If the filename changes, update the résumé configuration in `portfolio.ts` as well.

---

## Build for Production

Run:

```bash
npm run build
```

This generates the production build using Vite and the TanStack Start configuration.

To preview the generated build locally:

```bash
npm run preview
```

## Deployment

The portfolio is deployed on **Vercel**.

### Deployment Workflow

1. Push the latest code to the connected GitHub repository.
2. Import or connect the repository in Vercel.
3. Configure the project build settings according to the existing Vite/TanStack Start configuration.
4. Deploy the application.
5. Verify the production website and résumé download route.

**Live Deployment:**  
https://dheeraj-mishra-portfolio-eight.vercel.app/

---

## Accessibility and SEO

The project includes several accessibility and discoverability considerations:

- Semantic HTML structure.
- Skip-to-content navigation.
- Keyboard-accessible navigation elements.
- Reduced-motion support.
- Descriptive page title and meta description.
- Open Graph metadata.
- Twitter card metadata.
- Image alternative text where provided.

---

## Future Improvements

Potential areas for further development:

- Add automated deployment checks.
- Expand automated component and integration tests.
- Add analytics for understanding portfolio engagement.
- Improve project filtering and search.
- Add dedicated project detail routes.
- Add richer project demonstrations and technical case studies.
- Introduce a CMS or content management workflow if portfolio updates become frequent.

These are possible improvements, not claims about existing functionality.

---

## Author

**Dheeraj Mishra**

B.Tech Computer Science and Engineering  
Primary Focus: Data Analytics | Python | SQL | Business Insights

- **GitHub:** [github.com/dheerajmishra75](https://github.com/dheerajmishra75)
- **LinkedIn:** [linkedin.com/in/dheeraj-mishra-5513b0356](https://www.linkedin.com/in/dheeraj-mishra-5513b0356)
- **LeetCode:** [leetcode.com/u/dheerajmishra75](https://leetcode.com/u/dheerajmishra75/)
- **HackerRank:** [hackerrank.com/profile/dheerajmishra751](https://www.hackerrank.com/profile/dheerajmishra751)
- **Email:** [dheerajmishra753402@gmail.com](mailto:dheerajmishra753402@gmail.com)

---

<p align="center">
  Built with React, TypeScript, and Tailwind CSS.
  <br/>
  <strong>Designed to present work, demonstrate skills, and create opportunities.</strong>
</p>
