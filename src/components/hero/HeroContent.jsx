import { motion, useReducedMotion } from 'motion/react'
import { personalData } from '../../data/personalData'

function HeroContent({ itemVariants }) {
  const prefersReducedMotion = useReducedMotion()
  const { name, headline, shortIntro, availability } = personalData
  const letterVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: { opacity: 0, y: 24, rotateX: -85, z: -36 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }
  const nameVariants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion ? { duration: 0 } : { staggerChildren: 0.045 },
    },
  }

  return (
    <div className="space-y-5">
      <motion.p
        variants={itemVariants}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-navy-800/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-cyan-300 backdrop-blur-sm"
      >
        <motion.span
          className="h-2 w-2 rounded-full bg-cyan-400"
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [1, 0.55, 1], scale: [1, 1.25, 1] }
          }
          transition={
            prefersReducedMotion ? undefined : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }
        />
        <span>{availability}</span>
      </motion.p>

      <motion.h1
        id="home-heading"
        aria-label={name}
        variants={nameVariants}
        style={
          prefersReducedMotion
            ? undefined
            : { perspective: 700, transformStyle: 'preserve-3d' }
        }
        className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
      >
        {name.split('').map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            aria-hidden="true"
            variants={letterVariants}
            className={character === ' ' ? 'inline-block w-[0.3em]' : 'inline-block'}
          >
            {character === ' ' ? '\u00a0' : character}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="font-display text-xl font-medium text-violet-300 sm:text-2xl"
      >
        {headline}
      </motion.p>

      <motion.p
        variants={itemVariants}
        className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
      >
        {shortIntro}
      </motion.p>
    </div>
  )
}

export default HeroContent
