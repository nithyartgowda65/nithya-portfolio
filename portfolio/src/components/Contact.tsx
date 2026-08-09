import { useState } from 'react'
import { Mail, Send, CheckCircle2 } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const ref = useReveal<HTMLElement>()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // No backend is connected yet — this opens the visitor's email client
    // pre-filled with the message so it still reaches you.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" ref={ref} className="section-reveal py-24 px-5 sm:px-8 bg-panel/40">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-sm text-cyan mb-2">06 // contact.tsx</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-4">Get In Touch</h2>
        <p className="text-muted mb-10">
          Have an opportunity, feedback, or just want to say hi? My inbox is open.
        </p>

        <div className="grid sm:grid-cols-[1fr_auto] gap-8 items-start">
          <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-mono text-muted mb-1.5">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-md bg-panel border border-border px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-cyan transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-mono text-muted mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-md bg-panel border border-border px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-cyan transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-mono text-muted mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity..."
                className="w-full rounded-md bg-panel border border-border px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none focus:border-cyan transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-cyan text-canvas px-5 py-2.5 text-sm font-medium hover:brightness-110 transition"
            >
              {sent ? <CheckCircle2 size={16} /> : <Send size={16} />}
              {sent ? 'Opening your email app...' : 'Send Message'}
            </button>
          </form>

          <a
            href={`mailto:${profile.email}`}
            className="flex sm:flex-col items-center sm:items-start gap-3 rounded-xl border border-border bg-card p-6 hover:border-cyan transition-colors w-full"
          >
            <span className="w-10 h-10 rounded-md bg-panel border border-border flex items-center justify-center text-cyan shrink-0">
              <Mail size={18} />
            </span>
            <div>
              <p className="text-xs font-mono text-muted">Email</p>
              <p className="text-sm text-ink break-all">{profile.email}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
