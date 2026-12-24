import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuArrowUpRight,
  LuPlus,
  LuAward,
  LuDatabase,
  LuLayers,
  LuBox,
  LuCloud,
  LuWorkflow,
  LuFileSpreadsheet,
  LuTable2,
  LuPlug,
} from 'react-icons/lu'
import { FaGithub, FaAws } from 'react-icons/fa'
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiMysql,
  SiMongodb,
  SiApachespark,
  SiPandas,
  SiDatabricks,
  SiReact,
  SiNodedotjs,
  SiGit,
  SiExpress,
  SiJsonwebtokens,
} from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import type { IconType } from 'react-icons'
import { number, profile, skills } from '../content'
import { Kicker, Reveal, Tags, Tabs, Social } from '../components/Common'
import Work from './Work'

const brands: Record<string, IconType> = {
  Python: SiPython,
  SQL: LuDatabase,
  'Apache Spark': SiApachespark,
  Databricks: SiDatabricks,
  Azure: VscAzure,
  AWS: FaAws,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  PySpark: SiApachespark,
  pandas: SiPandas,
  'Azure Databricks': SiDatabricks,
  React: SiReact,
  'Node.js': SiNodedotjs,
  Git: SiGit,
  GitHub: FaGithub,
  Express: SiExpress,
  JWT: SiJsonwebtokens,
  'Amazon Redshift': LuDatabase,
  'Delta Lake': LuLayers,
  'Databricks Auto Loader': SiDatabricks,
  Parquet: LuFileSpreadsheet,
  'Dimensional modeling': LuTable2,
  'ADLS Gen2': VscAzure,
  'Amazon S3': LuCloud,
  'Databricks Jobs': LuWorkflow,
  'Unity Catalog': SiDatabricks,
  'AWS Lambda': FaAws,
  Mongoose: SiMongodb,
  'REST APIs': LuPlug,
}
function Brand({ name }: { name: string }) {
  const Icon = brands[name] || LuBox
  return (
    <>
      <Icon aria-hidden />
      {name}
    </>
  )
}

function About() {
  const [opened, set] = useState(-1)
  return (
    <>
      <section id="about" className="block shell about split">
        <Kicker n="01">About</Kicker>
        <Reveal delay={0.1}>
          <h2>
            {profile.about.split('. ')[0]}.{' '}
            <em>{profile.about.split('. ').slice(1).join('. ')}</em>
          </h2>
          <div className="stack">
            {profile.stack.map((t) => (
              <span key={t}>
                <Brand name={t} />
              </span>
            ))}
          </div>
        </Reveal>
      </section>
      <section id="experience" className="block shell split">
        <Kicker n="02">Background</Kicker>
        <div>
          {profile.experience.map((item, i) => (
            <Reveal key={item.org} cls="position">
              <button
                aria-expanded={i === opened}
                onClick={() => set(i === opened ? -1 : i)}
              >
                <span className="mono">{item.dates}</span>
                <strong>{item.title}</strong>
                {item.org}
                <LuPlus />
              </button>
              <AnimatePresence initial={false}>
                {i === opened && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.36 }}
                  >
                    <p>{item.text}</p>
                    {item.points?.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                    {item.stack && <Tags items={item.stack} />}
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function Expertise() {
  const [index, set] = useState(0)
  const current = skills.expertise[index]
  return (
    <section id="expertise" className="block shell expertise">
      <Kicker n="04">Expertise</Kicker>
      <h2>
        How I build <em>data systems.</em>
      </h2>
      <Reveal cls="expert-layout">
        <div className="glass workflow">
          {skills.expertise.map((a, i) => (
            <button
              key={a.name}
              aria-pressed={index === i}
              onClick={() => set(i)}
            >
              <small className="mono">{number(i + 1)}</small>
              {a.name}
              <LuArrowUpRight />
            </button>
          ))}
        </div>
        <div className="glass example" aria-live="polite">
          <div key={index} className="swap">
            <div className="mono">Stage {number(index + 1)}</div>
            <h3>{current.name}</h3>
            <p>{current.example}</p>
            <Tags items={current.items} />
          </div>
          {current.project && (
            <Link
              to={'/projects/' + current.project + '/architecture'}
              className="inline"
            >
              Explore architecture <LuArrowUpRight />
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  )
}

const all = [...new Set(skills.groups.flatMap((g) => g.items))]
function Skills() {
  const [group, set] = useState('All')
  const list = skills.groups.find((g) => g.label === group)?.items || all
  return (
    <section id="skills" className="block shell">
      <Kicker n="05">Skills</Kicker>
      <h2>
        Tools <em>& technologies.</em>
      </h2>
      <Tabs
        id="Skill categories"
        options={['All', ...skills.groups.map((g) => g.label)]}
        value={group}
        select={set}
      />
      <Reveal>
        <ul className="skills" key={group}>
          {list.map((name, i) => (
            <li key={name} style={{ animationDelay: i * 0.024 + 's' }}>
              <Brand name={name} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <About />
      <Work />
      <Expertise />
      <Skills />
      <section id="certifications" className="block shell split">
        <Kicker n="06">Certifications</Kicker>
        <div>
          {profile.certifications.map((c) => (
            <Reveal key={c.credentialId}>
              <a
                className="cert"
                href={c.verifyUrl}
                target="_blank"
                rel="noreferrer"
              >
                <LuAward />
                <span>
                  {c.name}
                  <small>
                    {c.issuer} · {c.date}
                  </small>
                </span>
                <LuArrowUpRight />
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="contact" className="block shell">
        <Reveal>
          <Kicker n="07">Contact</Kicker>
          <h2>
            Let’s talk<em>.</em>
          </h2>
          <a className="inline" href={'mailto:' + profile.email}>
            {profile.email} <LuArrowUpRight />
          </a>
          <Social icons />
        </Reveal>
      </section>
    </>
  )
}
