import { educationData } from '../../data/experienceData'
import SectionWrapper from '../common/SectionWrapper'
import CareerTimeline from '../experience/CareerTimeline'
import EducationCard from './EducationCard'

function EducationSection() {
  return (
    <SectionWrapper
      id="education"
      eyebrow="Academic Background"
      title="Education"
      className="border-t border-surface-border/60"
    >
      <CareerTimeline
        items={educationData}
        renderItem={(item, index) => <EducationCard education={item} index={index} />}
      />
    </SectionWrapper>
  )
}

export default EducationSection
