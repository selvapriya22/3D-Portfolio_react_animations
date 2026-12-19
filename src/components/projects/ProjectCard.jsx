import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { ArrowRight, ImageIcon } from 'lucide-react'
import GlassCard from '../common/GlassCard'
import ProjectLinks from './ProjectLinks'
import TechnologyBadges from './TechnologyBadges'

function ProjectCard({ project, index = 0 }) {
  const [mediaError, setMediaError] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window
      : false,
  )
  const prefersReducedMotion = useReducedMotion()

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 })
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 })
  const spotlightX = useMotionValue(0)
  const spotlightY = useMotionValue(0)
  const spotlightOpacity = useMotionValue(0)
  const smoothSpotlightOpacity = useSpring(spotlightOpacity, { stiffness: 180, damping: 28 })
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotlightX}px ${spotlightY}px, rgba(34, 211, 238, 0.12), transparent 72%)`

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: coarse)')
    const handlePointerChange = (event) =>
      setIsTouchDevice(event.matches || 'ontouchstart' in window)
    pointerQuery.addEventListener('change', handlePointerChange)
    return () => pointerQuery.removeEventListener('change', handlePointerChange)
  }, [])

  const disableTilt = prefersReducedMotion || isTouchDevice
  const primaryScreenshot = project.screenshots?.[0]
  const showVideo = Boolean(project.video?.src) && !mediaError
  const showScreenshot = !showVideo && Boolean(primaryScreenshot?.src) && !mediaError
  const showPreviewFrame = showVideo || showScreenshot || mediaError

  const handleMouseMove = (event) => {
    if (isTouchDevice) return
    const rect = event.currentTarget.getBoundingClientRect()
    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5
    spotlightX.set(event.clientX - rect.left)
    spotlightY.set(event.clientY - rect.top)
    spotlightOpacity.set(1)

    if (prefersReducedMotion) return
    rotateY.set(normalizedX * 8)
    rotateX.set(-normalizedY * 8)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    spotlightOpacity.set(0)
  }

  return (
    <div className="h-full" style={prefersReducedMotion ? undefined : { perspective: 1000 }}>
      <motion.article
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, z: -28 }}
        whileInView={{ opacity: 1, y: 0, z: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: prefersReducedMotion ? 0 : index * 0.07,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={
          disableTilt
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full"
      >
        <GlassCard
          className="relative flex h-full flex-col justify-between gap-5 p-5 sm:p-6"
          style={disableTilt ? undefined : { transformStyle: 'preserve-3d' }}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl mix-blend-screen"
            style={{ background: spotlight, opacity: smoothSpotlightOpacity }}
          />
          <div className="space-y-4">
            {showPreviewFrame && (
              <div
                className="overflow-hidden rounded-xl border border-surface-border bg-navy-950/80"
                style={disableTilt ? undefined : { transform: 'translateZ(18px)' }}
              >
                <div
                  aria-hidden="true"
                  className="flex items-center gap-1.5 border-b border-surface-border/70 bg-navy-900/90 px-3 py-2"
                >
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                </div>

                <div className="aspect-video w-full bg-linear-to-br from-navy-900 via-navy-800 to-navy-950">
                  {showVideo ? (
                    <video
                      src={project.video.src}
                      aria-label={`${project.title} project video`}
                      controls
                      playsInline
                      preload="metadata"
                      onError={() => setMediaError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : showScreenshot ? (
                    <img
                      src={primaryScreenshot.src}
                      alt={primaryScreenshot.alt || `${project.title} screenshot`}
                      onError={() => setMediaError(true)}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                      <ImageIcon size={26} className="text-violet-400/70" aria-hidden="true" />
                      <p className="text-xs text-slate-400">Project preview could not be loaded</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div
              className="space-y-2"
              style={disableTilt ? undefined : { transform: 'translateZ(24px)' }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-slate-100">{project.title}</h3>
                {project.period && (
                  <span className="text-xs font-medium text-cyan-300/90">{project.period}</span>
                )}
              </div>
              <p className="line-clamp-2 text-sm leading-relaxed text-slate-300">
                {project.overview}
              </p>
            </div>

            <TechnologyBadges technologies={project.techStack} maxVisible={5} />
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t border-surface-border/60 pt-4"
            style={disableTilt ? undefined : { transform: 'translateZ(14px)' }}
          >
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600/20 px-3.5 py-2 text-xs font-semibold text-violet-200 ring-1 ring-violet-400/35 transition-colors hover:bg-violet-600/35 hover:text-white"
            >
              <span>Details</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <ProjectLinks
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              projectTitle={project.title}
            />
          </div>
        </GlassCard>
      </motion.article>
    </div>
  )
}

export default ProjectCard
