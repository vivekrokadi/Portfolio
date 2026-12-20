import { certifications } from '../data/certifications'
import type { Certification } from '../data/certifications'
import { SectionReveal } from './SectionReveal'

function IssuerIcon({ issuerKey }: { issuerKey?: Certification['issuerKey'] }) {
  const common = {
    'aria-hidden': true as const,
    viewBox: '0 0 24 24',
    className: 'size-5',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (issuerKey) {
    case 'aws':
      return (
        <svg {...common}>
          <path d="M4 15c4 2 12 2 16 0M6 18c3 1 9 1 12 0M7 9c1.5-2 3-3 5-3s3.5 1 5 3M9 13c1-1.5 1.8-2 3-2s2 .5 3 2" />
        </svg>
      )
    case 'azure':
      return (
        <svg {...common}>
          <path d="M7 5h10l-3 7h5l-9 7 3-7H8l-1-7Z" />
        </svg>
      )
    case 'databricks':
      return (
        <svg {...common}>
          <path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      )
    case 'gcp':
      return (
        <svg {...common}>
          <path d="M12 4a8 8 0 1 0 7.4 5M12 4l4 4M12 4v4M19.4 9H15" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5 7 21l5-2.5L17 21l-2-7.5" />
        </svg>
      )
  }
}

export default function CertificationsSection() {
  return (
    <SectionReveal
      as="section"
      id="certifications"
      className="border-t border-[var(--color-border)] py-16 sm:py-24"
    >
      <p className="eyebrow">Certifications</p>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Certifications</h2>
      <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-muted)]">
      </p>

      {certifications.length === 0 ? (
        <div className="surface mt-8 max-w-2xl p-6">
          <p className="leading-7 text-[var(--color-text-muted)]">
            No certifications listed yet.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="surface flex flex-col p-5 transition-colors hover:border-[var(--color-border-strong)]"
            >
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-md border border-[var(--color-border-strong)] text-[var(--color-accent)]">
                  <IssuerIcon issuerKey={cert.issuerKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold leading-6">{cert.name}</h3>
                  <p className="mt-0.5 text-sm text-[var(--color-text-muted)]">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-1.5 text-sm">
                {cert.date && (
                  <div className="flex gap-2">
                    <dt className="text-[var(--color-text-faint)]">Issued</dt>
                    <dd className="text-[var(--color-text-muted)]">{cert.date}</dd>
                  </div>
                )}
                {cert.credentialId && (
                  <div className="flex gap-2">
                    <dt className="text-[var(--color-text-faint)]">Credential</dt>
                    <dd className="break-all font-mono text-xs text-[var(--color-text-muted)]">
                      {cert.credentialId}
                    </dd>
                  </div>
                )}
              </dl>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-4 text-sm"
                >
                  Verify credential
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </SectionReveal>
  )
}