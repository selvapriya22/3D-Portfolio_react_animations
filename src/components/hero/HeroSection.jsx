import { motion, useReducedMotion } from 'motion/react'
import { createRevealItem, createStaggerContainer } from '../../animations/motionVariants'
import { skillsData } from '../../data/skillsData'
import HeroButtons from './HeroButtons'
import HeroContent from './HeroContent'
import HeroPortrait from './HeroPortrait'
import SocialLinks from './SocialLinks'

const FLOATING_TECH_POSITIONS = [
  { left: '4%', top: '8%' },
  { left: '40%', top: '12%' },
  { left: '72%', top: '7%' },
  { left: '3%', top: '42%' },
  { left: '45%', top: '32%' },
  { left: '47%', top: '57%' },
  { left: '82%', top: '88%' },
  { left: '24%', top: '92%' },
  { left: '52%', top: '85%' },
  { left: '32%', top: '73%' },
]

const FLOATING_TECH = skillsData.flatMap((group) =>
  group.skills.map((skill) => ({ name: skill.name, color: group.color })),
)

const HERO_PARTICLES = [
  { left: '8%', top: '22%', delay: 0 },
  { left: '23%', top: '70%', delay: 0.4 },
  { left: '39%', top: '15%', delay: 0.8 },
  { left: '48%', top: '84%', delay: 1.2 },
  { left: '69%', top: '11%', delay: 0.3 },
  { left: '73%', top: '54%', delay: 0.9 },
  { left: '96%', top: '66%', delay: 1.5 },
  { left: '31%', top: '42%', delay: 1.8 },
  { left: '84%', top: '88%', delay: 0.6 },
]

function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const containerVariants = createStaggerContainer(prefersReducedMotion)
  const itemVariants = createRevealItem(prefersReducedMotion)

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative flex min-h-[calc(100vh-4rem)] scroll-mt-20 items-center px-6 py-16 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={prefersReducedMotion ? undefined : { perspective: 900, transformStyle: 'preserve-3d' }}
      >
        {HERO_PARTICLES.map(({ left, top, delay }, index) => (
          <motion.span
            key={`particle-${index}`}
            className="absolute rounded-full bg-cyan-200/70 shadow-[0_0_10px_rgba(103,232,249,0.7)]"
            style={{ left, top, width: index % 3 === 0 ? 4 : 3, height: index % 3 === 0 ? 4 : 3 }}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 5, 0], y: [0, -12, 0], z: [0, 14, 0], opacity: [0.2, 0.75, 0.2] }
            }
            transition={{
              duration: 4.5 + delay,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        style={prefersReducedMotion ? undefined : { perspective: 900, transformStyle: 'preserve-3d' }}
      >
        {FLOATING_TECH.map(({ name, color }, index) => (
          <motion.span
            key={name}
            className="absolute hidden items-center rounded-full border bg-navy-950/95 px-3 py-1.5 text-xs font-semibold tracking-wide shadow-lg backdrop-blur-md lg:text-sm md:inline-flex"
            style={{
              ...FLOATING_TECH_POSITIONS[index % FLOATING_TECH_POSITIONS.length],
              borderColor: `${color}bb`,
              boxShadow: `0 0 20px ${color}66`,
              color,
              textShadow: `0 0 10px ${color}88`,
              transformStyle: 'preserve-3d',
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 5, 0], y: [0, -10, 0], z: [0, 18, 0], opacity: [0.7, 1, 0.7] }
            }
            transition={{
              duration: 4.8 + index * 0.16,
              delay: index * 0.22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <span
              className="mr-1.5 h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
            />
            {name}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.75fr)] lg:gap-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="space-y-8 rounded-3xl bg-navy-900/45 p-2 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
        >
          <HeroContent itemVariants={itemVariants} />
          <HeroButtons itemVariants={itemVariants} />
          <SocialLinks itemVariants={itemVariants} />
        </motion.div>

        <HeroPortrait />
      </div>
    </section>
  )
}

export default HeroSection
