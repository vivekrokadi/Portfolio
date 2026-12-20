import { useEffect } from 'react'
import { Link } from 'react-router'

/**
 * PageTitle — sets document.title for the current route.
 * Renders nothing.
 */
export function PageTitle({ title }: { title: string }) {
  useEffect(() => {
    const base = 'Vivek Rokadi'
    document.title = title ? `${title} — ${base}` : `${base} — Data Engineer`
  }, [title])
  return null
}

/**
 * BackLink — router-aware back navigation.
 * Defaults to the home page.
 */
export function BackLink({
  to = '/',
  children = 'Back to home',
}: {
  to?: string
  children?: React.ReactNode
}) {
  return (
    <p className="mb-8">
      <Link
        to={to}
        className="text-link inline-flex items-center gap-1.5 font-mono text-sm"
      >
        <span aria-hidden="true">←</span>
        {children}
      </Link>
    </p>
  )
}

/**
 * Tags — renders a list of technology chips.
 */
export function Tags({ tools }: { tools: string[] }) {
  if (!tools.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tools.map((tool) => (
        <li key={tool} className="tag">
          {tool}
        </li>
      ))}
    </ul>
  )
}

/**
 * ResumeLink — downloads the resume PDF.
 * Falls back to opening in a new tab if the download attribute is ignored.
 */
export function ResumeLink({
  className = 'btn btn-secondary',
  label = 'Download Resume',
}: {
  className?: string
  label?: string
}) {
  return (
    <a
      href="/resume/vivek-rokadi-resume.pdf"
      download="Vivek-Rokadi-Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
      <span className="sr-only"> (PDF)</span>
    </a>
  )
}