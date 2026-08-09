import { MapPin, GraduationCap } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="about" ref={ref} className="section-reveal py-24 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">01 // about.tsx</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-8">About Me</h2>

        <div className="rounded-xl border border-border bg-card p-7 sm:p-10">
          <p className="text-muted text-base sm:text-lg leading-relaxed">{profile.summary}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-3 text-sm text-ink">
              <span className="w-9 h-9 rounded-md bg-panel border border-border flex items-center justify-center text-cyan">
                <GraduationCap size={18} />
              </span>
              <span>
                {profile.degree} <span className="text-muted">· {profile.college}</span>
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-ink">
              <span className="w-9 h-9 rounded-md bg-panel border border-border flex items-center justify-center text-purple">
                <MapPin size={18} />
              </span>
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
