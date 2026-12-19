import { useEffect, useRef } from 'react'
import { subscribeScrollProgress } from '../../hooks/useScrollProgress'


function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    return subscribeScrollProgress((progress) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
    })
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-3px bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-linear-to-r from-violet-500 via-violet-400 to-cyan-400 will-change-transform"
      />
    </div>
  )
}

export default ScrollProgress
