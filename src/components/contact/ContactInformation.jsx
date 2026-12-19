import { motion } from 'motion/react'
import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { personalData } from '../../data/personalData'
import GlassCard from '../common/GlassCard'

const getRowVariants = (glow) => ({
  rest: { x: 0, z: 0, boxShadow: '0 8px 24px transparent' },
  hover: {
    x: 4,
    z: 8,
    boxShadow: `0 8px 24px ${glow}`,
    transition: { type: 'spring', stiffness: 300, damping: 22 },
  },
})

const iconVariants = {
  rest: { rotateY: 0, scale: 1 },
  hover: {
    rotateY: 15,
    scale: 1.1,
    transition: { type: 'spring', stiffness: 320, damping: 18 },
  },
}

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

function ContactInformation() {
  const { name, headline, email, phone, location, socialLinks, resumePath } = personalData

  return (
    <GlassCard className="space-y-6">
      <div>
        <h3 className="font-display text-xl font-bold text-slate-100">{name}</h3>
        <p className="mt-1 text-sm font-medium text-cyan-300">{headline}</p>
      </div>

      <ul className="space-y-3 text-sm">
        <li style={{ perspective: 700 }}>
          <motion.a
            href={socialLinks.email}
            target="_blank"
            rel="noopener noreferrer"
            initial="rest"
            whileHover="hover"
            variants={getRowVariants('rgba(34, 211, 238, 0.18)')}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-navy-900/60 px-4 py-3 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span variants={iconVariants} className="shrink-0 text-cyan-400">
              <Mail size={18} aria-hidden="true" />
            </motion.span>
            <span className="truncate">{email}</span>
          </motion.a>
        </li>

        <li style={{ perspective: 700 }}>
          <motion.a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            initial="rest"
            whileHover="hover"
            variants={getRowVariants('rgba(34, 211, 238, 0.18)')}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-navy-900/60 px-4 py-3 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span variants={iconVariants} className="shrink-0 text-cyan-400">
              <Phone size={18} aria-hidden="true" />
            </motion.span>
            <span>{phone}</span>
          </motion.a>
        </li>

        <li style={{ perspective: 700 }}>
          <motion.div
            initial="rest"
            whileHover="hover"
            variants={getRowVariants('rgba(167, 139, 250, 0.18)')}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-navy-900/40 px-4 py-3 text-slate-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span variants={iconVariants} className="shrink-0 text-violet-400">
              <MapPin size={18} aria-hidden="true" />
            </motion.span>
            <span>{location}</span>
          </motion.div>
        </li>

        <li style={{ perspective: 700 }}>
          <motion.a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            initial="rest"
            whileHover="hover"
            variants={getRowVariants('rgba(34, 211, 238, 0.18)')}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-navy-900/60 px-4 py-3 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span
              variants={iconVariants}
              className="shrink-0 text-cyan-400"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <LinkedInIcon />
            </motion.span>
            <span className="truncate">linkedin.com/in/selvapriyav</span>
          </motion.a>
        </li>

        <li style={{ perspective: 700 }}>
          <motion.a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            initial="rest"
            whileHover="hover"
            variants={getRowVariants('rgba(167, 139, 250, 0.18)')}
            className="flex items-center gap-3 rounded-xl border border-surface-border bg-navy-900/60 px-4 py-3 text-slate-200 transition-colors hover:border-violet-400/50 hover:text-violet-300"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span
              variants={iconVariants}
              className="shrink-0 text-violet-400"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <GitHubIcon />
            </motion.span>
            <span className="truncate">github.com/selvapriya22</span>
          </motion.a>
        </li>

        <li style={{ perspective: 700 }}>
          <motion.a
            href={resumePath}
            download
            whileTap={{
              y: 1,
              z: 0,
              scale: 0.98,
              transition: { type: 'spring', stiffness: 500, damping: 26 },
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="flex items-center gap-3 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-3 font-medium text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
          >
            <Download size={18} className="shrink-0" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </motion.a>
        </li>
      </ul>
    </GlassCard>
  )
}

export default ContactInformation
