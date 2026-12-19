import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'

function CareerTimeline({ items, renderItem }) {
  const containerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  })

  return (
    <div ref={containerRef} className="relative max-w-3xl pl-8 sm:pl-10">

      <div
        aria-hidden="true"
        className="absolute bottom-2 left-3 top-2 w-0.5 rounded-full bg-surface-border/60 sm:left-3.5"
      />

      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
        className="absolute bottom-2 left-3 top-2 w-0.5 origin-top rounded-full bg-linear-to-b from-violet-400 via-cyan-400 to-violet-500 sm:left-3.5"
      />

      <ol className="space-y-8">
        {items.map((item, index) => (
          <li key={item.id} className="relative">

            <span
              aria-hidden="true"
              className="absolute -left-6.25 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-cyan-400 bg-navy-900 shadow-[0_0_10px_rgba(34,211,238,0.4)] sm:-left-7.75"
            />
            {renderItem(item, index)}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default CareerTimeline
