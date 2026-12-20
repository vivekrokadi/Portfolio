import { useMemo, useState } from 'react'
import type { Flow } from '../data/projects'

type Kind = 'source' | 'ingest' | 'transform' | 'store' | 'warehouse'

/** Map a stage label to a visual kind. No invented components — label-driven only. */
function kindFor(label: string): Kind {
  const l = label.toLowerCase()
  if (/(source|mysql|csv|input|ticket|log)/.test(l)) return 'source'
  if (/(s3|adls|land|bronze|raw|ingest)/.test(l)) return 'ingest'
  if (/(lambda|spark|pyspark|databricks|pandas|transform|silver|clean)/.test(l)) return 'transform'
  if (/(parquet|delta|store|silver)/.test(l)) return 'store'
  if (/(redshift|gold|warehouse|summary|report|athena)/.test(l)) return 'warehouse'
  return 'transform'
}

const kindStyle: Record<Kind, { ring: string; text: string; dot: string; label: string }> = {
  source: {
    ring: 'border-[var(--color-border-strong)]',
    text: 'text-[var(--color-text)]',
    dot: 'bg-[var(--color-text-muted)]',
    label: 'Source',
  },
  ingest: {
    ring: 'border-[var(--color-border-strong)]',
    text: 'text-[var(--color-text)]',
    dot: 'bg-sky-300/80',
    label: 'Ingest',
  },
  transform: {
    ring: 'border-[var(--color-border-strong)]',
    text: 'text-[var(--color-text)]',
    dot: 'bg-[var(--color-accent)]',
    label: 'Transform',
  },
  store: {
    ring: 'border-[var(--color-border-strong)]',
    text: 'text-[var(--color-text)]',
    dot: 'bg-violet-300/80',
    label: 'Store',
  },
  warehouse: {
    ring: 'border-[var(--color-accent-dim)]',
    text: 'text-[var(--color-text)]',
    dot: 'bg-amber-300/80',
    label: 'Warehouse',
  },
}

export default function ArchitectureDiagram({ flows }: { flows: Flow[] }) {
  const flow = flows[0]
  const [active, setActive] = useState(0)

  const stages = flow?.stages ?? []
  const kinds = useMemo(() => stages.map((s) => kindFor(s.label)), [stages])

  if (!flow || stages.length === 0) return null

  const current = stages[Math.min(active, stages.length - 1)]

  return (
    <figure className="surface overflow-hidden">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] px-5 py-3 sm:px-6">
        <span className="eyebrow">{flow.label} — architecture</span>
        <span className="font-mono text-xs text-[var(--color-text-faint)]">
          {stages.length} stages
        </span>
      </figcaption>

      {/* Diagram */}
      <div className="px-5 py-8 sm:px-8">
        {/* Desktop: horizontal with arrows */}
        <ol className="hidden items-stretch gap-2 sm:flex">
          {stages.map((stage, i) => {
            const kind = kinds[i]
            const style = kindStyle[kind]
            const selected = active === i
            return (
              <li key={stage.label + i} className="flex min-w-0 flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  aria-label={`${stage.label}: ${stage.title}`}
                  className={`group relative flex w-full flex-col rounded-lg border bg-[var(--color-surface-2)] p-3 text-left transition-all ${
                    selected
                      ? 'border-[var(--color-accent)] shadow-[0_0_0_1px_var(--color-accent)]'
                      : 'border-[var(--color-border-strong)] hover:border-[var(--color-accent-dim)]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--color-text-faint)]">
                    <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                    {style.label}
                  </span>
                  <span
                    className={`mt-1.5 font-semibold leading-tight ${
                      selected ? 'text-[var(--color-accent)]' : style.text
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--color-text-muted)]">
                    {stage.title}
                  </span>
                </button>

                {i < stages.length - 1 && (
                  <span aria-hidden="true" className="shrink-0 text-[var(--color-border-strong)]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </li>
            )
          })}
        </ol>

        {/* Mobile: vertical with down arrows */}
        <ol className="flex flex-col gap-2 sm:hidden">
          {stages.map((stage, i) => {
            const style = kindStyle[kinds[i]]
            const selected = active === i
            return (
              <li key={stage.label + i} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  aria-label={`${stage.label}: ${stage.title}`}
                  className={`flex w-full flex-col rounded-lg border bg-[var(--color-surface-2)] p-3 text-left transition-colors ${
                    selected ? 'border-[var(--color-accent)]' : 'border-[var(--color-border-strong)]'
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--color-text-faint)]">
                    <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                    {style.label}
                  </span>
                  <span className="mt-1 font-semibold">
                    {String(i + 1).padStart(2, '0')} · {stage.label}
                  </span>
                  <span className="mt-1 text-xs leading-5 text-[var(--color-text-muted)]">
                    {stage.title}
                  </span>
                </button>
                {i < stages.length - 1 && (
                  <span aria-hidden="true" className="self-center py-1 text-[var(--color-border-strong)]">
                    ↓
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      {/* Selected-stage detail */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="border-t border-[var(--color-border)] bg-[var(--color-bg-elev)] px-5 py-4 sm:px-6"
      >
        <p className="eyebrow">{current.label}</p>
        <p className="mt-1 font-semibold">{current.title}</p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--color-text-muted)]">
          {current.detail}
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--color-border)] px-5 py-3 text-xs text-[var(--color-text-faint)] sm:px-6">
        {Object.entries(kindStyle)
          .filter(([k]) => kinds.includes(k as Kind))
          .map(([k, v]) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <span className={`size-1.5 rounded-full ${v.dot}`} aria-hidden="true" />
              {v.label}
            </span>
          ))}
      </div>
    </figure>
  )
}