import { motion, useReducedMotion } from 'motion/react'
import { Target } from 'lucide-react'
import { personalData } from '../../data/personalData'
import GlassCard from '../common/GlassCard'

function CareerObjective() {
  const prefersReducedMotion = useReducedMotion()
  const { title, text } = personalData.about.careerObjective

  return (
    <div style={prefersReducedMotion ? undefined : { perspective: 900 }}>
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 22, z: -36, rotateX: -8, scale: 0.97 }
        }
        whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0, scale: 1 }}
        whileHover={
          prefersReducedMotion
            ? undefined
            : { y: -4, z: 12, rotateX: -1, scale: 1.01 }
        }
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5,
          delay: prefersReducedMotion ? 0 : 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
        className="relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-3xl bg-linear-to-r from-cyan-400/15 via-violet-500/10 to-cyan-400/15 opacity-70 blur-xl"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(-24px)' }}
        />
        <GlassCard
          className="relative border-l-2 border-l-cyan-400/70"
          style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
        >
          <div
            className="mb-2 flex items-center gap-2.5"
            style={prefersReducedMotion ? undefined : { transform: 'translateZ(18px)' }}
          >
            <Target size={18} className="text-cyan-400" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-slate-100">{title}</h3>
          </div>
          <p
            className="text-sm leading-relaxed text-slate-300 sm:text-base"
            style={prefersReducedMotion ? undefined : { transform: 'translateZ(10px)' }}
          >
            {text}
          </p>
        </GlassCard>
      </motion.div>
    </div>
  )
}

export default CareerObjective
