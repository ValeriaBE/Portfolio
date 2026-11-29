import { Github, Linkedin, Mail } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="flex flex-col justify-between h-full">
      <div>
        <p className="section-label !text-blue-800 mb-3">New York, NY</p>
        <a
          href="#about"
          className="text-3xl lg:text-4xl font-bold tracking-tight block"
        >
          Valeria Berrocal
        </a>
        <p className="text-base font-medium text-zinc-700 mt-2">
          Political Analytics &amp; Data Visualization
        </p>
        <p className="text-sm text-zinc-500 mt-4 leading-relaxed max-w-xs">
          M.S. candidate at Columbia University combining statistical modeling,
          survey research, and 6+ years of software engineering to turn complex
          data into clear, interactive stories.
        </p>

        <nav className="hidden lg:flex flex-col gap-3 mt-12 section-label">
          <a href="#about" className="nav-link">
            <span className="nav-link-line" />
            About
          </a>
          <a href="#projects" className="nav-link">
            <span className="nav-link-line" />
            Selected Work
          </a>
          <a href="#experience" className="nav-link">
            <span className="nav-link-line" />
            Experience
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-5 pt-8 lg:pt-0">
        <a
          href="https://github.com/ValeriaBE"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="social-link"
        >
          <Github size={20} />
        </a>
        <a
          href="https://www.linkedin.com/in/valeria-b-egusquiza/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="social-link"
        >
          <Linkedin size={20} />
        </a>
        <a
          href="mailto:valeria.berrocal.e@gmail.com"
          aria-label="Email"
          className="social-link"
        >
          <Mail size={20} />
        </a>
      </div>
    </aside>
  );
}