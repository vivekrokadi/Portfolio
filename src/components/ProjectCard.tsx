import { Link } from 'react-router'
import type { Project } from '../data/projects'
import { ToolChip } from './techIcons'
import ArchitecturePreview from './ArchitecturePreview'

function StackChips({ stack, max = 4 }: { stack: string[]; max?: number }) {
  const shown = stack.slice(0, max)
  const extra = stack.length - shown.length
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {shown.map((tool) => (
        <ToolChip key={tool} tool={tool} />
      ))}
      {extra > 0 && (
        <li className="inline-flex items-center rounded-full border border-[var(--color-border)] px-2.5 py-1 font-mono text-xs text-[var(--color-text-faint)]">
          +{extra}
        </li>
      )}
    </ul>
  )
}

export default function ProjectCard({
  project,
  variant = 'lead',
}: {
  project: Project
  variant?: 'lead' | 'compact'
}) {
  const result = project.results?.[0]
  const isData = project.category === 'data-engineering'

  if (variant === 'compact') {
    return (
      <article className="surface group p-5 transition-colors hover:border-[var(--color-border-strong)] sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">{project.label}</p>
            <h3 className="mt-1 text-lg font-semibold">{project.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-text-muted)]">
              {project.summary}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm"
            >
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-4">
          <ArchitecturePreview flows={project.flows} />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <StackChips stack={project.stack} />
          <Link
            to={`/projects/${project.slug}`}
            className="btn btn-secondary text-sm"
            aria-label={`View project details for ${project.title}`}
          >
            View Details
          </Link>
        </div>
      </article>
    )
  }

  // Lead variant (data engineering)
  return (
    <article className="surface flex h-full flex-col p-6 transition-colors hover:border-[var(--color-border-strong)] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">{project.label}</p>
          <h3 className="mt-1 text-2xl font-semibold">{project.title}</h3>
          <p className="mt-3 max-w-xl leading-7 text-[var(--color-text-muted)]">
            {project.summary}
          </p>
        </div>
        {result && (
          <div className="shrink-0 text-right">
            <strong className="block font-mono text-2xl text-[var(--color-accent)]">
              {result.value}
            </strong>
            <span className="text-xs text-[var(--color-text-muted)]">
              {result.label}
            </span>
          </div>
        )}
      </div>

      <div className="mt-6">
        <ArchitecturePreview flows={project.flows} />
      </div>

      <div className="mt-6">
        <StackChips stack={project.stack} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        <Link
          to={`/projects/${project.slug}`}
          className="btn btn-primary text-sm"
          aria-label={`View project details for ${project.title}`}
        >
          View Project Details
        </Link>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-sm"
        >
          GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}