import { motion, useReducedMotion } from 'motion/react'
import { personalData } from '../../data/personalData'

function Introduction() {
  const prefersReducedMotion = useReducedMotion()
  const { paragraphs } = personalData.about

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 text-base leading-relaxed text-slate-300"
    >
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </motion.div>
  )
}

export default Introduction
