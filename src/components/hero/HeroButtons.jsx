import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, Download } from 'lucide-react'
import { personalData } from '../../data/personalData'
import { scrollToSection } from '../../hooks/useScrollProgress'

function HeroButtons({ itemVariants }) {
  const prefersReducedMotion = useReducedMotion()

  const handleViewProjects = () => {
    const scrolled = scrollToSection('projects')
    if (scrolled) {
      window.history.replaceState(null, '', '/#projects')
    }
  }

  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-wrap items-center gap-4"
      style={prefersReducedMotion ? undefined : { perspective: 700 }}
    >
      <motion.button
        type="button"
        onClick={handleViewProjects}
        whileHover={prefersReducedMotion ? undefined : { y: -3, rotateX: -4, scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-cyan-300"
      >
        <span>View Projects</span>
        <ArrowDownRight size={18} aria-hidden="true" />
      </motion.button>

      <motion.a
        href={personalData.resumePath}
        download
        whileHover={prefersReducedMotion ? undefined : { y: -3, rotateX: 4, scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-navy-800/70 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
      >
        <Download size={17} aria-hidden="true" />
        <span>Download Resume</span>
      </motion.a>
    </motion.div>
  )
}

export default HeroButtons
