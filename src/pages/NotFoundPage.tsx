import { Link } from 'react-router'
import { PageTitle } from '../components/PageBits'

export default function NotFoundPage() {
  return (
    <main id="main" className="container-page py-20 sm:py-28">
      <PageTitle title="Page not found" />
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md leading-7 text-[var(--color-text-muted)]">
        That page may have moved, or the link may be incomplete.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary text-sm">
          Back to home
        </Link>
        <Link to="/#projects" className="btn btn-secondary text-sm">
          View projects
        </Link>
      </div>
    </main>
  )
}