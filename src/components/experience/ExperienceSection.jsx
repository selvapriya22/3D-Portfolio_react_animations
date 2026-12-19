import { experienceData } from '../../data/experienceData'
import SectionWrapper from '../common/SectionWrapper'
import CareerTimeline from './CareerTimeline'
import ExperienceCard from './ExperienceCard'

function ExperienceSection() {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="Internship & Training"
      title="Experience"
      className="border-t border-surface-border/60"
    >
      <CareerTimeline
        items={experienceData}
        renderItem={(item, index) => <ExperienceCard experience={item} index={index} />}
      />
    </SectionWrapper>
  )
}

export default ExperienceSection
