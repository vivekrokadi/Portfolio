import { useState } from 'react'
import type { Flow } from '../data/projects'

export default function FlowExplorer({ flows }: { flows: Flow[] }) {
  const [flowIndex, setFlowIndex] = useState(0)
  const [stageIndex, setStageIndex] = useState(0)

  if (!flows.length) return null
  const flow = flows[flowIndex]
  const stageCount = flow.stages.length
  const stage = flow.stages[Math.min(stageIndex, stageCount - 1)]

  function selectFlow(index: number) {
    setFlowIndex(index)
    setStageIndex(0)
  }
  function go(delta: number) {
    setStageIndex((i) => Math.max(0, Math.min(stageCount - 1, i + delta)))
  }

  return (
    <div className="surface p-5 sm:p-6">
      {/* Flow tabs */}
      {flows.length > 1 && (
        <div role="tablist" aria-label="Workflows" className="mb-6 flex flex-wrap gap-2">
          {flows.map((f, index) => (
            <button
              key={f.label}
              role="tab"
              type="button"
              aria-selected={flowIndex === index}
              aria-controls="flow-panel"
              onClick={() => selectFlow(index)}
              className={`rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                flowIndex === index
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                  : 'border-[var(--color-border-strong)] text-[var(--color-text)] hover:border-[var(--color-accent-dim)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Step rail */}
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 500 28"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-5 h-8 w-full"
        >
          <path d="M40 14 H460" fill="none" stroke="var(--color-border)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path
            d="M40 14 H460"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="flow-line-animated"
            opacity="0.5"
          />
          <path
            d={`M40 14 H${40 + (stageIndex / Math.max(stageCount - 1, 1)) * 420}`}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${stageCount}, minmax(0, 1fr))` }}>
          {flow.stages.map((s, i) => {
            const selected = i === stageIndex
            return (
              <li key={s.label + i} className="flex min-w-0 justify-center">
                <button
                  type="button"
                  onClick={() => setStageIndex(i)}
                  aria-pressed={selected}
                  className={`group flex min-h-11 w-full flex-col items-center gap-1.5 rounded-md px-1 text-center text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] ${
                    selected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <span
                    className={`grid size-9 place-items-center rounded-full border font-mono text-xs transition-colors sm:size-10 ${
                      selected
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                        : 'border-[var(--color-border-strong)] bg-[var(--color-surface)]'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="leading-tight">{s.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Detail */}
      <div id="flow-panel" role="tabpanel" aria-live="polite" aria-atomic="true" className="mt-5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs text-[var(--color-text-faint)]">
            Step {stageIndex + 1} of {stageCount}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={stageIndex === 0}
              className="rounded-md border border-[var(--color-border-strong)] px-2.5 py-1 text-xs font-medium disabled:opacity-40"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={stageIndex === stageCount - 1}
              className="rounded-md border border-[var(--color-border-strong)] px-2.5 py-1 text-xs font-medium disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-[var(--color-accent)]">{stage.title}</h3>
        <p className="mt-2 leading-7 text-[var(--color-text-muted)]">{stage.detail}</p>
      </div>
    </div>
  )
}