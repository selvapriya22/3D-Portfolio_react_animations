import { Component, Suspense } from 'react'
import { Environment } from '@react-three/drei'

class EnvironmentErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#e2e8f0" />

      <EnvironmentErrorBoundary>
        <Suspense fallback={null}>
          <Environment preset="city" />
        </Suspense>
      </EnvironmentErrorBoundary>
    </>
  )
}

export default SceneLighting
