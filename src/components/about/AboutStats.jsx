import { motion, useReducedMotion } from 'motion/react'
import { personalData } from '../../data/personalData'
import { projectsData } from '../../data/projectsData'
import GlassCard from '../common/GlassCard'

function AboutStats() {
  const prefersReducedMotion = useReducedMotion()

  const stats = [
    ...personalData.about.stats,
    { label: 'Completed', value: `${projectsData.length} Projects` },
  ]

  return (
    <div
      className="grid grid-cols-2 gap-4 sm:grid-cols-4"
      style={prefersReducedMotion ? undefined : { perspective: 900 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 28, z: -45, scale: 0.82, rotateX: -10 }
          }
          whileInView={{ opacity: 1, y: 0, z: 0, scale: 1, rotateX: 0 }}
          whileHover={
            prefersReducedMotion
              ? undefined
              : {
                  y: -7,
                  z: 18,
                  scale: 1.03,
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            delay: prefersReducedMotion ? 0 : index * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
        >
          <GlassCard className="h-full p-4">
            <p className="font-display text-lg font-bold text-slate-100 sm:text-xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-slate-400 uppercase">
              {stat.label}
            </p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  )
}

export default AboutStats
