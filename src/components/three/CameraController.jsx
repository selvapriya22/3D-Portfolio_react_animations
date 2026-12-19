import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../../hooks/useScrollProgress'

const WAYPOINTS = [
  { name: 'hero', progress: 0.0, position: [0, 0.2, 6.0], target: [0.4, 0, 0] },
  { name: 'about', progress: 0.25, position: [-1.4, 0.5, 5.4], target: [0, -0.2, -1.0] },
  { name: 'skills', progress: 0.5, position: [1.8, -0.1, 5.2], target: [0.3, 0, -0.3] },
  { name: 'projects', progress: 0.75, position: [0.2, 0.9, 5.0], target: [0, -0.4, -1.5] },
  { name: 'contact', progress: 1.0, position: [-0.8, 0.3, 5.5], target: [0, -0.3, -1.5] },
]

const desiredPosition = new THREE.Vector3()
const desiredTarget = new THREE.Vector3()

function sampleWaypoints(progress, outPos, outTarget) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1)

  for (let i = 0; i < WAYPOINTS.length - 1; i += 1) {
    const start = WAYPOINTS[i]
    const end = WAYPOINTS[i + 1]

    if (clamped >= start.progress && clamped <= end.progress) {
      const span = end.progress - start.progress || 1
      const localT = (clamped - start.progress) / span

      outPos.set(
        THREE.MathUtils.lerp(start.position[0], end.position[0], localT),
        THREE.MathUtils.lerp(start.position[1], end.position[1], localT),
        THREE.MathUtils.lerp(start.position[2], end.position[2], localT),
      )

      outTarget.set(
        THREE.MathUtils.lerp(start.target[0], end.target[0], localT),
        THREE.MathUtils.lerp(start.target[1], end.target[1], localT),
        THREE.MathUtils.lerp(start.target[2], end.target[2], localT),
      )
      return
    }
  }

  const last = WAYPOINTS[WAYPOINTS.length - 1]
  outPos.set(...last.position)
  outTarget.set(...last.target)
}

function CameraController({ reducedMotion = false }) {
  const { camera } = useThree()
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((_, delta) => {
    sampleWaypoints(scrollStore.progress, desiredPosition, desiredTarget)

    if (reducedMotion) {
      camera.position.copy(desiredPosition)
      currentLookAt.current.copy(desiredTarget)
    } else {
      const damping = 1 - Math.exp(-5 * Math.min(delta, 0.1))
      camera.position.lerp(desiredPosition, damping)
      currentLookAt.current.lerp(desiredTarget, damping)
    }

    camera.lookAt(currentLookAt.current)
  })

  return null
}

export default CameraController
