import { ArrowUp, Mail } from 'lucide-react'
import { personalData } from '../../data/personalData'
import { scrollToSection } from '../../hooks/useScrollProgress'

const isConfiguredValue = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function Footer() {
  const currentYear = new Date().getFullYear()
  const { name, headline, email, socialLinks } = personalData

  const socialItems = [
    {
      id: 'github',
      label: 'GitHub',
      href: socialLinks.github,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: socialLinks.linkedin,
      external: true,
      icon: <LinkedInIcon />,
    },
    {
      id: 'email',
      label: 'Email',
      href: isConfiguredValue(email) ? socialLinks.email : email,
      external: true,
      icon: <Mail size={18} aria-hidden="true" />,
    },
  ]

  const handleBackToTop = () => {
    const scrolled = scrollToSection('home')
    if (!scrolled) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-surface-border/70 bg-navy-950/60 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-base font-semibold text-slate-100">
            {name}
          </p>
          <p className="mt-1 text-sm text-slate-400">{headline}</p>
          <p className="mt-2 text-xs text-slate-400">
            &copy; {currentYear} {name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ul className="flex items-center gap-2" aria-label="Social links">
            {socialItems.map((item) => {
              const configured = isConfiguredValue(item.href)
              const baseClasses =
                'inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border bg-navy-800/50 transition-colors'

              if (!configured) {
                return (
                  <li key={item.id}>
                    <span
                      title={`${item.label} link pending (update src/data/personalData.js)`}
                      aria-label={`${item.label} link not configured yet`}
                      aria-disabled="true"
                      className={`${baseClasses} cursor-not-allowed text-slate-400/70`}
                    >
                      {item.icon}
                    </span>
                  </li>
                )
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={`${baseClasses} text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300`}
                  >
                    {item.icon}
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border bg-navy-800/50 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-violet-300"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
