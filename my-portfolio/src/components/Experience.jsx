import { ArrowUpRight } from 'lucide-react';

const experiences = [
  {
    role: "Front-End Applications Developer",
    company: "Optica",
    description:
      "Partner with marketing, design, and backend teams to maintain and ship features across organizational web properties. Conduct quarterly WCAG and Lighthouse accessibility/performance audits and translate findings into UX and compliance improvements.",
    tech: ["JavaScript", "Vue", "Strapi", "SCSS", "WCAG Audits"],
    link: "https://www.optica.org/",
    dates: "Jan 2023 – Present"
  },
  {
    role: "HTML/CSS Developer",
    company: "Optimal",
    description:
      "Published data-driven digital reports and research guides consumed by thousands of readers. Built reusable UI components and automated CMS workflows that improved content delivery efficiency by 20%.",
    tech: ["HTML", "CSS", "JavaScript", "Custom CMS", "A/B Testing"],
    link: "https://www.onlineu.com/",
    dates: "Jul 2021 – Oct 2022"
  },
  {
    role: "Webmaster",
    company: "Rimac Seguros y Reaseguros",
    description:
      "Managed customer-facing experiences in Adobe Experience Manager (AEM), executed time-sensitive campaign deployments under strict deadlines, and built traffic and conversion tracking dashboards to inform UX decisions.",
    tech: ["AEM", "JavaScript", "CSS", "Analytics Dashboards", "Agile"],
    link: "https://www.rimac.com/",
    dates: "Nov 2019 – Jun 2021"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <h2 className="section-label mb-8">Experience &amp; Education</h2>

      <div className="mb-10 pb-8 border-b border-zinc-200/80 grid sm:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-mono text-zinc-400">Sep 2025 – Spring 2027</p>
          <h3 className="font-semibold mt-1">M.S. in Political Analytics</h3>
          <p className="text-sm text-zinc-600">Columbia University</p>
        </div>
        <div>
          <p className="text-xs font-mono text-zinc-400">Aug 2022 – Feb 2025</p>
          <h3 className="font-semibold mt-1">B.S. in Software Engineering</h3>
          <p className="text-sm text-zinc-600">Western Governors University</p>
        </div>
      </div>

      <div className="space-y-8">
        {experiences.map((item, index) => (
          <div
            key={index}
            className="grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
          >
            <p className="sm:col-span-3 text-xs font-mono text-zinc-400">
              {item.dates}
            </p>
            <div className="sm:col-span-9">
              <h3 className="font-semibold">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1"
                >
                  {item.role} · {item.company}
                  <ArrowUpRight size={15} />
                </a>
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mt-2 mb-3">
                {item.description}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {item.tech.map((t, i) => (
                  <li key={i} className="tech-pill-neutral">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-6 border-t border-zinc-200/80">
        <a
          href="mailto:valeria.berrocal.e@gmail.com"
          className="accent-link inline-flex items-center gap-1.5 text-sm"
        >
          Request full CV or research samples
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}