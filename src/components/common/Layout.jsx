import { Suspense, lazy, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { scrollToSection } from '../../hooks/useScrollProgress'
import BackgroundFallback from '../three/BackgroundFallback'
import CanvasErrorBoundary from '../three/CanvasErrorBoundary'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollProgress from './ScrollProgress'
import SkipLink from './SkipLink'

const Scene = lazy(() => import('../three/Scene'))

function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const frameId = window.requestAnimationFrame(() => {
        scrollToSection(targetId)
      })
      return () => window.cancelAnimationFrame(frameId)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-navy-900 text-slate-100">
      <SkipLink targetId="main-content" />
      <ScrollProgress />
      <Navbar />

      <CanvasErrorBoundary fallback={<BackgroundFallback />}>
        <Suspense fallback={<BackgroundFallback />}>
          <Scene />
        </Suspense>
      </CanvasErrorBoundary>

      <div className="relative z-10 flex flex-1 flex-col pt-16">
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default Layout
