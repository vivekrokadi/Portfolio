import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../content'

const lanes = [
  'M 12 24 H 128 C 202 24 186 90 264 90 H 456 C 534 90 518 24 592 24 H 708',
  'M 12 90 H 708',
  'M 12 156 H 128 C 202 156 186 90 264 90 H 456 C 534 90 518 156 592 156 H 708',
]

const stages = [
  { label: 'INGESTION', x: 75, delay: 0.15 },
  { label: 'TRANSFORMATION', x: 360, delay: 0.65 },
  { label: 'LOAD', x: 645, delay: 1.15 },
]

export default function Intro({
  end,
}: {
  end: () => void
}) {
  useEffect(() => {
    const timer = window.setTimeout(end, 2130)

    const skip = (event: KeyboardEvent) => {
      if (event.key === 'Escape') end()
    }

    window.addEventListener('keydown', skip)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', skip)
    }
  }, [end])

  return (
    <motion.div
      className="loading"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: 'easeInOut' }}
    >
      <svg
        className="lanes"
        viewBox="0 0 720 180"
        role="img"
        aria-label="Loading portfolio through ingestion, transformation, and loading stages."
      >
        <defs>
          <linearGradient
            id="faded-rail"
            gradientUnits="userSpaceOnUse"
            x1="12"
            x2="708"
          >
            <stop
              stopColor="var(--warm)"
              stopOpacity="0"
            />
            <stop
              offset=".17"
              stopColor="var(--warm)"
              stopOpacity=".28"
            />
            <stop
              offset=".83"
              stopColor="var(--warm)"
              stopOpacity=".28"
            />
            <stop
              offset="1"
              stopColor="var(--warm)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Background pipeline rails */}
        {lanes.map((d) => (
          <path
            key={d}
            d={d}
            stroke="url(#faded-rail)"
          />
        ))}

        {/* Animated data streams */}
        {lanes.map((d, i) => (
          <g key={d} className={'lane lane-' + i}>
            <path
              d={d}
              pathLength="100"
              className="trail"
            />
            <path
              d={d}
              pathLength="100"
              className="tip"
            />
          </g>
        ))}

        {/* Data engineering stage labels */}
        {stages.map((stage) => (
          <motion.text
            key={stage.label}
            x={stage.x}
            y={65}
            textAnchor="middle"
            fill="var(--warm)"
            fontSize={11}
            fontFamily="monospace"
            fontWeight={400}
            letterSpacing={2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{
              delay: stage.delay,
              duration: 0.4,
              ease: 'easeOut',
            }}
          >
            {stage.label}
          </motion.text>
        ))}
      </svg>

      <div className="intro-edge shell">
        <strong>{profile.name}</strong>
      </div>
    </motion.div>
  )
}