import { Link } from 'react-router'

const socials = [
  { label: 'GitHub', href: 'https://github.com/vivekrokadi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivek-rokadi' },
  { label: 'Email', href: 'mailto:vivekrokadi@gmail.com' },
]

const footerNav = [
  { label: 'Home', to: '/' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Contact', to: '/#contact' },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--color-border)]">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-semibold tracking-tight">Vivek Rokadi</p>
          <p className="mt-2 max-w-xs text-sm text-[var(--color-text-muted)]">
            Data engineer building ingestion, transformation, and
            warehouse pipelines.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="eyebrow mb-3">Navigate</p>
          <ul className="space-y-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-3">Connect</p>
          <ul className="space-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-border)]">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-xs text-[var(--color-text-faint)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vivek Rokadi. All rights reserved.</p>
          <p className="font-mono">Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}