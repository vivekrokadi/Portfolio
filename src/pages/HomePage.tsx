import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { PageTitle } from '../components/PageBits'
import { SectionReveal } from '../components/SectionReveal'
import { ToolChip } from '../components/techIcons'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ProjectCard from '../components/ProjectCard'
import CertificationsSection from '../components/CertificationsSection'
import { projects, type ProjectCategory } from '../data/projects'
import { internship } from '../data/experience'
import { skillGroups } from '../data/skills'


const previewTools = ['Python', 'SQL', 'PySpark', 'Azure Databricks', 'ADLS Gen2', 'Delta Lake', 'AWS']

type Filter = 'all' | ProjectCategory

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'data-engineering', label: 'Data Engineering' },
  { value: 'full-stack', label: 'Full Stack Development' },
]

export default function HomePage() {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return projects
    return projects.filter((p) => p.category === filter)
  }, [filter])

  const leadProjects = filtered.filter((p) => p.category === 'data-engineering')
  const compactProjects = filtered.filter((p) => p.category !== 'data-engineering')

  return (
    <>
      <PageTitle title="Data Engineering Portfolio" />
      <main id="main" className="container-page">
        {/* HERO */}
        <Hero />

        {/* ABOUT */}
        <AboutSection />

        {/* SKILLS */}
        <SectionReveal
          as="section"
          id="skills"
          className="border-t border-[var(--color-border)] py-16 sm:py-24"
        >
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
            <div>
              <p className="eyebrow">Skills in Practice</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                What I do with data.
              </h2>
              <p className="mt-4 max-w-md leading-7 text-[var(--color-text-muted)]">
                Five stages, each backed by a project where I used the tools.
              </p>
              <Link to="/skills" className="btn btn-secondary mt-6 text-sm">
                Explore Skills
              </Link>
            </div>
            <div>
              <ol className="space-y-3">
                {skillGroups.map((group, index) => (
                  <li
                    key={group.id}
                    className="surface flex items-start gap-4 p-4 transition-colors hover:border-[var(--color-border-strong)]"
                  >
                    <span className="font-mono text-sm text-[var(--color-accent)]">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{group.name}</p>
                      <p className="text-sm text-[var(--color-text-muted)]">
                        {group.output}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-5 flex flex-wrap gap-2">
                {previewTools.slice(0, 5).map((tool) => (
                  <ToolChip key={tool} tool={tool} />
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>

        {/* EXPERIENCE */}
        <SectionReveal
          as="section"
          id="experience"
          className="border-t border-[var(--color-border)] py-16 sm:py-24"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-start">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Backend work at Cybria Secure.
              </h2>
              <Link to="/experience" className="btn btn-secondary mt-6 text-sm">
                View Experience
              </Link>
            </div>
            <article className="surface p-6 sm:p-8">
              <p className="eyebrow">{internship.dates}</p>
              <h3 className="mt-1 text-lg font-semibold">{internship.role}</h3>
              <p className="text-[var(--color-text-muted)]">
                {internship.company} · {internship.location}
              </p>
              <p className="mt-4 leading-7 text-[var(--color-text-muted)]">
                {internship.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {internship.stack.map((tool) => (
                  <ToolChip key={tool} tool={tool} />
                ))}
              </ul>
            </article>
          </div>
        </SectionReveal>

        {/* PROJECTS */}
        <SectionReveal
          as="section"
          id="projects"
          className="border-t border-[var(--color-border)] py-16 sm:py-24"
        >
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-muted)]">
            Data engineering pipelines first, then the full-stack projects that
            led me here.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className="rounded-md border border-[var(--color-border-strong)] px-3.5 py-2 text-sm font-medium text-[var(--color-text)] transition-colors aria-pressed:border-[var(--color-accent)] aria-pressed:bg-[var(--color-accent)] aria-pressed:text-[var(--color-accent-ink)]"
              >
                {label}
              </button>
            ))}
          </div>

          {leadProjects.length > 0 && (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {leadProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} variant="lead" />
              ))}
            </div>
          )}

          {compactProjects.length > 0 && (
            <div className="mt-6 space-y-4">
              {compactProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="compact"
                />
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <p className="mt-8 text-[var(--color-text-muted)]">
              No projects in this category yet.
            </p>
          )}
        </SectionReveal>

        <CertificationsSection />

        {/* CONTACT */}
        <SectionReveal
          as="section"
          id="contact"
          className="border-t border-[var(--color-border)] py-16 sm:py-24"
        >
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Let’s talk data engineering.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-[var(--color-text-muted)]">
            I’m open to junior and associate data engineering roles. The fastest
            way to reach me is email.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-primary text-sm" href="mailto:vivekrokadi@gmail.com">
              Email me
            </a>
            <a
              className="btn btn-secondary text-sm"
              href="https://www.linkedin.com/in/vivek-rokadi"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              className="btn btn-secondary text-sm"
              href="https://github.com/vivekrokadi"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </SectionReveal>
      </main>
    </>
  )
}