import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { motion, useScroll } from 'framer-motion'
import { LuArrowLeft, LuArrowUpRight, LuChevronRight } from 'react-icons/lu'
import { FaGithub } from 'react-icons/fa'
import { projects, number, type Project } from '../content'
import { Kicker, Reveal, Metrics, Tags, Tabs } from '../components/Common'
import { FlowMap } from './Work'

function Architecture({ p }: { p: Project }) {
  const [path, select] = useState(p.flows[0].label)
  const [step, set] = useState(0)
  const flow = p.flows.find((f) => f.label === path)!
  const stage = flow.stages[step]
  return (
    <div className="architecture glass">
      {p.flows.length > 1 ? (
        <Tabs
          id="Workflow"
          options={p.flows.map((f) => f.label)}
          value={path}
          select={(s) => {
            select(s)
            set(0)
          }}
        />
      ) : (
        <span className="mono">{flow.label}</span>
      )}
      <div className="steps" role="group" aria-label="Explore stages">
        {flow.stages.map((s, i) => (
          <button key={i} onClick={() => set(i)} aria-pressed={step === i}>
            <small className="mono">{number(i + 1)}</small>
            {s.label}
            {i !== flow.stages.length - 1 && <LuChevronRight />}
          </button>
        ))}
      </div>
      <div className="detail" aria-live="polite">
        <div className="swap" key={path + step}>
          <h4>{stage.title}</h4>
          <p>{stage.detail}</p>
        </div>
      </div>
    </div>
  )
}
export default function Case() {
  const { slug, chapter } = useParams()
  const { scrollYProgress } = useScroll()
  const p = projects.find((x) => x.slug === slug)
  if (!p) return <Navigate replace to="/projects" />
  const base = '/projects/' + p.slug
  const sections = [
    { id: 'problem', title: 'The problem', text: p.problem },
    { id: 'solution', title: 'My solution', text: p.solution },
    {
      id: 'architecture',
      title: 'Architecture',
      text: p.sources,
      extra: <Architecture p={p} />,
    },
    {
      id: 'model',
      title: 'Data model',
      text: p.model,
      extra: p.entities?.length ? <Tags items={p.entities} /> : null,
    },
    { id: 'quality', title: 'Data quality', text: p.quality, list: p.checks },
    { id: 'decisions', title: 'Design decisions', list: p.decisions },
    { id: 'results', title: 'Results', text: p.result },
  ].filter((s) => s.text || s.extra || s.list?.length)
  if (chapter && !sections.some((s) => s.id === chapter))
    return <Navigate replace to={base} />
  return (
    <article className="shell study">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <Link className="inline" to="/projects">
        <LuArrowLeft /> All projects
      </Link>
      <div className="study-hero">
        <div>
          <Kicker n={number(projects.indexOf(p) + 1)}>{p.label}</Kicker>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <Tags items={p.stack} />
          {p.repo && (
            <a
              className="inline"
              href={p.repo}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub /> GitHub <LuArrowUpRight />
            </a>
          )}
        </div>
        <div className="glass">
          <FlowMap project={p} />
        </div>
      </div>
      <Metrics p={p} />
      <div className="reading">
        <aside>
          <b className="mono">In this case study</b>
          {sections.map((s) => (
            <Link
              to={base + '/' + s.id}
              key={s.id}
              aria-current={chapter === s.id ? 'location' : undefined}
            >
              {s.title}
            </Link>
          ))}
        </aside>
        <div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id}>
              <Reveal>
                <h2>
                  <small className="mono">{number(i + 1)}</small>
                  {s.title}
                </h2>
                {s.text && <p>{s.text}</p>}
                {s.extra}
                {s.list?.map((l) => (
                  <div key={l.title} className="note">
                    <h4>{l.title}</h4>
                    <p>{l.detail}</p>
                  </div>
                ))}
              </Reveal>
            </section>
          ))}
          <Link className="btn" to="/projects">
            Explore all projects <LuArrowUpRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
