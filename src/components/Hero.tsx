import { Link } from 'react-router'
import { ResumeLink } from './PageBits'
import HeroPipeline from './HeroPipeline'

const socials = [
  { label: 'GitHub', href: 'https://github.com/vivekrokadi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivek-rokadi' },
]

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.08fr_1fr]"
    >
      <div>
        <p className="eyebrow">Data Engineer</p>
        <h1
          id="hero-title"
          className="mt-5 max-w-[20ch] text-4xl font-bold leading-[1.06] tracking-[-0.045em] sm:text-5xl xl:text-6xl"
        >
          From raw data to tables you can query.
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-[var(--color-text-muted)]">
          I’m <span className="text-[var(--color-text)]">Vivek Rokadi</span>. I build
          data pipelines with Python, SQL, and PySpark on Azure and AWS.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/#projects" className="btn btn-primary">
            View Projects
          </Link>
          <ResumeLink />
        </div>

        <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <HeroPipeline />
    </section>
  )
}