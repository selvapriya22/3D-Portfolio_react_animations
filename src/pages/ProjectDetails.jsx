import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, CheckCircle2, ImageIcon } from 'lucide-react'
import GlassCard from '../components/common/GlassCard'
import SectionWrapper from '../components/common/SectionWrapper'
import ProjectLinks from '../components/projects/ProjectLinks'
import TechnologyBadges from '../components/projects/TechnologyBadges'
import { projectsData } from '../data/projectsData'

function ScreenshotItem({ screenshot, fallbackTitle }) {
  const [failed, setFailed] = useState(false)

  if (failed || !screenshot?.src) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl border border-surface-border bg-navy-950/70 text-slate-400">
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <ImageIcon size={24} className="text-violet-400/70" aria-hidden="true" />
          <span className="text-xs">{screenshot?.alt || `${fallbackTitle} screenshot unavailable`}</span>
        </div>
      </div>
    )
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-surface-border bg-navy-950/80">
      <img
        src={screenshot.src}
        alt={screenshot.alt || `${fallbackTitle} screenshot`}
        onError={() => setFailed(true)}
        className="aspect-video w-full object-cover"
      />
      {screenshot.caption && (
        <figcaption className="border-t border-surface-border/60 px-4 py-2 text-xs text-slate-400">
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  )
}

function ProjectVideo({ video, title }) {
  const [failed, setFailed] = useState(false)

  if (failed || !video?.src) {
    return (
      <div
        role="alert"
        className="flex aspect-video items-center justify-center rounded-xl border border-surface-border bg-navy-950/70 text-sm text-slate-400"
      >
        The video preview for {title} could not be loaded.
      </div>
    )
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-surface-border bg-navy-950/80">
      <video
        src={video.src}
        aria-label={`${title} project video`}
        controls
        playsInline
        preload="metadata"
        onError={() => setFailed(true)}
        className="aspect-video w-full bg-navy-950"
      />
      <figcaption className="border-t border-surface-border/60 px-4 py-2 text-xs text-slate-400">
        {title} project video
      </figcaption>
    </figure>
  )
}

function ProjectDetails() {
  const { slug } = useParams()
  const prefersReducedMotion = useReducedMotion()

  const projectIndex = projectsData.findIndex((item) => item.slug === slug)
  const project = projectIndex >= 0 ? projectsData[projectIndex] : null

  if (!project) {
    return (
      <main id="main-content" tabIndex={-1} className="min-h-screen outline-none">
        <SectionWrapper
          id="project-details"
          eyebrow="Project Not Found"
          title="We couldn't find that project"
          headingLevel="h1"
        >
          <GlassCard className="max-w-xl space-y-5">
            <p className="text-slate-300">
              No project matched <code className="text-cyan-300">{slug}</code>. It may have been
              renamed or moved.
            </p>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 px-4 py-2.5 text-sm font-medium text-cyan-300 transition-colors hover:border-cyan-300 hover:bg-cyan-400/10"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </GlassCard>
        </SectionWrapper>
      </main>
    )
  }

  const prevProject =
    projectIndex > 0 ? projectsData[projectIndex - 1] : projectsData[projectsData.length - 1]
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : projectsData[0]

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen outline-none">
      <SectionWrapper
        id="project-details"
        eyebrow="Project Case Study"
        title={project.title}
        subtitle={project.overview}
        headingLevel="h1"
      >
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
          className="space-y-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-navy-800/70 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <ProjectLinks
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              projectTitle={project.title}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <GlassCard className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-lg font-semibold text-slate-100">
                Problem / Purpose
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.problem}
              </p>
            </GlassCard>

            <GlassCard className="space-y-3 lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-slate-100">Tech Stack</h2>
              <TechnologyBadges technologies={project.techStack} />
            </GlassCard>
          </div>

          {project.features?.length > 0 && (
            <GlassCard className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-100">Key Features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          )}

          {project.video?.src && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-slate-100">Project Video</h2>
              <ProjectVideo video={project.video} title={project.title} />
            </div>
          )}

          {project.screenshots?.length > 0 ? (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-slate-100">Screenshots</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {project.screenshots.map((shot, idx) => (
                  <ScreenshotItem key={idx} screenshot={shot} fallbackTitle={project.title} />
                ))}
              </div>
            </div>
          ) : null}

          {projectsData.length > 1 && (
            <nav
              aria-label="Project navigation"
              className="grid gap-4 border-t border-surface-border/70 pt-8 sm:grid-cols-2"
            >
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-surface-border bg-surface-glass p-4 transition-colors hover:border-violet-400/45"
              >
                <ArrowLeft
                  size={18}
                  className="shrink-0 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    Previous Project
                  </p>
                  <p className="truncate font-display text-base font-semibold text-slate-100">
                    {prevProject.title}
                  </p>
                </div>
              </Link>

              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-surface-border bg-surface-glass p-4 text-right transition-colors hover:border-violet-400/45"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    Next Project
                  </p>
                  <p className="truncate font-display text-base font-semibold text-slate-100">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </Link>
            </nav>
          )}
        </motion.div>
      </SectionWrapper>
    </main>
  )
}

export default ProjectDetails
