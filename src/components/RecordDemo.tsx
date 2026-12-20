import { useId, useState } from 'react'
import { LuDatabase, LuLayers, LuTable } from 'react-icons/lu'

const stages = [
  {
    label: 'Ingest',
    icon: LuDatabase,
    title: 'Bring in data from different sources',
    detail: 'I use Databricks Auto Loader to pick up new CSVs from ADLS Gen2 and track which files have been processed. On AWS, I land MySQL support tickets and local logs in Amazon S3.',
  },
  {
    label: 'Transform',
    icon: LuLayers,
    title: 'Clean and standardize the data',
    detail: 'I use PySpark to standardize data types and remove duplicate records. On AWS, I use pandas in Lambda to clean CSV data and write it as Parquet.',
  },
  {
    label: 'Serve',
    icon: LuTable,
    title: 'Publish tables people can query',
    detail: 'I publish Delta Lake fact tables and daily sales summaries in Databricks. I also load processed support data into Amazon Redshift for SQL analysis.',
  },
] as const

const animationStyles = `
  .hero-pipeline-motion {
    position: absolute;
    top: 1.35rem;
    left: 16.6667%;
    right: 16.6667%;
    height: 1px;
    pointer-events: none;
  }

  .hero-pipeline-pulse {
    position: absolute;
    top: 0;
    left: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent, #8cb8ff);
    transform: translate(-50%, -50%);
    animation: hero-pipeline-loop 3s linear infinite;
  }

  .hero-pipeline-motion[data-paused="true"] .hero-pipeline-pulse {
    animation-play-state: paused;
  }

  @keyframes hero-pipeline-loop {
    0% { left: 0%; opacity: 0; }
    9% { opacity: 1; }
    72% { opacity: 1; }
    82%, 100% { left: 100%; opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-pipeline-motion, .hero-pipeline-toggle { display: none; }
  }
`

export default function RecordDemo() {
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const panel = useId()
  const current = stages[selected]

  return (
    <figure className="hero-figure record-demo">
      <style>{animationStyles}</style>
      <figcaption><strong>How I build data pipelines</strong></figcaption>

      <div className="relative">
        <ol className="flow-track" aria-label="My data pipeline workflow">
          {stages.map(({ label, icon: Icon }, index) => (
            <li key={label} className={index <= selected ? 'reached' : undefined}>
              <button
                type="button"
                aria-pressed={index === selected}
                aria-controls={panel}
                onClick={() => setSelected(index)}
              >
                <span className="flow-node" aria-hidden="true"><Icon /></span>
                {label}
              </button>
            </li>
          ))}
        </ol>
        <span className="hero-pipeline-motion" data-paused={paused} aria-hidden="true">
          <span className="hero-pipeline-pulse" />
        </span>
      </div>

      <button
        type="button"
        className="hero-pipeline-toggle sr-only focus:not-sr-only focus:mb-2 focus:rounded focus:px-2 focus:py-1 focus:text-sm focus:text-[#8CB8FF]"
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? 'Resume flow animation' : 'Pause flow animation'}
      </button>

      <div id={panel} aria-live="polite" aria-atomic="true" className="record-output">
        <h2>{current.title}</h2>
        <p>{current.detail}</p>
      </div>
    </figure>
  )
}