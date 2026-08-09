import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowDownRight, Circle } from 'lucide-react'
import { profile } from '../data/portfolio'

const codeLines = [
  { indent: 0, text: 'const developer = {' },
  { indent: 1, text: `name: 'Nithya R T',`, cyan: true },
  { indent: 1, text: `role: 'CSE Student',`, purple: true },
  { indent: 1, text: `focus: 'frontend development',`, green: true },
  { indent: 1, text: `learning: true,`, amber: true },
  { indent: 0, text: '}' },
]

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines >= codeLines.length) return
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 350)
    return () => clearTimeout(timer)
  }, [visibleLines])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      {/* ambient grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#8b949e 1px, transparent 1px), linear-gradient(90deg, #8b949e 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 bg-cyan/10 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 bg-purple/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-mono text-sm text-cyan mb-4 flex items-center gap-2">
            <Circle size={8} className="fill-green text-green animate-pulse" />
            available for internships
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-ink">
            Hi, I'm {profile.name}
          </h1>
          <p className="mt-4 font-display text-xl sm:text-2xl text-muted">{profile.role}</p>
          <p className="mt-5 text-base sm:text-lg text-muted max-w-lg leading-relaxed">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-md bg-cyan text-canvas px-6 py-3 font-medium hover:brightness-110 transition"
            >
              View My Projects
              <ArrowDownRight size={18} />
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-medium text-ink hover:border-cyan hover:text-cyan transition"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Signature element: mock code editor window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="rounded-xl border border-border bg-card shadow-2xl shadow-black/40 overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-panel border-b border-border">
            <span className="w-3 h-3 rounded-full bg-rose/70" />
            <span className="w-3 h-3 rounded-full bg-amber/70" />
            <span className="w-3 h-3 rounded-full bg-green/70" />
            <span className="ml-3 font-mono text-xs text-muted">Hero.tsx</span>
          </div>
          <div className="p-6 font-mono text-sm leading-7 min-h-[220px]">
            {codeLines.slice(0, visibleLines).map((line, i) => (
              <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                <span className="text-muted mr-3 select-none">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={
                    line.cyan
                      ? 'text-cyan'
                      : line.purple
                        ? 'text-purple'
                        : line.green
                          ? 'text-green'
                          : line.amber
                            ? 'text-amber'
                            : 'text-ink'
                  }
                >
                  {line.text}
                </span>
              </div>
            ))}
            {visibleLines < codeLines.length && (
              <span className="inline-block w-2 h-4 bg-cyan ml-8 animate-blink" />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
