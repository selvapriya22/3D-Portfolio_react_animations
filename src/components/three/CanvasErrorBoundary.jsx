import { Component } from 'react'
import BackgroundFallback from './BackgroundFallback'

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.warn('3D scene failed to render; falling back to CSS background.', error)
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <BackgroundFallback />
    }
    return this.props.children
  }
}

export default CanvasErrorBoundary
