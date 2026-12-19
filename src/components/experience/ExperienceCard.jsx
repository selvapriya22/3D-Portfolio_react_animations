import { motion, useReducedMotion } from 'motion/react'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import GlassCard from '../common/GlassCard'

const isConfiguredText = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

function ExperienceCard({ experience, index = 0 }) {
  const prefersReducedMotion = useReducedMotion()
  const cardVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.45,
        delayChildren: prefersReducedMotion ? 0 : index * 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }
  const contentVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.35 },
    },
  }
  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.06 } },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={cardVariants}
    >
      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <motion.div variants={contentVariants}>
            <div className="flex items-center gap-2 text-cyan-300">
              <Briefcase size={16} aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                {experience.organization}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-100">
              {experience.role}
            </h3>
          </motion.div>

          <motion.div
            variants={contentVariants}
            className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-navy-900/60 px-3 py-1 text-slate-200">
              <Calendar size={13} className="text-violet-400" aria-hidden="true" />
              {experience.period}
            </span>
            {isConfiguredText(experience.location) && (
              <span className="inline-flex items-center gap-1 text-slate-400">
                <MapPin size={13} aria-hidden="true" />
                {experience.location}
              </span>
            )}
          </motion.div>
        </div>

        <motion.p variants={contentVariants} className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {experience.summary}
        </motion.p>

        {experience.highlights?.length > 0 && (
          <motion.ul
            variants={listVariants}
            className="list-disc space-y-1.5 pl-5 text-sm text-slate-300"
          >
            {experience.highlights.map((highlight, idx) => (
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

        {experience.technologies?.length > 0 && (
          <motion.ul
            variants={listVariants}
            className="flex flex-wrap gap-2 pt-1"
            aria-label="Technologies trained on"
          >
            {experience.technologies.map((tech) => (
              <motion.li
                key={tech}
                variants={contentVariants}
                className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200"
              >
                {tech}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </GlassCard>
    </motion.div>
  )
}

export default ExperienceCard
