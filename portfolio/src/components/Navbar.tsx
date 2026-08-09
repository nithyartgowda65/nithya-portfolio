import { useEffect, useState } from 'react'
import { Menu, X, TerminalSquare } from 'lucide-react'

const links = [
  { id: 'home', label: 'home' },
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'education', label: 'education' },
  { id: 'resume', label: 'resume' },
  { id: 'contact', label: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-canvas/90 backdrop-blur border-b border-border' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => handleClick('home')}
          className="flex items-center gap-2 font-mono text-sm text-ink hover:text-cyan transition-colors"
        >
          <TerminalSquare size={18} className="text-cyan" />
          <span>
            nithya<span className="text-cyan">.</span>dev
          </span>
        </button>

        {/* Desktop nav styled as editor tabs */}
        <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`relative px-3.5 py-2 rounded-t-md transition-colors ${
                  active === link.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute left-2 right-2 -bottom-px h-[2px] bg-cyan rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            handleClick('contact')
          }}
          className="hidden md:inline-flex items-center rounded-md border border-border px-4 py-1.5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan transition-colors"
        >
          Say hello
        </a>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-panel border-t border-border font-mono text-sm">
          <ul className="flex flex-col px-5 py-3">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleClick(link.id)}
                  className={`w-full text-left py-2.5 border-b border-border/60 last:border-none ${
                    active === link.id ? 'text-cyan' : 'text-muted'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
