export function createStaggerContainer(reducedMotion) {
  return {
    hidden: { opacity: reducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: reducedMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.09,
            delayChildren: 0.05,
          },
    },
  }
}

export function createRevealItem(reducedMotion) {
  return {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : {
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  }
}
