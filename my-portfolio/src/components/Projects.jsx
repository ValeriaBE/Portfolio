import { ArrowUpRight } from 'lucide-react';

const featuredProjects = [
  {
    title: "Survey Results · Peruvians in the U.S.",
    description:
      "Analyzed survey responses exploring how Peruvians in the United States experienced the 2026 Peruvian election, focusing on information access, institutional trust, and barriers to voting.",
    tech: ["R", "D3.js", "React", "TypeScript", "Survey Analysis", "Scrollytelling"],
    link: "https://valeriabe.github.io/peruvian-survey-results/",
    dates: "April 2026",
    image: "/Portfolio/images/peruvian-survey.png"
  },
  {
    title: "Netflix Title Journey: U.S. vs. Canada Content Strategy",
    description:
      "Built an interactive, chapter-based visualization comparing Netflix's catalog strategy across the U.S. and Canada, dynamically reorganizing titles by country, rating, genre, and format while accounting for dataset limitations.",
    tech: ["D3.js", "React", "TypeScript", "Zustand", "Data Visualization"],
    link: "https://valeriabe.github.io/netflix-data/",
    dates: "January 2026",
    image: "/Portfolio/images/netflix-data.png"
  },
  {
    title: "Queens – Manhattan: NYC Subway Reliability",
    description:
      "Evaluated 10 years of MTA on-time performance data in R and built a scrollytelling visualization comparing long-term reliability, volatility, and recent trends across the R, 7, M, F, and E lines.",
    tech: ["R", "D3.js", "React", "TypeScript", "Time-Series Analysis"],
    link: "https://valeriabe.github.io/nyc-subway-delays/",
    dates: "January 2026",
    image: "/Portfolio/images/subways.png"
  }
];

const engineeringProjects = [
  {
    title: "Enterprise Search & Author Portal — Optica",
    description:
      "Built real-time Algolia + Vue search interfaces and led legacy content migration into Strapi CMS with automated crawler validation.",
    tech: ["Vue", "Algolia", "Strapi", "ColdFusion"],
    link: "https://www.optica.org/events/",
    dates: "2024 – 2025"
  },
  {
    title: "Book Recommendation & Tracker App",
    description:
      "Full-stack capstone application supporting real-time catalog discovery, user reviews, and reading analytics.",
    tech: ["React", "Firebase", "Java"],
    link: "https://brat-70268.web.app/",
    dates: "January 2025"
  },
  {
    title: "Resources Hub Redesign — Optimal",
    description:
      "Redesigned dynamic article discovery and ran A/B tests to guide layout and UX decisions across high-traffic education guides.",
    tech: ["JavaScript", "SCSS", "A/B Testing"],
    link: "https://www.onlineu.com/resources",
    dates: "2022"
  },
  {
    title: "Product Hub & Plan Comparison — Rimac Seguros",
    description:
      "Engineered interactive insurance comparison components and GDPR-compliant consent workflows in Adobe Experience Manager.",
    tech: ["AEM", "JavaScript", "SCSS"],
    link: "https://www.rimac.com/vida",
    dates: "2019 – 2020"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <h2 className="section-label mb-8">Data &amp; Research Projects</h2>

      <div className="space-y-10">
        {featuredProjects.map((project, index) => (
          <article key={index} className="project-card">
            <div className="md:flex">
              <div className="md:w-2/5 bg-zinc-100 border-b md:border-b-0 md:border-r border-zinc-200/80 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card-img"
                  loading="lazy"
                />
              </div>

              <div className="md:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono text-zinc-400 mb-1.5">
                    {project.dates}
                  </p>
                  <h3 className="text-lg font-semibold mb-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1.5"
                    >
                      {project.title}
                      <ArrowUpRight size={16} className="shrink-0" />
                    </a>
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, i) => (
                    <li key={i} className="tech-pill">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="section-label mt-14 mb-6">
        Selected Software Engineering Work
      </h3>

      <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
        {engineeringProjects.map((project, index) => (
          <div
            key={index}
            className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
          >
            <div className="max-w-xl">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-medium inline-flex items-center gap-1"
              >
                {project.title}
                <ArrowUpRight size={14} />
              </a>
              <p className="text-sm text-zinc-600 mt-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-mono text-zinc-400">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <span className="text-xs font-mono text-zinc-400 shrink-0">
              {project.dates}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}