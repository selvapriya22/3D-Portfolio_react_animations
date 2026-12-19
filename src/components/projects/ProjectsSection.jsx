import { projectsData } from '../../data/projectsData'
import SectionWrapper from '../common/SectionWrapper'
import ProjectCard from './ProjectCard'

function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      eyebrow="Selected Work"
      title="Projects"
      subtitle="Full-stack and frontend applications built with React, JavaScript, and supporting tools."
      className="border-t border-surface-border/60"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projectsData.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  )
}

export default ProjectsSection
