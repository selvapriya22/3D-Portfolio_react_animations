import { motion, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { skillsData } from '../../data/skillsData'

function SkillCategories({ selectedSkill, onSelectSkill, onClearSkill }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="space-y-6">
      {skillsData.map((group, groupIndex) => (
        <motion.div
          key={group.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.35,
            delay: prefersReducedMotion ? 0 : groupIndex * 0.05,
          }}
          className="space-y-2.5"
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: group.color }}
            />
            <h3 className="font-display text-sm font-semibold tracking-wider text-slate-200 uppercase">
              {group.category}
            </h3>
          </div>

          <div className="flex flex-wrap items-start gap-3" role="group" aria-label={group.category}>
            {group.skills.map((skill) => {
              const isSelected =
                selectedSkill?.name === skill.name && selectedSkill?.category === group.category

              return (
                <div key={skill.name} className="flex max-w-full flex-col items-start">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      if (isSelected) {
                        onClearSkill()
                        return
                      }

                      onSelectSkill({
                        name: skill.name,
                        description: skill.description,
                        category: group.category,
                        color: group.color,
                      })
                    }}
                    className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200 shadow-sm'
                        : 'border-surface-border bg-navy-800/65 text-slate-200 hover:border-violet-400/50 hover:bg-navy-800 hover:text-white'
                    }`}
                  >
                    {skill.name}
                  </button>
                  {isSelected && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                      role="region"
                      aria-label={`${skill.name} details`}
                      className="relative mt-2 w-72 max-w-full rounded-xl border border-cyan-400/25 bg-navy-800/75 px-3 py-2 pr-10 text-xs leading-relaxed text-slate-300"
                    >
                      <p>{skill.description}</p>
                      <button
                        type="button"
                        onClick={onClearSkill}
                        aria-label={`Close ${skill.name} details`}
                        className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-navy-700 hover:text-slate-100"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default SkillCategories
