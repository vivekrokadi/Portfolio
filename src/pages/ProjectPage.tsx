import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import FlowExplorer from '../components/FlowExplorer'
import { BackLink, PageTitle, Tags } from '../components/PageBits'
import { SectionReveal } from '../components/SectionReveal'
import { projects } from '../data/projects'
import type { Detail } from '../data/projects'
import NotFoundPage from './NotFoundPage'

type Extended = {
  overview?: string
  objectives?: string[]
  dataSources?: string
  transformation?: string
  storage?: string
  challenges?: Detail[]
  tradeoffs?: Detail[]
  outcomes?: string
  future?: string[]
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <SectionReveal as="section" id={id} className="scroll-mt-24">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </SectionReveal>
  )
}

function CardGrid({ items }: { items: Detail[] }) {
  if (!items.length) return null
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="surface p-5">
          <p className="font-semibold">{item.title}</p>
          <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
            {item.detail}
          </p>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  const base = index >= 0 ? projects[index] : undefined

  const [activeSection, setActiveSection] = useState('overview')
  const project = base as (typeof base & Extended) | undefined

  // Build section list for the sticky index
  const sections = project
    ? [
        { id: 'overview', label: 'Overview' },
        { id: 'problem', label: 'Problem' },
        ...((project.objectives ?? []).length ? [{ id: 'objectives', label: 'Objectives' }] : []),
        { id: 'contribution', label: 'Contribution' },
        { id: 'architecture', label: 'Architecture' },
        { id: 'flow', label: 'Data flow' },
        { id: 'stack', label: 'Stack' },
        { id: 'workflow', label: 'Workflow' },
        ...((project.challenges ?? []).length ? [{ id: 'challenges', label: 'Challenges' }] : []),
        { id: 'decisions', label: 'Decisions' },
        ...((project.future ?? []).length ? [{ id: 'future', label: 'Future' }] : []),
        { id: 'links', label: 'Links' },
      ]
    : []

  useEffect(() => {
    if (!project) return
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    if (!els.length || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [project, sections])

  if (!project) return <NotFoundPage />

  const prev = index > 0 ? projects[index - 1] : undefined
  const next = index < projects.length - 1 ? projects[index + 1] : undefined

  const category = (project as { category?: string }).category ?? project.kind
  const isData = category === 'data-engineering'

  const overview = project.overview ?? project.summary
  const objectives = project.objectives ?? []
  const future = project.future ?? []
  const challenges = project.challenges ?? []
  const tradeoffs = project.tradeoffs ?? []
  const decisions = project.decisions ?? []
  const checks = project.checks ?? []
  const flows = project.flows ?? []

  return (
    <>
      <PageTitle title={project.title} />
      <main id="main" className="container-page py-10 sm:py-14">
        <BackLink to="/#projects">All projects</BackLink>

        {/* HERO BAND */}
        <header className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[var(--color-accent)] opacity-[0.06] blur-3xl"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-3 py-1 font-mono text-xs text-[var(--color-text-muted)]">
                <span
                  className={`size-1.5 rounded-full ${
                    isData ? 'bg-[var(--color-accent)]' : 'bg-violet-300/80'
                  }`}
                  aria-hidden="true"
                />
                {isData ? 'Data Engineering' : 'Full Stack'}
              </span>
              <span className="font-mono text-xs text-[var(--color-text-faint)]">
                {project.label}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--color-text-muted)]">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-sm"
              >
                View on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href="#architecture" className="btn btn-secondary text-sm">
                Jump to architecture
              </a>
            </div>

            {/* Verified metrics strip */}
            {project.results && project.results.length > 0 && (
              <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-3">
                {project.results.map((r) => (
                  <div key={r.label} className="bg-[var(--color-surface)] p-4 sm:p-5">
                    <dd className="font-mono text-2xl font-semibold text-[var(--color-accent)]">
                      {r.value}
                    </dd>
                    <dt className="mt-1 text-xs text-[var(--color-text-muted)]">{r.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </header>

        {/* BODY: main + sticky index */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_12rem]">
          {/* MAIN */}
          <div className="space-y-16">
            <Section id="overview" eyebrow="01" title="Overview">
              <p className="max-w-3xl text-lg leading-8 text-[var(--color-text-muted)]">
                {overview}
              </p>
            </Section>

            <Section id="problem" eyebrow="02" title="Problem">
              <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                {project.problem}
              </p>
            </Section>

            {objectives.length > 0 && (
              <Section id="objectives" eyebrow="03" title="Objectives">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm leading-6 text-[var(--color-text-muted)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                      {obj}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section id="contribution" eyebrow="04" title="My contribution">
              <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                {project.contribution}
              </p>
            </Section>

            {flows.length > 0 && (
              <>
                <Section id="architecture" eyebrow="05" title="System architecture">
                  <p className="mb-4 max-w-3xl text-sm leading-6 text-[var(--color-text-muted)]">
                    Click any stage to inspect it. Connectors show the direction of data
                    through the pipeline.
                  </p>
                  <ArchitectureDiagram flows={flows} />
                </Section>

                <Section
                  id="flow"
                  eyebrow="06"
                  title={isData ? 'End-to-end data flow' : 'Application flow'}
                >
                  <p className="mb-4 max-w-3xl text-sm leading-6 text-[var(--color-text-muted)]">
                    Step through each stage in order, or use the tabs to switch workflows.
                  </p>
                  <FlowExplorer key={project.slug} flows={flows} />
                </Section>
              </>
            )}

            <Section id="stack" eyebrow="07" title="Technology stack">
              <Tags tools={project.stack} />
            </Section>

            {flows.length > 0 && flows[0].stages.length > 0 && (
              <Section id="workflow" eyebrow="08" title="Implementation workflow">
                <ol className="space-y-4 border-l border-[var(--color-border)] pl-6">
                  {flows[0].stages.map((stage, i) => (
                    <li key={stage.label + i} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[calc(1.5rem+5px)] top-1.5 size-2.5 rounded-full bg-[var(--color-accent)]"
                      />
                      <p className="font-mono text-xs text-[var(--color-text-faint)]">
                        Step {String(i + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-1 font-semibold">{stage.title}</p>
                      <p className="mt-1 max-w-2xl leading-7 text-[var(--color-text-muted)]">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            {project.dataSources && (
              <Section id="sources" eyebrow="09" title="Data sources and ingestion">
                <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                  {project.dataSources}
                </p>
              </Section>
            )}

            {project.transformation && (
              <Section id="transform" eyebrow="10" title="Transformation and processing">
                <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                  {project.transformation}
                </p>
              </Section>
            )}

            {project.storage && (
              <Section id="storage" eyebrow="11" title="Storage and destinations">
                <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                  {project.storage}
                </p>
              </Section>
            )}

            {challenges.length > 0 && (
              <Section id="challenges" eyebrow="12" title="Challenges and solutions">
                <CardGrid items={challenges} />
              </Section>
            )}

            {(decisions.length > 0 || tradeoffs.length > 0) && (
              <Section id="decisions" eyebrow="13" title="Engineering decisions and trade-offs">
                <CardGrid items={[...decisions, ...tradeoffs]} />
              </Section>
            )}

            {project.outcomes && (
              <Section id="outcomes" eyebrow="14" title="Outcomes">
                <p className="max-w-3xl leading-8 text-[var(--color-text-muted)]">
                  {project.outcomes}
                </p>
              </Section>
            )}

            {future.length > 0 && (
              <Section id="future" eyebrow="15" title="Future improvements">
                <ul className="space-y-2.5">
                  {future.map((item) => (
                    <li key={item} className="flex gap-3 leading-7 text-[var(--color-text-muted)]">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {checks.length > 0 && (
              <Section id="validation" eyebrow="—" title="Validation">
                <CardGrid items={checks} />
              </Section>
            )}

            <Section id="links" eyebrow="16" title="Links">
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary text-sm"
                >
                  GitHub repository
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </Section>
          </div>

          {/* STICKY INDEX (desktop) */}
          <aside className="hidden lg:block" aria-label="On this page">
            <nav className="sticky top-24">
              <p className="eyebrow mb-3">On this page</p>
              <ul className="space-y-1.5 border-l border-[var(--color-border)] text-sm">
                {sections.map((s) => {
                  const active = activeSection === s.id
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                          active
                            ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                            : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                        }`}
                      >
                        {s.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>
        </div>

        {/* PREV / NEXT */}
        <nav
          aria-label="Project navigation"
          className="mt-16 grid gap-4 border-t border-[var(--color-border)] pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={`/projects/${prev.slug}`}
              className="group surface p-5 transition-colors hover:border-[var(--color-accent-dim)]"
            >
              <p className="eyebrow">← Previous project</p>
              <p className="mt-1 text-lg font-semibold group-hover:text-[var(--color-accent)]">
                {prev.title}
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{prev.label}</p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/projects/${next.slug}`}
              className="group surface p-5 transition-colors hover:border-[var(--color-accent-dim)] sm:text-right"
            >
              <p className="eyebrow">Next project →</p>
              <p className="mt-1 text-lg font-semibold group-hover:text-[var(--color-accent)]">
                {next.title}
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{next.label}</p>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="mt-10">
          <BackLink to="/#projects">All projects</BackLink>
        </div>
      </main>
    </>
  )
}