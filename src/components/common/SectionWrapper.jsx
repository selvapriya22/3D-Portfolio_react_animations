function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  headingLevel = 'h2',
  className = '',
  containerClassName = '',
  children,
  ...props
}) {
  const HeadingTag = headingLevel
  const headingId = title ? `${id}-heading` : undefined

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-12 ${className}`.trim()}
      {...props}
    >
      <div className={`mx-auto w-full max-w-6xl ${containerClassName}`.trim()}>
        {(eyebrow || title || subtitle) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                {eyebrow}
              </p>
            )}
            {title && (
              <HeadingTag
                id={headingId}
                className="font-display text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl"
              >
                {title}
              </HeadingTag>
            )}
            {subtitle && (
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export default SectionWrapper
