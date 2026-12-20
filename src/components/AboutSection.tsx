import { useState } from 'react'

const milestones = [
  {
    label: 'Education',
    title: 'B.Tech in Computer Science and Engineering',
    detail:
      'I graduated from Sanjay Ghodawat University in 2026. Studying software engineering and databases gave me the foundation for working with data.',
  },
  {
    label: 'Internship',
    title: 'Backend engineering at Cybria Secure',
    detail:
      'I built REST APIs and worked on background job queues with BullMQ. That got me interested in what happens to data after a request reaches the backend.',
  },
  {
    label: 'Today',
    title: 'Building data pipelines',
    detail:
      'I use Python, SQL, and PySpark to ingest and transform data, then check that the resulting tables are reliable and ready for analysis.',
  },
] as const

export default function AboutSection() {
  const [active, setActive] = useState(0)
  const current = milestones[active]

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-[var(--color-border)] py-16 sm:py-24"
    >
      <div className="grid items-start gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow">About Me</p>
          <h2
            id="about-title"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Why I work with data.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-text)]">
            I got interested in data engineering while building the backend that
            moves data between systems.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-muted)]">
            My background is in Computer Science, and I started out as a full-stack
            developer. At Cybria Secure I worked on APIs and background jobs — and
            that made me curious about what happens after data arrives: how it gets
            stored, checked, and made useful for someone else. Today I work on those
            questions by building scalable data pipelines and reliable data systems
            on Azure and AWS.
          </p>

          <h3 className="mt-8 font-semibold text-[var(--color-accent)]">
            How I work
          </h3>
          <p className="mt-2 max-w-xl leading-7 text-[var(--color-text-muted)]">
            I like to define what one row means before joining or aggregating, and
            I check that a rerun with no new data changes nothing it shouldn’t.
            I’m looking for a junior or associate data engineering role where I can
            help build and maintain pipelines and improve data quality.
          </p>
        </div>

        <div className="surface p-6 sm:p-8">
          <h3 className="text-xl font-semibold">My path into data engineering</h3>
          <div
            role="group"
            aria-label="Career milestones"
            className="mt-5 flex flex-wrap gap-2"
          >
            {milestones.map((milestone, index) => (
              <button
                key={milestone.label}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className="rounded-md border border-[var(--color-border-strong)] px-3 py-2 text-sm font-medium text-[var(--color-text)] transition-colors aria-pressed:border-[var(--color-accent)] aria-pressed:bg-[var(--color-accent)] aria-pressed:text-[var(--color-accent-ink)]"
              >
                {milestone.label}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-6 border-t border-[var(--color-border)] pt-5"
          >
            <h4 className="font-semibold">{current.title}</h4>
            <p className="mt-2 leading-7 text-[var(--color-text-muted)]">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}