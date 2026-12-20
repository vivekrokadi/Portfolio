import { useState } from 'react'
import { Link } from 'react-router'
import { BackLink, PageTitle } from '../components/PageBits'
import { SectionReveal } from '../components/SectionReveal'
import { ToolChip } from '../components/techIcons'
import { skillGroups, skillCategories } from '../data/skills'

type View = 'workflow' | 'category'

const stageLabels: Record<string, string> = {
  ingest: 'Ingest',
  transform: 'Transform',
  model: 'Model',
  operate: 'Verify',
  backend: 'Backend',
}

export default function SkillsPage() {
  const [view, setView] = useState<View>('workflow')
  const [selectedStage, setSelectedStage] = useState(skillGroups[0].id)
  const group = skillGroups.find((g) => g.id === selectedStage) ?? skillGroups[0]

  return (
    <main id="main" className="container-page py-12 sm:py-16">
      <PageTitle title="Skills" />
      <BackLink />
      <header className="max-w-2xl">
        <p className="eyebrow">Skills in Practice</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Follow the data.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--color-text-muted)]">
          Two ways to look at the same evidence: by the stage of the pipeline, or by
          the discipline each tool belongs to. Every tool links back to a project
          where I used it.
        </p>
      </header>

      {/* View toggle */}
      <div
        role="group"
        aria-label="Skills view"
        className="mt-8 inline-flex rounded-lg border border-[var(--color-border)] p-1"
      >
        {([
          ['workflow', 'By workflow stage'],
          ['category', 'By category'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => setView(value)}
            className="rounded-md px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] transition-colors aria-pressed:bg-[var(--color-accent)] aria-pressed:text-[var(--color-accent-ink)]"
          >
            {label}
          </button>
        ))}
      </div>

      {view === 'workflow' ? (
        <section
          className="mt-8"
          aria-label="Skills by workflow stage"
        >
          {/* Stage selector */}
          <div
            role="group"
            aria-label="Workflow stages"
            className="flex flex-wrap gap-2"
          >
            {skillGroups.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedStage === item.id}
                aria-controls="skill-example"
                onClick={() => setSelectedStage(item.id)}
                className="rounded-md border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium text-[var(--color-text)] transition-colors aria-pressed:border-[var(--color-accent)] aria-pressed:bg-[var(--color-accent)] aria-pressed:text-[var(--color-accent-ink)]"
              >
                {stageLabels[item.id] ?? item.name}
              </button>
            ))}
          </div>

          <article id="skill-example" className="surface mt-6 p-6 sm:p-8">
            <div aria-live="polite" aria-atomic="true">
              <p className="eyebrow">{group.output}</p>
              <h2 className="mt-2 text-2xl font-semibold">{group.name}</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--color-text-muted)]">
                {group.summary}
              </p>
            </div>

            <div className="mt-7 grid gap-7 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-accent)]">
                  Where I used it
                </h3>
                <p className="mt-2 leading-7 text-[var(--color-text-muted)]">
                  {group.example}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {group.evidence.map((item) => (
                    <li key={item.slug}>
                      <Link to={`/projects/${item.slug}`} className="text-link">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-accent)]">
                  Tools
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <ToolChip key={tool} tool={tool} />
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </section>
      ) : (
        <section className="mt-8" aria-label="Skills by category">
          <div className="grid gap-5 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <SectionReveal
                key={cat.id}
                as="article"
                className="surface p-6 transition-colors hover:border-[var(--color-border-strong)]"
              >
                <h2 className="text-lg font-semibold">{cat.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((tool) => (
                    <ToolChip key={tool} tool={tool} />
                  ))}
                </ul>
              </SectionReveal>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}