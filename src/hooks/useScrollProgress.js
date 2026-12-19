import { useEffect, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { personalData } from '../data/personalData'

export const scrollStore = {
  progress: 0,
  activeSection: personalData.sections[0]?.id ?? 'home',
}

export const scrollProgressRef = {
  get current() {
    return scrollStore.progress
  },
}

const progressListeners = new Set()
const sectionListeners = new Set()

let scrollRafId = null
let isListening = false
let observer = null
let observedSectionIds = []
let observerConsumerCount = 0
let observedPathname = null

const clamp01 = (value) => Math.min(1, Math.max(0, value))

function setActiveSection(sectionId) {
  if (!sectionId || scrollStore.activeSection === sectionId) return
  scrollStore.activeSection = sectionId
  sectionListeners.forEach((listener) => listener())
}

function detectActiveSectionFromScroll() {
  if (observedSectionIds.length === 0) return

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  if (window.scrollY <= 8) {
    setActiveSection(observedSectionIds[0])
    return
  }

  if (maxScroll > 0 && window.scrollY >= maxScroll - 8) {
    setActiveSection(observedSectionIds[observedSectionIds.length - 1])
    return
  }

  const readingLine = Math.max(96, window.innerHeight * 0.32)
  let currentId = observedSectionIds[0]

  for (let i = 0; i < observedSectionIds.length; i += 1) {
    const id = observedSectionIds[i]
    const el = document.getElementById(id)
    if (!el) continue

    const rect = el.getBoundingClientRect()
    if (rect.top <= readingLine) {
      currentId = id
    } else {
      break
    }
  }

  setActiveSection(currentId)
}

function updateScrollMetrics() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const nextProgress = maxScroll > 0 ? clamp01(window.scrollY / maxScroll) : 0

  scrollStore.progress = nextProgress
  progressListeners.forEach((listener) => listener(nextProgress))

  detectActiveSectionFromScroll()
}

function scheduleScrollUpdate() {
  if (scrollRafId !== null) return
  scrollRafId = window.requestAnimationFrame(() => {
    scrollRafId = null
    updateScrollMetrics()
  })
}

function attachGlobalListeners() {
  if (isListening || typeof window === 'undefined') return
  isListening = true
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true })
  updateScrollMetrics()
}

function detachGlobalListenersIfIdle() {
  if (!isListening || progressListeners.size > 0 || sectionListeners.size > 0) {
    return
  }
  isListening = false
  window.removeEventListener('scroll', scheduleScrollUpdate)
  window.removeEventListener('resize', scheduleScrollUpdate)
  if (scrollRafId !== null) {
    window.cancelAnimationFrame(scrollRafId)
    scrollRafId = null
  }
}

export function subscribeScrollProgress(callback) {
  progressListeners.add(callback)
  attachGlobalListeners()
  callback(scrollStore.progress)

  return () => {
    progressListeners.delete(callback)
    detachGlobalListenersIfIdle()
  }
}

function subscribeActiveSection(callback) {
  sectionListeners.add(callback)
  attachGlobalListeners()

  return () => {
    sectionListeners.delete(callback)
    detachGlobalListenersIfIdle()
  }
}

function getActiveSectionSnapshot() {
  return scrollStore.activeSection
}

function getServerActiveSectionSnapshot() {
  return personalData.sections[0]?.id ?? 'home'
}

function observeSections(sectionIds) {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  observedSectionIds = sectionIds

  if (typeof window === 'undefined' || sectionIds.length === 0) return

  const elements = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean)

  if (elements.length === 0) return

  const visibleRatios = new Map()

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
      })

      let bestId = null
      let bestRatio = 0

      sectionIds.forEach((id) => {
        const ratio = visibleRatios.get(id) ?? 0
        if (ratio > bestRatio) {
          bestRatio = ratio
          bestId = id
        }
      })

      if (bestId) {
        setActiveSection(bestId)
      }
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
    },
  )

  elements.forEach((el) => observer.observe(el))
}

export function useScrollProgress() {
  const { pathname } = useLocation()
  const activeSection = useSyncExternalStore(
    subscribeActiveSection,
    getActiveSectionSnapshot,
    getServerActiveSectionSnapshot,
  )

  useEffect(() => {
    observerConsumerCount += 1
    attachGlobalListeners()
    scheduleScrollUpdate()

    if (observedPathname !== pathname) {
      observedPathname = pathname
      if (pathname === '/') {
        const sectionIds = personalData.sections.map((section) => section.id)
        observeSections(sectionIds)
      } else {
        observeSections([])
        if (pathname.startsWith('/projects/')) {
          setActiveSection('projects')
        } else {
          setActiveSection('')
        }
      }
    }

    return () => {
      observerConsumerCount = Math.max(0, observerConsumerCount - 1)
      if (observerConsumerCount === 0) {
        if (observer) {
          observer.disconnect()
          observer = null
        }
        observedSectionIds = []
        observedPathname = null
      }
    }
  }, [pathname])

  return {
    progressRef: scrollProgressRef,
    getProgress: () => scrollStore.progress,
    activeSection,
  }
}

export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (!element) return false

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })
  return true
}
