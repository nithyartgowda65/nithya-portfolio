import { skillCategories } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

const accentMap = {
  cyan: { text: 'text-cyan', border: 'hover:border-cyan', dot: 'bg-cyan' },
  purple: { text: 'text-purple', border: 'hover:border-purple', dot: 'bg-purple' },
  green: { text: 'text-green', border: 'hover:border-green', dot: 'bg-green' },
  amber: { text: 'text-amber', border: 'hover:border-amber', dot: 'bg-amber' },
} as const

export default function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="skills" ref={ref} className="section-reveal py-24 px-5 sm:px-8 bg-panel/40">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">02 // skills.tsx</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-10">Skills</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((cat) => {
            const accent = accentMap[cat.accent]
            return (
              <div
                key={cat.id}
                className={`group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 ${accent.border}`}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className={`w-2 h-2 rounded-full ${accent.dot}`} />
                  <h3 className="font-mono text-sm text-ink">{cat.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs sm:text-[13px] font-mono px-3 py-1.5 rounded-md bg-panel border border-border text-muted transition-colors duration-200 group-hover:text-ink ${accent.border}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
