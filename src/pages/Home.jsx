import AboutSection from '../components/about/AboutSection'
import ContactSection from '../components/contact/ContactSection'
import EducationSection from '../components/education/EducationSection'
import ExperienceSection from '../components/experience/ExperienceSection'
import HeroSection from '../components/hero/HeroSection'
import ProjectsSection from '../components/projects/ProjectsSection'
import SkillsSection from '../components/skills/SkillsSection'

function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
  )
}

export default Home
