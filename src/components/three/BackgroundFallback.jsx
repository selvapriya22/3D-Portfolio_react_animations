function BackgroundFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-navy-900"
    >
      <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
    </div>
  )
}

export default BackgroundFallback
