import { ExternalLink, Github, Info } from 'lucide-react'
import { projects } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Projects() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="projects" ref={ref} className="section-reveal py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">03 // projects.tsx</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-10">Projects</h2>

        <div className="grid lg:grid-cols-2 gap-7">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 flex flex-col"
            >
              <div className="flex items-center gap-2 px-5 py-3 bg-panel border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-rose/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green/70" />
                <span className="ml-3 font-mono text-xs text-muted">{project.fileName}</span>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
                <p className="mt-3 text-sm sm:text-[15px] text-muted leading-relaxed">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-panel border border-border text-cyan"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-1.5">
                  {project.features.slice(0, 6).map((f) => (
                    <li key={f} className="text-sm text-muted flex items-start gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-purple shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {project.note && (
                  <p className="mt-5 flex items-start gap-2 text-xs text-amber/90 bg-amber/5 border border-amber/20 rounded-md px-3 py-2">
                    <Info size={14} className="mt-0.5 shrink-0" />
                    {project.note}
                  </p>
                )}

                <div className="mt-6 flex items-center gap-3 pt-2 mt-auto">
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center gap-2 rounded-md bg-cyan text-canvas px-4 py-2 text-sm font-medium hover:brightness-110 transition"
                  >
                    <ExternalLink size={15} />
                    View Project
                  </a>
                  <a
                    href={project.githubUrl}
                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-ink hover:border-cyan hover:text-cyan transition"
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
