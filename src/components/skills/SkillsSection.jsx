import { personalData } from '../../data/personalData'
import { useSelectedSkill } from '../../hooks/useSelectedSkill'
import { motion, useReducedMotion } from 'motion/react'
import SectionWrapper from '../common/SectionWrapper'
import SkillCategories from './SkillCategories'

function SkillsSection() {
  const prefersReducedMotion = useReducedMotion()
  const { selectedSkill, selectSkill, clearSkill } = useSelectedSkill()

  return (
    <SectionWrapper
      id="skills"
      eyebrow="Capabilities"
      title="Skills & Technologies"
      className="border-t border-surface-border/60"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <SkillCategories
            selectedSkill={selectedSkill}
            onSelectSkill={selectSkill}
            onClearSkill={clearSkill}
          />
        </div>

        <div className="relative pointer-events-none lg:col-span-6 lg:min-h-420px" />

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          className="space-y-2.5 border-t border-surface-border/60 pt-5 lg:col-span-12"
        >
          <h3 className="font-display text-sm font-semibold tracking-wider text-slate-200 uppercase">
            Soft Skills
          </h3>
          <ul className="flex flex-wrap gap-2" aria-label="Soft skills">
            {personalData.about.softSkills.map((skill) => (
              <li
                key={skill}
                className="rounded-lg border border-surface-border bg-navy-800/50 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default SkillsSection
