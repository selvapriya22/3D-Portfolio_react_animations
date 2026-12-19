import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { GraduationCap, MapPin } from 'lucide-react'
import { personalData } from '../../data/personalData'
import GlassCard from '../common/GlassCard'

const isConfiguredText = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

function ProfileCard() {
  const [imageError, setImageError] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 })
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 })

  const { name, headline, location, educationSummary, about } = personalData

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5

    rotateY.set(normalizedX * 8)
    rotateX.set(-normalizedY * 8)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              perspective: 900,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformStyle: 'preserve-3d',
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <GlassCard className="flex flex-col items-center text-center sm:items-start sm:text-left">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mb-5 aspect-801/1080 h-40 overflow-hidden rounded-2xl border border-violet-400/35 bg-linear-to-br from-violet-600/30 to-cyan-500/25 shadow-lg"
        >
          {!imageError ? (
            <img
              src={about.profileImage}
              alt={about.profileAlt}
              onError={() => setImageError(true)}
              className="block h-full w-full rounded-[0.7rem] object-cover object-top"
            />
          ) : (
            <div
              role="img"
              aria-label={about.profileAlt}
              className="flex h-full w-full items-center justify-center font-display text-2xl font-bold tracking-wider text-slate-100"
            >
              {about.initials}
            </div>
          )}
        </motion.div>

        <motion.h3
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.35,
            delay: prefersReducedMotion ? 0 : 0.18,
          }}
          className="font-display text-xl font-bold text-slate-100"
        >
          {name}
        </motion.h3>
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.35,
            delay: prefersReducedMotion ? 0 : 0.25,
          }}
          className="mt-1 text-sm font-medium text-cyan-300"
        >
          {headline}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            delay: prefersReducedMotion ? 0 : 0.32,
          }}
          className="mt-5 w-full space-y-2.5 border-t border-surface-border/70 pt-4 text-sm text-slate-300"
        >
          <div className="flex items-start gap-2.5">
            <GraduationCap
              size={16}
              className="mt-0.5 shrink-0 text-violet-400"
              aria-hidden="true"
            />
            <span>
              {educationSummary.degree}, {educationSummary.institution} ({educationSummary.period})
            </span>
          </div>

          {isConfiguredText(location) && (
            <div className="flex items-center gap-2.5">
              <MapPin size={16} className="shrink-0 text-cyan-400" aria-hidden="true" />
              <span>{location}</span>
            </div>
          )}
        </motion.div>
      </GlassCard>
    </motion.div>
  )
}

export default ProfileCard
