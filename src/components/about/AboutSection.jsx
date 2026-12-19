import { personalData } from '../../data/personalData'
import SectionWrapper from '../common/SectionWrapper'
import AboutStats from './AboutStats'
import CareerObjective from './CareerObjective'
import Introduction from './Introduction'
import ProfileCard from './ProfileCard'

function AboutSection() {
  const { eyebrow, title } = personalData.about

  return (
    <SectionWrapper
      id="about"
      eyebrow={eyebrow}
      title={title}
      className="border-t border-surface-border/60"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <ProfileCard />
        </div>

        <div className="space-y-6 lg:col-span-7">
          <Introduction />
          <CareerObjective />
          <AboutStats />
        </div>
      </div>
    </SectionWrapper>
  )
}

export default AboutSection
