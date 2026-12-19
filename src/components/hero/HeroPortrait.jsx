import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { personalData } from '../../data/personalData'

function HeroPortrait() {
  const prefersReducedMotion = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 22 })
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 22 })

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5

    rotateY.set(normalizedX * 12)
    rotateX.set(-normalizedY * 12)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div
      className="mx-auto w-full max-w-[18rem] sm:max-w-[20rem] md:mr-0"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={prefersReducedMotion ? undefined : { perspective: 1100 }}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative aspect-4/5 rounded-3xl border border-violet-300/30 bg-navy-800/70 p-2 shadow-2xl shadow-violet-950/40"
      >
        <div
          aria-hidden="true"
          className="absolute inset-3 translate-x-3 translate-y-3 rounded-2xl border border-cyan-300/35 bg-linear-to-br from-violet-500/30 to-cyan-400/20"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(-32px)' }}
        />
        <img
          src={personalData.about.profileImage}
          alt={personalData.about.profileAlt}
          className="relative z-10 h-full w-full rounded-2xl object-cover object-top"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(28px)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 z-20 rounded-2xl ring-1 ring-inset ring-white/15"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(42px)' }}
        />
      </motion.div>
    </div>
  )
}

export default HeroPortrait
