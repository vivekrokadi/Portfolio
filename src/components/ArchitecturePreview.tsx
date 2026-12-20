import type { Flow } from '../data/projects'

/**
 * Compact static architecture preview for project cards.
 * Uses the first stage label of the first flow per project, or all stages
 * of the first flow — capped at 5 so cards stay compact.
 */
export default function ArchitecturePreview({
  flows,
  max = 5,
}: {
  flows: Flow[]
  max?: number
}) {
  const flow = flows[0]
  if (!flow || !flow.stages.length) return null
  const stages = flow.stages.slice(0, max)
  const overflow = flow.stages.length - stages.length

  return (
    <div className="min-w-0">
      <p className="eyebrow mb-2">{flow.label}</p>
      <ol className="flex flex-wrap items-center gap-y-2 text-xs">
        {stages.map((stage, index) => (
          <li key={stage.label + index} className="flex items-center">
            <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 font-mono text-[var(--color-text-muted)]">
              {stage.label}
            </span>
            {index < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="mx-1.5 inline-block h-px w-4 bg-[var(--color-border-strong)]"
              />
            )}
          </li>
        ))}
        {overflow > 0 && (
          <li className="ml-2 font-mono text-[var(--color-text-faint)]">
            +{overflow}
          </li>
        )}
      </ol>
    </div>
  )
}