import { Link } from 'react-router'
import { BackLink, PageTitle, Tags } from '../components/PageBits'
import { SectionReveal } from '../components/SectionReveal'
import { education, internship } from '../data/experience'

export default function ExperiencePage() {
  return (
    <main id="main" className="container-page py-12 sm:py-16">
      <PageTitle title="Experience" />
      <BackLink />

      <header className="max-w-2xl">
        <p className="eyebrow">Experience</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Behind the request.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--color-text-muted)]">
          Building APIs and background jobs at Cybria Secure is what got me
          interested in the path data takes between systems.
        </p>
      </header>

      {/* Timeline */}
      <ol className="mt-12 space-y-10 border-l border-[var(--color-border)] pl-6 sm:pl-8">
        {/* Internship */}
        <SectionReveal as="li" className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[calc(1.5rem+5px)] top-1.5 size-2.5 rounded-full bg-[var(--color-accent)] sm:-left-[calc(2rem+5px)]"
          />
          <article>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="eyebrow">{internship.dates}</p>
              <p className="text-sm text-[var(--color-text-faint)]">
                {internship.location}
              </p>
            </div>
            <h2 className="mt-1 text-xl font-semibold">{internship.role}</h2>
            <p className="text-[var(--color-text-muted)]">{internship.company}</p>
            <p className="mt-4 max-w-2xl leading-7 text-[var(--color-text-muted)]">
              {internship.summary}
            </p>

            <dl className="mt-6 space-y-4">
              {internship.contributions.map((item) => (
                <div key={item.title}>
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="mt-1 leading-7 text-[var(--color-text-muted)]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <Tags tools={internship.stack} />
            </div>
          </article>
        </SectionReveal>

        {/* Education */}
        <SectionReveal as="li" className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[calc(1.5rem+5px)] top-1.5 size-2.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)] sm:-left-[calc(2rem+5px)]"
          />
          <article>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="eyebrow">{education.dates}</p>
            </div>
            <h2 className="mt-1 text-xl font-semibold">{education.degree}</h2>
            <p className="text-[var(--color-text-muted)]">{education.school}</p>
            <p className="mt-3 text-sm text-[var(--color-text-faint)]">
              Graduated in 2026
            </p>
          </article>
        </SectionReveal>
      </ol>

      {/* Next */}
      <section className="mt-16 border-t border-[var(--color-border)] pt-10">
        <p className="eyebrow">Next</p>
        <h2 className="mt-2 text-2xl font-semibold">
          See the data engineering work.
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/#projects" className="btn btn-primary">
            View Projects
          </Link>
          <Link to="/skills" className="btn btn-secondary">
            Explore Skills
          </Link>
        </div>
      </section>
    </main>
  )
}