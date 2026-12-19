function GlassCard({ as = 'div', className = '', children, ...props }) {
  const Component = as

  return (
    <Component
      className={`rounded-2xl border border-surface-border bg-surface-glass p-6 backdrop-blur-md shadow-[0_8px_32px_rgba(6,9,20,0.35)] transition-colors duration-200 hover:border-violet-400/40 ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}

export default GlassCard
