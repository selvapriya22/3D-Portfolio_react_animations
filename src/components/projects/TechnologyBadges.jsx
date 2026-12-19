const isConfiguredText = (value) =>
  typeof value === 'string' && value.trim().length > 0 && !value.trim().startsWith('TODO:')

function TechnologyBadges({ technologies = [], maxVisible }) {
  if (!technologies || technologies.length === 0) return null

  const visibleItems =
    typeof maxVisible === 'number' ? technologies.slice(0, maxVisible) : technologies
  const hiddenCount = technologies.length - visibleItems.length

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {visibleItems.map((tech) => (
        <li
          key={tech}
          className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
            isConfiguredText(tech)
              ? 'border-violet-400/25 bg-violet-500/10 text-violet-200'
              : 'border-surface-border bg-navy-900/50 text-slate-400 italic'
          }`}
        >
          {tech}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li className="rounded-lg border border-surface-border bg-navy-900/50 px-2.5 py-1 text-xs font-medium text-slate-400">
          +{hiddenCount} more
        </li>
      )}
    </ul>
  )
}

export default TechnologyBadges
