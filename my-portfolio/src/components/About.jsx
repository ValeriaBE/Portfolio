export default function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <h2 className="section-label mb-6">About</h2>
      <div className="space-y-4 text-base text-zinc-700 leading-relaxed">
        <p>
          I&apos;m <span className="font-semibold text-zinc-900">Valeria</span>, a
          graduate student in the{' '}
          <span className="font-semibold text-zinc-900">
            M.S. in Political Analytics program at Columbia University
          </span>{' '}
          (Spring 2027) with over six years of professional software engineering
          experience.
        </p>
        <p>
          My work sits at the intersection of{' '}
          <span className="font-semibold text-zinc-900">
            quantitative research, public opinion, and interactive data
            visualization
          </span>
          . In my graduate training, I use{' '}
          <span className="font-semibold text-zinc-900">R, Python, and SQL</span>{' '}
          to analyze survey data, evaluate causal relationships, and build
          reproducible workflows—pairing statistical rigor with the engineering
          background needed to ship clean, accessible data tools and
          scrollytelling reports.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mt-8 pt-6 border-t border-zinc-200/80 text-sm">
        <div>
          <h3 className="section-label mb-2">Analytics &amp; Research</h3>
          <p className="text-zinc-700">
            R, Python, SQL, Statistical Modeling, Causal Inference, Survey
            Design, Data Quality Auditing
          </p>
        </div>
        <div>
          <h3 className="section-label mb-2">Visualization &amp; Engineering</h3>
          <p className="text-zinc-700">
            D3.js, React, TypeScript, JavaScript, Vue, HTML5/CSS3, Git, WCAG
            Accessibility
          </p>
        </div>
      </div>
    </section>
  );
}