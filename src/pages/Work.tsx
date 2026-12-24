import { useState } from 'react'
import { Link } from 'react-router'
import { LuArrowUpRight, LuArrowRight, LuArrowLeft } from 'react-icons/lu'
import { FaGithub } from 'react-icons/fa'
import { projects, number, type Project } from '../content'
import { Kicker, Reveal, Tags, Tabs, Metrics } from '../components/Common'

export function FlowMap({ project }: { project: Project }) {
  return (
    <ol className="map" aria-label={project.title + ' data flow'}>
      {project.pipeline.map(([title, detail], i) => (
        <li key={i}>
          <b>{title}</b>
          <span>{detail}</span>
          {i < 5 && (
            <i aria-hidden="true">
              <u style={{ animationDelay: i * 0.34 + 's' }} />
            </i>
          )}
        </li>
      ))}
    </ol>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className="project glass"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const el = e.currentTarget,
          b = el.getBoundingClientRect()
        el.style.setProperty('--x', e.clientX - b.left + 'px')
        el.style.setProperty('--y', e.clientY - b.top + 'px')
      }}
    >
      <FlowMap project={p} />
      <div className="overview">
        <div className="mono">
          {number(projects.indexOf(p) + 1)} &nbsp; / &nbsp; {p.label}
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <Metrics p={p} compact />
        <Tags items={p.stack.slice(0, 5)} />
        <div className="read">
          <Link
            to={'/projects/' + p.slug}
            aria-label={'View ' + p.title + ' case study'}
          >
            View case study <LuArrowRight />
          </Link>
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={p.title + ' on GitHub'}
            >
              <FaGithub />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
export default function Work({ all = false }: { all?: boolean }) {
  const [filter, set] = useState('All')
  const shown = projects.filter((p) =>
    all ? filter === 'All' || p.category === filter : p.featured,
  )
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  return (
    <section id={all ? 'projects' : 'work'} className="shell block">
      {all && (
        <Link className="inline" to="/work">
          <LuArrowLeft /> Back to portfolio
        </Link>
      )}
      <div className="section-head">
        <div>
          {!all && <Kicker n="03">Work</Kicker>}
          {all ? (
            <h1>
              All <em>projects.</em>
            </h1>
          ) : (
            <h2>
              Selected <em>projects.</em>
            </h2>
          )}
        </div>
        {all ? (
          <Tabs
            id="Project categories"
            options={categories}
            value={filter}
            select={set}
          />
        ) : (
          <Link className="btn" to="/projects">
            Explore all projects <LuArrowUpRight />
          </Link>
        )}
      </div>
      <div className="projects" key={filter}>
        {shown.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.11}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
