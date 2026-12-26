import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'
import Icon from './Icon.jsx'

const links = [
  { href: '#home-section', label: 'Home' },
  { href: '#about-section', label: 'About' },
  { href: '#services-section', label: 'Services' },
  { href: '#project-section', label: 'Projects' },
  { href: '#resume-section', label: 'Resume' },
  { href: '#contact-section', label: 'Contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home-section')

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.substring(1))
    let rafId = null

    const update = () => {
      rafId = null
      setScrolled(window.scrollY > 40)

      const scrollPosition = window.scrollY + 180
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id)
          break
        }
      }
    }

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-border-c/10 py-3' : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        <a href="#home-section" className="text-2xl font-extrabold tracking-wider text-text shrink-0">
          Jai <span className="text-gradient-gold">Kishan</span>
        </a>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="text-text p-1"
            aria-controls="ftco-nav"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'times' : 'bars'} className="w-6 h-6" />
          </button>
        </div>

        <ul
          id="ftco-nav"
          className={`${
            open ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row absolute md:static top-full left-0 w-full md:w-auto bg-bg md:bg-transparent border-t md:border-t-0 border-border-c/10 gap-2 md:gap-7 px-6 md:px-0 py-4 md:py-0 items-start md:items-center`}
        >
          {links.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block py-1 md:py-0.5 border-b-2 transition-colors font-medium text-sm sm:text-base ${
                    isActive
                      ? 'text-gold border-gold font-bold'
                      : 'text-text/75 border-transparent hover:text-gold'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </nav>
  )
}
