import { motion, useReducedMotion } from 'motion/react'
import { Award, Calendar, GraduationCap } from 'lucide-react'
import GlassCard from '../common/GlassCard'

const isConfiguredText = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

function EducationCard({ education, index = 0 }) {
  const prefersReducedMotion = useReducedMotion()
  const cardVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1 }
      : { opacity: 0, x: 40, rotateY: -6 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration: 0.65,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.1,
          },
    },
  }
  const contentVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, z: -10 },
    visible: {
      opacity: 1,
      y: 0,
      z: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.35 },
    },
  }
  const highlightVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.3, staggerChildren: 0.06 },
    },
  }

  return (
    <div style={prefersReducedMotion ? undefined : { perspective: 900 }}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={cardVariants}
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -6,
                z: 12,
                scale: 1.015,
                transition: { type: 'spring', stiffness: 300, damping: 22 },
              }
        }
        viewport={{ once: false, amount: 0.2 }}
        style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
      >
        <GlassCard
          className="space-y-4 transition-shadow hover:shadow-[0_16px_40px_rgba(34,211,238,0.12)]"
          style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <motion.div variants={contentVariants}>
              <div className="flex items-center gap-2 text-violet-300">
                <GraduationCap size={17} aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider uppercase">
                  {education.institution}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-100">
                {education.degree}
              </h3>
            </motion.div>

            <motion.div
              variants={contentVariants}
              className="flex flex-wrap items-center gap-2 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-navy-900/60 px-3 py-1 text-slate-200">
                <Calendar size={13} className="text-cyan-400" aria-hidden="true" />
                {education.period}
              </span>
              {education.score && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-semibold text-cyan-200">
                  <Award size={13} aria-hidden="true" />
                  {education.score}
                </span>
              )}
            </motion.div>
          </div>

          {education.highlights?.length > 0 && (
            <motion.ul
              variants={highlightVariants}
              className="list-disc space-y-1.5 pl-5 text-sm text-slate-300"
            >
              {education.highlights.map((highlight, idx) => (
                <motion.li
                  key={idx}
                  variants={contentVariants}
                  className={isConfiguredText(highlight) ? undefined : 'text-slate-400 italic'}
                >
                  {highlight}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </GlassCard>
      </motion.div>
    </div>
  )
}

export default EducationCard
