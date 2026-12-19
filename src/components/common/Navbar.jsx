import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { personalData } from '../../data/personalData'
import {
  scrollToSection,
  subscribeScrollProgress,
  useScrollProgress,
} from '../../hooks/useScrollProgress'

function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { activeSection } = useScrollProgress()
  const prefersReducedMotion = useReducedMotion()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const toggleButtonRef = useRef(null)

  const sections = personalData.sections

  useEffect(() => {
    return subscribeScrollProgress(() => {
      setIsScrolled(window.scrollY > 20)
    })
  }, [])


  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleNavClick = (event, sectionId) => {
    event.preventDefault()
    setIsMenuOpen(false)

    if (pathname === '/') {
      const scrolled = scrollToSection(sectionId)
      if (scrolled) {
        window.history.replaceState(null, '', `/#${sectionId}`)
      }
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        isScrolled
          ? 'border-surface-border bg-navy-900/90 shadow-lg shadow-navy-950/40'
          : 'border-surface-border/40 bg-navy-900/60'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-12"
      >
        <Link
          to="/#home"
          onClick={(event) => handleNavClick(event, sections[0]?.id ?? 'home')}
          className="font-display text-xl font-bold tracking-widest text-slate-100 transition-colors hover:text-cyan-500"
        >
          {personalData.name}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((section) => {
            const isActive = activeSection === section.id

            return (
              <li key={section.id}>
                <a
                  href={`/#${section.id}`}
                  onClick={(event) => handleNavClick(event, section.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-cyan-300'
                      : 'text-slate-300 hover:bg-navy-800/60 hover:text-slate-100'
                  }`}
                >
                  {section.label}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'active-nav-indicator'}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-1px h-2px rounded-full bg-linear-to-r from-violet-400 to-cyan-400"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border bg-navy-800/60 text-slate-200 transition-colors hover:border-violet-400/50 hover:text-slate-100 md:hidden"
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-surface-border/70 bg-navy-900/95 backdrop-blur-lg md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 sm:px-8">
              {sections.map((section) => {
                const isActive = activeSection === section.id

                return (
                  <li key={section.id}>
                    <a
                      href={`/#${section.id}`}
                      onClick={(event) => handleNavClick(event, section.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                          : 'text-slate-300 hover:bg-navy-800/70 hover:text-slate-100'
                      }`}
                    >
                      {section.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
