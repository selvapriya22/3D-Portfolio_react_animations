import { Link } from 'react-router-dom'
import GlassCard from '../components/common/GlassCard'
import SectionWrapper from '../components/common/SectionWrapper'

function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen outline-none">
      <SectionWrapper
        id="not-found"
        eyebrow="404"
        title="Page not found"
        headingLevel="h1"
      >
        <GlassCard className="max-w-lg space-y-4">
          <p className="text-slate-300">
            The page you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-medium text-violet-300 transition-colors hover:border-violet-300 hover:bg-violet-500/10"
          >
            Return Home
          </Link>
        </GlassCard>
      </SectionWrapper>
    </main>
  )
}

export default NotFound
