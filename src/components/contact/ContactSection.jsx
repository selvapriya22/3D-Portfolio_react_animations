import { motion, useReducedMotion } from 'motion/react'
import SectionWrapper from '../common/SectionWrapper'
import ContactForm from './ContactForm'
import ContactInformation from './ContactInformation'

function ContactPanel({ children, tilt }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div style={prefersReducedMotion ? undefined : { perspective: 1000 }}>
      <motion.div
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -2,
                z: 12,
                rotateX: tilt,
                rotateY: -tilt,
                boxShadow: '0 18px 42px rgba(34, 211, 238, 0.12), 0 0 24px rgba(139, 92, 246, 0.1)',
                transition: { type: 'spring', stiffness: 260, damping: 24 },
              }
        }
        style={prefersReducedMotion ? undefined : { transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Get in Touch"
      subtitle="Reach me directly via email, phone, or the message form."
      className="border-t border-surface-border/60"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <ContactPanel tilt={2.5}>
            <ContactInformation />
          </ContactPanel>
        </div>
        <div className="lg:col-span-7">
          <ContactPanel tilt={1}>
            <ContactForm />
          </ContactPanel>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default ContactSection
