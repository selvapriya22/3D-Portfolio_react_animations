import { motion, useReducedMotion } from 'motion/react'
import { Mail } from 'lucide-react'
import { personalData } from '../../data/personalData'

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

function SocialLinks({ itemVariants }) {
  const prefersReducedMotion = useReducedMotion()
  const { email, socialLinks } = personalData

  const items = [
    {
      id: 'github',
      label: 'GitHub profile',
      href: socialLinks.github,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn profile',
      href: socialLinks.linkedin,
      external: true,
      icon: <LinkedInIcon />,
    },
    {
      id: 'email',
      label: 'Send email',
      href: isConfiguredValue(email) ? socialLinks.email : email,
      external: true,
      icon: <Mail size={18} aria-hidden="true" />,
    },
  ]

  return (
    <motion.ul
      variants={itemVariants}
      aria-label="Social links"
      className="flex items-center gap-3 pt-1"
    >
      {items.map((item) => {
        const configured = isConfiguredValue(item.href)
        const baseClasses =
          'inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border bg-navy-800/70 backdrop-blur-sm transition-colors'

        if (!configured) {
          return (
            <li key={item.id}>
              <span
                title={`${item.label} pending (update src/data/personalData.js)`}
                aria-label={`${item.label} not configured yet`}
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
            <motion.a
              href={item.href}
              aria-label={item.label}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotateY: 12, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className={`${baseClasses} text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300`}
            >
              {item.icon}
            </motion.a>
          </li>
        )
      })}
    </motion.ul>
  )
}

export default SocialLinks
