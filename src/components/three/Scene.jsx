import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PerformanceMonitor } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import BackgroundFallback from './BackgroundFallback'
import CameraController from './CameraController'
import SceneLighting from './SceneLighting'
import SkillOrbit from './SkillOrbit'

function checkWebGLSupport() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function Scene() {
  const { pathname } = useLocation()
  const { activeSection } = useScrollProgress()
  const isProjectDetailsRoute = pathname.startsWith('/projects/')
  const isSkillsActive = activeSection === 'skills'

  const [dpr, setDpr] = useState([1, 1.5])
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  )
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [hasWebGL] = useState(checkWebGLSupport)

  useEffect(() => {
    const handleVisibilityChange = () => setIsTabHidden(document.hidden)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const handleDesktopChange = (event) => setIsDesktop(event.matches)
    desktopQuery.addEventListener('change', handleDesktopChange)

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event) => setReducedMotion(event.matches)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      desktopQuery.removeEventListener('change', handleDesktopChange)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  if (!isDesktop || !hasWebGL || isProjectDetailsRoute) {
    return <BackgroundFallback />
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 ${isSkillsActive ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <Canvas
        dpr={dpr}
        frameloop={isTabHidden ? 'never' : 'always'}
        camera={{ position: [0, 0.2, 6], fov: 45, near: 0.1, far: 100 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr([1, 1])}
          onIncline={() => setDpr([1, 1.5])}
        />
        <SceneLighting />
        <CameraController reducedMotion={reducedMotion} />
        <SkillOrbit isActive={isSkillsActive} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}

export default Scene
