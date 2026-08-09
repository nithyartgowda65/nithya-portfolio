import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Education() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="education" ref={ref} className="section-reveal py-24 px-5 sm:px-8 bg-panel/40">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">04 // education.tsx</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-10">Education</h2>

        <div className="relative pl-8 border-l border-border">
          <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan ring-4 ring-canvas" />
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 rounded-md bg-panel border border-border flex items-center justify-center text-cyan shrink-0">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{education.institution}</h3>
                <p className="text-muted mt-1">{education.degree}</p>
                <span className="inline-block mt-3 font-mono text-xs px-3 py-1.5 rounded-md bg-panel border border-border text-green">
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
