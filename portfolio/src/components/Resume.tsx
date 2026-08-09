import { Download } from 'lucide-react'
import { profile, skillCategories, projects, education } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Resume() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="resume" ref={ref} className="section-reveal py-24 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">05 // resume.tsx</p>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">Resume</h2>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-md bg-cyan text-canvas px-5 py-2.5 text-sm font-medium hover:brightness-110 transition"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>

        <div className="rounded-xl border border-border bg-card p-7 sm:p-10 space-y-9">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan mb-2">Summary</h3>
            <p className="text-muted leading-relaxed">{profile.summary}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan mb-3">Education</h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-ink font-medium">{education.institution}</p>
                <p className="text-muted text-sm">{education.degree}</p>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-panel border border-border text-green">
                CGPA {education.cgpa}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan mb-3">Skills</h3>
            <div className="space-y-3">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <span className="text-sm text-ink font-medium w-40 shrink-0">{cat.label}</span>
                  <span className="text-sm text-muted">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan mb-3">Projects</h3>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id}>
                  <p className="text-ink font-medium">{p.name}</p>
                  <p className="text-sm text-muted leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
