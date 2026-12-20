import { useState } from 'react'

type Stage = {
  id: string
  label: string
  kind: 'source' | 'ingest' | 'transform' | 'store' | 'warehouse'
  title: string
  detail: string
  icon: string
}

const stages: Stage[] = [
  {
    id: 'sources',
    label: 'Sources',
    kind: 'source',
    title: 'Collect raw data',
    detail:
      'Support tickets from MySQL and raw CSV files (orders, logs, reference data) are the two starting points.',
    icon: 'M4 7a8 3 0 1 0 16 0M4 7a8 3 0 1 1 16 0M4 7v10a8 3 0 0 0 16 0V7M4 12a8 3 0 0 0 16 0',
  },
  {
    id: 'ingest',
    label: 'Ingest',
    kind: 'ingest',
    title: 'Land in cloud storage',
    detail:
      'Files land in Amazon S3 or ADLS Gen2. Auto Loader checkpoints track which files have already been ingested.',
    icon: 'M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
  },
  {
    id: 'transform',
    label: 'Transform',
    kind: 'transform',
    title: 'Clean and standardize',
    detail:
      'AWS Lambda with pandas, or Azure Databricks with PySpark, parses fields, normalizes text, and removes duplicates by business key.',
    icon: 'm3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5',
  },
  {
    id: 'store',
    label: 'Store',
    kind: 'store',
    title: 'Write processed data',
    detail:
      'Cleaned data is written as Parquet in S3 or as Delta Lake tables in ADLS for reliable, repeatable reads.',
    icon: 'M4 5h16v14H4zM4 9h16M4 14h16M10 9v10',
  },
  {
    id: 'warehouse',
    label: 'Warehouse',
    kind: 'warehouse',
    title: 'Serve analytics tables',
    detail:
      'Processed data is loaded into Amazon Redshift or Gold tables in Databricks for SQL analysis and reporting.',
    icon: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6',
  },
]

export default function HeroPipeline() {
  const [active, setActive] = useState(1)
  const current = stages[active]

  return (
    <figure className="min-w-0">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--color-border)] pb-3">
        <span className="font-semibold">Data pipeline</span>
        <span className="font-mono text-sm text-[var(--color-text-muted)]">
          sources → ingest → transform → warehouse
        </span>
      </figcaption>

      {/* Stage rail */}
      <div className="relative py-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 500 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-6 h-12 w-full"
        >
          {/* Base connector line */}
          <path
            d="M50 20 H450"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          {/* Animated data-flow line (reduced-motion safe) */}
          <path
            d="M50 20 H450"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="flow-line-animated"
            opacity="0.55"
          />
          {/* Active progress up to the selected stage */}
          <path
            d={`M50 20 H${50 + (active / (stages.length - 1)) * 400}`}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol aria-label="Pipeline stages" className="relative grid grid-cols-5">
          {stages.map((stage, index) => (
            <li key={stage.id} className="flex min-w-0 justify-center">
              <button
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className="group flex min-h-11 flex-col items-center gap-2 rounded-md px-1 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] aria-pressed:text-[var(--color-accent)] sm:text-sm"
              >
                <span className="grid size-11 place-items-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] transition-colors group-aria-pressed:border-[var(--color-accent)] group-aria-pressed:bg-[var(--color-surface-2)] sm:size-12">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-5 sm:size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={stage.icon} />
                  </svg>
                </span>
                <span className="text-center leading-tight">{stage.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Stage detail */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="min-h-36 border-y border-[var(--color-border)] py-4"
      >
        <p className="eyebrow">{current.kind}</p>
        <h2 className="mt-1 font-semibold text-[var(--color-accent)]">{current.title}</h2>
        <p className="mt-2 leading-7 text-[var(--color-text-muted)]">{current.detail}</p>
      </div>
    </figure>
  )
}